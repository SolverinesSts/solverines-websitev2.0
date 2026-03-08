import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, ChevronRight, Linkedin, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import solverineLogo from "@/assets/solverines-logo.png";

const navLinks = [
  { label: "Home", href: "/", isRoute: true },
  { label: "OutSystems", href: "/outsystems", isRoute: true },
  { label: "Services", href: "/services", isRoute: true },
  { label: "Industries", href: "/#industries", isRoute: false },
  { label: "Case Studies", href: "/case-studies", isRoute: true },
  { label: "About", href: "/about", isRoute: true },
  { label: "Careers", href: "/careers", isRoute: true },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (link: (typeof navLinks)[0]) => {
    if (link.href === "/") return location.pathname === "/";
    return location.pathname.startsWith(link.href);
  };

  return (
    <>
      {/* Top info bar */}
      <motion.div
        initial={false}
        animate={{
          height: scrolled ? 0 : 36,
          opacity: scrolled ? 0 : 1,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-[60] overflow-hidden bg-foreground"
      >
        <div className="container mx-auto h-9 flex items-center justify-between px-6 text-xs">
          <div className="flex items-center gap-1.5 text-primary-foreground/60">
            <span className="hidden sm:inline">Empowering businesses through technology</span>
          </div>
          <div className="flex items-center gap-5 text-primary-foreground/80">
            <a
              href="tel:+917550042242"
              className="flex items-center gap-1.5 hover:text-primary-foreground transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span className="hidden sm:inline">+91 7550042242</span>
            </a>
            <span className="w-px h-3 bg-primary-foreground/20" />
            <a
              href="mailto:info@solverines.com"
              className="flex items-center gap-1.5 hover:text-primary-foreground transition-colors"
            >
              <Mail className="w-3 h-3" />
              <span className="hidden sm:inline">info@solverines.com</span>
            </a>
            <span className="w-px h-3 bg-primary-foreground/20" />
            <a
              href="https://www.linkedin.com/company/solverines-technology-solution-private-limited/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center hover:text-primary-foreground transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Main navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "top-0 py-2.5"
            : "top-9 py-3"
        }`}
      >
        {/* Navbar glass container */}
        <div className="container mx-auto px-4">
          <div
            className={`flex items-center justify-between rounded-2xl px-5 py-2.5 transition-all duration-500 ${
              scrolled
                ? "bg-background/90 backdrop-blur-2xl shadow-xl shadow-foreground/[0.06] border border-border"
                : "bg-background/70 backdrop-blur-xl border border-border/50"
            }`}
          >
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
              <img
                src={solverineLogo}
                alt="Solverines"
                className="h-9 transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            {/* Desktop nav links - pill style */}
            <div className="hidden lg:flex items-center gap-1 bg-muted/50 rounded-xl p-1">
              {navLinks.map((link) => {
                const active = isActive(link);
                const className = `relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active
                    ? "text-primary-foreground"
                    : "text-foreground/60 hover:text-foreground hover:bg-muted/80"
                }`;

                const inner = (
                  <>
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-primary rounded-lg shadow-md shadow-primary/25"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </>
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

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                Contact Us
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-foreground hover:bg-muted transition-colors"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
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
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="lg:hidden px-4 mt-2"
            >
              <div className="bg-background/95 backdrop-blur-2xl rounded-2xl border border-border shadow-2xl shadow-foreground/[0.08] overflow-hidden">
                <div className="flex flex-col p-3 gap-0.5">
                  {navLinks.map((link, i) => {
                    const active = isActive(link);
                    const className = `flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                        : "text-foreground/70 hover:bg-muted hover:text-foreground"
                    }`;
                    const inner = (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className="flex items-center gap-3"
                      >
                        {link.label}
                        {active && (
                          <span className="ml-auto text-xs bg-primary-foreground/20 px-2 py-0.5 rounded-full">
                            Active
                          </span>
                        )}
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
                    className="flex items-center justify-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-5 py-3.5 rounded-xl shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-transform"
                  >
                    Contact Us
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <div className="flex items-center justify-center gap-5 text-xs text-muted-foreground">
                    <a href="tel:+917550042242" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                      <Phone className="w-3 h-3" /> +91 7550042242
                    </a>
                    <span className="w-px h-3 bg-border" />
                    <a href="mailto:info@solverines.com" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                      <Mail className="w-3 h-3" /> info@solverines.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
