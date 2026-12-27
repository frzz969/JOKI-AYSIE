import type { HomePopularService, Service } from "@/types/service";
import type { CategorySlug } from "@/types/category";

/**
 * All 37 services, transcribed from the Stitch export.
 * Every nominal is a demo price ("Harga Contoh") and must stay labelled as such.
 */
export const services: Service[] = [
  // 01. Joki & Office
  {
    id: "format-dokumen-word",
    category: "joki-office",
    name: "Format Dokumen Word",
    description:
      "Perapian margin, daftar isi otomatis, penomoran halaman romawi/angka, dan kerapian paragraf.",
    listDescription:
      "Perapian margin, daftar isi otomatis, penomoran halaman, dan layout siap cetak.",
    priceLabel: "Rp15.000",
    priceKind: "tetap",
    estimate: "1–2 hari",
  },
  {
    id: "rapikan-makalah-laporan",
    category: "joki-office",
    name: "Rapikan Makalah & Laporan",
    description:
      "Penyesuaian format penulisan, daftar pustaka, tabel, dan tata letak sesuai pedoman institusi.",
    listDescription:
      "Penyesuaian gaya penulisan, sitasi, spasi, dan struktur bab sesuai panduan.",
    priceLabel: "Rp20.000",
    priceKind: "tetap",
    estimate: "1–2 hari",
  },
  {
    id: "desain-powerpoint",
    category: "joki-office",
    name: "Desain PowerPoint",
    description:
      "Desain slide bersih dengan poin ringkas, ikon pendukung, dan tata letak visual yang rapi.",
    listDescription:
      "Slide presentasi visual rapi, informatif, dan konsisten.",
    priceLabel: "Rp5.000/slide",
    priceKind: "tetap",
    estimate: "1–3 hari",
    popular: true,
  },
  {
    id: "pengolahan-excel",
    category: "joki-office",
    name: "Pengolahan Excel",
    description:
      "Pembuatan rumus (SUMIF, VLOOKUP, IF), pembersihan tabel, dan format cetak rapi.",
    listDescription:
      "Rumus dasar hingga menengah, rapikan tabel, dan filter data.",
    priceLabel: "Mulai Rp20.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },
  {
    id: "edit-konversi-pdf",
    category: "joki-office",
    name: "Edit dan Konversi PDF",
    description:
      "Gabung file PDF, pisah halaman, kompres ukuran file, atau konversi ke Word/Excel.",
    listDescription:
      "Gabung, pisah, kompres, dan konversi PDF ke Word/Excel dengan rapi.",
    priceLabel: "Mulai Rp5.000",
    priceKind: "mulai",
    estimate: "Hari yang sama",
  },
  {
    id: "pembuatan-tabel-grafik",
    category: "joki-office",
    name: "Pembuatan Tabel & Grafik",
    description:
      "Mengubah angka mentah menjadi tabel dan grafik yang mudah dibaca untuk laporan.",
    listDescription:
      "Visualisasi data menjadi grafik dan tabel bersih untuk laporan.",
    priceLabel: "Rp15.000",
    priceKind: "tetap",
    estimate: "1 hari",
  },
  {
    id: "pembuatan-cv",
    category: "joki-office",
    name: "Pembuatan CV",
    description:
      "Penyusunan CV rapi dalam format Word atau PDF siap kirim.",
    listDescription:
      "Penyusunan CV rapi dalam format Word atau PDF siap kirim.",
    priceLabel: "Mulai Rp25.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },

  // 02. Jasa Kreatif
  {
    id: "editing-video-pendek",
    category: "jasa-kreatif",
    name: "Editing Video Pendek",
    description:
      "Pemotongan klip, alur transisi bersih, dan penyesuaian warna ringan dari rekaman mentah.",
    listDescription:
      "Pemotongan klip, koreksi warna ringan, dan alur video rapi.",
    priceLabel: "Mulai Rp25.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },
  {
    id: "editing-reels-tiktok",
    category: "jasa-kreatif",
    name: "Editing Reels / TikTok",
    description:
      "Format vertikal 9:16, pacing cepat, musik latar, dan teks penekanan agar menarik ditonton.",
    listDescription:
      "Video vertikal dinamis dengan hook visual, transisi, dan musik.",
    priceLabel: "Mulai Rp25.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
    popular: true,
  },
  {
    id: "penambahan-subtitle",
    category: "jasa-kreatif",
    name: "Penambahan Subtitle",
    description:
      "Subtitle rapi, tepat waktu dengan ucapan, dan gaya teks yang mudah dibaca di layar ponsel.",
    listDescription:
      "Subtitle akurat, sinkron dengan suara, dan mudah dibaca.",
    priceLabel: "Mulai Rp10.000",
    priceKind: "mulai",
    estimate: "1 hari",
  },
  {
    id: "editing-audio",
    category: "jasa-kreatif",
    name: "Editing Audio",
    description:
      "Pengurangan noise ringan, pemotongan jeda hening, dan penyetaraan volume suara.",
    listDescription:
      "Pembersihan noise ringan, pemotongan jeda, dan balancing volume.",
    priceLabel: "Mulai Rp15.000",
    priceKind: "mulai",
    estimate: "1 hari",
  },
  {
    id: "video-promosi",
    category: "jasa-kreatif",
    name: "Video Promosi",
    description:
      "Merangkai klip produk, foto, dan teks penawaran menjadi video promosi siap unggah.",
    listDescription:
      "Video promosi produk/jasa dari bahan foto dan klip yang sudah ada.",
    priceLabel: "Mulai Rp50.000",
    priceKind: "mulai",
    estimate: "2–3 hari",
  },
  {
    id: "editing-video-presentasi",
    category: "jasa-kreatif",
    name: "Editing Video Presentasi",
    description:
      "Menggabungkan rekaman suara/kamera dengan slide presentasi agar tampil profesional.",
    listDescription:
      "Penggabungan rekaman layar, slide, dan suara agar enak ditonton.",
    priceLabel: "Mulai Rp30.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },

  // 03. Pembuatan Website
  {
    id: "website-portofolio",
    category: "pembuatan-website",
    name: "Website Portofolio",
    description:
      "Menampilkan profil, galeri karya, pengalaman, dan tombol kontak langsung.",
    listDescription:
      "Tampilkan karya, profil, dan kontak secara profesional dan responsif.",
    priceLabel: "Mulai Rp350.000",
    priceKind: "mulai",
    estimate: "4–7 hari",
  },
  {
    id: "landing-page",
    category: "pembuatan-website",
    name: "Landing Page",
    description:
      "Halaman tunggal fokus promosi produk, jasa, atau pendaftaran acara.",
    listDescription:
      "Satu halaman fokus untuk promosi produk, acara, atau jasa.",
    priceLabel: "Mulai Rp350.000",
    priceKind: "mulai",
    estimate: "3–5 hari",
    popular: true,
  },
  {
    id: "website-profil-bisnis",
    category: "pembuatan-website",
    name: "Website Profil Bisnis",
    description:
      "Website multi-halaman untuk UMKM dan perusahaan berkembang (Konsultasi untuk estimasi harga).",
    listDescription:
      "Website multi-halaman lengkap untuk UMKM dan bisnis berkembang.",
    priceLabel: "Mulai Rp650.000",
    priceKind: "konsultasi",
    estimate: "7–14 hari",
  },
  {
    id: "website-organisasi",
    category: "pembuatan-website",
    name: "Website Organisasi",
    description:
      "Pusat informasi program kerja, kegiatan, dan kontak komunitas atau organisasi.",
    listDescription:
      "Informasi profil, program kerja, dan kontak komunitas/organisasi.",
    priceLabel: "Mulai Rp500.000",
    priceKind: "konsultasi",
    estimate: "7–10 hari",
  },
  {
    id: "katalog-produk",
    category: "pembuatan-website",
    name: "Katalog Produk",
    description:
      "Etalase produk dengan kategori rapi dan tombol pemesanan langsung ke WhatsApp.",
    listDescription:
      "Etalase produk dengan kategori rapi dan tombol pesan WhatsApp.",
    priceLabel: "Mulai Rp400.000",
    priceKind: "mulai",
    estimate: "5–10 hari",
  },
  {
    id: "perbaikan-tampilan-website",
    category: "pembuatan-website",
    name: "Perbaikan Tampilan Website",
    description:
      "Perapian layout mobile yang berantakan, penyesuaian warna, atau pembaruan bagian tertentu.",
    listDescription:
      "Rapikan layout responsif, warna, atau elemen yang berantakan.",
    priceLabel: "Mulai Rp50.000",
    priceKind: "mulai",
    estimate: "1–3 hari",
  },

  // 04. Solusi Digital
  {
    id: "pembuatan-google-form",
    category: "solusi-digital",
    name: "Pembuatan Google Form",
    description:
      "Formulir kuesioner, survei, atau absensi dengan validasi jawaban dan alur bercabang.",
    listDescription:
      "Formulir survei, kuesioner, atau absensi dengan logika percabangan.",
    priceLabel: "Mulai Rp20.000",
    priceKind: "mulai",
    estimate: "1 hari",
  },
  {
    id: "google-sheets",
    category: "solusi-digital",
    name: "Google Sheets",
    description:
      "Template pencatatan keuangan sederhana, stok barang, atau jadwal tim berbasis cloud.",
    listDescription:
      "Template lembar kerja kolaboratif untuk pencatatan harian.",
    priceLabel: "Mulai Rp30.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },
  {
    id: "formulir-pendaftaran",
    category: "solusi-digital",
    name: "Formulir Pendaftaran",
    description:
      "Alur registrasi acara, lomba, atau keanggotaan lengkap dengan upload berkas.",
    listDescription:
      "Sistem pendaftaran acara atau anggota lengkap dengan konfirmasi.",
    priceLabel: "Mulai Rp35.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },
  {
    id: "rekap-otomatis",
    category: "solusi-digital",
    name: "Rekap Otomatis",
    description:
      "Menghubungkan data formulir ke tabel ringkasan otomatis agar hasil langsung terbaca.",
    listDescription:
      "Hubungkan form ke sheet ringkasan agar hasil langsung terbaca.",
    priceLabel: "Mulai Rp50.000",
    priceKind: "mulai",
    estimate: "2–3 hari",
  },
  {
    id: "otomatisasi-spreadsheet",
    category: "solusi-digital",
    name: "Otomatisasi Spreadsheet",
    description:
      "Rumus dinamis dan skrip ringan untuk memangkas pekerjaan administrasi berulang.",
    listDescription:
      "Formula dinamis dan skrip ringan untuk mengurangi kerja manual.",
    priceLabel: "Mulai Rp75.000",
    priceKind: "konsultasi",
    estimate: "2–4 hari",
    popular: true,
  },
  {
    id: "sistem-administrasi-sederhana",
    category: "solusi-digital",
    name: "Sistem Administrasi Sederhana",
    description:
      "Paket terpadu form + sheet + ringkasan (Konsultasi untuk estimasi harga).",
    listDescription:
      "Alur pencatatan stok, kas, atau arsip terpadu berbasis cloud.",
    priceLabel: "Mulai Rp100.000",
    priceKind: "konsultasi",
    estimate: "3–5 hari",
  },

  // 05. Data & Administrasi
  {
    id: "input-data",
    category: "data-administrasi",
    name: "Input Data",
    description:
      "Pemindahan data dari dokumen cetak, gambar, atau PDF ke Excel/Google Sheets secara teliti.",
    listDescription:
      "Pemindahan data dari dokumen fisik/PDF ke tabel digital secara teliti.",
    priceLabel: "Mulai Rp10.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },
  {
    id: "rekap-data",
    category: "data-administrasi",
    name: "Rekap Data",
    description:
      "Penggabungan dan peringkasan data dari beberapa berkas terpisah menjadi satu tabel utama.",
    listDescription:
      "Penggabungan dan ringkasan data dari berbagai sumber file.",
    priceLabel: "Mulai Rp20.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },
  {
    id: "pengolahan-spreadsheet",
    category: "data-administrasi",
    name: "Pengolahan Spreadsheet",
    description:
      "Pembersihan data ganda, penyeragaman penulisan tanggal/angka, dan sorting data.",
    listDescription:
      "Pembersihan duplikat, penyeragaman format, dan perhitungan dasar.",
    priceLabel: "Mulai Rp25.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },
  {
    id: "digitalisasi-dokumen",
    category: "data-administrasi",
    name: "Digitalisasi Dokumen",
    description:
      "Pengetikan ulang arsip fisik atau hasil scan menjadi dokumen digital yang bisa diedit.",
    listDescription:
      "Mengetik ulang atau mengubah arsip cetak menjadi file editable.",
    priceLabel: "Mulai Rp15.000",
    priceKind: "mulai",
    estimate: "1–3 hari",
  },
  {
    id: "penataan-data",
    category: "data-administrasi",
    name: "Penataan Data",
    description:
      "Klasifikasi berkas, penamaan file yang konsisten, dan struktur folder yang rapi.",
    listDescription:
      "Klasifikasi, penamaan folder, dan struktur tabel agar mudah dicari.",
    priceLabel: "Mulai Rp20.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },
  {
    id: "konversi-penyusunan-dokumen",
    category: "data-administrasi",
    name: "Konversi & Penyusunan Dokumen",
    description:
      "Menyatukan berbagai file lampiran menjadi satu paket dokumen terurut dan siap kirim.",
    listDescription:
      "Menyatukan banyak berkas menjadi satu paket dokumen rapi.",
    priceLabel: "Mulai Rp15.000",
    priceKind: "mulai",
    estimate: "1 hari",
  },

  // 06. Karier & Personal
  {
    id: "desain-cv",
    category: "karier-personal",
    name: "Desain CV",
    description:
      "Desain CV visual modern yang bersih untuk kebutuhan kreatif, magang, atau beasiswa.",
    listDescription:
      "CV visual modern yang menonjolkan profil dan pengalamanmu.",
    priceLabel: "Mulai Rp25.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
  },
  {
    id: "cv-ats-friendly",
    category: "karier-personal",
    name: "CV ATS-Friendly",
    description:
      "Struktur CV berbasis teks rapi yang mudah dibaca sistem pelacakan pelamar (ATS).",
    listDescription:
      "Struktur bersih yang ramah sistem pelacakan pelamar (ATS).",
    priceLabel: "Mulai Rp35.000",
    priceKind: "mulai",
    estimate: "1–2 hari",
    popular: true,
  },
  {
    id: "surat-lamaran-kerja",
    category: "karier-personal",
    name: "Surat Lamaran Kerja",
    description:
      "Penulisan surat lamaran formal berbahasa Indonesia atau Inggris sesuai posisi tujuan.",
    listDescription:
      "Penulisan surat lamaran formal yang jelas dan persuasif.",
    priceLabel: "Mulai Rp15.000",
    priceKind: "mulai",
    estimate: "1 hari",
  },
  {
    id: "portofolio-digital",
    category: "karier-personal",
    name: "Portofolio Digital",
    description:
      "Dokumen portofolio PDF interaktif atau halaman web ringkas (Konsultasi untuk estimasi harga).",
    listDescription:
      "Dokumen PDF atau halaman web ringkas untuk memamerkan karya.",
    priceLabel: "Mulai Rp100.000",
    priceKind: "konsultasi",
    estimate: "3–5 hari",
  },
  {
    id: "format-dokumen-lamaran",
    category: "karier-personal",
    name: "Format Dokumen Lamaran",
    description:
      "Penggabungan CV, ijazah, transkrip, dan sertifikat ke satu PDF sesuai batas ukuran portal.",
    listDescription:
      "Penggabungan ijazah, transkrip, dan CV ke satu PDF sesuai batas ukuran.",
    priceLabel: "Mulai Rp15.000",
    priceKind: "mulai",
    estimate: "Hari yang sama",
  },
  {
    id: "personal-branding-sederhana",
    category: "karier-personal",
    name: "Personal Branding Sederhana",
    description:
      "Penyelarasan bio, ringkasan profil LinkedIn, dan tampilan tautan personal.",
    listDescription:
      "Penyelarasan bio, ringkasan profil, dan tampilan tautan personal.",
    priceLabel: "Mulai Rp50.000",
    priceKind: "mulai",
    estimate: "2–3 hari",
  },
];

export function getServicesByCategory(slug: CategorySlug): Service[] {
  return services.filter((service) => service.category === slug);
}

/** "Layanan Populer" cards on the home page. */
export const homePopularServices: HomePopularService[] = [
  {
    id: "desain-powerpoint",
    name: "Desain PowerPoint",
    categoryLabel: "Joki & Office",
    categorySlug: "joki-office",
    description:
      "Slide presentasi bersih, visual tertata, dan mudah dibaca untuk tugas maupun bisnis.",
    priceLabel: "Rp5.000/slide",
    popular: true,
  },
  {
    id: "editing-reels-tiktok",
    name: "Editing Reels / TikTok",
    categoryLabel: "Jasa Kreatif",
    categorySlug: "jasa-kreatif",
    description:
      "Potong klip, sinkronisasi musik, transisi halus, dan teks dinamis untuk konten vertikal.",
    priceLabel: "Mulai Rp25.000",
    popular: true,
  },
  {
    id: "cv-ats-friendly",
    name: "CV ATS-Friendly",
    categoryLabel: "Karier & Personal",
    categorySlug: "karier-personal",
    description:
      "Penyusunan ulang CV dengan struktur terbaca sistem ATS dan tetap nyaman dilihat HR.",
    priceLabel: "Mulai Rp35.000",
    popular: true,
  },
  {
    id: "landing-page",
    name: "Landing Page",
    categoryLabel: "Pembuatan Website",
    categorySlug: "pembuatan-website",
    description:
      "Halaman web fokus konversi untuk promosi produk, event, atau jasa UMKM.",
    priceLabel: "Mulai Rp350.000",
  },
  {
    id: "otomatisasi-spreadsheet",
    name: "Otomatisasi Spreadsheet",
    categoryLabel: "Solusi Digital",
    categorySlug: "solusi-digital",
    description:
      "Rumus otomatis, validasi data, dan rekap laporan agar pekerjaan harian lebih cepat.",
    priceLabel: "Mulai Rp75.000",
  },
  {
    id: "rekap-data",
    name: "Rekap & Penataan Data",
    categoryLabel: "Data & Administrasi",
    categorySlug: "data-administrasi",
    description:
      "Merapikan data acak dari berbagai file menjadi tabel terstruktur siap pakai.",
    priceLabel: "Mulai Rp20.000",
  },
];
