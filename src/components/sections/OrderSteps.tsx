import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    boxClass: "bg-accent text-on-accent",
    title: "Pilih Layanan",
    description:
      "Jelajahi kategori dan temukan layanan yang sesuai dengan kebutuhanmu.",
  },
  {
    number: "02",
    boxClass: "bg-primary text-on-primary",
    title: "Hubungi AYSIE",
    description:
      "Klik tombol pesan dan jelaskan detail kebutuhan serta tenggat waktumu.",
  },
  {
    number: "03",
    boxClass: "bg-accent text-on-accent",
    title: "Terima Rincian",
    description:
      "Kami kirimkan rincian harga transparan dan estimasi waktu pengerjaan.",
  },
  {
    number: "04",
    boxClass: "bg-primary text-on-primary",
    title: "Konfirmasi & Mulai",
    description:
      "Setelah sepakat, pengerjaan langsung dimulai dengan update berkala.",
  },
];

export function OrderSteps() {
  return (
    <section className="border-b-2 border-ink bg-surface-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="max-w-2xl mb-12">
          <span className="font-label text-label-md text-primary">ALUR KERJA</span>
          <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-surface mt-1">
            Cara Pemesanan yang Sederhana
          </h2>
        </div>
        {/* Zigzag editorial timeline: big numbered nodes alternating sides. */}
        <ol className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {steps.map((step, index) => (
            <li
              key={step.number}
              className={cn(
                "group relative rounded-md border-2 border-ink bg-surface p-6 shadow-[3px_3px_0px_#000000] transition-[transform,box-shadow] duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000]",
                index % 2 === 0 ? "lg:mb-8" : "lg:mt-8",
              )}
            >
              <div className="flex items-center gap-4">
                <span
                  className={cn(
                    "flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-ink font-display text-headline-lg transition-transform duration-200 ease-out group-hover:rotate-6",
                    step.boxClass,
                  )}
                >
                  {step.number}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 font-body text-body-md text-on-surface-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
