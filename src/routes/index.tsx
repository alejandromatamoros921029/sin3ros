import { createFileRoute } from "@tanstack/react-router";
import { StickyHeader } from "@/components/sinterceros/StickyHeader";
import { SignalsSection } from "@/components/sinterceros/SignalsSection";
import { TrendingSection } from "@/components/sinterceros/TrendingSection";
import { WholesaleSection } from "@/components/sinterceros/WholesaleSection";
import { DealsSection } from "@/components/sinterceros/DealsSection";
import { MostSearchedSection } from "@/components/sinterceros/MostSearchedSection";
import { MarketIntelligence } from "@/components/sinterceros/MarketIntelligence";
import { CategoryGrid } from "@/components/sinterceros/CategoryGrid";
import { TrustBanner } from "@/components/sinterceros/TrustBanner";
import { Footer } from "@/components/sinterceros/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sin3ros · Demo del marketplace de Tecopos" },
      {
        name: "description",
        content:
          "Encuentra cualquier producto local en menos de 10 segundos. Tendencias, mayoristas, ofertas y los negocios más confiables del ecosistema Tecopos.",
      },
      { property: "og:title", content: "Sinterceros · Productos locales" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:description", content: "Toda la oferta del ecosistema Tecopos en una sola experiencia premium." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />
      <main className="pt-3 sm:pt-4">
        <SignalsSection />
        <CategoryGrid />
        <TrendingSection />
        <WholesaleSection />
        <DealsSection />
        <MostSearchedSection />
        <MarketIntelligence />
        <TrustBanner />
      </main>
      <Footer />
    </div>
  );
}
