import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { floors } from "@/data/residences";
import type { Unit } from "@/data/residences";
import project1LowerGround from "@/assets/project-1/office-1.jpg";
import project1Ground from "@/assets/project-1/shop-1.jpg";
import project1First from "@/assets/project-1/Ff-apartment-1.png";
import project1SecondToFourth from "@/assets/project-1/Sf-apartment-1.png";
import project1FifthToSixth from "@/assets/project-1/Fifthf-apartment-1.png";
import project2Ground from "@/assets/project-2-groundfloorplan.png";
import project2FirstToFifth from "@/assets/project-2-floorplan.png";

type FloorPlanProjectMeta = {
  projectName: string;
  backTo: string;
};

type FloorPlanSection = {
  title: string;
  units: Unit[];
};

const floorPlanProjectMeta: Record<string, FloorPlanProjectMeta> = {
  "dayim-signature-apartments": {
    projectName: "Dayim Signature Apartment",
    backTo: "/dayim-signature-apartments",
  },
  "dayim-living": {
    projectName: "Dayim Living",
    backTo: "/dayim-living",
  },
  "dayim-zindagi": {
    projectName: "Dayim Zindagi",
    backTo: "/dayim-zindagi",
  },
};

type InventorySummaryItem = {
  title: string;
  subtitle?: string;
  available: number;
};

const unitTypeFromTitle = (title: string): Unit["type"] => {
  if (title.includes("Office")) return "Office";
  if (title.includes("Shop")) return "Shop";
  return "Apartment";
};

const buildUnitsFromSummary = (
  floorKey: string,
  floorLabel: string,
  floorArea: number,
  image: string,
  rows: InventorySummaryItem[]
): Unit[] => {
  const units: Unit[] = [];
  let numberCounter = 1;

  rows.forEach((row) => {
    const unitType = unitTypeFromTitle(row.title);
    for (let i = 0; i < row.available; i += 1) {
      units.push({
        id: `${floorKey}-${unitType.toLowerCase()}-${numberCounter}`,
        type: unitType,
        number: numberCounter,
        floor: floorKey,
        floorLabel,
        area: floorArea,
        status: "available",
        subType: row.subtitle,
        image,
      });
      numberCounter += 1;
    }
  });

  return units;
};

const project2Floors: FloorPlanSection[] = [
  {
    title: "Ground Floor",
    units: buildUnitsFromSummary("Ground", "Ground Floor", 198, project2Ground, [
      { title: "Studio Apartments", subtitle: "Executive", available: 1 },
      { title: "Studio Apartments", subtitle: "Deluxe", available: 3 },
      { title: "One Bed Apartments", subtitle: "Executive", available: 2 },
      { title: "One Bed Apartments", subtitle: "Deluxe", available: 1 },
      { title: "Two Bed Apartments", subtitle: "Luxury", available: 2 },
      { title: "Commercial Shops", available: 4 },
      { title: "Commercial Offices", available: 1 },
    ]),
  },
  {
    title: "1st-5th Floor",
    units: buildUnitsFromSummary("1st-5th", "1st-5th Floor", 268, project2FirstToFifth, [
      { title: "Studio Apartments", subtitle: "Executive", available: 4 },
      { title: "Studio Apartments", subtitle: "Deluxe", available: 2 },
      { title: "One Bed Apartments", subtitle: "Executive", available: 2 },
      { title: "One Bed Apartments", subtitle: "Deluxe", available: 3 },
      { title: "Two Bed Apartments", subtitle: "Luxury", available: 2 },
    ]),
  },
];

