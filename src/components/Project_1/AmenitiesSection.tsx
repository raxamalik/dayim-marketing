import { motion } from "framer-motion";
import {
  Smartphone,
  Wrench,
  Coffee,
  Flame,
  Shield,
  Home,
  Zap,
  Lightbulb,
} from "lucide-react";
import SectionHeading from "../ui/section-heading";
import { TextAnimate } from "../ui/text-animate";
import { AnimatedSection } from "../AnimatedSection";

const amenities = [
  { icon: Smartphone, title: "Mobile Application", desc: "Installment & Event Updates" },
  { icon: Wrench, title: "Maintenance", desc: "Free Maintenance Up to 1 Year" },
  { icon: Coffee, title: "Rooftop Café", desc: "Rooftop Café & BBQ For Residents" },
  { icon: Flame, title: "Fire Sprinkler System", desc: "Fire Resistant Fixtures" },
  { icon: Shield, title: "24/7 Security", desc: "Ensuring Safety For All Residents" },
  { icon: Home, title: "Smart Homes", desc: "Smart Entry System For Residents" },
  { icon: Zap, title: "Power Backup", desc: "24/7 Backup Generators" },
  { icon: Lightbulb, title: "LED Lighting", desc: "Emergency Efficient LED Sensor Lights" },
];

const AmenitiesSection = () => {
  return (
    <section className="py-16 md:py-24 px-[5%] md:px-[10%] bg-secondary">
      <div className="container-custom">
        <AnimatedSection className="text-center flex flex-col gap-4 mx-auto max-w-xl items-center sm:mb-12 mb-10">
          <SectionHeading text="Features" />
          <TextAnimate
            duration={0.5}
            once
            animation="blurIn"
            as="h2"
            className="section-heading"
          >
            Facilities & Amenities  
          </TextAnimate>
        </AnimatedSection>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {amenities.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-background rounded p-5 text-center hover:shadow-sm transition-shadow group"
            >
              <div className="w-12 h-12 rounded-3xl bg-accent/15 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/25 transition-colors">
                <item.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-[14px] font-semibold mb-1 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-[12px] leading-[1.5]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
