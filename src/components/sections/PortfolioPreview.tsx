import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { portfolioPreview } from "@/data/portfolio";
import type { PortfolioPreviewItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const mockupBg: Record<PortfolioPreviewItem["mockup"], string> = {
  office: "bg-cat-office",
  website: "bg-cat-website",
  kreatif: "bg-cat-kreatif",
  digital: "bg-cat-digital",
};

function SlideDeckMockup() {
  return (
    <div className="flex items-end gap-3">
      <div className="w-16 h-20 rounded-lg border-2 border-ink bg-ink p-1.5 flex flex-col gap-1 justify-between">
        <span className="h-1.5 w-8 rounded-full bg-accent" />
        <span className="h-1.5 w-11 rounded-full bg-surface/70" />
        <span className="h-1.5 w-7 rounded-full bg-surface/70" />
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="w-20 h-14 rounded-md border-2 border-ink bg-primary" />
        <div className="w-16 h-11 rounded-md border-2 border-ink bg-accent" />
      </div>
    </div>
  );
}

function LaptopPhoneMockup() {
  return (
    <div className="flex items-end gap-3">
      <div className="w-24 h-16 rounded-lg border-2 border-ink bg-ink p-1.5 flex flex-col justify-between">
        <span className="h-1 rounded-full bg-accent" />
        <span className="h-1 rounded-full bg-primary" />
      </div>
      <div className="w-14 h-20 rounded-2xl border-2 border-ink bg-white p-1 flex flex-col gap-1.5">
        <span className="h-1 w-8 rounded-full bg-ink" />
        <span className="h-5 rounded bg-cat-website border border-ink" />
        <span className="h-5 rounded bg-primary" />
      </div>
    </div>
  );
}

function ReelsPhoneMockup() {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="w-14 h-24 rounded-2xl border-2 border-ink bg-ink p-1 flex flex-col items-center justify-between">
        <span className="h-1 w-8 rounded-full bg-accent" />
        <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-surface">
          <Icon name="play_arrow" className="text-title-md" />
        </div>
        <span className="h-1 w-8 rounded-full bg-surface/70" />
      </div>
      <div className="w-14 h-3 rounded-full bg-ink" />
    </div>
  );
}

function SheetsMockup() {
  return (
    <div className="grid w-36 grid-cols-3 gap-1.5">
      {[
        "bg-accent",
        "bg-primary-soft border border-ink",
        "bg-surface-subtle",
        "bg-primary",
        "bg-cat-data",
        "bg-surface-subtle",
        "bg-cat-digital",
        "bg-surface-subtle",
        "bg-accent",
      ].map((cellClass, index) => (
        <div key={index} className={cn("h-6 rounded-sm border border-ink/40", cellClass)} />
      ))}
    </div>
  );
}

function Mockup({ kind }: { kind: PortfolioPreviewItem["mockup"] }) {
  if (kind === "office") {
    return <SlideDeckMockup />;
  }
  if (kind === "website") {
    return <LaptopPhoneMockup />;
  }
  if (kind === "kreatif") {
    return <ReelsPhoneMockup />;
  }
  return <SheetsMockup />;
}

export function PortfolioPreview() {
  return (
    <section className="border-b-2 border-ink bg-surface-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-label text-label-md text-primary">
              PORTOFOLIO PILIHAN
            </span>
            <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface mt-1">
              Beberapa Karya dan Contoh Pekerjaan
            </h2>
          </div>
          <Link
            href="/portofolio"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border-2 border-ink bg-surface text-on-surface font-body text-label-lg shadow-[3px_3px_0px_#000000] hover:-translate-y-0.5 transition-transform"
          >
            <span>Lihat Semua Portofolio</span>
            <Icon name="arrow_forward" className="text-title-md" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {portfolioPreview.map((item) => (
            <article
              key={item.title}
              className="group rounded-md border-2 border-ink bg-surface overflow-hidden flex flex-col justify-between shadow-[3px_3px_0px_#000000] transition-[transform,box-shadow] duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000]"
            >
              <div>
                <div
                  className={`${mockupBg[item.mockup]} border-b-2 border-ink p-4 h-44 flex items-center justify-center`}
                >
                  <Mockup kind={item.mockup} />
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-primary">
                      {item.categoryLabel}
                    </span>
                    <span className="px-2 py-0.5 rounded-full border border-ink bg-primary-soft font-label text-label-sm text-on-primary-soft">
                      Contoh Konsep
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="px-5 pb-5">
                <Link
                  href="/portofolio"
                  className="inline-flex items-center gap-1 font-body text-label-lg text-on-surface hover:text-primary underline underline-offset-4"
                >
                  <span>Lihat Detail</span>
                  <Icon name="arrow_outward" className="text-title-md" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
