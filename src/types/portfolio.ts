export type PortfolioFilter = "website" | "office" | "kreatif" | "digital";

export type PortfolioMockup = PortfolioFilter;

export interface PortfolioProject {
  id: string;
  filter: PortfolioFilter;
  categoryLabel: string;
  status: "Contoh Konsep";
  title: string;
  description: string;
  modalTitle: string;
  modalDescription: string;
  span: 5 | 7;
  mockup: PortfolioMockup;
}

export interface PortfolioPreviewItem {
  title: string;
  categoryLabel: string;
  mockup: "office" | "website" | "kreatif" | "digital";
}
