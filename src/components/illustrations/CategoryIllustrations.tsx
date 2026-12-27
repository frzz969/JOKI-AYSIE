import type { ComponentType } from "react";
import type { CategorySlug } from "@/types/category";
import { cn } from "@/lib/utils";

interface CategoryIllustrationProps {
  className?: string;
}

function JokiOfficeIllustration({ className }: CategoryIllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" className={cn("h-full w-full", className)} aria-hidden="true" focusable="false">
      <rect x="26" y="38" width="62" height="84" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <rect x="34" y="46" width="46" height="7" rx="3" fill="#000000" />
      <rect x="34" y="60" width="34" height="4" rx="2" fill="#4A4550" />
      <rect x="34" y="70" width="42" height="4" rx="2" fill="#4A4550" />
      <rect x="34" y="80" width="28" height="4" rx="2" fill="#4A4550" />
      <rect x="34" y="96" width="52" height="26" rx="4" fill="#EFE7FF" stroke="#000000" strokeWidth="1.5" />
      <rect x="112" y="38" width="66" height="64" rx="6" fill="#EFE7FF" stroke="#000000" strokeWidth="2" />
      <line x1="126" y1="52" x2="170" y2="52" stroke="#000000" strokeWidth="2" />
      <line x1="126" y1="66" x2="168" y2="66" stroke="#000000" strokeWidth="2" />
      <line x1="126" y1="80" x2="160" y2="80" stroke="#000000" strokeWidth="2" />
      <rect x="126" y="94" width="16" height="16" rx="3" fill="#C6FF33" stroke="#000000" strokeWidth="2" />
      <rect x="150" y="94" width="16" height="16" rx="3" fill="#7D39EB" stroke="#000000" strokeWidth="2" />
      <rect x="174" y="94" width="16" height="16" rx="3" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <circle cx="182" cy="126" r="12" fill="none" stroke="#000000" strokeWidth="2" />
      <line x1="182" y1="120" x2="182" y2="132" stroke="#000000" strokeWidth="2" />
    </svg>
  );
}

function JasaKreatifIllustration({ className }: CategoryIllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" className={cn("h-full w-full", className)} aria-hidden="true" focusable="false">
      <rect x="24" y="36" width="152" height="96" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <rect x="24" y="36" width="152" height="26" rx="6" fill="#000000" />
      <circle cx="42" cy="49" r="4" fill="#C6FF33" />
      <circle cx="54" cy="49" r="4" fill="#7D39EB" />
      <path d="M96 84 L118 66 L140 84 Z" fill="#000000" />
      <rect x="24" y="142" width="152" height="4" fill="#000000" />
      <rect x="24" y="148" width="96" height="4" fill="#000000" />
    </svg>
  );
}

function PembuatanWebsiteIllustration({ className }: CategoryIllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" className={cn("h-full w-full", className)} aria-hidden="true" focusable="false">
      <rect x="24" y="36" width="104" height="80" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <rect x="24" y="36" width="104" height="22" rx="6" fill="#000000" />
      <rect x="34" y="50" width="84" height="6" rx="3" fill="#C6FF33" />
      <rect x="34" y="62" width="70" height="4" rx="2" fill="#4A4550" />
      <rect x="34" y="72" width="84" height="4" rx="2" fill="#4A4550" />
      <rect x="34" y="82" width="56" height="4" rx="2" fill="#4A4550" />
      <rect x="136" y="58" width="40" height="78" rx="6" fill="#E6F2FF" stroke="#000000" strokeWidth="2" />
      <rect x="24" y="124" width="152" height="4" fill="#000000" />
    </svg>
  );
}

function SolusiDigitalIllustration({ className }: CategoryIllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" className={cn("h-full w-full", className)} aria-hidden="true" focusable="false">
      <rect x="24" y="36" width="104" height="88" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <rect x="24" y="36" width="104" height="24" rx="6" fill="#000000" />
      <circle cx="42" cy="48" r="4" fill="#C6FF33" />
      <circle cx="54" cy="48" r="4" fill="#7D39EB" />
      <rect x="34" y="62" width="70" height="5" rx="2" fill="#000000" />
      <rect x="34" y="72" width="84" height="5" rx="2" fill="#000000" />
      <rect x="34" y="82" width="56" height="5" rx="2" fill="#000000" />
      <path d="M136 62 L176 62 L176 98 L136 98 Z" fill="#FFF7E0" stroke="#000000" strokeWidth="2" />
      <line x1="152" y1="62" x2="152" y2="98" stroke="#000000" strokeWidth="1.5" />
      <rect x="152" y="78" width="16" height="12" rx="2" fill="#C6FF33" stroke="#000000" strokeWidth="1.5" />
    </svg>
  );
}

function DataAdministrasiIllustration({ className }: CategoryIllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" className={cn("h-full w-full", className)} aria-hidden="true" focusable="false">
      <rect x="24" y="36" width="152" height="88" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <line x1="38" y1="52" x2="162" y2="52" stroke="#000000" strokeWidth="1.5" />
      <line x1="38" y1="68" x2="162" y2="68" stroke="#000000" strokeWidth="1.5" />
      <line x1="38" y1="84" x2="162" y2="84" stroke="#000000" strokeWidth="1.5" />
      <rect x="38" y="58" width="52" height="8" rx="4" fill="#000000" />
      <rect x="116" y="58" width="36" height="8" rx="4" fill="#000000" />
      <rect x="38" y="74" width="84" height="8" rx="4" fill="#000000" />
      <rect x="132" y="74" width="28" height="8" rx="4" fill="#000000" />
      <rect x="38" y="90" width="104" height="8" rx="4" fill="#000000" />
      <circle cx="172" cy="100" r="12" fill="none" stroke="#000000" strokeWidth="2" />
    </svg>
  );
}

function KarierPersonalIllustration({ className }: CategoryIllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" className={cn("h-full w-full", className)} aria-hidden="true" focusable="false">
      <rect x="24" y="36" width="72" height="88" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <circle cx="44" cy="58" r="10" fill="#C6FF33" stroke="#000000" strokeWidth="2" />
      <rect x="60" y="54" width="40" height="8" rx="3" fill="#000000" />
      <rect x="60" y="68" width="56" height="4" rx="2" fill="#4A4550" />
      <rect x="60" y="78" width="44" height="4" rx="2" fill="#4A4550" />
      <rect x="60" y="88" width="60" height="4" rx="2" fill="#4A4550" />
      <rect x="112" y="36" width="64" height="88" rx="6" fill="#E7F8EE" stroke="#000000" strokeWidth="2" />
      <rect x="124" y="50" width="40" height="6" rx="3" fill="#000000" />
      <rect x="124" y="62" width="56" height="4" rx="2" fill="#4A4550" />
      <rect x="124" y="72" width="40" height="4" rx="2" fill="#4A4550" />
      <path d="M148 36 L148 96" stroke="#000000" strokeWidth="2" />
      <path d="M148 66 L132 82 L148 98" fill="none" stroke="#000000" strokeWidth="2" />
    </svg>
  );
}

export const categoryIllustrations: Record<CategorySlug, ComponentType<CategoryIllustrationProps>> = {
  "joki-office": JokiOfficeIllustration,
  "jasa-kreatif": JasaKreatifIllustration,
  "pembuatan-website": PembuatanWebsiteIllustration,
  "solusi-digital": SolusiDigitalIllustration,
  "data-administrasi": DataAdministrasiIllustration,
  "karier-personal": KarierPersonalIllustration,
};
