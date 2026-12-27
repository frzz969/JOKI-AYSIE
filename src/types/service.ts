import type { CategorySlug } from "./category";

/** Price filter buckets used by the catalog (matches the Stitch price-filter). */
export type PriceKind = "tetap" | "mulai" | "konsultasi";

export interface Service {
  id: string;
  category: CategorySlug;
  name: string;
  /** Longer description shown on the category page. */
  description: string;
  /** Short description shown in the all-services catalog. */
  listDescription: string;
  /** Nominal as shown after "Harga Contoh: ". */
  priceLabel: string;
  priceKind: PriceKind;
  estimate: string;
  popular?: boolean;
}

export interface HomePopularService {
  /** Matches a service id in services.ts so the card can resolve its illustration. */
  id: string;
  name: string;
  categoryLabel: string;
  categorySlug: CategorySlug;
  description: string;
  priceLabel: string;
  popular?: boolean;
}
