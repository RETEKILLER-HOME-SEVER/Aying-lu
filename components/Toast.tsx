"use client";

import { useApp } from "@/lib/store";

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 animate-fade-up rounded-full border border-white/20 bg-neutral-900/90 px-5 py-3 text-sm font-medium shadow-xl backdrop-blur-xl">
      {toast}
    </div>
  );
}
