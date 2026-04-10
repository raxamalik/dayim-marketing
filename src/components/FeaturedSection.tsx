import { motion } from "framer-motion";
import { AnimatedSection, staggerContainer, fadeInUp } from "./AnimatedSection";
import SectionHeading from "@/components/ui/section-heading";
import { TextAnimate } from "./ui/text-animate";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import projectImg5 from "@/assets/property-5.jpg";
import projectImg7 from "@/assets/property-7.jpg";
import projectImg3 from "@/assets/property-3.jpg";

const projects = [
  {
    title: "Dayim Signature",
    href: "/dayim-signature-apartments",
    image: projectImg5,
    subtitle: "Luxury living with modern amenities",
  },
  {
    title: "Dayim Living",
    href: "/dayim-living",
    image: projectImg7,
    subtitle: "Comfortable and affordable apartments",
  },
  {
    title: "Dayim Zindagi",
    href: "/dayim-zindagi",
    image: projectImg3,
    subtitle: "Your dream home in Lahore",
  },
];

const FeaturedSection = () => {

  return (
    <section id="properties" className="section-padding">
      <div className="container-custom">
        <AnimatedSection className="lg:mb-12 mb-10 flex flex-col gap-4 max-w-3xl">
          <SectionHeading text="Featured Projects" />
          <TextAnimate
            duration={0.5}
            once
            animation="blurIn"
            as="h2"
            className="section-heading"
          >
            Explore our signature developments
          </TextAnimate>
        </AnimatedSection>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {projects.map((proj) => (
            <motion.div key={proj.title} variants={fadeInUp}>
              <Link to={proj.href} className="group block rounded-3xl overflow-hidden relative">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="bg-background/90 backdrop-blur-sm rounded-3xl px-4 py-3">
                    <p className="text-foreground text-lg font-semibold">
                      {proj.title}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {proj.subtitle}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
        <AnimatedSection className="text-center mt-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-foreground text-background rounded-full font-light transition-all hover:gap-6 duration-300"
          >
            View All Projects
            <ArrowRight size={18} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FeaturedSection;
