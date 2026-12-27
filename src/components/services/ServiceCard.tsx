import Link from "next/link";
import { OrderButton } from "@/components/order/OrderButton";
import { Icon } from "@/components/ui/Icon";
import { categories } from "@/data/categories";
import { serviceIllustrationSrc } from "@/lib/service-illustrations";
import { cn } from "@/lib/utils";
import type { Service } from "@/types/service";

interface ServiceCardProps {
  service: Service;
  /** "list" shows the short catalog copy, "category" the longer category-page copy. */
  variant?: "list" | "category";
  headingLevel?: "h2" | "h3";
  className?: string;
}

/**
 * Editorial service card with the illustration as the hero. Used by the
 * catalog and every category page so both stay visually in sync.
 */
export function ServiceCard({
  service,
  variant = "list",
  headingLevel = "h2",
  className,
}: ServiceCardProps) {
  const category = categories.find((item) => item.slug === service.category);
  const categoryName = category?.name ?? service.category;
  const bgClass = category?.bgClass ?? "bg-surface-subtle";
  const href = `/layanan/${service.category}`;
  const Heading = headingLevel;
  const description =
    variant === "category" ? service.description : service.listDescription;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-md border-2 border-ink bg-surface shadow-[4px_4px_0px_#000000] transition-[translate,box-shadow] duration-200 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#000000]",
        className,
      )}
    >
      {/* Corner accent: a lime rotated square pinned to the card corner. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 h-5 w-5 rotate-45 rounded-sm border-2 border-ink bg-accent"
      />
      {/* Media: tinted field in a reserved aspect box so the illustration never shifts layout. */}
      <div
        className={cn(
          "relative flex aspect-[360/220] items-center justify-center overflow-hidden rounded-t-[10px] border-b-2 border-ink px-6 py-4",
          bgClass,
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 h-10 w-16 bg-[radial-gradient(#000000_1.5px,transparent_1.5px)] bg-[length:10px_10px] opacity-20"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-surface/70"
        />
        {service.popular && (
          <span className="absolute left-3 top-3 z-10 inline-flex -rotate-2 items-center gap-1 rounded-full border-2 border-ink bg-accent px-2.5 py-1 font-label text-label-sm text-on-accent">
            <Icon name="star" className="text-body-sm" />
            Populer
          </span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element -- the spec pins width/height on this decorative service illustration */}
        <img
          src={serviceIllustrationSrc(service)}
          width={360}
          height={220}
          alt={`Ilustrasi ${service.name}`}
          loading="lazy"
          decoding="async"
          className="relative z-[1] h-full w-full object-contain transition-[rotate,scale] duration-300 ease-out group-hover:-rotate-2 group-hover:scale-[1.05]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={href}
            className={cn(
              "rounded-full border border-ink px-2.5 py-0.5 font-label text-label-sm text-on-surface transition-colors duration-150 hover:bg-ink hover:text-surface",
              bgClass,
            )}
          >
            {categoryName}
          </Link>
          <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-muted">
            <Icon name="schedule" className="text-body-md" />
            Est. {service.estimate}
          </span>
        </div>

        <Heading className="font-headline text-title-lg text-on-surface">
          {service.name}
        </Heading>

        <p className="font-body text-body-md text-on-surface-muted">
          {description}
        </p>

        {/* Price plate: the "Harga Contoh" chip plus the amount makes it
            read as an example, never as a fixed tariff. */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 rounded-sm border border-primary/15 bg-primary-soft px-3.5 py-2.5">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary px-2.5 py-1 font-label text-label-sm text-on-primary">
            Harga Contoh
          </span>
          <span className="font-headline text-title-lg text-on-primary-soft">
            {service.priceLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center gap-1 font-body text-body-sm font-semibold text-on-surface underline decoration-ink/30 underline-offset-4 transition-colors duration-150 hover:text-primary hover:decoration-primary"
          >
            Detail Kategori
            <Icon name="arrow_forward" className="text-body-md" />
          </Link>
          <OrderButton
            service={service.name}
            price={`Harga Contoh: ${service.priceLabel}`}
            variant={variant}
            className="inline-flex min-h-11 items-center justify-center rounded border-2 border-ink bg-primary px-4 py-2 font-body text-label-lg text-on-primary shadow-[3px_3px_0px_#000000] transition-[translate,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            Pesan Layanan
          </OrderButton>
        </div>
      </div>
    </article>
  );
}
