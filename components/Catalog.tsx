"use client";

import { Check, Cpu, HardDrive, MemoryStick, ShieldCheck } from "lucide-react";
import { TIERS, formatRupiah } from "@/lib/data";
import { useApp } from "@/lib/store";

export default function Catalog() {
  const { openCheckout } = useApp();

  return (
    <section id="katalog" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-bold md:text-5xl">Pilih panel yang tepat.</h2>
        <p className="mt-3 text-white/70">Empat tier, satu pengalaman yang mulus. Aktif otomatis setelah bayar.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((t) => (
          <article
            key={t.id}
            className={`glass-card relative flex flex-col p-6 transition-transform duration-300 hover:-translate-y-1 ${
              t.popular ? "ring-2 ring-apple-blue" : ""
            }`}
          >
            {t.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-apple-blue px-3 py-1 text-xs font-semibold">
                Paling Laris
              </span>
            )}
            <h3 className="text-xl font-bold">{t.name}</h3>
            <p className="mt-1 text-sm text-white/60">{t.tagline}</p>

            <p className="mt-5 text-3xl font-bold tracking-tight">{formatRupiah(t.price)}</p>
            <p className="text-xs text-white/50">per bulan</p>

            <ul className="mt-5 space-y-2.5 text-sm">
              <li className="flex items-center gap-2"><MemoryStick size={16} className="text-apple-blue" />RAM {t.ram}</li>
              <li className="flex items-center gap-2"><Cpu size={16} className="text-apple-blue" />{t.cpu}</li>
              <li className="flex items-center gap-2"><HardDrive size={16} className="text-apple-blue" />{t.disk}</li>
              <li className="flex items-center gap-2"><ShieldCheck size={16} className="text-apple-blue" />{t.warranty}</li>
            </ul>

            <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-white/70">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check size={15} className="mt-0.5 shrink-0 text-green-400" />
                  {f}
                </li>
              ))}
            </ul>

            <button onClick={() => openCheckout(t)} className="btn-primary mt-6 w-full !py-3">
              Beli Sekarang
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
