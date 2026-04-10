import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { TextAnimate } from "@/components/ui/text-animate";
import { submitLeadToSheet } from "@/lib/googleSheets";
import { Loader } from "@/components/ui/loader";
import { useToast } from "@/components/ui/use-toast";
import contactHero from "@/assets/property5.png"
import Layout from "@/layout/Layout";

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await submitLeadToSheet({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        subject: formData.subject || undefined,
        message: formData.message,
        source: "contact-page",
      });
      toast({
        title: "Message sent",
        description: "Thank you! We'll get back to you soon.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Failed to submit lead to Google Sheets", error);
      toast({
        variant: "destructive",
        title: "Something went wrong",
        description: "Please try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-foreground" />
        <div className="absolute inset-0 opacity-20">
          <img
            src={contactHero}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-custom relative z-10">
          <AnimatedSection className="max-w-3xl">
            <p className="text-background/60 text-sm font-medium mb-3">
              Get in Touch
            </p>
            <TextAnimate
              duration={0.5}
              once
              animation="blurIn"
              as="h2"
              className="section-heading text-background text-4xl sm:text-5xl lg:text-6xl"
            >
              Let's Make Your Property Journey Effortless
            </TextAnimate>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-background leading-tight"></h1>
            <p className="text-background/60 mt-4 max-w-xl leading-relaxed">
              Have questions or ready to take the next step? Whether you're looking to buy, rent, or invest,
              our team is here to guide you every step of the way. Let's turn your property goals into reality.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section-padding pt-10">
        <div className="container-custom">
          <div className="grid sm:grid-cols-3 gap-6 relative z-20 mb-16">
            {[
              {
                icon: Phone,
                label: "Call Us",
                value: "0308-511-1176",
                href: "tel:+308-511-1176",
              },
              {
                icon: Mail,
                label: "Email Us",
                value: "dayimmarketingapartments@gmail.com",
                href: "mailto:dayimmarketingapartments@gmail.com",
              },
              {
                icon: MapPin,
                label: "Visit Us",
                value: "Al Kabir Town Phase 2, Raiwind Road, Lahore",
                href: "https://www.google.com/maps?cid=18090584784598425985&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAEYASAB&hl=en&source=embed",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.label} delay={i * 0.1}>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={item.href}
                  className="block bg-background border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow group"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-foreground group-hover:text-background transition-colors">
                    <item.icon size={20} />
                  </div>
                  <p className="text-muted-foreground text-xs font-medium mb-1">
                    {item.label}
                  </p>
                  <p className="text-foreground font-semibold text-sm">
                    {item.value}
                  </p>
                </a>
              </AnimatedSection>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedSection direction="left">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Send Us a Message
              </h2>
              <p className="text-muted-foreground text-sm mb-8">
                Fill out the form and we'll get back to you within 24 hours.
              </p>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-medium text-foreground mb-1.5 block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Name"
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-foreground mb-1.5 block">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Email"
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 transition-all"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs font-medium text-foreground mb-1.5 block">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+92 308 511 1176"
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-foreground mb-1.5 block">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 transition-all"
                    >
                      <option value="">Select a subject</option>
                      <option value="buying">Buying a Property</option>
                      <option value="selling">Selling a Property</option>
                      <option value="renting">Renting</option>
                      <option value="investment">Investment Consulting</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-foreground mb-1.5 block">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your property needs..."
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 transition-all resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: submitting ? 1 : 1.02 }}
                  whileTap={{ scale: submitting ? 1 : 0.98 }}
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-foreground text-background text-base rounded-full px-8 py-3.5 font-light transition-all hover:gap-4 duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader size={18} className="flex-row gap-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={14} />
                    </>
                  )}
                </motion.button>
              </form>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="rounded-3xl overflow-hidden h-full min-h-[400px] bg-muted">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.5738662319366!2d74.23302127636892!3d31.35228864389542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919abb9377e3f87%3A0xf407b042d1261a05!2sDayim%20Marketing%20%26%20Developers!5e0!3m2!1sen!2s!4v1772605530342!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
                className="rounded-3xl"
              />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
