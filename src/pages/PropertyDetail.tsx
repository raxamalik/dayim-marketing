import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, BedDouble, Maximize, ArrowLeft, Tv, Wind, WashingMachine as Waves, Wifi, Flame, Refrigerator, Sofa, ShirtIcon, CheckCircle2, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Property } from "@/data/properties";
import { submitBookingToSheet } from "@/lib/googleSheets";
import { Loader } from "@/components/ui/loader";
import BlurImage from "@/components/ui/BlurImage";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { AnimatedSection, staggerContainer, fadeInUp } from "@/components/AnimatedSection";
import { useProperties } from "@/providers/PropertiesProvider";
import { useToast } from "@/components/ui/use-toast";

const amenityIcons: Record<string, React.ReactNode> = {
  "TV": <Tv size={18} />,
  "Air Conditioner": <Wind size={18} />,
  "Washing Machine": <Waves size={18} />,
  "Internet": <Wifi size={18} />,
  "Water Heater": <Flame size={18} />,
  "Refrigerator": <Refrigerator size={18} />,
  "Sofa": <Sofa size={18} />,
  "Wardrobe": <ShirtIcon size={18} />,
};

const PropertyDetail = () => {
  const { toast } = useToast();
  const { slug } = useParams<{ slug: string }>();
  const { properties, isFetching } = useProperties();
  const property: Property | undefined =
    properties.find((p) => p.slug === slug);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  if (isFetching && !property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader label="Loading property..." />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Property Not Found</h1>
          <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const typeLabel =
    property.type === "sell"
      ? "For Sell"
      : property.type === "rent"
      ? "For Rent"
      : property.type === "sold"
      ? "Sold"
      : "For Investment";

  const galleryImages =
    property.images && property.images.length > 0
      ? property.images
      : [property.image];

  const handleBookingChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setBookingForm((prev) => ({ ...prev, [name]: value }));
    setBookingError(null);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!property) return;
    try {
      setBookingSubmitting(true);
      setBookingError(null);
      await submitBookingToSheet({
        name: bookingForm.name,
        email: bookingForm.email,
        phone: bookingForm.phone || undefined,
        message: bookingForm.message,
        propertySlug: property.slug,
        propertyTitle: property.title,
      });
      setBookingSuccess(true);
      setBookingForm({ name: "", email: "", phone: "", message: "" });
      toast({
        title: "Booking request sent",
        description: "Thank you! We'll contact you soon to schedule your visit.",
      });
    } catch (err) {
      setBookingError("Something went wrong. Please try again.");
      toast({
        variant: "destructive",
        title: "Booking failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setBookingSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Back button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="pt-24 pb-4 px-4 sm:px-6 lg:px-8"
      >
        <div className="container-custom">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Properties
          </Link>
        </div>
      </motion.div>

      {/* Image Gallery */}
      <section className="px-4 sm:px-6 lg:px-8 pb-8">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-auto lg:h-[500px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 relative rounded-2xl overflow-hidden h-[300px] sm:h-[400px] lg:h-[inherit]"
            >
              <BlurImage
                src={galleryImages[0]}
                alt={property.title}
                wrapperClassName="absolute inset-0"
                imgClassName="w-full h-full object-cover"
                driveThumbWidth={160}
              />
              <div className="absolute top-4 left-4">
                <span className="bg-background/90 backdrop-blur-sm text-foreground text-xs font-medium px-4 py-2 rounded-full">
                  {typeLabel}
                </span>
              </div>
            </motion.div>

            <div className="grid grid-rows-2 gap-4 h-[200px] sm:h-[300px] lg:h-[inherit]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="rounded-2xl overflow-hidden"
              >
                <BlurImage
                  src={galleryImages[1] ?? galleryImages[0]}
                  alt={`${property.title} view 2`}
                  wrapperClassName="relative w-full h-full"
                  imgClassName="w-full h-full object-cover"
                  driveThumbWidth={120}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="rounded-2xl overflow-hidden"
              >
                <BlurImage
                  src={galleryImages[2] ?? galleryImages[0]}
                  alt={`${property.title} view 3`}
                  wrapperClassName="relative w-full h-full"
                  imgClassName="w-full h-full object-cover"
                  driveThumbWidth={120}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Info */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-10">
              <AnimatedSection>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground uppercase tracking-tight mb-3">
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin size={16} />
                  <span className="text-sm">{property.location}</span>
                </div>
                <div className="flex items-center gap-6 text-muted-foreground text-sm">
                  <div className="flex items-center gap-2">
                    <BedDouble size={16} />
                    <span>{property.bedrooms} Beds</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize size={16} />
                    <span>{property.area}</span>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <h2 className="text-xl font-bold text-foreground mb-4">Overview</h2>
                <p className="text-muted-foreground leading-relaxed">{property.overview}</p>
              </AnimatedSection>

              <AnimatedSection delay={0.15}>
                <h2 className="text-xl font-bold text-foreground mb-4">Features</h2>
                <div className="space-y-3">
                  {property.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-foreground shrink-0" />
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <h2 className="text-xl font-bold text-foreground mb-4">Amenities</h2>
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={staggerContainer}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-4"
                >
                  {property.amenities.map((amenity, i) => (
                    <motion.div
                      key={i}
                      variants={fadeInUp}
                      className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border bg-secondary/30 text-center"
                    >
                      <span className="text-foreground">{amenityIcons[amenity] || <CheckCircle2 size={18} />}</span>
                      <span className="text-xs text-muted-foreground">{amenity}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatedSection>

              <AnimatedSection delay={0.25}>
                <h2 className="text-xl font-bold text-foreground mb-4">Location</h2>
                <div className="w-full h-[300px] rounded-2xl overflow-hidden bg-secondary border border-border flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <MapPin size={40} className="mx-auto mb-2 opacity-40" />
                    <p className="text-sm">{property.location}</p>
                    <p className="text-xs mt-1 opacity-60">Map view coming soon</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Sidebar - Booking Card */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="sticky top-28"
              >
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <p className="text-sm text-muted-foreground mb-1">Property {typeLabel}</p>
                  <p className="text-3xl sm:text-4xl font-bold text-foreground mb-4">{property.price}</p>
                  {property.type === "sold" ? (
                    <p className="text-sm text-muted-foreground">
                      This property has been sold.
                    </p>
                  ) : (
                    <>
                      <p className="text-sm text-muted-foreground mb-6">Get in touch for more about this property</p>

                      <div className="flex items-center gap-3 mb-6 p-3 rounded-xl bg-secondary/50">
                        <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center text-foreground font-bold text-sm">JD</div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">John Doe</p>
                          <p className="text-xs text-muted-foreground">Senior Agent</p>
                        </div>
                      </div>

                      <form className="space-y-3" onSubmit={handleBookingSubmit}>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={bookingForm.name}
                      onChange={handleBookingChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={bookingForm.email}
                      onChange={handleBookingChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={bookingForm.phone}
                      onChange={handleBookingChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <textarea
                      name="message"
                      placeholder="Message"
                      rows={3}
                      value={bookingForm.message}
                      onChange={handleBookingChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    />
                    {bookingSuccess && (
                      <p className="text-sm text-green-600 dark:text-green-400">
                        Thank you! We&apos;ll contact you soon to schedule your visit.
                      </p>
                    )}
                    {bookingError && (
                      <p className="text-sm text-destructive">{bookingError}</p>
                    )}
                    <Button
                      type="submit"
                      disabled={bookingSubmitting}
                      className="w-full rounded-xl h-12 text-sm font-medium disabled:opacity-60 inline-flex items-center justify-center gap-2"
                    >
                      {bookingSubmitting ? (
                        <>
                          <Loader size={18} className="flex-row gap-2" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Book a Visit
                          <ArrowUpRight size={14} />
                        </>
                      )}
                    </Button>
                  </form>

                    </>
                  )}

                  <a
                    href="https://wa.me/923239992555"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl h-12 text-sm font-medium border border-border bg-background text-foreground hover:bg-secondary transition-colors"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
