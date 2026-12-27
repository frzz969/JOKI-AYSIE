import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { categoryIllustrations } from "@/components/illustrations/CategoryIllustrations";
import { categories } from "@/data/categories";
import { getServicesByCategory } from "@/data/services";
import { cn } from "@/lib/utils";

export function CategoryShowcase() {
  return (
    <section id="kategori-jasa" className="border-b-2 border-ink bg-surface-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="font-label text-label-md text-primary">
              KATEGORI LAYANAN
            </span>
            <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface mt-1">
              Temukan Layanan yang Kamu Butuhkan
            </h2>
            <p className="font-body text-body-md text-on-surface-muted mt-2">
              Mulai dari kebutuhan dokumen hingga solusi digital, pilih layanan
              yang sesuai dengan kebutuhanmu.
            </p>
          </div>
          <Link
            href="/layanan"
            className="inline-flex items-center gap-1.5 font-body text-label-lg text-on-surface hover:text-primary underline underline-offset-4 shrink-0"
          >
            <span>Lihat Semua Katalog</span>
            <Icon name="arrow_forward" className="text-title-md" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {categories.map((category, index) => {
            const Illustration = categoryIllustrations[category.slug];
            const preview = getServicesByCategory(category.slug).slice(0, 2);
            return (
              <Link
                key={category.slug}
                href={`/layanan/${category.slug}`}
                className={cn(
                  "group relative flex h-full flex-col gap-4 rounded-md border-2 border-ink p-6 shadow-[3px_3px_0px_#000000] transition-[transform,box-shadow] duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000]",
                  category.bgClass,
                  index === 0 && "lg:col-span-2",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface px-2.5 py-1 rounded-sm border border-ink bg-surface">
                    {category.number}
                  </span>
                  <span className="w-10 h-10 rounded-sm border-2 border-ink bg-surface flex items-center justify-center text-primary">
                    <Icon name={category.icon} className="text-title-lg" />
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface">
                  {category.name}
                </h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  {category.cardDescription}
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {category.tags.map((tag) => (
                    <li
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full border border-ink bg-surface font-body text-body-sm"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-2 border-ink bg-surface transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                  <Illustration />
                </div>

                <p className="font-body text-body-sm text-on-surface-muted">
                  {preview.length} layanan: {preview.map((service) => service.name).join(", ")}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-ink/20 pt-3">
                  <span className="font-body text-label-lg text-primary group-hover:underline">
                    Lihat Layanan
                  </span>
                  <Icon
                    name="arrow_forward"
                    className="text-title-md transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
