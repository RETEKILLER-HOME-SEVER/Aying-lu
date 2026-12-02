"use client";

import { useEffect } from "react";
import { X, Server, Bot, History, LogIn, LogOut, ChevronRight } from "lucide-react";
import { useApp } from "@/lib/store";

export default function Drawer() {
  const { drawerOpen, setDrawerOpen, user, openAuth, logout, showToast } = useApp();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;

  const go = (id: string) => {
    setDrawerOpen(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 150);
  };

  const items = [
    { label: "Katalog Panel Tier", icon: Server, onClick: () => go("katalog") },
    { label: "Fitur Jadi Bot", icon: Bot, onClick: () => go("jadi-bot") },
    { label: "Riwayat Pesanan & Status Bot", icon: History, onClick: () => go("akun") },
  ];

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setDrawerOpen(false)}
        aria-hidden
      />
      <aside className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm animate-slide-in flex-col border-l border-white/20 bg-neutral-900/80 p-5 backdrop-blur-2xl">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-lg font-bold">Menu</span>
          <button
            onClick={() => setDrawerOpen(false)}
            aria-label="Tutup menu"
            className="rounded-full bg-white/10 p-2 transition-all hover:bg-white/20 active:scale-95"
          >
            <X size={16} />
          </button>
        </div>

        <ul className="space-y-2">
          {items.map((it) => (
            <li key={it.label}>
              <button
                onClick={it.onClick}
                className="flex w-full items-center gap-3 rounded-2xl bg-white/5 px-4 py-4 text-left transition-all hover:bg-white/10 active:scale-[0.98]"
              >
                <it.icon size={20} className="text-apple-blue" />
                <span className="flex-1 font-medium">{it.label}</span>
                <ChevronRight size={16} className="text-white/40" />
              </button>
            </li>
          ))}
          <li>
            {user ? (
              <button
                onClick={() => {
                  logout();
                  setDrawerOpen(false);
                  showToast("Anda telah keluar.");
                }}
                className="flex w-full items-center gap-3 rounded-2xl bg-white/5 px-4 py-4 text-left transition-all hover:bg-white/10 active:scale-[0.98]"
              >
                <LogOut size={20} className="text-red-400" />
                <span className="flex-1 font-medium">Keluar ({user.name.split(" ")[0]})</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setDrawerOpen(false);
                  openAuth("login");
                }}
                className="flex w-full items-center gap-3 rounded-2xl bg-white/5 px-4 py-4 text-left transition-all hover:bg-white/10 active:scale-[0.98]"
              >
                <LogIn size={20} className="text-apple-blue" />
                <span className="flex-1 font-medium">Login / Daftar</span>
                <ChevronRight size={16} className="text-white/40" />
              </button>
            )}
          </li>
        </ul>

        <p className="mt-auto pt-6 text-xs text-white/40">
          Zam Store · Mode demo. Data tersimpan di browser Anda.
        </p>
      </aside>
    </div>
  );
}
