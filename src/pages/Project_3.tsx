import HeroSection from "@/components/Project_3/HeroSection";
import AboutSection from "@/components/Project_3/AboutSection";
import ApartmentTypes from "@/components/Project_3/ApartmentTypes";
import ArchitectureSection from "@/components/Project_3/ArchitectureSection";
import LifestyleSection from "@/components/Project_3/LifestyleSection";
import AmenitiesSection from "@/components/Project_3/AmenitiesSection";
import InventorySection from "@/components/Project_3/InventorySection";
import CeoSection from "@/components/CeoSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";


const Project_3 = () => {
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

export default Project_3;
