export type CategorySlug =
  | "joki-office"
  | "jasa-kreatif"
  | "pembuatan-website"
  | "solusi-digital"
  | "data-administrasi"
  | "karier-personal";

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface Category {
  number: string;
  slug: CategorySlug;
  name: string;
  /** Short description on the home category cards. */
  cardDescription: string;
  /** Description in the category page hero. */
  heroDescription: string;
  icon: string;
  bgClass: string;
  hoverBgClass: string;
  tags: string[];
  includesTitle: string;
  /** Bullets; **text** marks bold segments. */
  includes: string[];
  /** Optional ethics note; **text** marks bold segments. */
  ethics?: string;
  faqs: CategoryFaq[];
}
