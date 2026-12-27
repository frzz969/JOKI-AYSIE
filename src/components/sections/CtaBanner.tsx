import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function CtaBanner() {
  return (
    <section className="border-t-2 border-ink bg-ink py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-lg border-2 border-ink bg-surface p-8 md:p-12 shadow-[6px_6px_0px_#000000]">
          <span
            aria-hidden="true"
            className="absolute -right-6 -top-6 h-32 w-32 rotate-12 rounded-md border-2 border-ink bg-accent"
          />
          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl flex flex-col gap-3">
              <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface">
                Punya Kebutuhan? Mari Kita Selesaikan Bersama.
              </h2>
              <p className="font-body text-body-lg text-on-surface-muted">
                Ceritakan apa yang kamu butuhkan dan temukan layanan yang tepat
                bersama AYSIE.
              </p>
            </div>
            <Link
              href="/kontak"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded border-2 border-ink bg-accent text-on-accent font-body text-label-lg shadow-[3px_3px_0px_#000000] transition-[transform,box-shadow] duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000] active:translate-x-0 active:translate-y-0 active:shadow-none"
            >
              <span>Hubungi AYSIE</span>
              <Icon name="arrow_forward" className="text-title-md" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
