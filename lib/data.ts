export type Tier = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  ram: string;
  cpu: string;
  disk: string;
  warranty: string;
  popular?: boolean;
  features: string[];
};

export const TIERS: Tier[] = [
  {
    id: "basic",
    name: "Tier Basic",
    tagline: "Awal yang sempurna.",
    price: 5000,
    ram: "1 GB",
    cpu: "50% CPU",
    disk: "2 GB SSD",
    warranty: "Garansi 7 hari",
    features: ["1 Server Panel", "Uptime 99%", "Support via tiket"],
  },
  {
    id: "pro",
    name: "Tier Pro",
    tagline: "Kencang untuk bot harian.",
    price: 12000,
    ram: "3 GB",
    cpu: "120% CPU",
    disk: "5 GB SSD",
    warranty: "Garansi 15 hari",
    popular: true,
    features: ["1 Server Panel", "Uptime 99.5%", "Auto-restart", "Support prioritas"],
  },
  {
    id: "vip",
    name: "Tier VIP",
    tagline: "Performa tinggi tanpa kompromi.",
    price: 25000,
    ram: "6 GB",
    cpu: "250% CPU",
    disk: "10 GB NVMe",
    warranty: "Garansi 30 hari",
    features: ["2 Server Panel", "Uptime 99.9%", "Auto-restart", "Backup harian", "Support prioritas"],
  },
  {
    id: "unlimited",
    name: "Tier Unlimited",
    tagline: "Tanpa batas. Sepenuhnya.",
    price: 49000,
    ram: "Unlimited",
    cpu: "Unlimited",
    disk: "Unlimited NVMe",
    warranty: "Garansi 60 hari",
    features: ["Server Panel tanpa batas", "Uptime 99.99%", "Backup harian", "Support 24/7", "Akses Root Console"],
  },
];

export type BotType = {
  id: string;
  name: string;
  desc: string;
  pricePerMonth: number;
  mode: "pairing" | "qr";
};

export const BOT_TYPES: BotType[] = [
  {
    id: "md-lite",
    name: "Bot MD Lite",
    desc: "Bot WhatsApp multi-device ringan dengan fitur dasar dan stiker.",
    pricePerMonth: 7000,
    mode: "pairing",
  },
  {
    id: "md-pro",
    name: "Bot MD Pro",
    desc: "Fitur lengkap: downloader, AI, game, dan manajemen grup.",
    pricePerMonth: 15000,
    mode: "pairing",
  },
  {
    id: "store-bot",
    name: "Bot Store Otomatis",
    desc: "Bot jualan dengan katalog, order otomatis, dan notifikasi pembayaran.",
    pricePerMonth: 25000,
    mode: "qr",
  },
];

export const PAYMENT_METHODS = [
  { id: "qris", name: "QRIS", desc: "Semua e-wallet & m-banking" },
  { id: "dana", name: "DANA", desc: "E-Wallet" },
  { id: "gopay", name: "GoPay", desc: "E-Wallet" },
  { id: "ovo", name: "OVO", desc: "E-Wallet" },
];

export const formatRupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

export const randomString = (len: number, chars = "abcdefghjkmnpqrstuvwxyz23456789") =>
  Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");

export const uid = () => randomString(10);
