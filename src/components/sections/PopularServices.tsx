import Link from "next/link";
import { OrderButton } from "@/components/order/OrderButton";
import { Icon } from "@/components/ui/Icon";
import { homePopularServices } from "@/data/services";
import { serviceIllustrationSrc } from "@/lib/service-illustrations";
import { cn } from "@/lib/utils";

export function PopularServices() {
  return (
    <section className="border-b-2 border-ink bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="max-w-2xl mb-10">
          <span className="font-label text-label-md text-primary">
            PILIHAN FAVORIT
          </span>
          <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface mt-1">
            Layanan Populer
          </h2>
          <p className="font-body text-body-md text-on-surface-muted mt-2">
            Beberapa layanan yang paling sering ditanyakan. Nominal di bawah ini
            merupakan Harga Contoh untuk gambaran awal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {homePopularServices.map((service, index) => (
            <article
              key={service.id}
              className={cn(
                "group relative flex flex-col rounded-md border-2 border-ink bg-surface shadow-[3px_3px_0px_#000000] transition-[transform,box-shadow] duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000]",
                index === 0 && "lg:col-span-2",
              )}
            >
              <div className="relative border-b-2 border-ink p-4">
                <img
                  src={serviceIllustrationSrc({ id: service.id, category: service.categorySlug })}
                  width={360}
                  height={220}
                  alt={`Ilustrasi ${service.name}`}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  {service.popular && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-ink bg-accent text-on-accent font-label text-label-sm">
                      Populer
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full border border-ink bg-surface font-label text-label-sm text-on-surface">
                    {service.categoryLabel}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-3 p-5 flex-1">
                <h3 className="font-headline text-title-lg text-on-surface">
                  {service.name}
                </h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  {service.description}
                </p>
                <p className="font-label text-label-md text-primary">
                  Harga Contoh: {service.priceLabel}
                </p>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-ink/15 p-5 pt-4">
                <Link
                  href={`/layanan/${service.categorySlug}`}
                  className="font-body text-label-lg text-on-surface hover:text-primary underline underline-offset-4"
                >
                  Ke Kategori
                </Link>
                <OrderButton
                  service={service.name}
                  price={`Harga Contoh: ${service.priceLabel}`}
                  variant="home"
                  className="inline-flex min-h-11 items-center justify-center rounded border-2 border-ink bg-primary px-4 py-2 font-body text-label-lg text-on-primary shadow-[3px_3px_0px_#000000] transition-[transform,box-shadow] duration-state-change ease-state-change hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000] active:translate-y-0.5 active:shadow-none"
                >
                  Pesan Layanan
                </OrderButton>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 font-body text-body-sm text-on-surface-muted">
          Catatan: seluruh nominal adalah Harga Contoh, bukan tarif resmi.
        </p>
      </div>
    </section>
  );
}
