import { contact } from "@/config/contact";

export type OrderModalVariant = "home" | "list" | "category";

export function whatsappUrl(
  message: string,
  phone: string = contact.whatsappNumber,
): string {
  const normalized = phone.replace(/\D/g, "");
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

/** Builds the auto-generated order message, copied from the Stitch page scripts. */
export function orderMessage(
  variant: OrderModalVariant,
  service: string,
  price: string,
  name = "",
  note = "",
): string {
  if (variant === "category") {
    return `Halo AYSIE! Saya tertarik memesan layanan *${service}* (${price}). Boleh konsultasi detailnya?`;
  }

  const sender = name.trim() ? ` (${name.trim()})` : "";

  if (variant === "list") {
    return `Halo AYSIE! Saya${sender} tertarik dengan layanan *${service}* (${price}). Boleh konsultasi detailnya? Terima kasih!`;
  }

  const trimmedNote = note.trim();
  return (
    `Halo AYSIE! Saya${sender} tertarik dengan layanan *${service}* (${price}).` +
    (trimmedNote ? `\n\nKebutuhan saya: ${trimmedNote}` : "") +
    "\n\nBoleh konsultasi detail dan estimasi pengerjaannya? Terima kasih!"
  );
}

export interface ConsultationInput {
  name: string;
  whatsapp: string;
  category: string;
  service?: string;
  need: string;
  deadline?: string;
}

export function consultationMessage(input: ConsultationInput): string {
  const service = input.service?.trim() || "-";
  const deadline = input.deadline?.trim() || "Fleksibel";
  return [
    `Halo AYSIE! Saya ${input.name.trim()} (${input.whatsapp.trim()}).`,
    `Kategori: ${input.category}`,
    `Layanan: ${service}`,
    `Tenggat: ${deadline}`,
    "",
    "Kebutuhan:",
    input.need.trim(),
  ].join("\n");
}
