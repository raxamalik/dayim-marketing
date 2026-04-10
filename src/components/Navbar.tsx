import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import DayimSlogan from "@/assets/DayimSlogan.png";

const navLinks = [
  { label: "Home", hash: "#home" },
  { label: "Services", hash: "#services" },
  { label: "Projects", hash: "#properties" },
  { label: "About", hash: "#about" },
  { label: "Agents", hash: "#agents" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToHash = (hash: string) => {
    const sectionId = hash.replace("#", "");
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    // If we’re not on the homepage, navigate to it with the hash.
    if (location.pathname !== "/") return;

    // On homepage: smooth-scroll without a route transition.
    e.preventDefault();
    window.history.pushState(null, "", hash);
    scrollToHash(hash);
  };

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string,
  ) => {
    // If we’re not on the homepage, navigate to it with the hash.
    if (location.pathname !== "/") {
      setMobileOpen(false);
      navigate(`/${hash}`);
      return;
    }

    e.preventDefault();
    setMobileOpen(false);
    window.history.pushState(null, "", hash);
    setTimeout(() => scrollToHash(hash), 100);
  };

  return (
    <nav className="fixed md:h-20 h-16 top-0 left-0 right-0 z-50 transition-all duration-500 bg-white/90 backdrop-blur-sm md:py-3 py-2">
      <div className="container-custom xl:!max-w-[1800px] h-full flex items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-20 md:gap-6">

        {/* Logo */}
        <Link to="/" className="flex-1 lg:flex-none">
         <img
           src={DayimSlogan}
           alt="Dayim Marketing"
           className="h-10 md:h-12 w-auto object-contain"
           loading="eager"
         />
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={location.pathname === "/" ? link.hash : `/${link.hash}`}
              onClick={(e) => handleNavClick(e, link.hash)}
              className="text-lg font-[300] transition-colors duration-300 hover:opacity-70 text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>


        <div className="lg:w-52 flex justify-end">
          <a
            href="/contact"
            className="w-max hidden md:flex items-center gap-2 bg-foreground text-background rounded-full pl-4 pr-2 py-2 text-base font-light transition-all hover:gap-6 duration-300"
          >
            <span className="w-2 h-2 rounded-full bg-[hsl(142,70%,45%)]" />
            Contact Us
            <span className="w-8 h-8 rounded-full bg-primary-foreground text-primary flex items-center justify-center">
              <ArrowUpRight size={14} />
            </span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-foreground"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
            className="lg:hidden bg-background/90 backdrop-blur-sm mt-2 border border-border"
          >
            <div className="p-4 flex flex-col gap-2 items-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={location.pathname === "/" ? link.hash : `/${link.hash}`}
                  onClick={(e) => handleMobileNavClick(e, link.hash)}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2, delay: i * 0.03 }}
                  className="block py-3 text-base font-normal text-foreground hover:opacity-70 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="/contact"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2, delay: 0.15 }}
                className="md:hidden flex items-center justify-center gap-2 bg-foreground text-background rounded-full px-5 py-2.5 text-sm font-medium mt-3"
              >
                <span className="w-2 h-2 rounded-full bg-[hsl(142,70%,45%)]" />
                Contact Us
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;