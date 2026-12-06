import { HeroSection } from "@/components/sections/HeroSection";
import { MagazineCarouselSection } from "@/components/sections/MagazineCarouselSection";
import { PageFeatureSection } from "@/components/sections/PageFeatureSection";
import { StoreFeatureSection } from "@/components/sections/StoreFeatureSection";
import { GrowFeatureSection } from "@/components/sections/GrowFeatureSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MagazineCarouselSection />
      <PageFeatureSection />
      <StoreFeatureSection />
      <GrowFeatureSection />
      <FaqSection />
      <Footer />
    </>
  );
}
