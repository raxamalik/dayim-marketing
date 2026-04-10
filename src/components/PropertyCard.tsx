import { Link } from "react-router-dom";
import { MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import type { Property } from "@/data/properties";
import BlurImage from "@/components/ui/BlurImage";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  const rawType = (property.type ?? "").toString().toLowerCase();

  const typeLabel =
    rawType === "sell"
      ? "For Sale"
      : rawType === "rent"
      ? "For Rent"
      : rawType === "sold"
      ? "Sold"
      : "For Investment";

  const badgeClasses =
    rawType === "sell"
      ? "bg-green-600 text-white"
      : rawType === "rent"
      ? "bg-blue-600 text-white"
      : rawType === "sold"
      ? "bg-red-600 text-white"
      : "bg-foreground text-background";

  return (
    <Link to={`/properties/${property.slug}`} className="block group">
      <div className="bg-background flex flex-col gap-4">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[4/3] rounded-[32px]">
          <BlurImage
            loading="lazy"
            src={property.image}
            alt={property.title}
            wrapperClassName="absolute inset-0"
            imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            driveThumbWidth={96}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badge */}
          <div className="absolute top-3 left-3 z-[1]">
            <span
              className={`text-xs font-medium px-3 py-1.5 rounded-full ${badgeClasses}`}
            >
              {typeLabel}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-1 text-muted-foreground text-base font-light">
            <MapPin size={16} />
            <span>{property.location}</span>
          </div>
          <h3 className="text-2xl font-semibold text-foreground leading-snug">
            {property.title}
          </h3>

          <div className="flex items-center gap-4 text-muted-foreground text-base font-light">
            {property.bedrooms > 0 && (
              <>
                <div className="flex items-center gap-1">
                  <BedDouble size={16} />
                  <span>{property.bedrooms} Bed</span>
                </div>
                {property.bathrooms != null && property.bathrooms > 0 && (
                  <div className="flex items-center gap-1">
                    <Bath size={16} />
                    <span>{property.bathrooms} Bath</span>
                  </div>
                )}
              </>
            )}
            <div className="flex items-center gap-1">
              <Maximize size={16} />
              <span>{property.area}</span>
            </div>
          </div>

          <div className="pt-3">
            <p className="text-foreground font-semibold text-lg">{property.price}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
