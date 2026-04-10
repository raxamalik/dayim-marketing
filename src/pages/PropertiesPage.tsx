import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import {
  AnimatedSection,
  staggerContainer,
  fadeInUp,
} from "@/components/AnimatedSection";
import { Loader } from "@/components/ui/loader";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { TextAnimate } from "@/components/ui/text-animate";
import { useProperties } from "@/providers/PropertiesProvider";
import propertiesHero from "@/assets/property2.png"

const propertyTypes = [
  { value: "sell", label: "For Sale" },
  { value: "rent", label: "For Rent" },
  { value: "investment", label: "For Investment" },
  { value: "sold", label: "Sold" },
] as const;

const bedroomOptions = [
  { value: 0, label: "Any" },
  { value: 2, label: "2+" },
  { value: 3, label: "3+" },
  { value: 4, label: "4+" },
  { value: 5, label: "5+" },
];

const PropertiesPage = () => {
  const { properties, isFetching } = useProperties();
  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [minBedrooms, setMinBedrooms] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const locations = useMemo(
    () =>
      [...new Set(properties.map((p) => String(p.location ?? "").trim()).filter(Boolean))],
    [properties],
  );

  const toggleType = (type: string) =>
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );

  const toggleLocation = (loc: string) =>
    setSelectedLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc],
    );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return properties?.filter((p) => {
      const title = String(p.title ?? "");
      const location = String(p.location ?? "");
      if (
        q &&
        !title.toLowerCase().includes(q) &&
        !location.toLowerCase().includes(q)
      )
        return false;
      if (selectedTypes.length > 0 && !selectedTypes.includes(p.type))
        return false;
      if (
        selectedLocations.length > 0 &&
        !selectedLocations.includes(String(p.location ?? "").trim())
      )
        return false;
      if (minBedrooms > 0 && p.bedrooms < minBedrooms) return false;
      return true;
    });
  }, [search, selectedTypes, selectedLocations, minBedrooms, properties]);

  const activeFilterCount =
    selectedTypes.length + selectedLocations.length + (minBedrooms > 0 ? 1 : 0);

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedLocations([]);
    setMinBedrooms(0);
    setSearch("");
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-foreground" />
        <div className="absolute inset-0 opacity-20">
          <img
            src={propertiesHero}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-custom relative z-10">
          <AnimatedSection className="max-w-3xl">
            <p className="text-background/60 text-sm font-medium mb-3">
              Browse Our Collection
            </p>
            <TextAnimate
              duration={0.5}
              once
              animation="blurIn"
              as="h2"
              className="section-heading text-background text-4xl sm:text-5xl lg:text-6xl"
            >
              All Properties
            </TextAnimate>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-background leading-tight"></h1>
            <p className="text-background/60 mt-4 max-w-xl leading-relaxed">
              Find the perfect property that matches your lifestyle and
              investment goals.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="section-padding !pb-0">
        <div className="container-custom">
          {/* Search bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by name or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-background text-foreground font-medium hover:bg-secondary transition-colors"
            >
              <SlidersHorizontal size={18} />
              Filters
              {activeFilterCount > 0 && (
                <span className="ml-1 bg-foreground text-background text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border border-border rounded-2xl p-6 mb-6 bg-card"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-foreground">Filters</h3>
                {activeFilterCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
                  >
                    <X size={14} /> Clear all
                  </button>
                )}
              </div>

              <div className="grid sm:grid-cols-3 gap-8">
                {/* Type */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">
                    Property Type
                  </p>
                  <div className="space-y-2.5">
                    {propertyTypes.map((t) => (
                      <label
                        key={t.value}
                        className="flex items-center gap-2.5 cursor-pointer group"
                      >
                        <Checkbox
                          checked={selectedTypes.includes(t.value)}
                          onCheckedChange={() => toggleType(t.value)}
                        />
                        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          {t.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">
                    Location
                  </p>
                  <div className="space-y-2.5">
                    {locations.map((loc) => (
                      <label
                        key={loc}
                        className="flex items-center gap-2.5 cursor-pointer group"
                      >
                        <Checkbox
                          checked={selectedLocations.includes(loc)}
                          onCheckedChange={() => toggleLocation(loc)}
                        />
                        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                          {loc}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Bedrooms */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">
                    Bedrooms
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {bedroomOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setMinBedrooms(opt.value)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                          minBedrooms === opt.value
                            ? "bg-foreground text-background border-foreground"
                            : "bg-background text-foreground border-border hover:bg-secondary"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Results count */}
          <p className="text-sm text-muted-foreground mb-8">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filtered?.length}
            </span>{" "}
            {filtered?.length === 1 ? "property" : "properties"}
          </p>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="section-padding !pt-0">
        <div className="container-custom">
          {isFetching && properties.length === 0 ? (
            <div className="flex justify-center py-20">
              <Loader label="Loading properties..." />
            </div>
          ) : filtered?.length > 0 ? (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered?.map((p) => (
                <motion.div key={p.id} variants={fadeInUp}>
                  <PropertyCard property={p} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl font-semibold text-foreground mb-2">
                No properties found
              </p>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or search terms.
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-3 bg-foreground text-background rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PropertiesPage;
