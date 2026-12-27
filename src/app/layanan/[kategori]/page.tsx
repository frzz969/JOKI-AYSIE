import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import {
  DataAdministrasiIllustration,
  JasaKreatifIllustration,
  JokiOfficeIllustration,
  KarierPersonalIllustration,
  PembuatanWebsiteIllustration,
  SolusiDigitalIllustration,
} from "@/components/illustrations/ServiceIllustrations";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { OrderButton } from "@/components/order/OrderButton";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { categories, getCategory } from "@/data/categories";
import { getServicesByCategory } from "@/data/services";
import type { CategorySlug } from "@/types/category";
import { cn } from "@/lib/utils";

const illustrations: Record<CategorySlug, ComponentType> = {
  "joki-office": JokiOfficeIllustration,
  "jasa-kreatif": JasaKreatifIllustration,
  "pembuatan-website": PembuatanWebsiteIllustration,
  "solusi-digital": SolusiDigitalIllustration,
  "data-administrasi": DataAdministrasiIllustration,
  "karier-personal": KarierPersonalIllustration,
};

interface CategoryPageProps {
  params: Promise<{ kategori: string }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({ kategori: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { kategori } = await params;
  const category = getCategory(kategori);
  if (!category) return {};
  return {
    title: {
      absolute: `${category.name} - Layanan AYSIE Joki & Solutions`,
    },
    description: category.heroDescription,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { kategori } = await params;
  const category = getCategory(kategori);
  if (!category) notFound();

  const list = getServicesByCategory(category.slug);
  const Illustration = illustrations[category.slug];

  return (
    <>
      <SiteHeader
        mode="simple"
        active="layanan"
        cta={{
          kind: "order",
          label: "Pesan Jasa",
          service: `${category.name} (Konsultasi)`,
          price: "Konsultasi",
          variant: "category",
        }}
      />

      <main className="flex-1">
        {/* Hero Kategori: pastel color field, copy on the left, tilted illustration card on the right. */}
        <section
          className={cn(
            "relative overflow-hidden border-b-2 border-ink",
            category.bgClass,
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <span className="absolute -bottom-16 -left-14 h-48 w-48 rounded-full border-2 border-ink bg-surface/60" />
            <span className="absolute left-[44%] top-8 hidden h-24 w-36 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] bg-[length:12px_12px] opacity-20 lg:block" />
            <span className="absolute bottom-8 right-[46%] hidden h-10 w-10 rotate-12 rounded-sm border-2 border-ink bg-surface lg:block" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-4">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 font-label text-label-sm text-on-surface-muted"
              >
                <Link href="/" className="hover:text-primary">
                  Beranda
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/layanan" className="hover:text-primary">
                  Layanan
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-on-surface" aria-current="page">
                  {category.name}
                </span>
              </nav>

              <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface px-3 py-1 font-label text-label-sm text-on-surface">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-sm bg-primary"
                />
                {category.number} / KATEGORI LAYANAN
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
                {category.name}
              </h1>

              {/* Lime marker under the title echoes the highlighter marks used on the catalog page. */}
              <span
                aria-hidden="true"
                className="block h-2.5 w-24 -rotate-2 rounded-full border-2 border-ink bg-accent"
              />

              <p className="font-body text-body-lg text-on-surface-muted max-w-prose">
                {category.heroDescription}
              </p>

              <ul className="flex flex-wrap gap-2 pt-1">
                {category.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-ink bg-surface/80 px-3 py-1 font-label text-label-sm text-on-surface"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-3">
                <a
                  href="#daftar-harga"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded border-2 border-ink bg-primary px-6 py-3 font-body text-label-lg text-on-primary shadow-[3px_3px_0px_#000000] transition-[translate,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  Lihat Daftar Harga
                  <Icon name="arrow_downward" className="text-title-md" />
                </a>
                <OrderButton
                  service={`Konsultasi ${category.name}`}
                  price="Konsultasi"
                  variant="category"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded border-2 border-ink bg-surface px-6 py-3 font-body text-label-lg text-on-surface transition-[translate,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  <Icon name="chat" className="text-title-md text-primary" />
                  Konsultasi Dulu
                </OrderButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-md">
                <span
                  aria-hidden="true"
                  className="absolute -inset-2 -rotate-2 rounded-lg border-2 border-ink bg-surface"
                />
                <div className="relative rounded-lg border-2 border-ink bg-surface p-5 shadow-[7px_7px_0px_#000000] sm:p-6">
                  <Illustration />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -right-3 -top-3 h-12 w-12 rounded-full border-2 border-ink bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-4 -left-3 hidden h-9 w-24 -rotate-6 rounded-full border-2 border-ink bg-primary sm:block"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Daftar Layanan & Harga Contoh */}
        <section
          id="daftar-harga"
          className="scroll-mt-24 border-b-2 border-ink bg-surface py-14 md:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="font-label text-label-md text-primary">
                  KATALOG HARGA CONTOH
                </span>
                <h2 className="mt-1 font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface">
                  Daftar Layanan {category.name}
                </h2>
                <p className="mt-3 font-body text-body-md text-on-surface-muted">
                  Pilih layanan yang paling dekat dengan kebutuhanmu, lalu tekan
                  Pesan Layanan untuk konsultasi.
                </p>
              </div>
              <span className="inline-flex self-start items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-3 py-1.5 font-label text-label-sm text-on-accent md:self-auto">
                <Icon name="info" className="text-body-md" />
                Catatan: Nominal merupakan Harga Contoh
              </span>
            </div>

            <ul className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((service, index) => (
                <Reveal
                  as="li"
                  key={service.id}
                  delay={Math.min(index * 70, 280)}
                  className="h-full"
                >
                  <ServiceCard
                    service={service}
                    variant="category"
                    headingLevel="h3"
                  />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Cakupan, Ketentuan Etika & FAQ */}
        <section className="relative overflow-hidden border-b-2 border-ink bg-surface-subtle py-14 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <span className="absolute -right-24 top-12 h-72 w-72 rounded-full bg-primary-soft" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-5">
              <Reveal className="rounded-md border-2 border-ink bg-surface p-6 shadow-[4px_4px_0px_#000000] sm:p-7">
                <h2 className="font-headline text-title-lg text-on-surface">
                  {category.includesTitle}
                </h2>
                <ul className="mt-4 flex flex-col gap-3.5">
                  {category.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-body text-body-md text-on-surface-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-ink bg-accent text-on-accent"
                      >
                        <Icon name="check" className="text-body-md" />
                      </span>
                      <span>
                        <RichText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {category.ethics && (
                <Reveal
                  delay={80}
                  className="rounded-md border-2 border-ink bg-primary-soft p-6 shadow-[4px_4px_0px_#000000] sm:p-7"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-ink bg-surface text-primary"
                    >
                      <Icon name="verified_user" className="text-title-md" />
                    </span>
                    <h2 className="font-label text-label-sm text-on-primary-soft">
                      CATATAN &amp; KETENTUAN ETIS
                    </h2>
                  </div>
                  <p className="mt-3 font-body text-body-md text-on-primary-soft">
                    <RichText text={category.ethics} />
                  </p>
                </Reveal>
              )}
            </div>

            <Reveal delay={120} className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 -rotate-3 items-center justify-center rounded-md border-2 border-ink bg-accent text-on-accent"
                >
                  <Icon name="help" className="text-title-lg" />
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  Pertanyaan Umum (FAQ)
                </h2>
              </div>

              <div className="mt-5 flex flex-col gap-3">
                {category.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group overflow-hidden rounded-md border-2 border-ink bg-surface shadow-[3px_3px_0px_#000000] transition-shadow duration-200 open:shadow-[5px_5px_0px_#000000]"
                  >
                    <summary className="flex min-h-11 list-none items-center justify-between gap-4 px-5 py-4 font-headline text-title-md text-on-surface [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-surface text-on-surface transition-[rotate,background-color] duration-200 group-open:rotate-180 group-open:bg-accent"
                      >
                        <Icon name="expand_more" className="text-title-md" />
                      </span>
                    </summary>
                    <div className="border-t-2 border-dashed border-ink/15 px-5 py-4 font-body text-body-md text-on-surface-muted">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer variant="simple" note="© 2026 AYSIE Joki & Solutions." />
    </>
  );
}
