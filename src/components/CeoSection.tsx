import { Eye, Target } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection, staggerContainer, fadeInUp } from "./AnimatedSection";
import SectionHeading from "@/components/ui/section-heading";
import { TextAnimate } from "./ui/text-animate";
import ceo from "@/assets/ceo.jpg"

const CeoSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <AnimatedSection direction="left" className="flex flex-col gap-4 items-start">
              <SectionHeading text="CEO" />
              <TextAnimate
                duration={0.5}
                once
                animation="blurIn"
                as="h2"
                className="section-heading max-w-xl"
              >
                Waleed Ahmad
              </TextAnimate>

            <p className="text-muted-foreground mb-8 max-w-md leading-relaxed font-light">
              As a young real estate CEO, I have a positive and optimistic vision when it comes to the young generation joining the real estate industry. I believe that their participation can bring fresh perspectives, innovative ideas, and a dynamic energy that can drive the industry forward.
            </p>     
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src={ceo}
                alt="ceo"
                className="w-full h-full object-cover"
              />
            </div>
            
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
};

export default CeoSection;
