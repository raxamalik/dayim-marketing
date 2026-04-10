import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import studio from "@/assets/property-11.png";
import onebed from "@/assets/property-12.jpg";
import twobed from "@/assets/property-13.jpg";
import commercialshop from "@/assets/property-14.jpg";
import commercialoffice from "@/assets/property-15.jpg";
import { AnimatedSection } from "../AnimatedSection";
import SectionHeading from "../ui/section-heading";
import { TextAnimate } from "../ui/text-animate";


const types = [
  {
    title: "Studio Apartments",
    slug: "studio",
    subtitle: "Smart & Modern",
    image: studio,
    description: "Smartly planned studio spaces that combine style, efficiency, and comfort for contemporary urban living.",
  },
  {
    title: "One Bed Apartments",
    slug: "apartment",
    subtitle: "Classic & Deluxe",
    image: onebed,
    description: "Spacious one-bedroom units offering the perfect blend of comfort and sophistication.",
  },
  {
    title: "Two Bed Apartments",
    slug: "apartment",
    subtitle: "Luxury",
    image: twobed,
    description: "Premium two-bedroom apartments with generous living areas and panoramic views of the city.",
  },
  {
    title: "Commercial Shops",
    slug: "shop",
    subtitle: "Compact & Premium",
    image: commercialshop,
    description: "Well-located commercial shops designed to maximize visibility, accessibility, and business potential.",
  },
  {
    title: "Commercial Offices",
    slug: "office",
    subtitle: "Refined & Premium",
    image: commercialoffice,
    description: "Modern office spaces designed for productivity, comfort, and a professional working environment.",
  },
];

const ApartmentTypes = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <AnimatedSection className="text-center flex flex-col gap-4 mx-auto max-w-xl items-center sm:mb-12 mb-10">
          <SectionHeading text="Signature Offerings" />
          <TextAnimate
            duration={0.5}
            once
            animation="blurIn"
            as="h2"
            className="section-heading"
            >
              Signature Offerings
          </TextAnimate>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {types.map((type, i) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group bg-background rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <Link to={`/dayim-signature-apartments/residences/${type.slug}`} className="block h-full">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={type.image}
                    alt={type.title}
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <p className="text-accent text-[11px] font-semibold tracking-[1.5px] uppercase mb-1">{type.subtitle}</p>
                  <h3 className="text-lg md:text-2xl font-semibold text-foreground">{type.title}</h3>
                  <p className="flex-1 text-base md:text-lg font-light text-muted-foreground leading-relaxed">{type.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApartmentTypes;
