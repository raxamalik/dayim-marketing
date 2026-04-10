import { AnimatedSection } from "./AnimatedSection";
import SectionHeading from "@/components/ui/section-heading";
import { Marquee } from "@/components/ui/marquee";
import { TextAnimate } from "./ui/text-animate";
import agent1 from "@/assets/expert-1.jpg";
import agent2 from "@/assets/expert-2.jpg";
import agent3 from "@/assets/expert-3.jpg";
import agent4 from "@/assets/expert-4.jpg";
import agent5 from "@/assets/expert-5.jpg";
import agent6 from "@/assets/expert-6.jpg";
const agents = [
  {
    name: "Mr. Ali Zark Jahangir",
    role: "Sales Manager", 
    img: agent1,
  },
  {
    name: "Mr. Taimoor Haider Khan",
    role: "Operations Manager",
    img: agent2,
  },
  {
    name: "Mr. Usman Ijaz",
    role: "Investment Advisor",
    img: agent3,
  },
  {
    name: "Ms. Farazma Haroon Toor",
    role: "Brand Manager",
    img: agent4,
  },
  {
    name: "Mr. Yousaf Aslam",
    role: "Business Development Officer",
    img: agent5,
  },
  {
    name: "Mr. Muhammad Toseef",
    role: "Sales Associate",
    img: agent6,
  },
];

const AgentsSection = () => {
  return (
    <section id="agents" className="section-padding md:px-0">
      <div>
        <AnimatedSection className="text-center mb-12 flex flex-col gap-4 items-center max-w-xl mx-auto">
          <SectionHeading text="Meet Our Experts" />
          <TextAnimate
            duration={0.5}
            once
            animation="blurIn"
            as="h2"
            className="section-heading"
          >
            Personalized Guidance, Proven Expertise
          </TextAnimate>
        </AnimatedSection>

        <div className="relative hidden md:flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee className="[--duration:35s]">
            {agents.map((agent, index) => (
              <div key={index} className="flex flex-col gap-4 px-5">
                <div className="rounded-[32px] lg:w-[340px] lg:h-[400px] w-[250px] h-[300px] overflow-hidden">
                  <img
                    src={agent.img}
                    alt={agent.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-[50%_20%] transition-transform duration-500"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-semibold text-foreground">
                    {agent.name}
                  </h3>
                  <p className="text-muted-foreground text-base font-extralight">
                    {agent.role}
                  </p>
                </div>
              </div>
            ))}
          </Marquee>
        </div>

        <div className="md:hidden grid grid-cols-2 sm:gap-6 gap-4">
          {agents.map((agent, index) => (
            <div key={index} className="flex flex-col gap-4">
              <div className="aspect-[3/4] rounded-[32px] h-[220px] overflow-hidden">
                <img
                  src={agent.img}
                  alt={agent.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="text-base sm:text-lg font-semibold text-foreground">
                  {agent.name}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base font-extralight">
                  {agent.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgentsSection;
