import {
  TrendingUp,
  Users,
  Building,
  Lightbulb,
  BarChart3,
  Settings,
} from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection, staggerContainer, fadeInUp } from "./AnimatedSection";
import SectionHeading from "@/components/ui/section-heading";
import { TextAnimate } from "./ui/text-animate";

const services = [
  {
    icon: TrendingUp,
    title: "Apartment Sales",
    description:
      "Explore the advantages of owning an apartment at Dayim Marketing Apartments and enjoy a comfortable lifestyle in one of Lahore’s most desirable locations.",
  },
  {
    icon: Users,
    title: "Buyer Guidance",
    description:
      "We offer personalized support at every step of the buying journey, ensuring you choose the perfect apartment that aligns with your lifestyle and financial goals.",
  },
  {
    icon: Building,
    title: "Prime Location",
    description:
      "Situated in a well-connected area of Lahore, providing easy access to major routes and essential city amenities.",
  },
  {
    icon: Lightbulb,
    title: "Investment Opportunity",
    description:
      "Discover a smart investment opportunity with apartments in one of Lahore’s most promising locations, ensuring consistent value appreciation and long-term benefits.",
  },
  {
    icon: BarChart3,
    title: "Quality Construction",
    description:
      "Built with high-quality materials and modern design to ensure comfortable everyday living.",
  },
  {
    icon: Settings,
    title: "Limited Units Available",
    description:
      "With only a few apartments remaining, now is the perfect time to take advantage of this exclusive opportunity in Lahore.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <AnimatedSection className="text-center flex flex-col gap-4 mx-auto max-w-xl items-center sm:mb-12 mb-10">
          <SectionHeading text="Why Choose Us" />
          <TextAnimate
            duration={0.5}
            once
            animation="blurIn"
            as="h2"
            className="section-heading"
          >
            Explore the advantages of owning an apartment at Dayim Marketing Apartments
          </TextAnimate>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeInUp}
              className="bg-[#f3f3f3] rounded-[32px] xl:py-10 md:py-8 py-6 xl:px-8 px-6 hover-lift group flex md:flex-col lg:gap-8 sm:gap-6 gap-4"
            >
              <div className="w-[45px] md:w-[60px] h-[45px] md:h-[60px] flex-shrink-0 rounded-full bg-primary-foreground text-background-foreground flex items-center justify-center">
                <service.icon size={20} />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-lg md:text-2xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
