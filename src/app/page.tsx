import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { CategoryShowcase } from "@/components/sections/CategoryShowcase";
import { WhyAysie } from "@/components/sections/WhyAysie";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { PopularServices } from "@/components/sections/PopularServices";
import { OrderSteps } from "@/components/sections/OrderSteps";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      <SiteHeader
        mode="home"
        homeMobile
        active="beranda"
        cta={{
          kind: "order",
          label: "Pesan Jasa",
          service: "Konsultasi Umum",
          price: "Konsultasi",
          variant: "home",
        }}
        announcement={{ showBadge: true, showCatalogLink: true }}
      />
      <main className="flex-1">
        <Hero />
        <CategoryShowcase />
        <WhyAysie />
        <PortfolioPreview />
        <PopularServices />
        <OrderSteps />
        <CtaBanner />
      </main>
      <Footer variant="full" />
    </>
  );
}
