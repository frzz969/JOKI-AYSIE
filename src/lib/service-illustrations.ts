import type { CategorySlug } from "@/types/category";
import type { Service } from "@/types/service";

/** Public folder per category under public/images/services. */
export const serviceIllustrationFolder: Record<CategorySlug, string> = {
  "joki-office": "office",
  "jasa-kreatif": "creative",
  "pembuatan-website": "website",
  "solusi-digital": "digital",
  "data-administrasi": "data",
  "karier-personal": "karier",
};

/** Path of the dedicated SVG illustration for a service (file name = service id). */
export function serviceIllustrationSrc(
  service: Pick<Service, "id" | "category">,
): string {
  return `/images/services/${serviceIllustrationFolder[service.category]}/${service.id}.svg`;
}
