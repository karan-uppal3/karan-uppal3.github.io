import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ResearchSection from "@/components/ResearchSection";
import NewsSection from "@/components/NewsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <HeroSection />
      <ResearchSection />
      <NewsSection />
    </div>
  );
};

export default Index;
