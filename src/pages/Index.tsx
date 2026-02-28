import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CulturalTreasuresSection from "@/components/CulturalTreasuresSection";
import CulturalMapSection from "@/components/CulturalMapSection";
import FeaturesSection from "@/components/FeaturesSection";
import AIGuideSection from "@/components/AIGuideSection";
import StoriesSection from "@/components/StoriesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CulturalTreasuresSection />
      <CulturalMapSection />
      <FeaturesSection />
      <AIGuideSection />
      <StoriesSection />
      <Footer />
    </div>
  );
};

export default Index;
