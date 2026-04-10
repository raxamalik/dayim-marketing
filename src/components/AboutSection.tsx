import { Eye, Target } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection, staggerContainer, fadeInUp } from "./AnimatedSection";
import SectionHeading from "@/components/ui/section-heading";
import { TextAnimate } from "./ui/text-animate";
import heroBG from "@/assets/property-2.png"

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 xl:grid-cols-12 md:gap-12 gap-10 relative items-start">
          <AnimatedSection direction="left" className="flex flex-col md:gap-12 gap-10 col-span-1 xl:col-span-4">
            <div className="flex flex-col gap-4">
              <SectionHeading text="Who We Are" />
              <TextAnimate
                duration={0.5}
                once
                animation="blurIn"
                as="h2"
                className="section-heading text-left"
              >
                Dayim Marketing Apartments Project
              </TextAnimate>
            </div>

            <p className="text-muted-foreground text-base sm:text-lg font-light">
              Dayim Marketing Apartments is a modern residential development in Lahore dedicated to providing stylish, comfortable living spaces along with reliable long-term investment opportunities. Our mission is to deliver quality homes that combine contemporary design, convenience, and lasting value for our residents.
            </p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
              className="grid grid-cols-2 gap-6 pt-4"
            >
              {[
                { value: "1", suffix: "", label: "Residential Project" },
                { value: "12", suffix: "", label: "Apartments in Building" },
                { value: "1", suffix: "", label: "Prime Location" },
                { value: "100", suffix: "%", label: "Residential Purpose" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={fadeInUp}
                  className="text-left"
                >
                  <p className="text-4xl sm:text-5xl font-light text-foreground">
                    {stat.value}
                    <sup className="text-muted-foreground">{stat.suffix}</sup>
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-light text-muted-foreground">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>

          <AnimatedSection direction="right" className="col-span-1 xl:col-span-8">
            <div className="rounded-[2rem] overflow-hidden max-h-[400px]">
              <img
                src={heroBG}
                alt="Professional real estate team"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <AnimatedSection direction="up">
                <div className="h-full flex md:flex-col items-start lg:gap-8 md:gap-6 gap-4 rounded-3xl bg-[#f3f3f3] xl:py-10 md:py-8 py-6 xl:px-8 px-6">
                  <div className="flex h-[45px] sm:h-[60px] w-[45px] sm:w-[60px] aspect-square items-center justify-center rounded-full bg-white text-background-foreground shrink-0">
                    <Eye size={20} />
                  </div>
                  <div className="flex flex-col gap-4">
                    <h3 className="text-lg md:text-2xl font-semibold text-foreground">
                      Our Vision
                    </h3>
                    <p className="flex-1 text-base md:text-lg font-light text-muted-foreground leading-relaxed">
                      To provide modern residential apartments in prime locations of Lahore that offer comfort, accessibility, and long-term value.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection direction="up" delay={0.1}>
                <div className="h-full flex md:flex-col items-start lg:gap-8 md:gap-6 gap-4 rounded-3xl bg-[#f3f3f3] xl:py-10 md:py-8 py-6 xl:px-8 px-6">
                  <div className="flex h-[45px] sm:h-[60px] w-[45px] sm:w-[60px] aspect-square items-center justify-center rounded-full bg-white text-background-foreground shrink-0">
                    <Target size={20} />
                  </div>
                  <div className="flex flex-col gap-4">
                    <h3 className="text-lg md:text-2xl font-semibold text-foreground">
                      Our Mission
                    </h3>
                    <p className="flex-1 text-base md:text-lg font-light text-muted-foreground leading-relaxed">
                      To deliver quality apartment living with practical design, convenient location, and reliable property ownership for families and investors.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
