import property11 from "@/assets/property-11.png";
import property12 from "@/assets/property-12.jpg";
import TfApartment4 from "@/assets/Tf-apartment-4.png";
import property14 from "@/assets/property-14.jpg";
import property15 from "@/assets/property-15.jpg";
import property16 from "@/assets/office-2.jpg";
import property17 from "@/assets/shop-2.jpg";

import {
  Tv,
  Wind,
  Wifi,
  Flame,
  Refrigerator,
  ShirtIcon,
  CookingPot,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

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

const defaultAmenities: Amenity[] = [
  { icon: Tv, label: "TV" },
  { icon: Wind, label: "Air Conditioner" },
  { icon: Wifi, label: "Internet" },
  { icon: Flame, label: "Water Heater" },
  { icon: Refrigerator, label: "Refrigerator" },
  { icon: ShirtIcon, label: "Wardrobe" },
  { icon: CookingPot, label: "Kitchen Cabinets" },
];

export const inventory: Record<string, ProjectUnits> = {
  "dayim-signature-apartments": {
    projectName: "Dayim Signature Apartment",
    backTo: "/dayim-signature-apartments",

    units: {
      studio: {
        title: "Studio Apartment",
        location: " Lahore",
        bedLabel: "Studio",
        areaLabel: "387 sq.ft",
        overview:
          "Modern studio apartment ideal for professionals and investors.",

        images: [
          { src: property11, alt: "Studio living" },
          { src: property12, alt: "Studio bedroom" },
          { src: TfApartment4, alt: "Studio interior" },
        ],

        features: [
          "Modern Layout",
          "Smart Space Design",
          "Open Living Area",
          "Compact Kitchen",
        ],

        amenities: defaultAmenities,
      },

      apartment: {
        title: "One Bed Apartment",
        location: "Lahore",
        bedLabel: "1 Bed",
        areaLabel: "520 sq.ft",
        overview:
          "Spacious one-bedroom apartment perfect for families.",

        images: [
          { src: property12, alt: "Bedroom" },
          { src: TfApartment4, alt: "Lounge" },
          { src: property11, alt: "Living" },
        ],

        features: [
          "Separate Bedroom",
          "Modern Kitchen",
          "Good Ventilation",
        ],

        amenities: defaultAmenities,
      },

      twobed: {
        title: "Two Bed Apartment",
        location: "Lahore",
        bedLabel: "2 Bed",
        areaLabel: "800 sq.ft",
        overview:
          "Ideal for families needing more space and comfort.",

        images: [
          { src: TfApartment4, alt: "Two bed" },
          { src: property11, alt: "Living area" },
          { src: property12, alt: "Bedroom" },
        ],

        features: [
          "2 Bedrooms",
          "Spacious Lounge",
          "Family Living",
        ],

        amenities: defaultAmenities,
      },

      shop: {
        title: "Commercial Shop",
        location: "Lahore",
        bedLabel: "Commercial",
        areaLabel: "220 sq.ft",
        overview:
          "Perfect for retail businesses and investment.",

        images: [
          { src: property14, alt: "Shop front" },
          { src: property14, alt: "Shop" },
          { src: property17, alt: "Shop" },
        ],

        features: [
          "High Footfall",
          "Road Facing",
          "Retail Ready",
        ],

        amenities: [
          { icon: Wifi, label: "Internet" },
          { icon: Wind, label: "Ventilation" },
        ],
      },

      office: {
        title: "Commercial Office",
        location: "Lahore",
        bedLabel: "Office",
        areaLabel: "300 sq.ft",
        overview:
          "Professional office space for startups and businesses.",

        images: [
          { src: property15, alt: "Office" },
          { src: property16, alt: "Office" },
          { src: property15, alt: "Office" }
        ],

        features: [
          "Work Environment",
          "Flexible Layout",
          "Business Ready",
        ],

        amenities: [
          { icon: Wifi, label: "Internet" },
          { icon: Wind, label: "Air Conditioning" },
        ],
      },
    },
  },
};