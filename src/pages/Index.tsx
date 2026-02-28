import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import NewsSection from "@/components/NewsSection";
import FinanceSection from "@/components/FinanceSection";
import EntitiesSection from "@/components/EntitiesSection";
import ChatPreview from "@/components/ChatPreview";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <NewsSection />
      <FinanceSection />
      <EntitiesSection />
      <ChatPreview />
      <Footer />
    </div>
  );
};

export default Index;
