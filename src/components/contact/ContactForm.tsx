"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Icon } from "@/components/ui/Icon";
import { categories } from "@/data/categories";
import { consultationMessage, whatsappUrl } from "@/lib/whatsapp";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Nama wajib diisi."),
  whatsapp: z
    .string()
    .trim()
    .min(1, "Nomor WhatsApp wajib diisi.")
    .regex(
      /^[0-9+\-\s()]{8,}$/,
      "Masukkan nomor WhatsApp yang valid (minimal 8 digit).",
    ),
  category: z.string().min(1, "Pilih kategori layanan."),
  service: z.string().optional(),
  description: z.string().trim().min(1, "Ceritakan singkat kebutuhanmu."),
  deadline: z.string().optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

const inputClass =
  "w-full rounded-sm border-2 border-ink bg-surface px-3.5 py-3 font-body text-body-md text-on-surface transition-shadow duration-150 placeholder:text-on-surface-muted/80 focus:border-primary focus:ring-4 focus:ring-primary/15 aria-invalid:border-[#B42318]";

function StepLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="flex items-center gap-2 font-label text-label-sm text-on-surface-muted">
      <span
        aria-hidden="true"
        className="flex h-6 w-8 items-center justify-center rounded-full bg-primary-soft font-label text-label-sm text-primary"
      >
        {number}
      </span>
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-ink/10" />
    </p>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="flex items-start gap-1.5 font-body text-body-sm text-[#B42318]"
    >
      <Icon name="error" className="text-body-md" />
      {message}
    </p>
  );
}

export function ContactForm() {
  const [waLink, setWaLink] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      whatsapp: "",
      category: categories[0]?.name ?? "",
      service: "",
      description: "",
      deadline: "",
    },
  });

  const onValid = (values: ContactValues) => {
    const message = consultationMessage({
      name: values.name,
      whatsapp: values.whatsapp,
      category: values.category,
      service: values.service,
      need: values.description,
      deadline: values.deadline,
    });
    setWaLink(whatsappUrl(message));
  };

  const onInvalid = () => {
    toast.error("Periksa kembali isian yang ditandai.");
  };

  return (
    <>
      <form
        noValidate
        onSubmit={handleSubmit(onValid, onInvalid)}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-4">
          <StepLabel number="01">DATA DIRI</StepLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-lg text-on-surface">
                Nama
              </span>
              <input
                type="text"
                placeholder="Nama lengkap / panggilan"
                autoComplete="name"
                aria-required="true"
                aria-invalid={errors.name ? "true" : undefined}
                aria-describedby={errors.name ? "cf-name-error" : undefined}
                className={inputClass}
                {...register("name")}
              />
              <FieldError id="cf-name-error" message={errors.name?.message} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-lg text-on-surface">
                Kontak WhatsApp
              </span>
              <input
                type="tel"
                placeholder="0812xxxxxxxx"
                autoComplete="tel"
                aria-required="true"
                aria-invalid={errors.whatsapp ? "true" : undefined}
                aria-describedby={errors.whatsapp ? "cf-wa-error" : undefined}
                className={inputClass}
                {...register("whatsapp")}
              />
              <FieldError id="cf-wa-error" message={errors.whatsapp?.message} />
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <StepLabel number="02">KEBUTUHAN</StepLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-lg text-on-surface">
                Kategori Layanan
              </span>
              <select className={inputClass} {...register("category")}>
                {categories.map((category) => (
                  <option key={category.slug} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
              <FieldError
                id="cf-cat-error"
                message={errors.category?.message}
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-label-lg text-on-surface">
                Layanan yang Diminati{" "}
                <span className="font-body font-normal text-on-surface-muted">
                  (opsional)
                </span>
              </span>
              <input
                type="text"
                placeholder="Contoh: Desain PowerPoint / CV ATS"
                className={inputClass}
                {...register("service")}
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-lg text-on-surface">
              Deskripsi Kebutuhan
            </span>
            <textarea
              rows={4}
              placeholder="Ceritakan singkat apa yang ingin dikerjakan, jumlah halaman/durasi, atau referensi yang kamu punya..."
              aria-required="true"
              aria-invalid={errors.description ? "true" : undefined}
              aria-describedby={errors.description ? "cf-desc-error" : undefined}
              className={inputClass}
              {...register("description")}
            />
            <FieldError
              id="cf-desc-error"
              message={errors.description?.message}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-lg text-on-surface">
              Tenggat Waktu{" "}
              <span className="font-body font-normal text-on-surface-muted">
                (opsional)
              </span>
            </span>
            <input
              type="text"
              placeholder="Contoh: 3 hari lagi / Jumat sore / Fleksibel"
              className={inputClass}
              {...register("deadline")}
            />
          </label>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded border-2 border-ink bg-primary px-6 py-3.5 font-body text-label-lg text-on-primary shadow-[4px_4px_0px_#000000] transition-[translate,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none sm:w-auto sm:self-start"
          >
            <span>Kirim Permintaan</span>
            <Icon name="send" className="text-title-md" />
          </button>
          <p className="flex items-start gap-1.5 font-body text-body-sm text-on-surface-muted">
            <Icon name="info" className="shrink-0 text-body-md" />
            Tombol ini hanya menyiapkan pesan konsultasi. Kamu tetap mengirimnya
            sendiri lewat WhatsApp setelah menekan tombol di bawah.
          </p>
        </div>
      </form>

      {waLink && (
        <div
          role="status"
          className="animate-fade-in mt-6 flex flex-col gap-4 rounded-md border-2 border-ink bg-accent p-5 text-on-accent shadow-[4px_4px_0px_#000000] sm:p-6"
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-surface text-on-surface"
            >
              <Icon name="check" className="text-title-lg" />
            </span>
            <div>
              <h3 className="font-headline text-title-lg text-on-accent">
                Permintaan Siap Dikirim!
              </h3>
              <p className="mt-1 font-body text-body-md text-on-accent">
                Ringkasan konsultasimu sudah disiapkan. Klik tombol di bawah
                untuk langsung mengirimnya ke WhatsApp AYSIE.
              </p>
            </div>
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded border-2 border-ink bg-primary px-5 py-3 font-body text-label-lg text-on-primary shadow-[3px_3px_0px_#000000] transition-[translate,box-shadow] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            <span>Buka WhatsApp Sekarang</span>
            <Icon name="open_in_new" className="text-title-md" />
          </a>
        </div>
      )}
    </>
  );
}
