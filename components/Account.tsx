"use client";

import { useState } from "react";
import { Copy, Play, RotateCw, Square, Trash2, Lock } from "lucide-react";
import { useApp, Bot } from "@/lib/store";
import { formatRupiah } from "@/lib/data";

const statusStyle: Record<Bot["status"], string> = {
  running: "bg-green-500/20 text-green-300",
  stopped: "bg-red-500/20 text-red-300",
  restarting: "bg-yellow-500/20 text-yellow-300",
};
const statusLabel: Record<Bot["status"], string> = {
  running: "Aktif",
  stopped: "Berhenti",
  restarting: "Restarting",
};

function daysLeft(ts: number) {
  return Math.max(0, Math.ceil((ts - Date.now()) / 86400000));
}

export default function Account() {
  const { user, orders, bots, setBotStatus, deleteBot, openAuth, showToast } = useApp();
  const [reveal, setReveal] = useState<Record<string, boolean>>({});
  const [openLog, setOpenLog] = useState<string | null>(null);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Disalin.");
    } catch {
      showToast("Gagal menyalin.");
    }
  };

  return (
    <section id="akun" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-bold md:text-5xl">Akun Saya.</h2>
        <p className="mt-3 text-white/70">Riwayat pesanan, detail panel, dan kontrol bot Anda.</p>
      </div>

      {!user ? (
        <div className="glass-card mx-auto flex max-w-md flex-col items-center p-8 text-center">
          <Lock className="mb-3 text-white/60" />
          <p className="mb-4 text-white/70">Masuk untuk melihat pesanan dan mengelola bot Anda.</p>
          <button onClick={() => openAuth("login")} className="btn-primary">Login / Daftar</button>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Orders */}
          <div>
            <h3 className="mb-3 text-xl font-bold">Panel yang dibeli</h3>
            {orders.length === 0 ? (
              <p className="glass-card p-6 text-center text-white/60">Belum ada pesanan.</p>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {orders.map((o) => (
                  <div key={o.id} className="glass-card p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold">{o.tierName}</p>
                        <p className="text-xs text-white/50">
                          {o.id} · {new Date(o.createdAt).toLocaleDateString("id-ID")}
                        </p>
                      </div>
                      <span className="text-sm font-semibold">{formatRupiah(o.price)}</span>
                    </div>
                    <div className="mt-4 space-y-1.5 rounded-xl bg-black/40 p-3 font-mono text-xs">
                      <div className="flex justify-between gap-2"><span className="text-white/50">URL</span><span className="truncate">{o.panelUrl}</span></div>
                      <div className="flex justify-between gap-2"><span className="text-white/50">User</span><span>{o.panelUser}</span></div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-white/50">Pass</span>
                        <span className="flex items-center gap-2">
                          {reveal[o.id] ? o.panelPass : "••••••••••••"}
                          <button onClick={() => setReveal((r) => ({ ...r, [o.id]: !r[o.id] }))} className="text-apple-blue">
                            {reveal[o.id] ? "sembunyi" : "lihat"}
                          </button>
                          <button onClick={() => copy(o.panelPass)} aria-label="Salin"><Copy size={13} /></button>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bots */}
          <div>
            <h3 className="mb-3 text-xl font-bold">Bot saya</h3>
            {bots.length === 0 ? (
              <p className="glass-card p-6 text-center text-white/60">
                Belum ada bot. Buat satu lewat fitur Jadi Bot di atas.
              </p>
            ) : (
              <div className="space-y-3">
                {bots.map((b) => (
                  <div key={b.id} className="glass-card p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-bold">{b.typeName}</p>
                        <p className="text-sm text-white/60">
                          {b.number} · sisa {daysLeft(b.expiresAt)} hari
                        </p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[b.status]}`}>
                        {statusLabel[b.status]}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        className="btn-secondary !px-4 !py-2"
                        disabled={b.status !== "stopped"}
                        onClick={() => setBotStatus(b.id, "start")}
                      >
                        <Play size={14} /> Start
                      </button>
                      <button
                        className="btn-secondary !px-4 !py-2"
                        disabled={b.status !== "running"}
                        onClick={() => setBotStatus(b.id, "stop")}
                      >
                        <Square size={14} /> Stop
                      </button>
                      <button
                        className="btn-secondary !px-4 !py-2"
                        disabled={b.status === "restarting"}
                        onClick={() => setBotStatus(b.id, "restart")}
                      >
                        <RotateCw size={14} className={b.status === "restarting" ? "animate-spin" : ""} /> Restart
                      </button>
                      <button
                        className="btn-secondary !px-4 !py-2"
                        onClick={() => setOpenLog(openLog === b.id ? null : b.id)}
                      >
                        {openLog === b.id ? "Tutup log" : "Lihat log"}
                      </button>
                      <button
                        className="btn-secondary !px-4 !py-2 !text-red-300"
                        onClick={() => {
                          if (confirm("Hapus bot ini?")) deleteBot(b.id);
                        }}
                        aria-label="Hapus bot"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    {openLog === b.id && (
                      <div className="mt-4 max-h-52 overflow-y-auto rounded-xl bg-black/60 p-3 font-mono text-xs leading-relaxed text-green-300">
                        {b.logs.map((l, i) => (
                          <div key={i}>{l}</div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
