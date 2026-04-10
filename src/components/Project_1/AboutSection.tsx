import property5 from "@/assets/property-5.jpg";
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
              Dayim Signature Apartments
            </TextAnimate>
            <p className="text-muted-foreground mb-8 max-w-md leading-relaxed font-light">
              Dayim Signature Apartments is a high-end luxury apartment, being developed by Dayim Marketing. Given its location in one of the central neighborhoods of Lahore, the residents of this project will be surrounded by all the main attractions of the city. It is an LDA-approved project that provides contemporary, elegant and spacious living spaces designed to cater to the modern lifestyle, complemented with traditional values of living.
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
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src={property5}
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
