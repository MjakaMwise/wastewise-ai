import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CTASection } from "@/components/home/CTASection";
import { usePageMeta } from "@/hooks/use-page-meta";

const Index = () => {
  usePageMeta(
    "Dessmi Ltd | Professional Waste Management in Mombasa, Kenya",
    "Waste collection, fumigation, cleaning and recycling for businesses in Mombasa and across Kenya. Ask Dessmi Ltd for a free quote.",
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesPreview />
        <WhyChooseUs />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
