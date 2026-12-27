"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { portfolioFilters, portfolioProjects } from "@/data/portfolio";
import type { PortfolioFilter, PortfolioProject } from "@/types/portfolio";
import { cn } from "@/lib/utils";

/** Pastel media field per project; the mockup itself is decorative. */
const mediaClass: Record<string, string> = {
  "website-katalog-umkm": "bg-cat-website",
  "deck-presentasi-pitch": "bg-cat-office",
  "editing-reels-edukasi": "bg-cat-kreatif",
  "sistem-pendaftaran-event": "bg-cat-digital",
};

/* ------------------------------------------------------------------ */
/* Decorative mockups: built from shapes so every artifact reads as a  */
/* real deliverable without shipping screenshots. aria-hidden via the  */
/* wrapper in the card.                                                */
/* ------------------------------------------------------------------ */

function WebsiteMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex w-full max-w-[340px] items-end justify-center pb-2"
    >
      {/* Laptop */}
      <div className="relative mr-0 w-[82%] -rotate-1">
        <div className="overflow-hidden rounded-md border-2 border-ink bg-surface shadow-[4px_4px_0px_#000000]">
          <div className="flex h-6 items-center gap-1.5 border-b-2 border-ink bg-ink px-3">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-2 w-2 rounded-full bg-surface" />
            <span className="ml-2 h-2.5 flex-1 rounded-full bg-surface/25" />
          </div>
          <div className="flex flex-col gap-2.5 p-3.5">
            <div className="flex items-center justify-between">
              <span className="h-3 w-14 rounded-sm bg-ink" />
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-6 rounded-full bg-on-surface-muted/30" />
                <span className="h-2 w-6 rounded-full bg-on-surface-muted/30" />
                <span className="h-5 w-12 rounded-full border border-ink bg-accent" />
              </span>
            </div>
            <span className="h-3.5 w-3/4 rounded-sm bg-ink" />
            <span className="h-2 w-1/2 rounded-sm bg-on-surface-muted/30" />
            <div className="grid grid-cols-3 gap-2 pt-1">
              {["bg-cat-kreatif", "bg-primary-soft", "bg-cat-digital"].map(
                (tint) => (
                  <div key={tint} className="flex flex-col gap-1.5">
                    <span
                      className={cn(
                        "block h-14 rounded-sm border border-ink",
                        tint,
                      )}
                    />
                    <span className="block h-2 w-3/4 rounded-sm bg-ink/80" />
                    <span className="block h-2 w-1/2 rounded-sm bg-primary" />
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
        <div className="mx-auto -mt-px h-3 w-[108%] -translate-x-[4%] rounded-b-lg border-2 border-ink bg-surface-subtle" />
      </div>

      {/* Phone with the WhatsApp order button */}
      <div className="relative -ml-8 w-24 shrink-0 rotate-3 rounded-[18px] border-2 border-ink bg-ink p-1.5 shadow-[4px_4px_0px_#000000]">
        <div className="flex flex-col gap-2 rounded-[12px] bg-surface p-2">
          <span className="mx-auto h-1 w-6 rounded-full bg-ink/30" />
          <span className="block h-12 rounded-sm border border-ink bg-cat-kreatif" />
          <span className="block h-2 w-4/5 rounded-sm bg-ink" />
          <span className="block h-2 w-3/5 rounded-sm bg-on-surface-muted/30" />
          <span className="flex h-5 items-center justify-center rounded-full border border-ink bg-accent text-on-accent">
            <Icon name="chat" className="text-label-sm" />
          </span>
        </div>
      </div>
    </div>
  );
}

function DeckMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[300px] pb-4 pl-3"
    >
      {/* A second slide peeking out behind the main one */}
      <div className="absolute left-0 top-3 h-full w-full -rotate-[4deg] rounded-md border-2 border-ink bg-surface" />
      <div className="relative -rotate-1 rounded-md border-2 border-ink bg-surface p-4 shadow-[4px_4px_0px_#000000]">
        <div className="flex items-center justify-between">
          <span className="rounded-sm bg-primary px-2 py-0.5 font-label text-label-sm text-on-primary">
            SLIDE 01
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
            <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
          </span>
        </div>
        <div className="mt-3 h-3.5 w-4/5 rounded-sm bg-ink" />
        <div className="mt-1.5 h-2 w-3/5 rounded-sm bg-on-surface-muted/30" />
        <div className="mt-3.5 grid grid-cols-5 gap-2.5">
          <div className="col-span-3 flex h-24 items-end gap-1.5 rounded-sm border border-ink bg-surface-subtle p-2">
            <span className="h-8 flex-1 rounded-t-sm border border-ink bg-primary-soft" />
            <span className="h-12 flex-1 rounded-t-sm border border-ink bg-primary" />
            <span className="h-6 flex-1 rounded-t-sm border border-ink bg-primary-soft" />
            <span className="h-16 flex-1 rounded-t-sm border border-ink bg-accent" />
          </div>
          <div className="col-span-2 flex flex-col gap-1.5">
            <span className="flex-1 rounded-sm border border-ink bg-primary-soft" />
            <span className="flex-1 rounded-sm border border-ink bg-accent" />
            <span className="block h-2 w-2/3 rounded-sm bg-ink/70" />
          </div>
        </div>
      </div>
      <div className="absolute -bottom-0.5 right-0 flex items-center gap-1.5 rounded-md border-2 border-ink bg-accent px-2.5 py-1 font-label text-label-sm text-on-accent shadow-[3px_3px_0px_#000000]">
        <Icon name="layers" className="text-body-md" />
        20+ slide
      </div>
    </div>
  );
}

