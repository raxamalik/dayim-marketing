import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ArrowLeft } from "lucide-react";
import property1 from "@/assets/property-5.jpg";
import property2 from "@/assets/property-9.jpg";
import property3 from "@/assets/property-10.jpg";

const services = [
  {
    id: "01",
    title: "Exceptional Architecture",
    description:
      "Our architectural design is a blend of modern aesthetics and functional spaces, ensuring every detail is crafted to perfection.",
    image: property1,
  },
  {
    id: "02",
    title: "Elegant Design",
    description:
      "We prioritize eco-friendly materials and energy-efficient systems to create a sustainable living environment.",
    image: property2,
  },
  {
    id: "03",
    title: "Smart Home Technology",
    description:
      "We integrate smart home systems to enhance convenience and security, making your living experience seamless and efficient.",
    image: property3,
  },
];

const ServicesSection = () => {
  const [active, setActive] = useState(0);
  const prevActiveRef = useRef(0);

  useEffect(() => {
    prevActiveRef.current = active;
  }, [active]);

  const direction = active > prevActiveRef.current ? 1 : -1;

  return (
    <section id="services" className="section-padding">
      <div className="container-custom">
        

        {/* Content */}
        <div className="hidden lg:grid grid-cols-12 gap-8 items-start">
          {/* LEFT TEXT */}
          <AnimatedSection
            direction="left"
            className="col-span-12 lg:col-span-4 flex items-center h-full"
          >
            <div key={services[active].id + "-text"}>
              <h3 className="text-primary text-xl sm:text-3xl font-semibold mb-2">
                {services[active].title}
              </h3>
              <p className="text-primary/80 text-lg font-light leading-relaxed max-w-md">
                {services[active].description}
              </p>
            </div>
          </AnimatedSection>

          {/* RIGHT GRID */}
          <AnimatedSection
            direction="right"
            delay={0.2}
            className="col-span-12 lg:col-span-8"
          >
            <div className="flex">
              {services.map((service, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`relative h-[500px] text-left transition-all duration-300 overflow-hidden ${
                    active === i
                      ? "flex-1"
                      : "hover:bg-secondary/50 max-w-20 min-w-20"
                  }`}
                >
                  {/* SIDE LABEL */}
                  {active !== i && (
                    <div className="relative h-full">
                      <ArrowLeft
                        size={32}
                        className="text-[#c7c7c7] absolute top-0 left-1/2 -translate-x-1/2"
                      />
                      <div className="text-[#c7c7c7] absolute left-1/2 bottom-[198px] -translate-x-1/2 -rotate-90 origin-center flex items-center gap-2 w-min overflow-hidden">
                        <span className="text-5xl font-light text-muted-foreground">
                          {service.id}
                        </span>

                        <h3 className="text-2xl font-semibold uppercase whitespace-pre-wrap break-words w-[380px] text-muted-foreground">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  )}

                  {/* IMAGE ANIMATION */}
                  {active === i && (
                    <motion.div
                      key={service.id}
                      initial={{ x: 100 * direction }}
                      animate={{ x: 0 }}
                      exit={{ x: -100 * direction }}
                      transition={{
                        type: "spring",
                        stiffness: 50,
                        damping: 10,
                      }}
                      className="rounded-[32px_32px_0_32px] flex relative overflow-hidden h-full w-full"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="absolute inset-0 w-full h-full object-contain"
                      />

                      <div className="flex flex-col items-end absolute right-0 bottom-0 z-10">
                        <div className="rotate-180 relative w-10 h-10 aspect-square">
                          <div className="w-full h-full flex flex-col justify-center items-center">
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
                                fill="white"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="flex items-end relative overflow-hidden">
                          <div className="rotate-180 relative w-10 h-10 aspect-square">
                            <div className="w-full h-full flex flex-col justify-center items-center">
                              <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
                                  fill="white"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="flex flex-col bg-background backdrop-blur-sm rounded-tl-[32px] pt-3 pl-4">
                            <span className="text-5xl font-light text-muted-foreground w-max">
                              {service.id}
                            </span>

                            <h3 className="text-lg font-semibold whitespace-pre-wrap break-words text-muted-foreground w-max">
                              {service.title}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>

        <div className="lg:hidden flex flex-col gap-20">
          {services.map((service, i) => (
            <motion.div key={i} className="flex flex-col gap-6">
              <AnimatedSection
                className="flex flex-col gap-6"
                direction="right"
              >
                <div className="rounded-[32px_32px_0_32px] h-[300px] flex relative overflow-hidden w-full">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  <div className="flex flex-col items-end absolute right-0 bottom-0 z-10">
                    <div className="rotate-180 relative w-10 h-10 aspect-square">
                      <div className="w-full h-full flex flex-col justify-center items-center">
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
                            fill="white"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="flex items-end relative overflow-hidden">
                      <div className="rotate-180 relative w-10 h-10 aspect-square">
                        <div className="w-full h-full flex flex-col justify-center items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
                              fill="white"
                            />
                          </svg>
                        </div>
                      </div>
                      <div className="flex flex-col bg-background backdrop-blur-sm rounded-tl-[32px] pt-3 pl-4">
                        <span className="text-4xl md:text-5xl font-light text-[#c7c7c7] w-max">
                          {service.id}
                        </span>

                        <h3 className="text-base md:text-lg font-semibold whitespace-pre-wrap break-words text-[#c7c7c7] w-max">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="text-primary text-xl sm:text-2xl font-semibold">
                  {services[active].title}
                </h3>
                <p className="text-primary/80 text-lg font-light leading-relaxed">
                  {services[active].description}
                </p>
              </AnimatedSection>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
