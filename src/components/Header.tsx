import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import defaultLogo from "@/assets/DayimSlogan.png";

export type HeaderLink = {
  label: string;
  href?: string; // absolute path
  hash?: string; // section hash for home scrolling
};

export type HeaderCta = {
  label: string;
  href: string;
};

export type HeaderProps = {
  logoSrc?: string;
  links?: HeaderLink[];
  cta?: HeaderCta;
  className?: string;
  navClassName?: string;
};

const defaultLinks: HeaderLink[] = [
  { label: "Home", hash: "#home" },
  { label: "Services", hash: "#services" },
  { label: "Projects", hash: "#properties" },
  { label: "About", hash: "#about" },
  { label: "Agents", hash: "#agents" },
];

const Header = ({
  logoSrc = defaultLogo,
  links = defaultLinks,
  cta = { label: "Contact Us", href: "/contact" },
  className = "",
  navClassName = "",
}: HeaderProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!mobileOpen) return;
    const onRoute = () => setMobileOpen(false);
    window.addEventListener("popstate", onRoute);
    return () => window.removeEventListener("popstate", onRoute);
  }, [mobileOpen]);

  const makeHref = (link: HeaderLink) => {
    if (link.href) return link.href;
    if (link.hash) return location.pathname === "/" ? link.hash : `/${link.hash}`;
    return "#";
  };

  const scrollToHash = (hash: string) => {
    const id = hash.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onDesktopClick = (e: React.MouseEvent<HTMLAnchorElement>, link: HeaderLink) => {
    if (!link.hash) return;
    if (location.pathname !== "/") return;
    e.preventDefault();
    window.history.pushState(null, "", link.hash);
    scrollToHash(link.hash);
  };

  const onMobileClick = (e: React.MouseEvent<HTMLAnchorElement>, link: HeaderLink) => {
    if (!link.hash) return;
    if (location.pathname !== "/") {
      setMobileOpen(false);
      navigate(`/${link.hash}`);
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    window.history.pushState(null, "", link.hash);
    setTimeout(() => scrollToHash(link.hash!), 100);
  };

  return (
    <header className={className}>
      <nav className={`fixed md:h-20 h-16 top-0 left-0 right-0 z-50 transition-all duration-500 bg-white/90 backdrop-blur-sm md:py-3 py-2 ${navClassName}`}>
        <div className="container-custom xl:!max-w-[1800px] h-full flex items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-20 md:gap-6">
          <Link to="/" className="flex-1 lg:flex-none">
            <img
              src={logoSrc}
              alt="Dayim Marketing"
              className="h-10 md:h-12 w-auto object-contain"
              loading="eager"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => {
              if (link.label.toLowerCase() === "projects") {
                return (
                  <div
                    key="projects"
                    className="relative"
                    onMouseEnter={() => setProjectsOpen(true)}
                    onMouseLeave={() => setProjectsOpen(false)}
                  >
                    <a
                      href={makeHref(link)}
                      onClick={(e) => onDesktopClick(e, link)}
                      className="text-lg font-[300] transition-colors duration-300 hover:opacity-70 text-foreground"
                    >
                      Projects
                    </a>
                    <AnimatePresence>
                      {projectsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 mt-1 min-w-[220px] rounded-xl border border-border bg-background shadow-lg overflow-hidden"
                        >
                          <div className="flex flex-col">
                            <Link
                              to="/dayim-signature-apartments"
                              className="px-4 py-3 text-sm text-foreground hover:bg-muted transition-colors"
                            >
                              Dayim Signature
                            </Link>
                            <Link
                              to="/dayim-living"
                              className="px-4 py-3 text-sm text-foreground hover:bg-muted transition-colors"
                            >
                              Dayim Living
                            </Link>
                            <Link
                              to="/dayim-zindagi"
                              className="px-4 py-3 text-sm text-foreground hover:bg-muted transition-colors"
                            >
                              Dayim Zindagi
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <a
                  key={link.label}
                  href={makeHref(link)}
                  onClick={(e) => onDesktopClick(e, link)}
                  className="text-lg font-[300] transition-colors duration-300 hover:opacity-70 text-foreground"
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="lg:w-52 flex justify-end">
            {cta ? (
              <a
                href={cta.href}
                className="w-max hidden md:flex items-center gap-2 bg-foreground text-background rounded-full pl-4 pr-2 py-2 text-base font-light transition-all hover:gap-6 duration-300"
              >
                <span className="w-2 h-2 rounded-full bg-[hsl(142,70%,45%)]" />
                {cta.label}
                <span className="w-8 h-8 rounded-full bg-primary-foreground text-primary flex items-center justify-center">
                  <ArrowUpRight size={14} />
                </span>
              </a>
            ) : null}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-foreground"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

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
                {links.map((link, i) => {
                  const isProjects = link.label.toLowerCase() === "projects";
                  return (
                    <div key={link.label} className="w-full">
                      <motion.a
                        href={makeHref(link)}
                        onClick={(e) => {
                          if (isProjects) {
                            e.preventDefault();
                            // toggle simple nested list
                            setProjectsOpen((v) => !v);
                            return;
                          }
                          onMobileClick(e, link);
                        }}
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2, delay: i * 0.03 }}
                        className="block py-3 text-base font-normal text-foreground hover:opacity-70 transition-colors text-center"
                      >
                        {link.label}
                      </motion.a>
                      {isProjects && projectsOpen ? (
                        <div className="mt-1 mb-2 flex flex-col items-center gap-1">
                          <Link
                            to="/dayim-signature-apartments"
                            onClick={() => setMobileOpen(false)}
                            className="py-2 text-sm text-foreground/90 hover:opacity-80 transition-colors"
                          >
                            Dayim Signature
                          </Link>
                          <Link
                            to="/dayim-living"
                            onClick={() => setMobileOpen(false)}
                            className="py-2 text-sm text-foreground/90 hover:opacity-80 transition-colors"
                          >
                            Dayim Living
                          </Link>
                          <Link
                            to="/dayim-zindagi"
                            onClick={() => setMobileOpen(false)}
                            className="py-2 text-sm text-foreground/90 hover:opacity-80 transition-colors"
                          >
                            Dayim Zindagi
                          </Link>
                        </div>
                      ) : null}
                    </div>
                  );
                })}

                {cta ? (
                  <motion.a
                    href={cta.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2, delay: 0.15 }}
                    className="md:hidden flex items-center justify-center gap-2 bg-foreground text-background rounded-full px-5 py-2.5 text-sm font-medium mt-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-[hsl(142,70%,45%)]" />
                    {cta.label}
                  </motion.a>
                ) : null}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;

