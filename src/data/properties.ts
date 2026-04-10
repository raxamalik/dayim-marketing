import property1 from "@/assets/banner.jpg";
import property2 from "@/assets/property-3.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

export interface Property {
  id: number;
  title: string;
  slug: string;
  price: string;
  location: string;
  bedrooms: number;
  bathrooms?: number;
  area: string;
  image: string;
  /** Multiple image URLs from sheet "image" column (e.g. "url1|url2|url3"). */
  images?: string[];
  type: "sell" | "rent" | "investment" | "sold";
  featured: boolean;
  overview: string;
  features: string[];
  amenities: string[];
}

export const properties: Property[] = [
  {
    id: 1,
    title: "2 Bedroom Apartment",
    slug: "2-bedroom-apartment",
    price: "Contact for Price",
    location: "Lahore",
    bedrooms: 2,
    bathrooms: 2,
    area: "950 sq.ft",
    image: property1,
    type: "sell",
    featured: true,
    overview: "A modern 2 bedroom apartment at Dayim Marketing Apartments in Lahore on Main Canal Road. Thoughtfully designed for comfortable living and investment.",
    features: ["2 Bedrooms", "2 Bathrooms", "950 sq.ft", "Prime Canal Road Location"],
    amenities: ["Modern Design", "Quality Construction", "Convenient Location"],
  },
  {
    id: 2,
    title: "1 Bedroom Apartment",
    slug: "1-bedroom-apartment",
    price: "Contact for Price",
    location: "Lahore",
    bedrooms: 1,
    bathrooms: 1,
    area: "650 sq.ft",
    image: property2,
    type: "sell",
    featured: true,
    overview: "A compact 1 bedroom apartment at Dayim Marketing Apartments, ideal for individuals or small families. Prime location on Main Canal Road.",
    features: ["1 Bedroom", "1 Bathroom", "650 sq.ft", "Location"],
    amenities: ["Modern Design", "Quality Construction", "Convenient Location"],
  },
  {
    id: 3,
    title: "Family Apartment",
    slug: "family-apartment",
    price: "Contact for Price",
    location: "Lahore",
    bedrooms: 2,
    bathrooms: 2,
    area: "1050 sq.ft",
    image: property3,
    type: "sell",
    featured: true,
    overview: "Spacious family apartment at Dayim Marketing Apartments on Main Canal Road Lahore. Designed for comfortable family living with quality finishes.",
    features: ["2 Bedrooms", "2 Bathrooms", "1050 sq.ft", "Main Canal Road"],
    amenities: ["Modern Design", "Quality Construction", "Family-Friendly"],
  },
  {
    id: 4,
    title: "Corner Apartment",
    slug: "corner-apartment",
    price: "Contact for Price",
    location: " Lahore",
    bedrooms: 2,
    bathrooms: 2,
    area: "1000 sq.ft",
    image: property4,
    type: "sell",
    featured: true,
    overview: "Corner unit apartment at Dayim Marketing Apartments with extra natural light. Prime location on Lahore.",
    features: ["2 Bedrooms", "2 Bathrooms", "1000 sq.ft", "Corner Unit"],
    amenities: ["Modern Design", "Quality Construction", "Corner Location"],
  },
  {
    id: 5,
    title: "Executive Apartment",
    slug: "executive-apartment",
    price: "Contact for Price",
    location: " Lahore",
    bedrooms: 2,
    bathrooms: 2,
    area: "900 sq.ft",
    image: property5,
    type: "sell",
    featured: true,
    overview: "Executive 2 bedroom apartment at Dayim Marketing Apartments on Main Canal Road Lahore. Modern design and prime location for living and investment.",
    features: ["2 Bedrooms", "2 Bathrooms", "900 sq.ft", "Main Canal Road"],
    amenities: ["Modern Design", "Quality Construction", "Executive Living"],
  },
  {
    id: 6,
    title: "Limited Units Available",
    slug: "limited-units",
    price: "Contact for Price",
    location: "Dayim Marketing Apartments",
    bedrooms: 0,
    bathrooms: 0,
    area: "Various Sizes",
    image: property6,
    type: "sell",
    featured: true,
    overview: "A limited number of apartments remain available at Dayim Marketing Apartments on Main Canal Road Lahore. Contact us for current availability and sizes.",
    features: ["Various Sizes", "Prime Location", "Limited Availability"],
    amenities: ["Modern Design", "Quality Construction", "Investment Opportunity"],
  },
];
