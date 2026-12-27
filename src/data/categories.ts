import type { Category } from "@/types/category";

export const categories: Category[] = [
  {
    number: "01",
    slug: "joki-office",
    name: "Joki & Office",
    cardDescription:
      "Bantuan dokumen perkantoran, presentasi rapi, dan pengolahan spreadsheet.",
    heroDescription:
      "Solusi untuk membantu kebutuhan dokumen, presentasi, dan pengolahan data perkantoran.",
    icon: "description",
    bgClass: "bg-cat-office",
    hoverBgClass: "hover:bg-cat-office",
    tags: ["Microsoft Word", "PowerPoint", "Excel", "PDF"],
    includesTitle: "Apa yang Termasuk?",
    includes: [
      "File hasil akhir siap pakai (.docx, .pptx, .xlsx, atau .pdf).",
      "Konsultasi struktur dan revisi ringan sesuai kesepakatan awal.",
      "Kerahasiaan dokumen terjamin.",
    ],
    ethics:
      "Untuk kebutuhan akademik, AYSIE membatasi layanan pada dukungan yang etis seperti **formatting, proofreading, desain presentasi, dan pengolahan data**. Kami tidak melayani pengerjaan ujian atau tugas yang wajib dikerjakan secara mandiri oleh pelanggan.",
    faqs: [
      {
        question: "Apakah materi tulisan harus sudah siap dari saya?",
        answer:
          "Ya, untuk layanan formatting, makalah, dan PowerPoint, materi inti atau draf berasal dari kamu agar isinya tetap akurat sesuai kebutuhanmu.",
      },
      {
        question: "Bagaimana jika butuh pengerjaan lebih cepat?",
        answer:
          "Silakan konsultasikan tenggat waktumu lewat WhatsApp. Jika jadwal kami memungkinkan, kami akan bantu prioritaskan dengan estimasi yang disepakati di awal.",
      },
    ],
  },
  {
    number: "02",
    slug: "jasa-kreatif",
    name: "Jasa Kreatif",
    cardDescription:
      "Editing materi video dan audio agar kontenmu tampil lebih menarik dan siap tayang.",
    heroDescription:
      "Ubah materi dan ide menjadi konten visual yang lebih menarik dan komunikatif.",
    icon: "movie_edit",
    bgClass: "bg-cat-kreatif",
    hoverBgClass: "hover:bg-cat-kreatif",
    tags: ["Editing Video", "Reels & TikTok", "Subtitle", "Audio"],
    includesTitle: "Cakupan Layanan",
    includes: [
      "Fokus pada layanan **editing & pasca-produksi** (bukan syuting/produksi lapangan).",
      "Hasil akhir dalam format MP4/MOV/MP3 siap unggah.",
      "Revisi ringan hingga 2 kali sesuai catatan awal.",
    ],
    faqs: [
      {
        question: "Bagaimana cara mengirim bahan video mentah?",
        answer:
          "Kamu bisa mengunggah rekaman ke Google Drive atau tautan cloud lainnya lalu membagikan aksesnya saat konsultasi di WhatsApp.",
      },
      {
        question: "Apakah harga dihitung per menit atau per proyek?",
        answer:
          "Tergantung durasi dan kompleksitas editing. Untuk video berdurasi panjang atau kebutuhan khusus, estimasi harga akan dijelaskan sebelum pengerjaan dimulai.",
      },
    ],
  },
  {
    number: "03",
    slug: "pembuatan-website",
    name: "Pembuatan Website",
    cardDescription:
      "Website responsif untuk portofolio pribadi, UMKM, hingga organisasi.",
    heroDescription:
      "Wujudkan kehadiran digital yang profesional untuk kebutuhan personal, bisnis, dan organisasi.",
    icon: "web",
    bgClass: "bg-cat-website",
    hoverBgClass: "hover:bg-cat-website",
    tags: ["Portofolio", "Landing Page", "Website Bisnis", "Katalog"],
    includesTitle: "Apa yang Termasuk?",
    includes: [
      "Desain responsif (Desktop, Tablet, dan Mobile).",
      "Integrasi tombol WhatsApp & formulir kontak.",
      "Panduan pengelolaan dasar setelah website selesai.",
    ],
    faqs: [
      {
        question: "Apakah harga sudah termasuk domain dan hosting?",
        answer:
          "Biaya domain dan hosting bersifat terpisah sesuai pilihan penyedia. Kami siap membantu merekomendasikan opsi yang paling hemat dan sesuai kebutuhan.",
      },
    ],
  },
  {
    number: "04",
    slug: "solusi-digital",
    name: "Solusi Digital",
    cardDescription:
      "Sederhanakan alur kerja dan pendaftaran dengan formulir serta otomatisasi ringan.",
    heroDescription:
      "Buat pekerjaan dan proses administrasi menjadi lebih praktis dengan solusi digital sederhana.",
    icon: "auto_awesome",
    bgClass: "bg-cat-digital",
    hoverBgClass: "hover:bg-cat-digital",
    tags: ["Google Forms", "Google Sheets", "Otomatisasi"],
    includesTitle: "Apa yang Termasuk?",
    includes: [
      "Akses penuh ke akun Google milikmu sendiri.",
      "Panduan singkat cara menggunakan dan mengedit.",
      "Penyesuaian alur sesuai proses kerja timmu.",
    ],
    faqs: [
      {
        question: "Apakah sistem bisa dipindahkan ke akun Google saya?",
        answer:
          "Ya, seluruh file Google Form dan Google Sheets diserahkan dengan hak kepemilikan penuh ke akun Google milikmu.",
      },
    ],
  },
  {
    number: "05",
    slug: "data-administrasi",
    name: "Data & Administrasi",
    cardDescription:
      "Kelola data dan arsip dokumen agar terstruktur, akurat, dan mudah dicari.",
    heroDescription:
      "Bantu kelola informasi dan dokumen agar lebih rapi, terstruktur, dan mudah digunakan.",
    icon: "table_chart",
    bgClass: "bg-cat-data",
    hoverBgClass: "hover:bg-cat-data",
    tags: ["Input Data", "Rekap Data", "Digitalisasi"],
    includesTitle: "Apa yang Termasuk?",
    includes: [
      "Pengecekan ulang akurasi data sebelum dikirim.",
      "File hasil akhir dalam format .xlsx, .csv, .docx, atau .pdf.",
      "Kerahasiaan data dan dokumen dijaga ketat.",
    ],
    faqs: [
      {
        question:
          "Bagaimana perhitungan biaya untuk input data dalam jumlah besar?",
        answer:
          "Untuk data ratusan hingga ribuan baris, biaya disesuaikan berdasarkan jumlah baris/halaman setelah kamu mengirimkan sampel datanya saat konsultasi.",
      },
    ],
  },
  {
    number: "06",
    slug: "karier-personal",
    name: "Karier & Personal",
    cardDescription:
      "Persiapkan dokumen lamaran kerja, CV ATS-friendly, dan portofolio personal.",
    heroDescription:
      "Bantu persiapkan dokumen dan identitas profesional untuk kebutuhan pendidikan maupun karier.",
    icon: "badge",
    bgClass: "bg-cat-karier",
    hoverBgClass: "hover:bg-cat-karier",
    tags: ["CV & ATS", "Surat Lamaran", "Portofolio"],
    includesTitle: "Apa yang Termasuk?",
    includes: [
      "File PDF siap kirim serta file editable (.docx / Canva / Figma).",
      "Perapian poin pengalaman agar lebih jelas dan terukur.",
      "Revisi ringan sesuai masukanmu.",
    ],
    faqs: [
      {
        question: "Apakah saya bisa mengirim CV lama untuk dirapikan?",
        answer:
          "Bisa! Kamu cukup kirimkan CV lama atau daftar pengalamanmu dalam bentuk teks, nanti kami bantu tata ulang menjadi format ATS-friendly atau desain modern.",
      },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
