"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Bot as BotIcon, CheckCircle2, Loader2, QrCode, Smartphone } from "lucide-react";
import { BOT_TYPES, BotType, formatRupiah, randomString } from "@/lib/data";
import { useApp } from "@/lib/store";

type Step = 1 | 2 | 3;

function FakeQR({ seed }: { seed: string }) {
  const cells = useMemo(() => {
    const n = 25;
    let h = 0;
    for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const rnd = () => {
      h = (h * 1664525 + 1013904223) >>> 0;
      return h / 4294967296;
    };
    const out: boolean[] = [];
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const finder = (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
        if (finder) {
          const fx = x < 7 ? x : x - (n - 7);
          const fy = y < 7 ? y : y - (n - 7);
          const edge = fx === 0 || fx === 6 || fy === 0 || fy === 6;
          const core = fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4;
          out.push(edge || core);
        } else out.push(rnd() > 0.5);
      }
    return out;
  }, [seed]);

  return (
    <svg viewBox="0 0 25 25" className="h-44 w-44 rounded-xl bg-white p-2" shapeRendering="crispEdges">
      {cells.map((on, i) =>
        on ? <rect key={i} x={i % 25} y={Math.floor(i / 25)} width="1" height="1" fill="#000" /> : null
      )}
    </svg>
  );
}

