# ALIGHT MOTION PREMIUM by xchilmii importantes (v3.0 - Nexa API Ready)

Project ini sudah terhubung langsung dengan **Nexa API** (`https://api.nexadev.my.id`) menggunakan API Key bawaan sehingga **siap langsung dijalankan tanpa perlu setting ulang** di Vercel, Termux, maupun Panel.

## Endpoint Terintegrasi
1. **Kirim Magic Link:** `GET https://api.nexadev.my.id/am/send/?key=jagoan123&email=...`
2. **Verifikasi Akun:** `GET https://api.nexadev.my.id/am/verif/?key=jagoan123&email=...&link=...`

## Cara Deploy ke Vercel
1. Upload / push isi folder ZIP ini ke GitHub atau jalankan `npx vercel --prod`.
2. Langsung online 24 jam tanpa perlu mengisi Environment Variables lagi.

## Cara Jalankan di Termux / Panel (24 Jam)
```bash
npm install
npm install -g pm2
pm2 start server.js --name "am-premium"
pm2 save
```
