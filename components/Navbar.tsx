"use client";

import { Menu, Zap, User as UserIcon } from "lucide-react";
import { useApp } from "@/lib/store";

export default function Navbar() {
  const { user, openAuth, setDrawerOpen } = useApp();

  return (
    <header className="sticky top-4 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-5xl">
      <nav className="glass flex items-center justify-between rounded-full px-3 py-2 pl-5">
        <a href="#top" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-apple-blue">
            <Zap size={14} fill="white" />
          </span>
          <span>Zam Store</span>
        </a>

        <div className="flex items-center gap-2">
          {user ? (
            <button
              onClick={() => {
                const el = document.getElementById("akun");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-secondary !px-4 !py-2"
            >
              <UserIcon size={15} />
              <span className="max-w-[90px] truncate">{user.name.split(" ")[0]}</span>
            </button>
          ) : (
            <button onClick={() => openAuth("login")} className="btn-primary !py-2">
              Login
            </button>
          )}
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Buka menu"
            className="rounded-full border border-white/20 bg-white/10 p-2.5 transition-all duration-200 hover:bg-white/20 active:scale-95"
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>
    </header>
  );
}
