import property8 from "@/assets/property-8.jpg";
import logo from "@/assets/dayim_logo_gray.jpeg";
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
              Dayim Living Apartments
            </TextAnimate>
            <p className="text-muted-foreground mb-8 max-w-md leading-relaxed font-light">
              Dayim Living Apartments is a premium luxury residential project developed by Dayim Marketing. Ideally located in one of Lahore’s central neighborhoods, it offers residents convenient access to the city’s major attractions. Approved by the LDA, the project features contemporary, elegant, and spacious living spaces tailored to modern lifestyles, while still embracing traditional values of comfortable living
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
                href="https://dayimmarketing.com/payment_plans/catalogue-3.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-foreground text-foreground text-[13px] font-semibold tracking-[0.5px] uppercase px-6 py-3 rounded-full hover:bg-foreground hover:text-background transition"
              >
                Catalogue
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="rounded-3xl overflow-hidden aspect-[1/1]">
              <img
                src={property8}
                alt="Luxury property exterior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
