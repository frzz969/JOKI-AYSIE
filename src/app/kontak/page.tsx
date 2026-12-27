import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { contact } from "@/config/contact";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description:
    "Hubungi AYSIE Joki & Solutions lewat WhatsApp, Instagram, email, atau formulir konsultasi untuk menemukan layanan yang sesuai.",
};

const waConsultLink = whatsappUrl(
  "Halo AYSIE! Saya ingin konsultasi layanan.",
);

export default function KontakPage() {
  return (
    <>
      <SiteHeader
        mode="simple"
        active="kontak"
        cta={{
          kind: "link",
          label: "Lihat Katalog",
          href: "/layanan",
          primary: false,
        }}
      />
      <main className="flex-1 bg-surface-subtle">
        <div className="relative overflow-hidden">
          {/* Decorative field shared by both columns. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <span className="absolute -right-24 top-8 h-72 w-72 rounded-full bg-primary-soft" />
            <span className="absolute left-[42%] top-8 hidden h-20 w-36 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] bg-[length:12px_12px] opacity-15 lg:block" />
            <span className="absolute bottom-10 left-[-30px] hidden h-20 w-20 rotate-12 rounded-md border-2 border-ink bg-accent lg:block" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: intro and contact channels */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 font-label text-label-sm text-on-surface-muted"
              >
                <Link href="/" className="hover:text-primary">
                  Beranda
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-on-surface" aria-current="page">
                  Kontak
                </span>
              </nav>

              <div className="flex flex-col gap-3">
                <p className="inline-flex items-center gap-2 font-label text-label-sm text-on-surface">
                  <span
                    aria-hidden="true"
                    className="h-0.5 w-7 rounded-full bg-primary"
                  />
                  HUBUNGI KAMI
                </p>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
                  Ada yang Bisa Kami Bantu?
                </h1>
                <p className="font-body text-body-lg text-on-surface-muted">
                  Ceritakan kebutuhanmu. Kami akan membantu menemukan layanan
                  yang sesuai.
                </p>
              </div>

              {/* Dark WhatsApp card: the fastest channel gets the strongest contrast on the page. */}
              <a
                href={waConsultLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-md border-2 border-ink bg-ink p-5 text-surface shadow-[5px_5px_0px_#7D39EB] transition-[translate,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#7D39EB]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full border-2 border-surface/15"
                />
                <div className="relative flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border-2 border-ink bg-accent text-on-accent"
                  >
                    <Icon name="chat" className="text-title-lg" />
                  </span>
                  <div>
                    <span className="font-label text-label-sm text-accent">
                      RESPON TERCEPAT
                    </span>
                    <p className="font-headline text-title-lg text-surface">
                      Chat WhatsApp AYSIE
                    </p>
                    <p className="font-body text-body-sm text-surface/85">
                      {contact.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <Icon
                  name="arrow_outward"
                  className="relative shrink-0 text-title-lg text-accent transition-[translate] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <Reveal
                delay={80}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1"
              >
                <div className="flex items-center gap-3.5 rounded-md border-2 border-ink bg-surface p-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border-2 border-ink bg-primary-soft text-primary"
                  >
                    <Icon name="photo_camera" className="text-title-lg" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      INSTAGRAM
                    </span>
                    <p className="truncate font-headline text-title-md text-on-surface">
                      {contact.instagram}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 rounded-md border-2 border-ink bg-surface p-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border-2 border-ink bg-primary-soft text-primary"
                  >
                    <Icon name="mail" className="text-title-lg" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-label text-label-sm text-on-surface-muted">
                      EMAIL
                    </span>
                    <p className="truncate font-headline text-title-md text-on-surface">
                      {contact.email}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: violet-headed consultation form card */}
            <div className="relative lg:col-span-7">
              <div className="overflow-hidden rounded-lg border-2 border-ink bg-surface shadow-[6px_6px_0px_#000000]">
                <div className="relative overflow-hidden border-b-2 border-ink bg-primary px-6 py-6 text-on-primary sm:px-8">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-12 h-32 w-32 rounded-full border-2 border-ink bg-accent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 right-24 hidden h-10 w-16 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] bg-[length:10px_10px] opacity-40 sm:block"
                  />
                  <div className="relative max-w-lg pr-16 sm:pr-24">
                    <p className="font-label text-label-sm text-accent">
                      MULAI DARI SINI
                    </p>
                    <h2 className="mt-1 font-headline text-headline-md text-on-primary">
                      Formulir Konsultasi
                    </h2>
                    <p className="mt-1.5 font-body text-body-md text-on-primary/90">
                      Isi detail di bawah ini untuk langsung menyiapkan pesan
                      konsultasi ke tim AYSIE.
                    </p>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer
        variant="simple"
        note="© 2026 AYSIE Joki & Solutions. Your Needs, Our Solutions."
      />
    </>
  );
}