const project3Floors: FloorPlanSection[] = [
  {
    title: "Lower Ground Floor",
    units: buildUnitsFromSummary("Lower Ground", "Lower Ground Floor", 202, project1LowerGround, [
      { title: "Studio Apartments", subtitle: "Executive", available: 2 },
      { title: "Studio Apartments", subtitle: "Deluxe", available: 1 },
      { title: "One Bed Apartments", subtitle: "Executive", available: 3 },
      { title: "One Bed Apartments", subtitle: "Deluxe", available: 2 },
      { title: "Two Bed Apartments", subtitle: "Luxury", available: 1 },
      { title: "Commercial Shops", available: 2 },
      { title: "Commercial Offices", available: 1 },
    ]),
  },
  {
    title: "Ground Floor",
    units: buildUnitsFromSummary("Ground", "Ground Floor", 212, project1Ground, [
      { title: "Studio Apartments", subtitle: "Executive", available: 1 },
      { title: "Studio Apartments", subtitle: "Deluxe", available: 3 },
      { title: "One Bed Apartments", subtitle: "Executive", available: 2 },
      { title: "One Bed Apartments", subtitle: "Deluxe", available: 1 },
      { title: "Two Bed Apartments", subtitle: "Luxury", available: 2 },
      { title: "Commercial Shops", available: 4 },
      { title: "Commercial Offices", available: 1 },
    ]),
  },
  {
    title: "1st Floor",
    units: buildUnitsFromSummary("1st", "1st Floor", 226, project1First, [
      { title: "Studio Apartments", subtitle: "Executive", available: 4 },
      { title: "Studio Apartments", subtitle: "Deluxe", available: 2 },
      { title: "One Bed Apartments", subtitle: "Executive", available: 2 },
      { title: "One Bed Apartments", subtitle: "Deluxe", available: 3 },
      { title: "Two Bed Apartments", subtitle: "Luxury", available: 2 },
    ]),
  },
  {
    title: "2nd-4th Floor",
    units: buildUnitsFromSummary("2nd-4th", "2nd-4th Floor", 241, project1SecondToFourth, [
      { title: "Studio Apartments", subtitle: "Executive", available: 2 },
      { title: "Studio Apartments", subtitle: "Deluxe", available: 5 },
      { title: "One Bed Apartments", subtitle: "Executive", available: 4 },
      { title: "One Bed Apartments", subtitle: "Deluxe", available: 3 },
      { title: "Two Bed Apartments", subtitle: "Luxury", available: 2 },
    ]),
  },
  {
    title: "5th-6th Floor",
    units: buildUnitsFromSummary("5th-6th", "5th-6th Floor", 256, project1FifthToSixth, [
      { title: "Studio Apartments", subtitle: "Executive", available: 1 },
      { title: "Studio Apartments", subtitle: "Deluxe", available: 2 },
      { title: "One Bed Apartments", subtitle: "Executive", available: 5 },
      { title: "One Bed Apartments", subtitle: "Deluxe", available: 4 },
      { title: "Two Bed Apartments", subtitle: "Luxury", available: 3 },
    ]),
  },
];

const projectFloorsMap: Record<string, FloorPlanSection[]> = {
  "dayim-signature-apartments": floors,
  "dayim-living": project2Floors,
  "dayim-zindagi": project3Floors,
};

interface PropertyCardProps {
  unit: Unit;
}

