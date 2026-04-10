import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection, staggerContainer, fadeInUp } from "./AnimatedSection";
import SectionHeading from "@/components/ui/section-heading";
import { TextAnimate } from "./ui/text-animate";

const faqs = [
  {
    q: "Where are Dayim Marketing Apartments located?",
    a: "Dayim Marketing Apartments are located in Al Kabir Town Phase 2, Raiwind Road, Lahore.",
  },
  {
    q: "What types of apartments are available?",
    a: "Dayim Marketing Apartments offers a range of modern residential apartments, including 1-bedroom, 2-bedroom, and 3-bedroom units, designed for comfortable living and versatile family needs.",
  },
  {
    q: "How can I schedule a visit?",
    a: "You can schedule a visit by calling our contact number or visiting our office in Al Kabir Town Phase 2, Raiwind Road, Lahore.",
  },
  {
    q: "What documents are required to purchase?",
    a: "Buyers typically need a valid CNIC and payment documentation to complete the purchase process.",
  },
  {
    q: "Are the apartments suitable for investment?",
    a: "Yes, Dayim Marketing Apartments offer excellent long-term investment potential, combining high-demand areas in Lahore with modern, well-designed residential units.",
  },
  {
    q: "How many apartments are still available?",
    a: "A limited number of apartments are available. Contact us for current availability.",
  },
  {
    q: "Is the building near a prime location?",
    a: "Yes, the project is located in Al Kabir Town Phase 2, Raiwind Road, Lahore.",
  },
  {
    q: "Who can I contact for booking details?",
    a: "You can contact our representative using the phone number listed on the website.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom max-w-3xl">
        <AnimatedSection className="text-center mb-12 flex flex-col max-w-xl mx-auto gap-4 items-center">
          <SectionHeading text="Help Center" />
          <TextAnimate
            duration={0.5}
            once
            animation="blurIn"              
            as="h2"
            className="section-heading"
          >
            Frequently Asked Questions
          </TextAnimate>
        </AnimatedSection>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-background rounded-2xl overflow-hidden border border-border"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-foreground text-sm font-medium pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-muted-foreground shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
