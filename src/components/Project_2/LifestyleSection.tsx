import { motion } from "framer-motion";
import { Hospital, ShoppingBag, UtensilsCrossed, Music, GraduationCap, School, Pill, TreePine } from "lucide-react";
import { TextAnimate } from "../ui/text-animate";
import SectionHeading from "../ui/section-heading";
import { AnimatedSection, fadeInUp, staggerContainer } from "../AnimatedSection";

const lifestyleItems = [
  {
    icon: Hospital,
    title: "Hospitals",
    desc: "Top medical institutions located nearby ensuring healthcare is always accessible.",
  },
  {
    icon: ShoppingBag,
    title: "Shopping Malls",
    desc: "Major shopping destinations within minutes for all your retail needs.",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    desc: "Diverse dining options from local favorites to international cuisine.",
  },
  {
    icon: Music,
    title: "Entertainment",
    desc: "Entertainment venues and recreational activities for the whole family.",
  },
  {
    icon: GraduationCap,
    title: "Universities",
    desc: "Renowned educational institutions in close proximity for higher education.",
  },
  {
    icon: School,
    title: "Schools",
    desc: "Quality schools nearby providing excellent education for children.",
  },
  {
    icon: Pill,
    title: "Pharmacies",
    desc: "Pharmacies and medical stores available around the clock.",
  },
  {
    icon: TreePine,
    title: "Parks",
    desc: "Green spaces and parks for outdoor activities and relaxation.",
  },
];

const LifestyleSection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <AnimatedSection className="text-center flex flex-col gap-4 mx-auto max-w-xl items-center sm:mb-12 mb-10">
          <SectionHeading text="Neighbourhood" />
          <TextAnimate
            duration={0.5}
            once
            animation="blurIn"
            as="h2"
            className="section-heading"
          >
            Advantages of Dayim Marketing Apartments.
          </TextAnimate>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {lifestyleItems.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              className="bg-[#f3f3f3] rounded-[32px] xl:py-10 md:py-8 py-6 xl:px-8 px-6 hover-lift group flex md:flex-col lg:gap-8 sm:gap-6 gap-4"
            >
              <div className="w-[45px] md:w-[60px] h-[45px] md:h-[60px] flex-shrink-0 rounded-full bg-primary-foreground text-background-foreground flex items-center justify-center">
                <item.icon size={20} />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-lg md:text-2xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LifestyleSection;
