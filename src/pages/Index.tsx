import { usePageTitle } from "@/hooks/use-page-title";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AgenticAISection from "@/components/AgenticAISection";
import AgenticSolutionsSection from "@/components/AgenticSolutionsSection";
import IndustriesSection from "@/components/IndustriesSection";
import OutSystemsSection from "@/components/OutSystemsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  usePageTitle();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <OutSystemsSection />
      <AgenticAISection />
      <AgenticSolutionsSection />
      <IndustriesSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
