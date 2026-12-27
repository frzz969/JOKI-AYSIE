import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const reasons = [
  {
    icon: "bolt",
    boxClass: "bg-accent text-on-accent",
    title: "Praktis",
    description:
      "Berbagai kebutuhan tersedia dalam satu tempat, tanpa harus mencari penyedia berbeda-beda.",
  },
  {
    icon: "tune",
    boxClass: "bg-primary-soft text-primary",
    title: "Fleksibel",
    description:
      "Layanan dapat disesuaikan dengan kebutuhan, format, maupun tenggat waktu yang kamu miliki.",
  },
  {
    icon: "receipt_long",
    boxClass: "bg-primary-soft text-primary",
    title: "Transparan",
    description:
      "Rincian layanan, cakupan pekerjaan, dan estimasi harga dijelaskan sejak awal sebelum pengerjaan.",
  },
  {
    icon: "forum",
    boxClass: "bg-accent text-on-accent",
    title: "Komunikatif",
    description:
      "Bisa konsultasi terlebih dahulu untuk berdiskusi dan memastikan solusi yang paling pas.",
  },
];

export function WhyAysie() {
  return (
    <section className="border-b-2 border-ink bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-label text-label-md text-primary">
            KEUNGGULAN KAMI
          </span>
          <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface">
            Mengapa Memilih AYSIE?
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Kami merancang alur layanan yang jelas, ramah, dan tidak berbelit
            agar kebutuhanmu cepat terselesai.
          </p>
          {/* Decorative editorial mark: a big outlined numeral set in the margins. */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:flex select-none flex-col gap-1"
          >
            <span className="font-display text-headline-lg text-transparent" style={{ WebkitTextStroke: "2px #000000" }}>
              01
            </span>
            <span className="font-display text-headline-lg text-transparent" style={{ WebkitTextStroke: "2px #000000" }}>
              02
            </span>
            <span className="font-display text-headline-lg text-transparent" style={{ WebkitTextStroke: "2px #000000" }}>
              03
            </span>
            <span className="font-display text-headline-lg text-transparent" style={{ WebkitTextStroke: "2px #000000" }}>
              04
            </span>
          </div>
        </div>
        <div className="lg:col-span-7 flex flex-col border-t-2 border-ink">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group grid grid-cols-[auto_1fr] items-start gap-4 border-b border-ink/20 py-5 first:border-t"
            >
              <span
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border-2 border-ink transition-transform duration-200 ease-out group-hover:-rotate-3",
                  reason.boxClass,
                )}
              >
                <Icon name={reason.icon} className="text-title-md" />
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">
                  {reason.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
