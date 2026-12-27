import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Lihat contoh karya dan proyek AYSIE Joki & Solutions untuk website, dokumen dan presentasi, video kreatif, serta solusi digital.",
};

export default function PortofolioPage() {
  return (
    <>
      <SiteHeader
        mode="simple"
        active="portofolio"
        cta={{
          kind: "link",
          label: "Pesan Jasa",
          href: "/kontak",
          primary: true,
        }}
      />
      <main className="flex-1">
        <PortfolioGallery />
      </main>
      <Footer
        variant="simple"
        note="© 2026 AYSIE Joki & Solutions. Your Needs, Our Solutions."
      />
    </>
  );
}
