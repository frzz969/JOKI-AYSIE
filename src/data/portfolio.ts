import type {
  PortfolioFilter,
  PortfolioPreviewItem,
  PortfolioProject,
} from "@/types/portfolio";

export const portfolioFilters: { value: "all" | PortfolioFilter; label: string; bgClass: string }[] = [
  { value: "all", label: "Semua", bgClass: "bg-ink text-surface" },
  { value: "website", label: "Website", bgClass: "bg-cat-website text-on-surface" },
  { value: "office", label: "Dokumen & PPT", bgClass: "bg-cat-office text-on-surface" },
  { value: "kreatif", label: "Video & Kreatif", bgClass: "bg-cat-kreatif text-on-surface" },
  { value: "digital", label: "Solusi Digital", bgClass: "bg-cat-digital text-on-surface" },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "website-katalog-umkm",
    filter: "website",
    categoryLabel: "Pembuatan Website",
    status: "Contoh Konsep",
    title: "Website Katalog Produk UMKM Kuliner & Kriya",
    description:
      "Etalase produk responsif di laptop dan smartphone dengan filter kategori serta tombol pesan langsung ke WhatsApp.",
    modalTitle: "Website Katalog Produk UMKM",
    modalDescription:
      "Dirancang untuk membantu pelaku UMKM menampilkan daftar produk, varian harga, dan alur pemesanan cepat melalui WhatsApp tanpa sistem keranjang yang rumit.",
    span: 7,
    mockup: "website",
  },
  {
    id: "deck-presentasi-pitch",
    filter: "office",
    categoryLabel: "Joki & Office",
    status: "Contoh Konsep",
    title: "Deck Presentasi Pitch & Laporan Tahunan",
    description:
      "Penataan ulang 20+ slide materi menjadi presentasi editorial yang bersih dan mudah dipindai audiens.",
    modalTitle: "Deck Presentasi Pitch & Laporan",
    modalDescription:
      "Mengubah dokumen teks padat menjadi 20+ slide PowerPoint terstruktur dengan grafik ringkas, ikon konsisten, dan hierarki tipografi yang jelas.",
    span: 5,
    mockup: "office",
  },
  {
    id: "editing-reels-edukasi",
    filter: "kreatif",
    categoryLabel: "Jasa Kreatif",
    status: "Contoh Konsep",
    title: "Editing Reels Edukasi & Promosi Singkat",
    description:
      "Pemotongan ritme cepat, subtitle dinamis yang kontras, dan penyesuaian audio untuk media sosial.",
    modalTitle: "Editing Reels Edukasi & Promosi",
    modalDescription:
      "Contoh hasil editing video vertikal 30–60 detik dari materi mentah pelanggan, dilengkapi subtitle bersih dan transisi yang tidak mengganggu keterbacaan.",
    span: 5,
    mockup: "kreatif",
  },
  {
    id: "sistem-pendaftaran-event",
    filter: "digital",
    categoryLabel: "Solusi Digital",
    status: "Contoh Konsep",
    title: "Sistem Pendaftaran Event & Rekap Otomatis",
    description:
      "Integrasi Google Form dengan Google Sheets yang otomatis mengelompokkan peserta, status pembayaran, dan ringkasan angka.",
    modalTitle: "Sistem Pendaftaran Event & Rekap Otomatis",
    modalDescription:
      "Memudahkan panitia acara atau komunitas mengelola ratusan pendaftar tanpa rekap manual satu per satu.",
    span: 7,
    mockup: "digital",
  },
];

/** "Portofolio Pilihan" cards on the home page. */
export const portfolioPreview: PortfolioPreviewItem[] = [
  {
    title: "Deck Presentasi Bisnis & Laporan Rapi",
    categoryLabel: "Joki & Office",
    mockup: "office",
  },
  {
    title: "Landing Page Katalog UMKM Lokal",
    categoryLabel: "Website",
    mockup: "website",
  },
  {
    title: "Video Reels & Subtitle Dinamis",
    categoryLabel: "Jasa Kreatif",
    mockup: "kreatif",
  },
  {
    title: "Formulir Pendaftaran & Rekap Sheets",
    categoryLabel: "Solusi Digital",
    mockup: "digital",
  },
];
