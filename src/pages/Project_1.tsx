import HeroSection from "@/components/Project_1/HeroSection";
import AboutSection from "@/components/Project_1/AboutSection";
import ApartmentTypes from "@/components/Project_1/ApartmentTypes";
import WhyChooseSection from "@/components/Project_1/InventorySection";
import ArchitectureSection from "@/components/Project_1/ArchitectureSection";
import LifestyleSection from "@/components/Project_1/LifestyleSection";
import AmenitiesSection from "@/components/Project_1/AmenitiesSection";
import CeoSection from "@/components/CeoSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const Explore = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <ApartmentTypes />
      <WhyChooseSection />
      <ArchitectureSection />
      <LifestyleSection />
      <AmenitiesSection />
      <CeoSection />
      <Footer />
    </main>
  );
};

export default Explore;
