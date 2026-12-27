# AYSIE Joki & Solutions

Website AYSIE Joki & Solutions: multi-page service catalog dan brand site untuk kebutuhan UMKM, akademik, dan karier. Gaya: Friendly Neo-Brutalism x Playful Editorial x Modern Digital Studio.

## Teknologi

- Next.js 16 (App Router, cacheComponents, partialPrefetching)
- React 19 + TypeScript
- Tailwind CSS 4 (via @tailwindcss/turbopack)
- Tanpa backend; semua data statis di `src/data`

## Skrip

- `npm run dev`: jalankan server pengembangan di http://localhost:3000
- `npm run build`: build produksi
- `npm run lint`: jalankan ESLint

## Struktur singkat

- `src/app`: halaman (beranda, katalog, kategori, portofolio, tentang, kontak, 404)
- `src/components`: layout (navbar, footer, announcement), section beranda, katalog, portofolio, kontak, modal pesanan, ilustrasi, UI
- `src/data`: kategori, layanan (37), portofolio
- `src/lib`: pesan WhatsApp dan pemetaan path ilustrasi layanan
- `public/images/services`: 37 ilustrasi SVG, satu per layanan, di `public/images/services/<kategori>/<id>.svg`

## Aturan desain

- Palet tetap: hitam `#000000`, ungu `#7D39EB`, lime `#C6FF33`, putih `#FFFFFF`, plus pastel per kategori.
- Semua salinan pengguna dalam bahasa Indonesia.
- Harga selalu ditulis sebagai "Harga Contoh" atau "Harga Sementara"; tidak ada angka atau testimoni tiruan.
- Animasi 150-300 ms, natural easing, menghormati `prefers-reduced-motion`.