export default function JadiBot() {
  const { user, openAuth, createBot, showToast } = useApp();
  const [step, setStep] = useState<Step>(1);
  const [type, setType] = useState<BotType | null>(null);
  const [number, setNumber] = useState("");
  const [months, setMonths] = useState(1);
  const [touched, setTouched] = useState(false);
  const [lines, setLines] = useState<string[]>([]);
  const [code, setCode] = useState("");
  const [connected, setConnected] = useState(false);
  const [running, setRunning] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const termRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    termRef.current?.scrollTo({ top: termRef.current.scrollHeight });
  }, [lines]);

  const numErr = !/^(\+?62|0)8\d{7,12}$/.test(number.replace(/[\s-]/g, ""))
    ? "Masukkan nomor WhatsApp valid (contoh 081234567890)."
    : "";

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStep(1);
    setType(null);
    setNumber("");
    setMonths(1);
    setTouched(false);
    setLines([]);
    setCode("");
    setConnected(false);
    setRunning(false);
  };

  const startPairing = () => {
    if (!type) return;
    if (!user) {
      openAuth("login");
      showToast("Masuk dulu untuk membuat bot.");
      return;
    }
    setTouched(true);
    if (numErr) return;

    setStep(3);
    setRunning(true);
    setConnected(false);
    setLines([]);
    const pairCode = `${randomString(4, "ABCDEFGHJKLMNPQRSTUVWXYZ")}-${randomString(4, "23456789")}`;
    setCode(pairCode);

    const script: [number, string][] = [
      [300, `$ zam-bot init --type ${type.id}`],
      [900, "› Menyiapkan container bot..."],
      [1700, "› Memuat modul & dependensi... OK"],
      [2500, `› Menghubungkan ke nomor ${number}...`],
      [3300, type.mode === "pairing" ? `› Pairing code dibuat: ${pairCode}` : "› QR code dibuat, silakan scan"],
      [4200, "› Menunggu konfirmasi dari WhatsApp..."],
      [6200, "› Perangkat tertaut ✔"],
      [6900, "› Sesi tersimpan. Bot online."],
    ];
    script.forEach(([ms, line]) => {
      timers.current.push(setTimeout(() => setLines((l) => [...l, line]), ms));
    });
    timers.current.push(
      setTimeout(() => {
        setConnected(true);
        setRunning(false);
        createBot(type, number.replace(/[\s-]/g, ""), months);
        showToast("Bot berhasil dibuat dan aktif.");
      }, 7200)
    );
  };

  return (
    <section id="jadi-bot" className="mx-auto max-w-4xl scroll-mt-24 px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-bold md:text-5xl">Jadi Bot. Tanpa chat admin.</h2>
        <p className="mt-3 text-white/70">Pilih bot, hubungkan nomor, selesai — semuanya dari browser.</p>
      </div>

      <div className="glass-card p-5 sm:p-8">
        {/* stepper */}
        <ol className="mb-6 flex items-center justify-center gap-2 text-xs font-semibold">
          {["Pilih Bot", "Hubungkan", "Pairing"].map((l, i) => (
            <li key={l} className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  step >= i + 1 ? "bg-apple-blue" : "bg-white/15 text-white/50"
                }`}
              >
                {i + 1}
              </span>
              <span className={step >= i + 1 ? "" : "text-white/40"}>{l}</span>
              {i < 2 && <span className="mx-1 h-px w-5 bg-white/20" />}
            </li>
          ))}
        </ol>

        {step === 1 && (
          <div className="grid gap-3 md:grid-cols-3">
            {BOT_TYPES.map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  setType(b);
                  setStep(2);
                }}
                className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-5 text-left transition-all hover:border-apple-blue hover:bg-white/10 active:scale-[0.98]"
              >
                <BotIcon className="mb-3 text-apple-blue" />
                <span className="font-bold">{b.name}</span>
                <span className="mt-1 flex-1 text-sm text-white/60">{b.desc}</span>
                <span className="mt-4 text-sm font-semibold">{formatRupiah(b.pricePerMonth)} / bulan</span>
              </button>
            ))}
          </div>
        )}

        {step === 2 && type && (
          <div className="mx-auto max-w-md space-y-4">
            <button onClick={() => setStep(1)} className="flex items-center gap-1 text-sm text-white/60 hover:text-white">
              <ArrowLeft size={14} /> Ganti bot
            </button>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="font-semibold">{type.name}</p>
              <p className="text-sm text-white/60">
                Metode: {type.mode === "pairing" ? "Pairing code" : "Scan QR"}
              </p>
            </div>
            <div>
              <input
                className="input-apple"
                inputMode="tel"
                placeholder="Nomor WhatsApp bot (08xxxxxxxxxx)"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
              {touched && numErr && <p className="mt-1 text-xs text-red-400">{numErr}</p>}
            </div>
            <div>
              <p className="mb-2 text-sm text-white/70">Masa aktif</p>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMonths(m)}
                    className={`rounded-xl border py-2.5 text-sm font-semibold transition-all active:scale-95 ${
                      months === m ? "border-apple-blue bg-apple-blue/20" : "border-white/15 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    {m} bulan
                  </button>
                ))}
              </div>
            </div>
            <button onClick={startPairing} className="btn-primary w-full !py-3">
              Mulai Koneksi · {formatRupiah(type.pricePerMonth * months)}
            </button>
            <p className="text-center text-xs text-white/40">Simulasi demo — tidak ada koneksi WhatsApp sungguhan.</p>
          </div>
        )}

        {step === 3 && type && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col items-center justify-center rounded-2xl bg-black/40 p-6 text-center">
              {type.mode === "pairing" ? (
                <>
                  <Smartphone className="mb-3 text-apple-blue" />
                  <p className="text-sm text-white/60">Masukkan kode ini di WhatsApp</p>
                  <p className="mt-2 font-mono text-3xl font-bold tracking-widest">
                    {lines.length >= 5 ? code : "••••-••••"}
                  </p>
                </>
              ) : lines.length >= 5 ? (
                <>
                  <FakeQR seed={code + number} />
                  <p className="mt-3 text-sm text-white/60">Scan dari Perangkat Tertaut</p>
                </>
              ) : (
                <>
                  <QrCode className="mb-3 text-white/40" />
                  <p className="text-sm text-white/60">Menyiapkan QR...</p>
                </>
              )}
              <div className="mt-4 flex items-center gap-2 text-sm">
                {connected ? (
                  <><CheckCircle2 size={16} className="text-green-400" /> Terhubung</>
                ) : (
                  <><Loader2 size={16} className="animate-spin" /> Menunggu...</>
                )}
              </div>
            </div>

            <div
              ref={termRef}
              className="h-64 overflow-y-auto rounded-2xl bg-black/60 p-4 font-mono text-xs leading-relaxed text-green-300"
            >
              {lines.map((l, i) => (
                <div key={i}>{l}</div>
              ))}
              {running && <span className="animate-pulse">▍</span>}
            </div>

            {connected && (
              <div className="md:col-span-2">
                <button
                  onClick={() => {
                    reset();
                    setTimeout(() => document.getElementById("akun")?.scrollIntoView({ behavior: "smooth" }), 100);
                  }}
                  className="btn-primary w-full !py-3"
                >
                  Buka Dashboard Bot
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