const PropertyCard = ({ unit }: PropertyCardProps) => {
  const isSold = unit.status === "sold";

  return (
    <div className="border border-border bg-card flex flex-col">
      <div className="flex items-center justify-center p-4 min-h-[200px] bg-card">
        <img
          src={unit.image}
          alt={`${unit.type} # ${unit.number}`}
          className="max-h-[180px] w-auto object-contain"
          loading="lazy"
        />
      </div>

      <div className="flex items-center justify-between px-4 py-2 gap-2">
        {isSold ? (
          <>
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 uppercase">
              SOLD
            </span>
            <div className="text-right">
              <span className="text-xs font-bold block">Purchased By</span>
              <span className="bg-buyer-badge text-buyer-badge-foreground text-xs px-2 py-0.5 inline-block">
                {unit.buyer}
              </span>
            </div>
          </>
        ) : (
          <>
            <span className="bg-emerald-600 text-white text-xs font-bold px-2 py-1 uppercase">
              AVAILABLE
            </span>
            <span className="bg-amber-500 text-black text-xs font-bold px-2 py-1 uppercase">
              BUY NOW
            </span>
          </>
        )}
      </div>

      <div className="px-4 pb-2">
        {unit.subType && (
          <p className="text-sm font-bold text-foreground">{unit.subType}</p>
        )}
        <p className="text-sm font-semibold text-foreground">{unit.floorLabel}</p>
        <div className="flex justify-between items-center">
          <span className="text-sm text-unit-number font-semibold">
            {unit.type} # {unit.number}
          </span>
          <span className="text-sm text-unit-number font-semibold">
            {unit.area} Sq.Ft.
          </span>
        </div>
      </div>

      {!isSold && (
        <div className="px-4 pb-3">
          <a
            href={`/contact?floor=${encodeURIComponent(unit.floor)}&inventory_name=${unit.type}&inventory_number=${unit.number}`}
            className="inline-block bg-black text-white text-xs font-semibold px-3 py-1.5"
          >
            Contact
          </a>
        </div>
      )}
    </div>
  );
};

const FloorPlan = () => {
  const { projectSlug = "dayim-signature-apartments" } = useParams();
  const projectData = floorPlanProjectMeta[projectSlug];
  const projectFloors = projectFloorsMap[projectSlug] ?? [];
  const [selectedFloor, setSelectedFloor] = useState<string>(
    projectFloors[0]?.title ?? ""
  );

  const selectedFloorData = useMemo(() => {
    return (
      projectFloors.find((floor) => floor.title === selectedFloor) ?? projectFloors[0]
    );
  }, [projectFloors, selectedFloor]);

  if (!projectData) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <section className="px-4 sm:px-6 lg:px-8 pb-8 py-4 pt-28">
          <div className="container-custom">
            <Link
              to={`/${projectSlug}`}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Project
            </Link>
            <div className="border rounded-2xl p-8 text-center">
              <h1 className="font-heading text-2xl font-bold text-foreground mb-2">
                Floor plan not found
              </h1>
              <p className="text-muted-foreground">
                This project floor plan is not configured yet.
              </p>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  if (!selectedFloorData) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <section className="px-4 sm:px-6 lg:px-8 pb-8 py-4 pt-28">
          <div className="container-custom">
            <Link
              to={projectData.backTo}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Project
            </Link>
            <div className="border rounded-2xl p-8 text-center">
              <h1 className="font-heading text-2xl font-bold text-foreground mb-2">
                Floor plan not available
              </h1>
              <p className="text-muted-foreground">
                This project floor plan is not configured yet.
              </p>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="px-4 sm:px-6 lg:px-8 pb-8 py-4 pt-28">
        <div className="container-custom">
          <Link
            to={projectData.backTo}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Project
          </Link>

          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            {projectData.projectName} - Floor Plans
          </h1>

          <div className="flex flex-wrap gap-3 mb-6">
            {projectFloors.map((floor) => {
              const isActive = selectedFloorData.title === floor.title;
              return (
                <button
                  key={floor.title}
                  onClick={() => setSelectedFloor(floor.title)}
                  className={`px-4 py-2 rounded-full border-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-black bg-black text-white"
                      : "border-foreground text-foreground bg-transparent hover:bg-secondary/70"
                  }`}
                >
                  {floor.title}
                </button>
              );
            })}
          </div>

          <div className="mb-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              {selectedFloorData.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedFloorData.units.map((unit) => (
              <PropertyCard key={unit.id} unit={unit} />
            ))}
          </div>

          {selectedFloorData.units.length === 0 && (
            <div className="border rounded-2xl p-8 text-center">
              <p className="text-muted-foreground">
                No units configured for this floor.
              </p>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default FloorPlan;
