import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import propertyImage5 from "@/assets/project-1-lowergroundfloor.jpeg";
import propertyImage4 from "@/assets/project-1groundfloor.png";
import propertyImage2 from "@/assets/project-1firstfloor.png";
import propertyImage3 from "@/assets/project-1-2nd-4th-Floor.png";
import propertyImage1 from "@/assets/project-1-5th-6th-Floor.png";
import { TextAnimate } from "../ui/text-animate";
import SectionHeading from "../ui/section-heading";
import { AnimatedSection } from "../AnimatedSection";


type InventoryItem = {
  title: string;
  subtitle?: string;
  available: number;
};

type FloorConfig = {
  name: string;
  area: number;
  image: string;
};

const floorConfigs: FloorConfig[] = [
  { name: "Lower Ground Floor", area: 202, image: propertyImage5 },
  { name: "Ground Floor", area: 212, image: propertyImage4 },
  { name: "1st Floor", area: 226, image: propertyImage2 },
  { name: "2nd-4th Floor", area: 241, image: propertyImage3 },
  { name: "5th-6th Floor", area: 256, image: propertyImage1 },
];

const inventoryByFloor: Record<string, InventoryItem[]> = {
  "Lower Ground Floor": [
    { title: "Studio Apartments", subtitle: "Executive", available: 2 },
    { title: "Studio Apartments", subtitle: "Deluxe", available: 1 },
    { title: "One Bed Apartments", subtitle: "Executive", available: 3 },
    { title: "One Bed Apartments", subtitle: "Deluxe", available: 2 },
    { title: "Two Bed Apartments", subtitle: "Luxury", available: 1 },
    { title: "Commercial Shops", available: 2 },
    { title: "Commercial Offices", available: 1 },
  ],
  "Ground Floor": [
    { title: "Studio Apartments", subtitle: "Executive", available: 1 },
    { title: "Studio Apartments", subtitle: "Deluxe", available: 3 },
    { title: "One Bed Apartments", subtitle: "Executive", available: 2 },
    { title: "One Bed Apartments", subtitle: "Deluxe", available: 1 },
    { title: "Two Bed Apartments", subtitle: "Luxury", available: 2 },
    { title: "Commercial Shops", available: 4 },
    { title: "Commercial Offices", available: 1 },
  ],
  "1st Floor": [
    { title: "Studio Apartments", subtitle: "Executive", available: 4 },
    { title: "Studio Apartments", subtitle: "Deluxe", available: 2 },
    { title: "One Bed Apartments", subtitle: "Executive", available: 2 },
    { title: "One Bed Apartments", subtitle: "Deluxe", available: 3 },
    { title: "Two Bed Apartments", subtitle: "Luxury", available: 2 },
    { title: "Commercial Shops", available: 0 },
    { title: "Commercial Offices", available: 0 },
  ],
  "2nd-4th Floor": [
    { title: "Studio Apartments", subtitle: "Executive", available: 2 },
    { title: "Studio Apartments", subtitle: "Deluxe", available: 5 },
    { title: "One Bed Apartments", subtitle: "Executive", available: 4 },
    { title: "One Bed Apartments", subtitle: "Deluxe", available: 3 },
    { title: "Two Bed Apartments", subtitle: "Luxury", available: 2 },
    { title: "Commercial Shops", available: 0 },
    { title: "Commercial Offices", available: 0 },
  ],
  "5th-6th Floor": [
    { title: "Studio Apartments", subtitle: "Executive", available: 1 },
    { title: "Studio Apartments", subtitle: "Deluxe", available: 2 },
    { title: "One Bed Apartments", subtitle: "Executive", available: 5 },
    { title: "One Bed Apartments", subtitle: "Deluxe", available: 4 },
    { title: "Two Bed Apartments", subtitle: "Luxury", available: 3 },
    { title: "Commercial Shops", available: 0 },
    { title: "Commercial Offices", available: 0 },
  ],
};

const InventorySection = () => {
  const [selectedFloor, setSelectedFloor] = useState<string>(floorConfigs[0].name);
  const selectedFloorConfig = useMemo(
    () => floorConfigs.find((floor) => floor.name === selectedFloor) ?? floorConfigs[0],
    [selectedFloor]
  );
  const inventory = useMemo(() => inventoryByFloor[selectedFloor] ?? [], [selectedFloor]);
  const totalAvailable = useMemo(
    () => inventory.reduce((total, item) => total + item.available, 0),
    [inventory]
  );
  const floorArea = selectedFloorConfig.area;

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <AnimatedSection className="text-center flex flex-col gap-4 mx-auto max-w-xl items-center sm:mb-12 mb-10">
          <SectionHeading text="Residences offer" />
          <TextAnimate
            duration={0.5}
            once
            animation="blurIn"
            as="h2"
            className="section-heading"
            >
              Residences offer
            </TextAnimate>
          </AnimatedSection>
       
        <div className="flex flex-wrap justify-center gap-3">
          {floorConfigs.map((floor) => {
            const isActive = selectedFloor === floor.name;
            return (
              <button
                key={floor.name}
                onClick={() => setSelectedFloor(floor.name)}
                className={`border inline-flex items-center gap-2 px-8 py-3.5 bg-foreground text-background rounded-full font-light transition-all hover:gap-6 duration-300 ${
                  isActive
                    ? "border-accent text-accent bg-black text-white"
                    : "border-foreground text-foreground bg-transparent hover:bg-secondary/70"
                }`}
              >
                {floor.name}
              </button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4 md:gap-8 lg:gap-14 items-center"
        >
          <div className="h-[300px] w-[100%] md:h-[500px]">
            <img
              src={selectedFloorConfig.image}
              alt={`${selectedFloor} floor plan`}
              className="w-full h-[350px] md:h-[500px] object-contain"
              loading="lazy"
            />
          </div>

          <div className="text-left">
            <p className="text-sm sm:text-base md:text-lg font-semibold text-foreground/80 mb-1">
              {selectedFloor}
            </p>
            <p className="text-base sm:text-2xl md:text-4xl italic text-muted-foreground/90 mb-1 md:mb-2">From</p>
            <p className="flex items-end justify-start gap-1 sm:gap-3 leading-none mb-2 md:mb-4">
              <span className="md:text-8xl font-bold text-accent">{floorArea}</span>
              <span className="md:text-2xl font-semibold text-accent mb-1 sm:mb-4">Sq.Ft.</span>
            </p>
            <h3 className="text-xl font-bold text-foreground">Available Units</h3>
            <p className="text-base sm:text-xl md:text-3xl font-semibold text-foreground mt-1 md:mt-3">{totalAvailable}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InventorySection;
