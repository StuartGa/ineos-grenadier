import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LeasingSection } from "@/components/sections/LeasingSection";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { ModelsGrid } from "@/components/sections/ModelsGrid";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ModelsGrid />
        <CapabilitiesSection />
        <TestimonialsSection />
        <LeasingSection />
        <LocationsSection />
      </main>
      <Footer />
    </>
  );
}
