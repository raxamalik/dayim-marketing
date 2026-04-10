import property3 from "@/assets/property-3.jpg";
import { AnimatedSection } from "../AnimatedSection";
import SectionHeading from "../ui/section-heading";
import { TextAnimate } from "../ui/text-animate";

const AboutSection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
      <div className="grid md:grid-cols-2 gap-8 items-center">
          <AnimatedSection direction="left" className="flex flex-col gap-4 items-start">
            <SectionHeading text="About Project" />
            <TextAnimate
              duration={0.5}
              once
              animation="blurIn"
              as="h2"
              className="section-heading max-w-xl"
            >
              A New Chapter in Urban Living
            </TextAnimate>
            <p className="text-muted-foreground mb-8 max-w-md leading-relaxed font-light">
              Experience unmatched comfort and sophistication at Dayim Zindagi — a landmark in modern living. From smart studios to luxurious penthouses, every space is designed to merge elegance with functionality, giving you the lifestyle you deserve.
            </p>
            
            <div className="flex gap-4">
              <a
                href="https://dayimmarketing.com/payment_plans/plan2.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:gap-4 bg-foreground text-background rounded-full px-6 py-3 text-base font-light transition-all duration-300"
                >
                View Payment Plan
              </a>
              <a
                href="https://dayimmarketing.com/payment_plans/catalogue-4.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-foreground text-foreground text-[13px] font-semibold tracking-[0.5px] uppercase px-6 py-3 rounded-full hover:bg-foreground hover:text-background transition"
              >
                Catalogue
              </a>
            </div>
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

export default AboutSection;
