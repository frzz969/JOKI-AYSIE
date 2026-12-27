import Link from "next/link";
import { OrderButton } from "@/components/order/OrderButton";
import { contact } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";

interface FooterProps {
  /** "full" = 4-column footer (home + catalog), "simple" = brand + copyright row. */
  variant?: "full" | "simple";
  /** Copyright line for the simple footer. */
  note?: string;
}

export function Footer({ variant = "simple", note }: FooterProps) {
  if (variant === "simple") {
    return (
      <footer className="border-t-2 border-ink bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-sm border-2 border-ink bg-accent flex items-center justify-center font-headline text-label-lg text-on-accent">
              AY
            </span>
            <span className="font-headline text-title-md text-on-surface">
              AYSIE Joki &amp; Solutions
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted">
            {note ?? "© 2026 AYSIE Joki & Solutions."}
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t-2 border-ink bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-sm border-2 border-ink bg-accent flex items-center justify-center font-headline text-title-md text-on-accent">
              AY
            </span>
            <span className="font-headline text-title-lg text-on-surface">
              AYSIE Joki &amp; Solutions
            </span>
          </div>
          <p className="font-label text-label-sm text-primary">{siteConfig.tagline}</p>
          <p className="font-body text-body-sm text-on-surface-muted">
            Layanan independen untuk kebutuhan dokumen, kreatif, pembuatan
            website, solusi digital, data, serta karier.
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-headline text-title-md text-on-surface">
            Kategori Layanan
          </h3>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/layanan/${category.slug}`}
              className="font-body text-body-sm text-on-surface-muted hover:text-primary"
            >
              {category.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-headline text-title-md text-on-surface">Navigasi</h3>
          <Link
            href="/"
            className="font-body text-body-sm text-on-surface-muted hover:text-primary"
          >
            Beranda
          </Link>
          <Link
            href="/layanan"
            className="font-body text-body-sm text-on-surface-muted hover:text-primary"
          >
            Semua Layanan
          </Link>
          <Link
            href="/portofolio"
            className="font-body text-body-sm text-on-surface-muted hover:text-primary"
          >
            Portofolio
          </Link>
          <Link
            href="/tentang"
            className="font-body text-body-sm text-on-surface-muted hover:text-primary"
          >
            Tentang Kami
          </Link>
          <Link
            href="/kontak"
            className="font-body text-body-sm text-on-surface-muted hover:text-primary"
          >
            Hubungi Kami
          </Link>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-headline text-title-md text-on-surface">Kontak</h3>
          <OrderButton
            service="Konsultasi WhatsApp"
            price="Konsultasi"
            variant="home"
            className="text-left font-body text-body-sm text-on-surface-muted hover:text-primary"
          >
            WhatsApp: {contact.whatsappDisplay}
          </OrderButton>
          <Link
            href="/kontak"
            className="font-body text-body-sm text-on-surface-muted hover:text-primary"
          >
            Instagram: {contact.instagram}
          </Link>
          <a
            href={`mailto:${contact.email}`}
            className="font-body text-body-sm text-on-surface-muted hover:text-primary"
          >
            Email: {contact.email}
          </a>
        </div>
      </div>

      <div className="border-t border-ink/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-on-surface-muted">
          <p className="font-body text-body-sm">{siteConfig.copyright}</p>
          <div className="flex items-center gap-5">
            <Link
              href="/tentang#ketentuan"
              className="font-body text-body-sm hover:text-on-surface"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/tentang#ketentuan"
              className="font-body text-body-sm hover:text-on-surface"
            >
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
