import { Link } from "react-router-dom";
import { inventory } from "@/data/inventory";
import {
  ArrowLeft,
  MapPin,
  BedDouble,
  Maximize2,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type Amenity = {
  icon: LucideIcon;
  label: string;
};

type UnitDetail = {
  title: string;
  location: string;
  bedLabel: string;
  areaLabel: string;
  overview: string;
  images: { src: string; alt: string }[];
  features: string[];
  amenities: Amenity[];
};

type ProjectUnits = {
  projectName: string;
  backTo: string;
  units: Record<string, UnitDetail>;
};


const InventoryDetailedPage = () => {
  const { projectSlug = "dayim-signature-apartments", unitSlug = "studio" } = useParams();
  const projectData = inventory[projectSlug];
  const unitData = projectData?.units[unitSlug];
  const [selectedImg, setSelectedImg] = useState(0);

  if (!projectData || !unitData) {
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
              Back to Properties
            </Link>
            <div className="border rounded-2xl p-8 text-center">
              <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Unit details not found</h1>
              <p className="text-muted-foreground">
                This unit type is not configured yet for the selected project.
              </p>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const images = unitData.images;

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
                Back to Properties
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-auto lg:h-[500px] mb-8">
                <div className="lg:col-span-2 relative rounded-2xl overflow-hidden h-[300px] sm:h-[400px] lg:h-[inherit]">
                    <img
                    src={images[selectedImg].src}
                    alt={images[selectedImg].alt}
                    width={1280}
                    height={720}
                    className="w-full h-full"
                    />
                </div>
                <div className="grid grid-rows-2 gap-4  lg:h-[500px] ">
                    {images
                    .filter((_, i) => i !== selectedImg)
                    .slice(0, 3)
                    .map((img) => {
                        const realIdx = images.findIndex((im) => im.src === img.src);
                        return (
                            <img
                            key={img.src}
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            onClick={() => setSelectedImg(realIdx)}
                            className="w-full h-full  hover:opacity-90 transition-opacity rounded-2xl"
                            />
                        );
                    })}
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                    <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground uppercase mb-3 ">
                    {unitData.title}
                    </h1>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                        <MapPin className="w-4 h-4" />
                        {projectData.projectName}
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground mb-10">
                        <span className="flex items-center gap-1.5">
                            <BedDouble className="w-4 h-4" />
                            {unitData.bedLabel}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Maximize2 className="w-4 h-4" />
                            {unitData.areaLabel}
                        </span>
                    </div>
                    <section className="mb-12">
                       <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Overview</h2>
                        <p className="text-muted-foreground leading-relaxed max-w-2xl">
                            {unitData.overview}
                        </p>
                    </section>
                    <section className="mb-12">
                        <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Features</h2>
                        <ul className="space-y-3">
                            {unitData.features.map((f) => (
                            <li key={f} className="flex items-center gap-3 text-foreground text-sm">
                                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                                {f}
                            </li>
                            ))}
                        </ul>
                    </section>
                    <section className="mb-12">
                        <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Amenities</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {unitData.amenities.map((a) => (
                            <div
                                key={a.label}
                                className="bg-secondary rounded-xl p-5 flex flex-col items-center gap-2 text-center"
                            >
                                <a.icon className="w-5 h-5 text-muted-foreground" />
                                <span className="text-xs font-medium text-foreground">{a.label}</span>
                            </div>
                            ))}
                        </div>
                    </section>
                    <section className="mb-12">
                        <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Location</h2>
                        <div className="bg-secondary rounded-2xl p-12 flex flex-col items-center justify-center text-center">
                            <MapPin className="w-10 h-10 text-muted-foreground mb-3" />
                            <p className="font-medium text-foreground">{unitData.location}</p>
                            <p className="text-xs text-muted-foreground mt-1">Map view coming soon</p>
                        </div>
                    </section>
                </div>
                <div className="lg:col-span-1">
                    <section className="mb-4">
                        <div className="border rounded-2xl p-8">
                            <p className="text-xs text-muted-foreground mb-1">Available for Sale</p>
                            <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Contact for Price</h3>
                            <p className="text-sm text-muted-foreground mb-6">
                            Get in touch with us for pricing details and booking information.
                            </p> 
                            <a
                                href="https://wa.me/923001234567"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 w-full bg-whatsapp text-whatsapp-foreground py-3 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity border"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Chat on WhatsApp
                            </a>
                            
                        </div>
                        <Link
                          to={`/${projectSlug}/floor-plan`}
                          className="inline-flex items-center justify-center gap-2 w-full bg-foreground text-background py-3 rounded-xl text-sm font-semibold uppercase tracking-wide border border-foreground mt-3 hover:bg-foreground/90 transition-colors"
                          >
                          Floor Plan
                        </Link>
                    </section>
                </div>
            </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default InventoryDetailedPage;
