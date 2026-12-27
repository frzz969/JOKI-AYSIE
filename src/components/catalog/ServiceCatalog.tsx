"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { OrderButton } from "@/components/order/OrderButton";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/data/categories";
import { services } from "@/data/services";
import type { CategorySlug } from "@/types/category";
import type { PriceKind } from "@/types/service";
import { cn } from "@/lib/utils";

const categoryLabel = (slug: CategorySlug) =>
  categories.find((category) => category.slug === slug)?.name ?? slug;

const filters: {
  key: "all" | CategorySlug;
  label: string;
  pillClass: string;
}[] = [
  { key: "all", label: `Semua (${services.length})`, pillClass: "" },
  ...categories.map((category) => ({
    key: category.slug,
    label: category.name,
    pillClass: category.bgClass,
  })),
];

type PriceFilter = "all" | PriceKind;

export function ServiceCatalog() {
  const [query, setQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("all");
  const [activeCat, setActiveCat] = useState<"all" | CategorySlug>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((service) => {
      const label = categoryLabel(service.category);
      const matchCat = activeCat === "all" || service.category === activeCat;
      const matchPrice =
        priceFilter === "all" || service.priceKind === priceFilter;
      const matchQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.listDescription.toLowerCase().includes(q) ||
        label.toLowerCase().includes(q);
      return matchCat && matchPrice && matchQuery;
    });
  }, [query, priceFilter, activeCat]);

  const resetFilters = () => {
    setQuery("");
    setPriceFilter("all");
    setActiveCat("all");
  };

  const hasActiveFilter =
    query.trim() !== "" || priceFilter !== "all" || activeCat !== "all";
  // Keyed fade only on category/price changes, never on each keystroke.
  const filterKey = `${activeCat}-${priceFilter}`;

  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-ink bg-surface-subtle">
        {/* Decorative field: soft violet disc, lime square and a dot grid to break the flat band. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-primary-soft" />
          <span className="absolute right-44 top-10 hidden h-14 w-14 rotate-12 rounded-md border-2 border-ink bg-accent md:block" />
          <span className="absolute bottom-44 left-[44%] hidden h-20 w-36 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] bg-[length:12px_12px] opacity-15 lg:block" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-12 pt-8 md:pb-16 md:pt-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-label text-label-sm text-on-surface-muted"
          >
            <Link href="/" className="hover:text-primary">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface" aria-current="page">
              Semua Layanan
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-label text-label-sm text-on-surface">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-sm bg-primary"
                />
                KATALOG LAYANAN • {services.length} PILIHAN
              </p>
              <h1 className="mt-3 font-display text-display-lg-mobile text-on-surface md:text-display-lg">
                Semua Layanan{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[-6px] bottom-0.5 h-4 -rotate-1 rounded-sm border-2 border-ink bg-accent"
                  />
                  <span className="relative">AYSIE</span>
                </span>
              </h1>
              <p className="mt-6 max-w-2xl font-body text-body-lg text-on-surface-muted">
                Jelajahi berbagai pilihan layanan dan temukan solusi yang sesuai
                dengan kebutuhanmu. Seluruh nominal yang tertera adalah{" "}
                <strong className="text-on-surface">
                  Harga Contoh / Harga Sementara
                </strong>
                .
              </p>
            </div>

            {/* Category index card: doubles as a visual anchor and a shortcut to each category page. */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-md lg:ml-auto lg:rotate-1">
                <span
                  aria-hidden="true"
                  className="absolute -left-3 -top-3 h-full w-full rounded-lg border-2 border-ink bg-accent"
                />
                <div className="relative rounded-lg border-2 border-ink bg-surface p-5 shadow-[6px_6px_0px_#000000]">
                  <div className="flex items-center justify-between gap-3 border-b-2 border-ink pb-3">
                    <span className="font-label text-label-sm text-on-surface">
                      INDEKS KATEGORI
                    </span>
                    <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-muted">
                      <Icon name="menu_book" className="text-body-md" />
                      6 bidang
                    </span>
                  </div>
                  <ul className="mt-1 flex flex-col">
                    {categories.map((category) => (
                      <li key={category.slug}>
                        <Link
                          href={`/layanan/${category.slug}`}
                          className="group -mx-2 flex min-h-11 items-center gap-3 rounded-sm px-2 transition-colors duration-150 hover:bg-surface-subtle sm:min-h-10"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-ink font-label text-label-sm text-on-surface",
                              category.bgClass,
                            )}
                          >
                            {category.number}
                          </span>
                          <span className="flex-1 font-body text-body-md text-on-surface group-hover:text-primary">
                            {category.name}
                          </span>
                          <Icon
                            name="arrow_forward"
                            className="text-title-md text-on-surface-muted transition-[translate,color] duration-150 group-hover:translate-x-1 group-hover:text-primary"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Filter panel */}
          <div className="mt-10 rounded-lg border-2 border-ink bg-surface p-4 shadow-[5px_5px_0px_#000000] sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-muted">
                <Icon name="tune" className="text-body-md" />
                SARING KATALOG
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="animate-fade-in inline-flex min-h-9 items-center gap-1 rounded-full border border-ink bg-surface px-3 py-1 font-label text-label-sm text-on-surface transition-colors duration-150 hover:bg-primary-soft"
                >
                  <Icon name="restart_alt" className="text-body-md" />
                  Reset Filter
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12">
              <div className="relative md:col-span-7">
                <Icon
                  name="search"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-title-md text-on-surface-muted"
                />
                <label htmlFor="service-search" className="sr-only">
                  Cari layanan
                </label>
                <input
                  id="service-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Cari layanan (misal: PowerPoint, CV, Website, Reels, Excel)..."
                  className="min-h-12 w-full rounded-sm border-2 border-ink bg-surface py-3 pl-10 pr-4 font-body text-body-md text-on-surface placeholder:text-on-surface-muted/80 focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
              </div>
              <div className="md:col-span-5">
                <select
                  id="price-filter"
                  aria-label="Filter jenis harga"
                  value={priceFilter}
                  onChange={(event) =>
                    setPriceFilter(event.target.value as PriceFilter)
                  }
                  className="min-h-12 w-full rounded-sm border-2 border-ink bg-surface px-3.5 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-4 focus:ring-primary/15"
                >
                  <option value="all">Semua Jenis Harga</option>
                  <option value="tetap">Harga Tetap / Per Satuan</option>
                  <option value="mulai">Harga Mulai Dari</option>
                  <option value="konsultasi">Konsultasi Estimasi</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {filters.map((filter) => {
                const active = activeCat === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCat(filter.key)}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-full border-2 border-ink px-4 py-1.5 font-label text-label-sm transition-[translate,background-color,color,box-shadow] duration-150 sm:min-h-10",
                      active
                        ? "bg-ink text-surface shadow-[3px_3px_0px_#7D39EB]"
                        : cn(
                            filter.pillClass || "bg-surface",
                            "text-on-surface hover:-translate-y-0.5 hover:bg-primary hover:text-on-primary",
                          ),
                    )}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p
              id="results-count"
              aria-live="polite"
              className="inline-flex items-center gap-2 font-label text-label-md text-on-surface"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-primary"
              />
              Menampilkan {filtered.length} dari {services.length} layanan
            </p>
            <p className="font-body text-body-sm text-on-surface-muted">
              Nominal di katalog ini adalah Harga Contoh, bukan tarif resmi.
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="animate-fade-in flex flex-col items-center gap-4 rounded-lg border-2 border-dashed border-ink bg-surface-subtle px-6 py-14 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-primary text-on-primary shadow-[3px_3px_0px_#000000]">
                <Icon name="search_off" className="text-headline-lg" />
              </span>
              <h2 className="font-headline text-title-lg text-on-surface">
                Layanan tidak ditemukan
              </h2>
              <p className="max-w-md font-body text-body-md text-on-surface-muted">
                Coba kata kunci lain atau ubah filter kategori. Kamu juga bisa
                langsung konsultasi kebutuhan khususmu.
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded border-2 border-ink bg-primary px-5 py-2.5 font-body text-label-lg text-on-primary shadow-[3px_3px_0px_#000000] transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                >
                  <Icon name="restart_alt" className="text-title-md" />
                  Reset Pencarian
                </button>
                <OrderButton
                  service="Konsultasi Kebutuhan Khusus"
                  price="Konsultasi"
                  variant="list"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded border-2 border-ink bg-surface px-5 py-2.5 font-body text-label-lg text-on-surface transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000]"
                >
                  <Icon name="chat" className="text-title-md text-primary" />
                  Konsultasi Kebutuhan Khusus
                </OrderButton>
              </div>
            </div>
          ) : (
            <ul
              key={filterKey}
              className="animate-fade-in grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((service, index) => (
                <Reveal
                  as="li"
                  key={service.id}
                  delay={Math.min(index * 70, 280)}
                  className="h-full"
                >
                  <ServiceCard
                    service={service}
                    variant="list"
                    headingLevel="h2"
                  />
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
