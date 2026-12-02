"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Modal from "./Modal";
import { useApp } from "@/lib/store";

export default function AuthModal() {
  const { authOpen, closeAuth, authMode, register, login, showToast } = useApp();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authOpen) {
      setMode(authMode);
      setTouched(false);
      setError("");
    }
  }, [authOpen, authMode]);

  const errors = {
    name: mode === "register" && name.trim().length < 2 ? "Nama minimal 2 karakter." : "",
    email: !/^\S+@\S+\.\S+$/.test(email) ? "Format email tidak valid." : "",
    password: password.length < 6 ? "Kata sandi minimal 6 karakter." : "",
  };
  const valid = !errors.name && !errors.email && !errors.password;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    const res = mode === "login" ? login(email, password) : register(name, email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    showToast(mode === "login" ? "Berhasil masuk." : "Akun berhasil dibuat.");
    setPassword("");
    closeAuth();
  };

  return (
    <Modal
      open={authOpen}
      onClose={closeAuth}
      title={mode === "login" ? "Masuk dengan akun Anda" : "Buat akun baru"}
    >
      <form onSubmit={submit} className="space-y-3" noValidate>
        {mode === "register" && (
          <div>
            <input
              className="input-apple"
              placeholder="Nama lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
            {touched && errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
          </div>
        )}
        <div>
          <input
            className="input-apple"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          {touched && errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>
        <div>
          <div className="relative">
            <input
              className="input-apple pr-11"
              type={show ? "text" : "password"}
              placeholder="Kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label="Tampilkan kata sandi"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {touched && errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
        </div>

        {error && (
          <p className="rounded-xl bg-red-500/15 px-3 py-2 text-sm text-red-300">{error}</p>
        )}

        <button type="submit" className="btn-primary w-full !py-3">
          {mode === "login" ? "Masuk" : "Daftar"}
        </button>

        <p className="pt-1 text-center text-sm text-white/60">
          {mode === "login" ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
              setTouched(false);
            }}
            className="font-semibold text-apple-blue hover:underline"
          >
            {mode === "login" ? "Daftar" : "Masuk"}
          </button>
        </p>
      </form>
    </Modal>
  );
}
