import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { AnimatedSection, staggerContainer, fadeInUp } from "@/components/AnimatedSection";
import SectionHeading from "@/components/ui/section-heading";
import { TextAnimate } from "@/components/ui/text-animate";
import projectImg1 from "@/assets/property-1.png";
import projectImg2 from "@/assets/property-3.jpg";
import projectImg3 from "@/assets/property-5.jpg";

const projects = [
  {
    title: "Dayim Signature",
    href: "/dayim-signature-apartments",
    image: projectImg1,
    subtitle: "Luxury living with modern amenities",
  },
  {
    title: "Dayim Living",
    href: "/dayim-living",
    image: projectImg2,
    subtitle: "Comfortable and affordable apartments",
  },
  {
    title: "Dayim Zindagi",
    href: "/dayim-zindagi",
    image: projectImg3,
    subtitle: "Your dream home in Lahore",
  },
];

const ProjectsPage = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      <section className="section-padding">
        <div className="container-custom">
          <AnimatedSection className="lg:mb-12 mb-10 flex flex-col gap-4 max-w-3xl">
            <SectionHeading text="Our Projects" />
            <TextAnimate
              duration={0.5}
              once
              animation="blurIn"
              as="h2"
              className="section-heading"
            >
              Choose from our featured developments
            </TextAnimate>
          </AnimatedSection>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {projects.map((proj) => (
              <motion.div key={proj.title} variants={fadeInUp} className="group rounded-2xl overflow-hidden border border-border">
                <Link to={proj.href} className="block relative">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <div className="bg-background/90 backdrop-blur-sm rounded-xl px-4 py-3">
                      <p className="text-foreground text-lg font-semibold">
                        {proj.title}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {proj.subtitle}
                      </p>
                    </div>
                  </div>
                </Link>
                <div className="p-4">
                  <Link
                    to={proj.href}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    View project details
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectsPage;

