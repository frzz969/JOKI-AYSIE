import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Icon } from "@/components/ui/Icon";

const quickLinks = [
  { href: "/portofolio", label: "Portofolio" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/kontak", label: "Kontak" },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader
        mode="simple"
        cta={{
          kind: "link",
          label: "Pesan Jasa",
          href: "/kontak",
          primary: true,
        }}
      />
      <main className="flex-1 overflow-hidden bg-surface-subtle">
        <section className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <span className="absolute -left-24 top-8 h-64 w-64 rounded-full bg-primary-soft" />
            <span className="absolute right-[10%] top-8 hidden h-12 w-12 rotate-12 rounded-md border-2 border-ink bg-primary md:block" />
            <span className="absolute bottom-6 right-[28%] hidden h-24 w-36 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] bg-[length:11px_11px] opacity-20 lg:block" />
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 100 100"
              className="absolute -bottom-10 right-8 h-28 w-28 rotate-12 sm:h-36 sm:w-36"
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
          </div>

          {/* Oversized 404: the zero doubles as a compass to say "this address does not exist". */}
          <div className="relative lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-label text-label-sm text-on-surface">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-sm bg-primary"
              />
              KODE KESALAHAN 404
            </p>
            <div
              aria-hidden="true"
              className="mt-4 flex items-center gap-1 font-display text-[112px] font-bold leading-none tracking-tighter text-on-surface sm:text-[152px] lg:justify-start"
            >
              <span>4</span>
              <span className="relative flex h-[0.8em] w-[0.8em] items-center justify-center rounded-full border-[0.04em] border-ink bg-accent shadow-[0.05em_0.05em_0px_#000000]">
                <Icon name="explore" className="text-[0.44em] text-on-accent" />
              </span>
              <span>4</span>
            </div>
          </div>

          <div className="relative flex flex-col items-start gap-4 lg:col-span-7">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface max-w-2xl">
              Halaman tidak ditemukan.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-xl">
              Alamat yang kamu buka mungkin salah ketik atau sudah dipindahkan.
              Kembali ke beranda atau jelajahi katalog layanan AYSIE.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded border-2 border-ink bg-primary px-6 py-3 font-body text-label-lg text-on-primary shadow-[3px_3px_0px_#000000] transition-[translate,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <Icon name="home" className="text-title-md" />
                Kembali ke Beranda
              </Link>
              <Link
                href="/layanan"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded border-2 border-ink bg-surface px-6 py-3 font-body text-label-lg text-on-surface transition-[translate,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                Lihat Semua Layanan
                <Icon name="arrow_forward" className="text-title-md" />
              </Link>
            </div>

            <div className="mt-3 flex w-full flex-wrap items-center gap-x-5 gap-y-1 border-t border-ink/10 pt-3">
              <span className="font-label text-label-sm text-on-surface-muted">
                ATAU LANGSUNG KE:
              </span>
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center gap-1 font-body text-label-lg text-on-surface underline decoration-ink/30 underline-offset-4 transition-colors duration-150 hover:text-primary hover:decoration-primary"
                >
                  {item.label}
                  <Icon name="arrow_forward" className="text-body-md" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer variant="simple" />
    </>
  );
}
