import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, ChevronRight, Linkedin } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import solverineLogo from "@/assets/solverines-logo.png";

const navLinks = [
  { label: "Home", href: "/", isRoute: true },
  { label: "OutSystems", href: "/outsystems", isRoute: true },
  { label: "Services", href: "/services", isRoute: true },
  { label: "Industries", href: "/industries", isRoute: true },
  { label: "Case Studies", href: "/case-studies", isRoute: true },
  { label: "About", href: "/about", isRoute: true },
  { label: "Careers", href: "/careers", isRoute: true },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (link: typeof navLinks[0]) => {
    if (link.href === "/") return location.pathname === "/";
    return location.pathname.startsWith(link.href);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-xl shadow-lg shadow-foreground/[0.04] border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <img
              src={solverineLogo}
              alt="Solverines"
              className="h-9 transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop: Center nav links */}
          <div className="hidden lg:flex items-center gap-1 bg-card/60 backdrop-blur-sm border border-border/60 rounded-full px-2 py-1.5">
            {navLinks.map((link) => {
              const active = isActive(link);
              const inner = (
                <>
                  {link.label}
                  {active && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </>
              );

              const className = `relative text-sm font-medium px-4 py-2 rounded-full transition-colors duration-200 ${
                active ? "text-primary" : "text-foreground/65 hover:text-foreground"
              }`;

              return link.isRoute ? (
                <Link key={link.label} to={link.href} className={className}>
                  {inner}
                </Link>
              ) : (
                <a key={link.label} href={link.href} className={className}>
                  {inner}
                </a>
              );
            })}
          </div>

          {/* Desktop: Right side — contact info + CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <a
                href="tel:+917550042242"
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Phone className="w-3 h-3" />
                <span className="hidden xl:inline">+91 7550042242</span>
              </a>
              <a
                href="mailto:info@solverines.com"
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Mail className="w-3 h-3" />
                <span className="hidden xl:inline">info@solverines.com</span>
              </a>
              <a
                href="https://www.linkedin.com/company/solverines-technology-solution-private-limited/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center hover:text-foreground transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="w-px h-5 bg-border" />
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
            >
              Contact Us
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-foreground hover:bg-muted transition-colors"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden"
          >
            <div className="bg-background/98 backdrop-blur-xl mx-4 mb-4 rounded-2xl border border-border shadow-2xl shadow-foreground/5">
              <div className="flex flex-col p-3">
                {navLinks.map((link, i) => {
                  const active = isActive(link);
                  const className = `flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/70 hover:bg-muted hover:text-foreground"
                  }`;
                  const inner = (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="flex items-center gap-3"
                    >
                      {active && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                      {link.label}
                    </motion.span>
                  );
                  return link.isRoute ? (
                    <Link key={link.label} to={link.href} className={className}>
                      {inner}
                    </Link>
                  ) : (
                    <a key={link.label} href={link.href} className={className}>
                      {inner}
                    </a>
                  );
                })}
              </div>

              <div className="border-t border-border p-4 space-y-4">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-1.5 bg-primary text-primary-foreground text-sm font-semibold px-5 py-3.5 rounded-xl shadow-lg shadow-primary/20"
                >
                  Contact Us
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <div className="flex items-center justify-center gap-5 text-xs text-muted-foreground">
                  <a href="tel:+917550042242" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                    <Phone className="w-3 h-3" /> +91 7550042242
                  </a>
                  <a href="mailto:info@solverines.com" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                    <Mail className="w-3 h-3" /> Email
                  </a>
                  <a
                    href="https://www.linkedin.com/company/solverines-technology-solution-private-limited/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
