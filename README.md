# Zam Store

Toko Panel Produk Tier + fitur "Jadi Bot" otomatis — Next.js 14 (App Router), Tailwind CSS, Lucide Icons.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
```

## Video latar

Letakkan file video Anda di `public/video-zam.mp4`. Tanpa file itu, latar tampil hitam (halaman tetap berfungsi).

## Deploy ke Vercel

Push ke GitHub lalu import repo di Vercel (framework terdeteksi otomatis), atau jalankan `npx vercel`.

## Catatan

Ini versi **demo**: login, pesanan, pembayaran, dan pairing bot disimulasikan di browser
(localStorage). Untuk produksi, ganti `lib/store.tsx` dengan backend sungguhan
(database + auth, payment gateway, API Pterodactyl, dan library WhatsApp untuk pairing).
