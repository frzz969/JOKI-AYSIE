import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenalan dengan AYSIE: visi, misi, nilai utama, dan cara AYSIE bekerja melayani kebutuhan dokumen, kreatif, digital, dan administrasi.",
};

const values = [
  {
    number: "01",
    title: "Ramah & Terbuka",
    description:
      "Tidak kaku dan selalu terbuka untuk diskusi sebelum kamu memutuskan memesan.",
  },
  {
    number: "02",
    title: "Praktis & Rapi",
    description:
      "Fokus pada solusi nyata yang langsung bisa kamu gunakan tanpa ribet.",
  },
  {
    number: "03",
    title: "Etis & Bertanggung Jawab",
    description:
      "Untuk kebutuhan akademik, kami hanya melayani dukungan etis seperti formatting, proofreading, dan presentasi.",
  },
  {
    number: "04",
    title: "Transparan",
    description:
      "Rincian harga dan estimasi waktu disepakati bersama sebelum pengerjaan dimulai.",
  },
];

const missions = [
  "Menyediakan layanan lintas kategori dalam satu pintu yang rapi.",
  "Menjaga komunikasi yang ramah, jujur, dan transparan sejak awal.",
  "Memberikan hasil kerja yang rapi, etis, dan siap pakai.",
];

const serviceFields = [
  "Joki & Office",
  "Jasa Kreatif",
  "Pembuatan Website",
  "Solusi Digital",
  "Data & Administrasi",
  "Karier & Personal",
];

