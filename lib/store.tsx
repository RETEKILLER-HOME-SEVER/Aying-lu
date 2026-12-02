"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Tier, BotType, randomString, uid } from "./data";

export type User = { name: string; email: string; password: string };

export type Order = {
  id: string;
  ownerEmail: string;
  tierId: string;
  tierName: string;
  price: number;
  method: string;
  panelUrl: string;
  panelUser: string;
  panelPass: string;
  createdAt: number;
};

export type BotStatus = "running" | "stopped" | "restarting";

export type Bot = {
  id: string;
  ownerEmail: string;
  typeId: string;
  typeName: string;
  number: string;
  status: BotStatus;
  createdAt: number;
  expiresAt: number;
  logs: string[];
};

type DB = {
  users: User[];
  session: string | null;
  orders: Order[];
  bots: Bot[];
};

const KEY = "zam-store-db-v1";
const EMPTY: DB = { users: [], session: null, orders: [], bots: [] };

type Result = { ok: true } | { ok: false; error: string };

type Ctx = {
  ready: boolean;
  user: User | null;
  orders: Order[];
  bots: Bot[];
  register: (name: string, email: string, password: string) => Result;
  login: (email: string, password: string) => Result;
  logout: () => void;
  createOrder: (tier: Tier, method: string, panelUsername: string) => Order | null;
  createBot: (type: BotType, number: string, months: number) => Bot | null;
  setBotStatus: (id: string, action: "start" | "stop" | "restart") => void;
  deleteBot: (id: string) => void;
  authOpen: boolean;
  openAuth: (mode?: "login" | "register") => void;
  closeAuth: () => void;
  authMode: "login" | "register";
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  checkoutTier: Tier | null;
  openCheckout: (t: Tier) => void;
  closeCheckout: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
};

const AppContext = createContext<Ctx | null>(null);

const stamp = () =>
  new Date().toLocaleTimeString("id-ID", { hour12: false });

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<DB>(EMPTY);
  const [ready, setReady] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkoutTier, setCheckoutTier] = useState<Tier | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setDb({ ...EMPTY, ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  // persist
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch {
      /* ignore */
    }
  }, [db, ready]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const user = useMemo(
    () => db.users.find((u) => u.email === db.session) ?? null,
    [db.users, db.session]
  );
  const orders = useMemo(
    () => db.orders.filter((o) => o.ownerEmail === db.session).sort((a, b) => b.createdAt - a.createdAt),
    [db.orders, db.session]
  );
  const bots = useMemo(
    () => db.bots.filter((b) => b.ownerEmail === db.session).sort((a, b) => b.createdAt - a.createdAt),
    [db.bots, db.session]
  );

  const register: Ctx["register"] = (name, email, password) => {
    const e = email.trim().toLowerCase();
    if (db.users.some((u) => u.email === e)) return { ok: false, error: "Email sudah terdaftar." };
    setDb((d) => ({ ...d, users: [...d.users, { name: name.trim(), email: e, password }], session: e }));
    return { ok: true };
  };

  const login: Ctx["login"] = (email, password) => {
    const e = email.trim().toLowerCase();
    const u = db.users.find((x) => x.email === e);
    if (!u || u.password !== password) return { ok: false, error: "Email atau kata sandi salah." };
    setDb((d) => ({ ...d, session: e }));
    return { ok: true };
  };

  const logout = () => setDb((d) => ({ ...d, session: null }));

  const createOrder: Ctx["createOrder"] = (tier, method, panelUsername) => {
    if (!user) return null;
    const order: Order = {
      id: "ORD-" + randomString(6, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"),
      ownerEmail: user.email,
      tierId: tier.id,
      tierName: tier.name,
      price: tier.price,
      method,
      panelUrl: "https://panel.zam-store.example",
      panelUser: panelUsername,
      panelPass: randomString(12),
      createdAt: Date.now(),
    };
    setDb((d) => ({ ...d, orders: [...d.orders, order] }));
    return order;
  };

  const createBot: Ctx["createBot"] = (type, number, months) => {
    if (!user) return null;
    const now = Date.now();
    const bot: Bot = {
      id: uid(),
      ownerEmail: user.email,
      typeId: type.id,
      typeName: type.name,
      number,
      status: "running",
      createdAt: now,
      expiresAt: now + months * 30 * 24 * 3600 * 1000,
      logs: [
        `[${stamp()}] Bot dibuat dan terhubung ke ${number}`,
        `[${stamp()}] Status: online`,
      ],
    };
    setDb((d) => ({ ...d, bots: [...d.bots, bot] }));
    return bot;
  };

  const setBotStatus: Ctx["setBotStatus"] = (id, action) => {
    const log = (b: Bot, line: string) => [...b.logs, `[${stamp()}] ${line}`].slice(-60);
    if (action === "start") {
      setDb((d) => ({
        ...d,
        bots: d.bots.map((b) => (b.id === id ? { ...b, status: "running", logs: log(b, "Bot dijalankan (start)") } : b)),
      }));
    } else if (action === "stop") {
      setDb((d) => ({
        ...d,
        bots: d.bots.map((b) => (b.id === id ? { ...b, status: "stopped", logs: log(b, "Bot dihentikan (stop)") } : b)),
      }));
    } else {
      setDb((d) => ({
        ...d,
        bots: d.bots.map((b) => (b.id === id ? { ...b, status: "restarting", logs: log(b, "Restarting...") } : b)),
      }));
      setTimeout(() => {
        setDb((d) => ({
          ...d,
          bots: d.bots.map((b) => (b.id === id ? { ...b, status: "running", logs: log(b, "Restart selesai, bot online") } : b)),
        }));
      }, 1800);
    }
  };

  const deleteBot = (id: string) => setDb((d) => ({ ...d, bots: d.bots.filter((b) => b.id !== id) }));

  const value: Ctx = {
    ready,
    user,
    orders,
    bots,
    register,
    login,
    logout,
    createOrder,
    createBot,
    setBotStatus,
    deleteBot,
    authOpen,
    authMode,
    openAuth: (mode = "login") => {
      setAuthMode(mode);
      setAuthOpen(true);
    },
    closeAuth: () => setAuthOpen(false),
    drawerOpen,
    setDrawerOpen,
    checkoutTier,
    openCheckout: (t) => {
      if (!user) {
        setAuthMode("login");
        setAuthOpen(true);
        showToast("Silakan masuk dulu untuk membeli panel.");
        return;
      }
      setCheckoutTier(t);
    },
    closeCheckout: () => setCheckoutTier(null),
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