const waveform = [4, 10, 6, 16, 9, 14, 5, 12, 7, 15, 6, 9, 4, 11, 5];

function ReelsMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex w-full max-w-[300px] items-center justify-center"
    >
      {/* Audio timeline panel tucked behind the phone */}
      <div className="mr-[-18px] flex w-32 -rotate-2 flex-col gap-2 rounded-md border-2 border-ink bg-surface p-2.5 shadow-[4px_4px_0px_#000000]">
        <div className="flex items-center justify-between font-label text-label-sm text-on-surface">
          <span>00:15</span>
          <Icon name="graphic_eq" className="text-body-md text-primary" />
        </div>
        <div className="flex h-12 items-center gap-[3px] rounded-sm border border-ink bg-surface-subtle px-2">
          {waveform.map((height, index) => (
            <span
              key={index}
              className={cn(
                "w-1 rounded-full",
                index < 9 ? "bg-primary" : "bg-ink/20",
              )}
              style={{ height: `${height * 2.2}px` }}
            />
          ))}
        </div>
        <span className="block h-4 rounded-sm border border-ink bg-accent" />
        <span className="block h-4 w-3/4 rounded-sm border border-ink bg-primary-soft" />
      </div>

      {/* Vertical video frame */}
      <div className="relative z-10 rotate-2 rounded-[20px] border-2 border-ink bg-ink p-1.5 shadow-[4px_4px_0px_#000000]">
        <div className="relative flex h-44 w-[88px] flex-col justify-between overflow-hidden rounded-[14px] bg-primary p-2">
          <span className="flex items-center justify-between">
            <span className="h-1.5 w-8 rounded-full bg-surface/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-accent text-on-accent">
            <Icon name="play_arrow" className="text-title-lg" />
          </span>
          <span className="flex flex-col gap-1">
            <span className="block rounded-sm bg-ink px-1.5 py-1 text-center font-label text-[9px] leading-none text-accent">
              SUBTITLE
            </span>
            <span className="block h-1 w-full rounded-full bg-surface/30">
              <span className="block h-full w-2/3 rounded-full bg-accent" />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

const sheetRows = [
  { name: "w-14", status: "Lunas", statusClass: "bg-accent" },
  { name: "w-10", status: "Menunggu", statusClass: "bg-cat-digital" },
  { name: "w-16", status: "Lunas", statusClass: "bg-accent" },
  { name: "w-12", status: "Menunggu", statusClass: "bg-cat-digital" },
];

function SheetsMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[320px] pb-5 pr-2"
    >
      {/* Registration form card behind the recap sheet */}
      <div className="absolute -right-1 top-2 w-36 rotate-3 rounded-md border-2 border-ink bg-surface p-3 shadow-[3px_3px_0px_#000000]">
        <span className="font-label text-[9px] leading-none text-primary">
          FORM PENDAFTARAN
        </span>
        <span className="mt-2 block h-3 rounded-sm border border-ink bg-surface-subtle" />
        <span className="mt-1.5 block h-3 rounded-sm border border-ink bg-surface-subtle" />
        <span className="mt-2 block h-4 w-12 rounded-sm border border-ink bg-primary" />
      </div>

      <div className="relative -rotate-1 rounded-md border-2 border-ink bg-surface shadow-[4px_4px_0px_#000000]">
        <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-ink px-3 py-2">
          <span className="font-label text-label-sm text-surface">
            REKAP OTOMATIS • SHEETS
          </span>
          <span className="rounded-full border border-ink bg-accent px-2 py-0.5 font-label text-[10px] leading-none text-on-accent">
            Aktif
          </span>
        </div>
        <div className="grid grid-cols-12 items-center gap-1.5 border-b border-ink/15 px-3 py-2 font-label text-[9px] leading-none text-on-surface-muted">
          <span className="col-span-2">NO</span>
          <span className="col-span-5">PESERTA</span>
          <span className="col-span-5">STATUS</span>
        </div>
        {sheetRows.map((row, index) => (
          <div
            key={index}
            className="grid grid-cols-12 items-center gap-1.5 border-b border-ink/10 px-3 py-2 last:border-b-0"
          >
            <span className="col-span-2 font-label text-[9px] leading-none text-on-surface-muted">
              0{index + 1}
            </span>
            <span
              className={cn("col-span-5 block h-2 rounded-sm bg-ink/80", row.name)}
            />
            <span
              className={cn(
                "col-span-5 rounded-full border border-ink px-1.5 py-0.5 text-center font-label text-[9px] leading-none text-on-surface",
                row.statusClass,
              )}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Mockup({ id }: { id: string }) {
  if (id === "website-katalog-umkm") return <WebsiteMockup />;
  if (id === "deck-presentasi-pitch") return <DeckMockup />;
  if (id === "editing-reels-edukasi") return <ReelsMockup />;
  return <SheetsMockup />;
}

/* ------------------------------------------------------------------ */

export function PortfolioGallery() {
  const [filter, setFilter] = useState<"all" | PortfolioFilter>("all");
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const visible =
    filter === "all"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.filter === filter);

  return (
    <>
      {/* Hero: violet color field so the portfolio reads as the showcase moment of the site. */}
      <section className="relative overflow-hidden border-b-2 border-ink bg-primary text-on-primary">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span className="absolute -right-14 -top-24 h-72 w-72 rounded-full border-2 border-ink bg-accent" />
          <span className="absolute right-44 bottom-8 hidden h-20 w-20 rotate-12 rounded-md border-2 border-ink bg-surface md:block" />
          <span className="absolute left-[36%] top-8 hidden h-20 w-36 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] bg-[length:12px_12px] opacity-30 lg:block" />
          <span className="absolute -bottom-12 left-6 h-28 w-28 rounded-full border-2 border-ink bg-primary-soft/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-label text-label-sm text-on-primary/90"
          >
            <Link href="/" className="hover:text-accent">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-primary" aria-current="page">
              Portofolio
            </span>
          </nav>

          <div className="mt-7 max-w-3xl">
            <p className="font-label text-label-sm text-accent">
              PORTOFOLIO • CONTOH KONSEP
            </p>
            <h1 className="mt-2 font-display text-display-lg-mobile md:text-display-lg text-on-primary">
              Karya dan Proyek Pilihan
            </h1>
            <p className="mt-4 max-w-2xl font-body text-body-lg text-on-primary/90">
              Lihat berbagai contoh pekerjaan dan solusi yang dapat kami bantu.
              Seluruh item di bawah ini diberi label jelas antara{" "}
              <strong className="font-semibold text-accent">
                Contoh Konsep
              </strong>{" "}
              dan proyek nyata.
            </p>
          </div>

          <div
            role="group"
            aria-label="Saring portofolio berdasarkan kategori"
            className="mt-7 flex flex-wrap gap-2"
          >
            {portfolioFilters.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.value)}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full border-2 border-ink px-4 py-2 font-label text-label-sm transition-[translate,background-color,box-shadow] duration-150",
                    active
                      ? "bg-ink text-surface shadow-[3px_3px_0px_#C6FF33]"
                      : cn(
                          item.value === "all"
                            ? "bg-surface text-on-surface"
                            : item.bgClass,
                          "hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#000000]",
                        ),
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="mt-5 inline-flex items-center gap-2 font-label text-label-sm text-on-primary"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            Menampilkan {visible.length} dari {portfolioProjects.length} proyek
          </p>
        </div>
      </section>

      <section className="bg-surface py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div
            key={filter}
            className="animate-fade-in grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 md:gap-7"
          >
            {visible.map((project, index) => (
              <Reveal
                as="article"
                key={project.id}
                delay={Math.min(index * 80, 240)}
                className={cn(
                  "h-full",
                  project.span === 7 ? "md:col-span-7" : "md:col-span-5",
                )}
              >
                <div className="group flex h-full flex-col overflow-hidden rounded-md border-2 border-ink bg-surface shadow-[4px_4px_0px_#000000] transition-[translate,box-shadow] duration-200 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#000000]">
                  <div
                    className={cn(
                      "relative flex min-h-[280px] flex-1 items-center justify-center overflow-hidden border-b-2 border-ink px-6 py-8 sm:px-10",
                      mediaClass[project.id],
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rounded-full bg-surface/50"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-5 h-14 w-24 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] bg-[length:11px_11px] opacity-20"
                    />
                    <div className="relative w-full transition-[scale] duration-300 ease-out group-hover:scale-[1.03]">
                      <Mockup id={project.id} />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-primary">
                        {project.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-ink bg-accent px-2.5 py-0.5 font-label text-label-sm text-on-accent">
                        <Icon name="visibility" className="text-body-sm" />
                        {project.status}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {project.title}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-muted">
                      {project.description}
                    </p>
                    <div className="mt-auto pt-3">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-surface py-2 pl-4 pr-2.5 font-body text-label-lg text-on-surface transition-[translate,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[3px_3px_0px_#000000] active:translate-y-0 active:shadow-none"
                      >
                        <span>Lihat Detail Proyek</span>
                        <span
                          aria-hidden="true"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-ink bg-primary text-on-primary"
                        >
                          <Icon name="arrow_forward" className="text-body-md" />
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <PortfolioDetailModal project={selected} onClose={closeModal} />
      )}
    </>
  );
}

function PortfolioDetailModal({
  project,
  onClose,
}: {
  project: PortfolioProject;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      // Keep keyboard focus inside the dialog while it is open.
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-4 backdrop-blur-[2px] sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-detail-title"
      aria-describedby="portfolio-detail-desc"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className="animate-dialog-in relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-lg border-2 border-ink bg-surface shadow-[8px_8px_0px_#000000] outline-none"
      >
        <div
          className={cn(
            "relative border-b-2 border-ink px-6 pb-5 pt-6",
            mediaClass[project.id],
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-20 top-4 h-12 w-20 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] bg-[length:10px_10px] opacity-20"
          />
          <span className="font-label text-label-sm text-on-surface">
            {project.categoryLabel} • {project.status}
          </span>
          <h3
            id="portfolio-detail-title"
            className="mt-1 pr-14 font-headline text-headline-md text-on-surface"
          >
            {project.modalTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-surface text-on-surface transition-[background-color,translate] duration-150 hover:bg-accent active:translate-y-0.5"
          >
            <Icon name="close" className="text-title-lg" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5">
          <p
            id="portfolio-detail-desc"
            className="font-body text-body-md text-on-surface-muted"
          >
            {project.modalDescription}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/kontak"
              onClick={onClose}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded border-2 border-ink bg-primary px-5 py-3 font-body text-label-lg text-on-primary shadow-[3px_3px_0px_#000000] transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000]"
            >
              <Icon name="chat" className="text-title-md" />
              Diskusikan Proyek Serupa
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-12 items-center justify-center rounded border-2 border-ink bg-surface px-5 py-3 font-body text-label-lg text-on-surface transition-colors duration-150 hover:bg-surface-subtle"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