export default function TentangPage() {
  return (
    <>
      <SiteHeader
        mode="simple"
        active="tentang"
        cta={{
          kind: "link",
          label: "Pesan Jasa",
          href: "/kontak",
          primary: true,
        }}
      />
      <main className="flex-1">
        {/* Hero: editorial headline with a highlighter mark, brand card on the right. */}
        <section className="relative overflow-hidden border-b-2 border-ink bg-surface-subtle">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <span className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-primary-soft" />
            <span className="absolute left-[44%] top-8 hidden h-20 w-32 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] bg-[length:11px_11px] opacity-20 lg:block" />
            <span className="absolute bottom-10 right-[46%] hidden h-10 w-10 rotate-12 rounded-sm border-2 border-ink bg-accent lg:block" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-4">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 font-label text-label-sm text-on-surface-muted"
              >
                <Link href="/" className="hover:text-primary">
                  Beranda
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-on-surface" aria-current="page">
                  Tentang Kami
                </span>
              </nav>

              <p className="inline-flex items-center gap-2 font-label text-label-sm text-on-surface">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-7 rounded-full bg-primary"
                />
                TENTANG KAMI
              </p>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
                Kenalan dengan{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[-8px] bottom-0.5 h-4 -rotate-1 rounded-sm border-2 border-ink bg-accent"
                  />
                  <span className="relative">AYSIE</span>
                </span>
              </h1>

              <p className="font-body text-body-lg text-on-surface-muted max-w-prose">
                AYSIE hadir untuk membantu berbagai kebutuhan melalui layanan
                yang praktis, kreatif, dan fleksibel.
              </p>

              {/* Pastel category chips: a compact map of what AYSIE covers, straight from the catalog data. */}
              <ul className="flex flex-wrap gap-2 pt-2">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/layanan/${category.slug}`}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-ink px-3.5 py-1.5 font-label text-label-sm text-on-surface transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#000000] sm:min-h-9",
                        category.bgClass,
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-ink"
                      />
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brand identity card: violet field, tilted lime sheet behind, asterisk breaking the corner. */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-md">
                <span
                  aria-hidden="true"
                  className="absolute -left-4 -top-4 h-full w-full -rotate-3 rounded-lg border-2 border-ink bg-accent"
                />
                <div className="relative flex flex-col gap-3 rounded-lg border-2 border-ink bg-primary p-7 text-on-primary shadow-[7px_7px_0px_#000000]">
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    viewBox="0 0 100 100"
                    className="absolute -right-5 -top-5 h-16 w-16 rotate-12"
                  >
                    <path
                      d="M50 6v88M6 50h88M19 19l62 62M81 19L19 81"
                      stroke="#000000"
                      strokeWidth="14"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M50 14v72M14 50h72M23 23l54 54M77 23L23 77"
                      stroke="#C6FF33"
                      strokeWidth="7"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                  <span className="inline-flex self-start rounded-full border-2 border-ink bg-accent px-3 py-1 font-label text-label-sm text-on-accent">
                    Identitas Brand
                  </span>
                  <h2 className="font-headline text-headline-md text-on-primary">
                    Your Needs, Our Solutions.
                  </h2>
                  <p className="font-body text-body-md text-on-primary/90">
                    Layanan independen untuk pelajar, mahasiswa, pekerja,
                    pemilik UMKM, organisasi, dan masyarakat umum.
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-flex items-center gap-2 border-t border-on-primary/30 pt-4 font-label text-label-sm text-on-primary"
                  >
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    AYSIE JOKI &amp; SOLUTIONS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visi & Misi: typography-led vision on the left, tinted mission card on the right. */}
        <section className="border-b-2 border-ink bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="flex flex-col gap-4 lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-label text-label-md text-primary">
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-on-primary"
                >
                  <Icon name="visibility" className="text-body-sm" />
                </span>
                VISI
              </span>
              <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface max-w-2xl">
                Menjadi partner solusi digital &amp; administrasi yang paling
                mudah dijangkau.
              </h2>
              <p className="font-body text-body-lg text-on-surface-muted max-w-xl">
                Membantu setiap orang menyelesaikan pekerjaan teknis, kreatif,
                dan dokumen tanpa hambatan alur yang rumit.
              </p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <div className="rounded-md border-2 border-ink bg-primary-soft p-6 shadow-[5px_5px_0px_#000000] sm:p-7">
                <span className="inline-flex items-center gap-2 font-label text-label-md text-on-primary-soft">
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-ink bg-surface text-primary"
                  >
                    <Icon name="flag" className="text-body-sm" />
                  </span>
                  MISI
                </span>
                <ul className="mt-4 flex flex-col gap-3 font-body text-body-md text-on-primary-soft">
                  {missions.map((mission) => (
                    <li key={mission} className="flex items-start gap-2.5">
                      <Icon
                        name="check_circle"
                        className="mt-0.5 shrink-0 text-title-md text-primary"
                      />
                      <span>{mission}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Nilai-nilai AYSIE: numbered editorial rows instead of a fourth card grid. */}
        <section className="border-b-2 border-ink bg-surface-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
            <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="font-label text-label-md text-primary">
                  NILAI UTAMA
                </span>
                <h2 className="mt-1 font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface">
                  Nilai-Nilai yang Kami Pegang
                </h2>
              </div>
              <p className="max-w-xs font-body text-body-md text-on-surface-muted md:text-right">
                Empat prinsip yang menemani setiap percakapan dan pesanan di
                AYSIE.
              </p>
            </Reveal>

            <div className="mt-8">
              {values.map((value, index) => (
                <Reveal
                  as="article"
                  key={value.number}
                  delay={Math.min(index * 70, 280)}
                  className="border-t-2 border-ink last:border-b-2"
                >
                  <div className="group grid grid-cols-1 gap-2 rounded-md px-2 py-6 transition-colors duration-200 hover:bg-surface sm:px-4 md:grid-cols-12 md:items-baseline md:gap-6 md:py-7">
                    <span className="font-display text-headline-xl-mobile md:text-headline-xl text-primary md:col-span-2">
                      {value.number}
                    </span>
                    <h3 className="font-headline text-headline-md text-on-surface md:col-span-4">
                      {value.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-muted md:col-span-5">
                      {value.description}
                    </p>
                    <span
                      aria-hidden="true"
                      className="hidden text-title-lg text-on-surface opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-1 group-hover:opacity-100 md:col-span-1 md:block md:justify-self-end"
                    >
                      <Icon name="arrow_forward" />
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Cara Kerja & Ketentuan: dark ink band so the closing message lands with weight. */}
        <section
          id="ketentuan"
          className="relative scroll-mt-24 overflow-hidden border-b-2 border-ink bg-ink text-surface"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <span className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-2 border-surface/15" />
            <span className="absolute right-24 top-12 hidden h-24 w-40 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] bg-[length:12px_12px] opacity-20 lg:block" />
            <span className="absolute -bottom-16 left-10 h-40 w-40 rotate-12 rounded-lg border-2 border-surface/10" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="flex flex-col gap-4 lg:col-span-7">
              <span className="font-label text-label-md text-accent">
                CARA AYSIE BEKERJA
              </span>
              <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-surface max-w-2xl">
                Konsultasi dulu, sepakat, lalu kami kerjakan.
              </h2>
              <p className="font-body text-body-lg text-surface/85 max-w-xl">
                Setiap berkas atau informasi yang kamu bagikan selama konsultasi
                dan pengerjaan dijaga kerahasiaannya dan hanya digunakan untuk
                menyelesaikan pesananmu.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/layanan"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded border-2 border-ink bg-primary px-5 py-3 font-body text-label-lg text-on-primary shadow-[4px_4px_0px_#C6FF33] transition-[translate,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#C6FF33] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  Lihat Semua Layanan
                  <Icon name="arrow_forward" className="text-title-md" />
                </Link>
                <Link
                  href="/kontak"
                  className="inline-flex min-h-12 items-center justify-center rounded border-2 border-surface px-5 py-3 font-body text-label-lg text-surface transition-[translate,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-surface hover:text-on-surface"
                >
                  Konsultasi Sekarang
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5">
              <div className="rounded-md border-2 border-ink bg-accent p-6 text-on-accent shadow-[6px_6px_0px_#7D39EB] sm:p-7">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 -rotate-3 items-center justify-center rounded-md border-2 border-ink bg-surface text-on-surface"
                  >
                    <Icon name="category" className="text-title-lg" />
                  </span>
                  <h3 className="font-headline text-title-lg text-on-accent">
                    Enam Bidang Layanan Tersedia
                  </h3>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 font-body text-body-md text-on-accent sm:grid-cols-2">
                  {serviceFields.map((field, index) => (
                    <li key={field} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-on-accent font-label text-[10px] leading-none text-accent"
                      >
                        0{index + 1}
                      </span>
                      {field}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer
        variant="simple"
        note="© 2026 AYSIE Joki & Solutions. Your Needs, Our Solutions."
      />
    </>
  );
}
