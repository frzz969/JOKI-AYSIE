import type { Metadata } from "next";
import { ServiceCatalog } from "@/components/catalog/ServiceCatalog";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Semua Layanan",
  description:
    "Jelajahi seluruh layanan AYSIE Joki & Solutions: dokumen dan presentasi, kreatif, pembuatan website, solusi digital, data, serta karier.",
};

export default function LayananPage() {
  return (
    <>
      <SiteHeader
        mode="home"
        active="layanan"
        cta={{
          kind: "order",
          label: "Pesan Jasa",
          service: "Konsultasi Katalog Layanan",
          price: "Konsultasi",
          variant: "list",
        }}
        announcement={{ showBadge: true }}
      />
      <main className="flex-1">
        <ServiceCatalog />
      </main>
      <Footer variant="full" />
    </>
  );
}
