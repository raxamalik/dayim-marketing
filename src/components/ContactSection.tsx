import { ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";
import SectionHeading from "@/components/ui/section-heading";
import { TextAnimate } from "./ui/text-animate";
import heroBG from "@/assets/property-1.png"

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <AnimatedSection direction="left" className="flex flex-col gap-4 items-start">
            <SectionHeading text="Get in Touch" />
            <TextAnimate
              duration={0.5}
              once
              animation="blurIn"
              as="h2"
              className="section-heading max-w-xl"
            >
              Let's Help You Find Your Apartment
            </TextAnimate>
            <p className="text-muted-foreground mb-8 max-w-md leading-relaxed font-light">
               Interested or ready to book your apartment? Our team is here to guide you and share all the details about available units at Dayim Marketing Apartments.
            </p>
            <a
              href="tel:+923239992555"
              className="inline-flex items-center gap-2 hover:gap-4 bg-foreground text-background rounded-full px-6 py-3 text-base font-light transition-all duration-300"
            >
              Make a Call
              <ArrowUpRight size={16} />
            </a>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src={heroBG}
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

export default ContactSection;
