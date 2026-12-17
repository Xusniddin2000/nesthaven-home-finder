import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedProperties from "@/components/FeaturedProperties";
import Features from "@/components/Features";
import HomeSections from "@/components/HomeSections";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <FeaturedProperties />
        <Features />
        <HomeSections />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
