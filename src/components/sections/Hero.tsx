import { HomeHeroIllustration } from "@/components/illustrations/ServiceIllustrations";
import { OrderButton } from "@/components/order/OrderButton";
import { Icon } from "@/components/ui/Icon";

export function Hero() {
  return (
    <section className="border-b-2 border-ink bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full border-2 border-ink bg-accent text-on-accent">
            <span className="font-label text-label-sm">
              Your Needs, Our Solutions.
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Banyak Kebutuhan, Satu Tempat untuk Menemukan{" "}
            <span className="text-primary">Solusinya.</span>
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
            AYSIE hadir membantu berbagai kebutuhan kreatif, digital, dokumen,
            dan administrasi melalui layanan yang praktis, fleksibel, dan mudah
            dijangkau.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#kategori-jasa"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border-2 border-ink bg-primary text-on-primary font-body shadow-[3px_3px_0px_#000000] transition-transform duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000000]"
            >
              <span className="font-body text-label-lg">Jelajahi Layanan</span>
              <Icon name="arrow_downward" className="text-title-md" />
            </a>
            <OrderButton
              service="Konsultasi Kebutuhan"
              price="Konsultasi"
              variant="home"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded border-2 border-ink bg-surface text-on-surface font-body shadow-[3px_3px_0px_#000000] transition-transform duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-surface-subtle"
            >
              <span className="font-body text-label-lg">Konsultasi Sekarang</span>
            </OrderButton>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-on-surface-muted">
            <span className="inline-flex items-center gap-1.5 font-body text-body-sm">
              <Icon name="check_circle" className="text-title-md text-primary" />
              Pelajar, Mahasiswa, Pekerja &amp; UMKM
            </span>
            <span className="inline-flex items-center gap-1.5 font-body text-body-sm">
              <Icon name="check_circle" className="text-title-md text-primary" />
              Harga &amp; estimasi transparan di awal
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-lg border-2 border-ink bg-surface-subtle p-5 sm:p-6 shadow-[5px_5px_0px_#000000]">
            <HomeHeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
