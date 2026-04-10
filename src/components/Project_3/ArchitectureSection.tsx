import SectionHeading from "../ui/section-heading";
import { AnimatedSection } from "../AnimatedSection";
import { TextAnimate } from "../ui/text-animate";
import property3 from "@/assets/property-3.jpg";

const architecture = [
  "Distinctive Design",
  "Integration with Surroundings",
  "Sustainable Features",
  "Innovative Use of Materials",
  "Accessibility",
  "Safety and Security",
];

const ArchitectureSection = () => {
  return (
    <section className="section-padding">

      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <AnimatedSection direction="left" className="flex flex-col gap-4 items-start">
            <SectionHeading text="Architecture" />
            <TextAnimate
              duration={0.5}
              once
              animation="blurIn"
              as="h2"
              className="section-heading max-w-xl"
            >
              World-Class Architecture
            </TextAnimate>
            <p className="text-muted-foreground mb-8 max-w-md leading-relaxed font-light">
              At Dayim Developers, we deliver what we promise — faster than expected. Our DSA project set a benchmark by completing the grey structure within one year, maintaining SALB concrete pouring every 20 days through meticulous planning, top-quality materials, and round-the-clock workforce.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src={property3}
                alt="Luxury property exterior"
                className="w-full h-full object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>















      
    </section>
  );
};

export default ArchitectureSection;
