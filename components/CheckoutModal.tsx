"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, QrCode, Wallet } from "lucide-react";
import Modal from "./Modal";
import { useApp, Order } from "@/lib/store";
import { PAYMENT_METHODS, formatRupiah } from "@/lib/data";

export default function CheckoutModal() {
  const { checkoutTier, closeCheckout, user, createOrder, showToast } = useApp();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState("qris");
  const [touched, setTouched] = useState(false);
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState<Order | null>(null);

  useEffect(() => {
    if (checkoutTier) {
      setUsername("");
      setEmail(user?.email ?? "");
      setMethod("qris");
      setTouched(false);
      setPaying(false);
      setDone(null);
    }
  }, [checkoutTier, user]);

  if (!checkoutTier) return null;

  const uErr = !/^[a-z0-9_]{3,20}$/i.test(username) ? "Username 3–20 karakter (huruf, angka, _)." : "";
  const eErr = !/^\S+@\S+\.\S+$/.test(email) ? "Format email tidak valid." : "";

  const pay = () => {
    setTouched(true);
    if (uErr || eErr) return;
    setPaying(true);
    setTimeout(() => {
      const order = createOrder(checkoutTier, method, username.toLowerCase());
      setPaying(false);
      if (order) {
        setDone(order);
        showToast("Pembayaran berhasil (simulasi).");
      }
    }, 2000);
  };

  const close = () => {
    if (paying) return;
    closeCheckout();
  };

  return (
    <Modal open onClose={close} title={done ? "Pesanan berhasil" : "Checkout"}>
      {done ? (
        <div className="space-y-4">
          <div className="flex flex-col items-center gap-2 py-2 text-center">
            <CheckCircle2 size={48} className="text-green-400" />
            <p className="font-semibold">{done.tierName} aktif!</p>
            <p className="text-sm text-white/60">Detail login panel Anda:</p>
          </div>
          <div className="space-y-2 rounded-2xl bg-black/40 p-4 font-mono text-sm">
            <div><span className="text-white/50">URL </span>{done.panelUrl}</div>
            <div><span className="text-white/50">User </span>{done.panelUser}</div>
            <div><span className="text-white/50">Pass </span>{done.panelPass}</div>
          </div>
          <p className="text-xs text-white/50">
            Detail ini juga tersimpan di bagian &ldquo;Akun Saya&rdquo;.
          </p>
          <button onClick={closeCheckout} className="btn-primary w-full !py-3">
            Selesai
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl bg-white/10 p-4">
            <div>
              <p className="text-sm text-white/60">Anda membeli</p>
              <p className="font-semibold">{checkoutTier.name}</p>
            </div>
            <p className="text-lg font-bold">{formatRupiah(checkoutTier.price)}</p>
          </div>

          <div>
            <input
              className="input-apple"
              placeholder="Username panel"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={paying}
            />
            {touched && uErr && <p className="mt-1 text-xs text-red-400">{uErr}</p>}
          </div>
          <div>
            <input
              className="input-apple"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={paying}
            />
            {touched && eErr && <p className="mt-1 text-xs text-red-400">{eErr}</p>}
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-white/70">Metode pembayaran</p>
            <div className="grid grid-cols-2 gap-2">
              {PAYMENT_METHODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  disabled={paying}
                  onClick={() => setMethod(m.id)}
                  className={`flex items-center gap-2 rounded-2xl border p-3 text-left transition-all active:scale-95 ${
                    method === m.id
                      ? "border-apple-blue bg-apple-blue/20"
                      : "border-white/15 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {m.id === "qris" ? <QrCode size={18} /> : <Wallet size={18} />}
                  <span>
                    <span className="block text-sm font-semibold">{m.name}</span>
                    <span className="block text-[11px] text-white/50">{m.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button onClick={pay} disabled={paying} className="btn-primary w-full !py-3">
            {paying ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Memproses pembayaran...
              </>
            ) : (
              <>Bayar {formatRupiah(checkoutTier.price)}</>
            )}
          </button>
          <p className="text-center text-xs text-white/40">
            Mode demo — tidak ada transaksi uang sungguhan.
          </p>
        </div>
      )}
    </Modal>
  );
}
