import HeroSection from "@/components/Project_2/HeroSection";
import AboutSection from "@/components/Project_2/AboutSection";
import ApartmentTypes from "@/components/Project_2/ApartmentTypes";
import InventorySection from "@/components/Project_2/InventorySection";
import ArchitectureSection from "@/components/Project_2/ArchitectureSection";
import LifestyleSection from "@/components/Project_2/LifestyleSection";
import AmenitiesSection from "@/components/Project_2/AmenitiesSection";
import CeoSection from "@/components/CeoSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const Project_2 = () => {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <ApartmentTypes />
      <InventorySection />
      <ArchitectureSection />
      <LifestyleSection />
      <AmenitiesSection />
      <CeoSection />
      <Footer />
    </main>
  );
};

export default Project_2;
