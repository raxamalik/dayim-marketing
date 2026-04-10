import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import PropertyCard from "@/components/PropertyCard";
import AboutSection from "@/components/AboutSection";
import AgentsSection from "@/components/AgentsSection";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import CeoSection from "@/components/CeoSection";
import FeaturedSection from "@/components/FeaturedSection";
import Layout from "@/layout/Layout";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash;
    if (!hash) return;

    const id = hash.replace("#", "");

    // Give the DOM a moment to paint sections before scrolling.
    const t = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;

      // Offset for fixed navbar (md:h-20, h-16)
      const navOffset = window.innerWidth >= 768 ? 80 : 64;
      const y =
        el.getBoundingClientRect().top + window.scrollY - navOffset - 8;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }, 0);

    return () => window.clearTimeout(t);
  }, [location.hash]);

  return (
    <Layout>
      <Hero />
      <ServicesSection />
      <WhyChooseUs />
      <FeaturedSection />
      <AboutSection />
      <AgentsSection />
      <Testimonials />
      <FAQSection />
      <ContactSection />
      <CeoSection />
    </Layout>
  );
};

export default Index;
