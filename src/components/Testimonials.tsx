import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection, staggerContainer, fadeInUp } from "./AnimatedSection";
import SectionHeading from "@/components/ui/section-heading";
import { TextAnimate } from "./ui/text-animate";

const testimonials = [
  {
    name: "Ali Raza",
    role: "Business Owner",
    text: "Lahore, is very convenient, and the apartment layout is perfect for our family. The buying process was smooth and straightforward.",
    avatar: "https://i.pravatar.cc/100?img=60",
  },
  {
    name: "Usman Khalid",
    role: "Private Employee",
    text: "We were looking for an apartment in a good location in Lahore and Dayim Marketing Apartments turned out to be a great option.",
    avatar: "https://i.pravatar.cc/100?img=53",
  },
  {
    name: "Ahmed Hassan",
    role: "Engineer",
    text: "The project location near Raiwind Road makes daily commuting easy. It's a comfortable place to live.",
    avatar: "https://i.pravatar.cc/100?img=47",
  },
  {
    name: "Bilal Ahmed",
    role: "Property Investor",
    text: "Buying an apartment here was a good investment decision. The location and accessibility make it valuable.",
    avatar: "https://i.pravatar.cc/100?img=44",
  },
  {
    name: "Sana Malik",
    role: "Teacher",
    text: "The apartments are well planned and the building is in a very convenient area of Lahore.",
    avatar: "https://i.pravatar.cc/100?img=41",
  },
  {
    name: "Hamza Tariq",
    role: "Entrepreneur",
    text: "We liked the peaceful environment and the easy access to Ring Road. It's a great residential option.",
    avatar: "https://i.pravatar.cc/100?img=68",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container-custom grid grid-cols-1 xl:grid-cols-12 gap-12 relative items-start">
        <AnimatedSection className="col-span-1 xl:col-span-3 xl:sticky xl:top-[128px] flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <SectionHeading text="What Our Clients Say" />
            <TextAnimate
              duration={0.5}
              once
              animation="blurIn"
              as="h2"
              className="section-heading"
            >
              Trusted by Homeowners and Property Buyers
            </TextAnimate>
          </div>
          <p className="text-muted-foreground text-base sm:text-lg font-light">
            Our buyers appreciate the location, convenience, and modern living offered at Dayim Marketing Apartments.
          </p>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 gap-6 col-span-1 xl:col-span-9"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeInUp}
              className="border border-foreground/10 rounded-[32px] p-8 hover-lift"
            >
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-foreground text-foreground"
                  />
                ))}
              </div>
              <p className="text-muted-foreground text-sm sm:text-base font-light leading-relaxed mb-6">
                {t.text}
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-foreground text-sm sm:text-base font-semibold">
                    {t.name}
                  </p>
                  <p className="text-foreground/50 text-sm sm:text-base font-light">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
