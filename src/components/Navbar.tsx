import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, ChevronRight, Linkedin } from "lucide-react";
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

  const isActive = (link: typeof navLinks[0]) => {
    if (link.href === "/") return location.pathname === "/";
    return location.pathname.startsWith(link.href);
  };

  const renderLink = (link: typeof navLinks[0], onClick?: () => void) => {
    const active = isActive(link);
    const baseClass =
      "relative text-sm font-medium transition-colors duration-200";
    const activeClass = "text-primary";
    const inactiveClass = "text-foreground/70 hover:text-foreground";
    const className = `${baseClass} ${active ? activeClass : inactiveClass}`;

    const indicator = active ? (
      <motion.span
        layoutId="nav-indicator"
        className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-primary"
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />
    ) : null;

    if (link.isRoute) {
      return (
        <Link
          key={link.label}
          to={link.href}
          onClick={onClick}
          className={`${className} pb-1`}
        >
          {link.label}
          {indicator}
        </Link>
      );
    }
    return (
      <a
        key={link.label}
        href={link.href}
        onClick={onClick}
        className={`${className} pb-1`}
      >
        {link.label}
        {indicator}
      </a>
    );
  };

  return (
    <>
      {/* Top info bar */}
      <div
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          scrolled
            ? "h-0 opacity-0 pointer-events-none overflow-hidden"
            : "h-9 opacity-100"
        } bg-foreground`}
      >
        <div className="container mx-auto h-full flex items-center justify-end gap-6 px-6 text-xs text-primary-foreground/80">
          <a
            href="tel:+917550042242"
            className="flex items-center gap-1.5 hover:text-primary-foreground transition-colors"
          >
            <Phone className="w-3 h-3" />
            +91 7550042242
          </a>
          <a
            href="mailto:info@solverines.com"
            className="flex items-center gap-1.5 hover:text-primary-foreground transition-colors"
          >
            <Mail className="w-3 h-3" />
            info@solverines.com
          </a>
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

      {/* Main navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "top-0 bg-background/95 backdrop-blur-xl shadow-lg shadow-foreground/[0.03] border-b border-border py-3"
            : "top-9 bg-background/60 backdrop-blur-md py-4"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src={solverineLogo}
              alt="Solverines"
              className="h-9 transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => renderLink(link))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
            >
              Contact Us
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-foreground hover:bg-muted transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden"
            >
              <div className="bg-background/95 backdrop-blur-xl mx-4 mt-3 rounded-xl border border-border shadow-xl">
                <div className="flex flex-col p-2">
                  {navLinks.map((link) => {
                    const active = isActive(link);
                    const className = `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/70 hover:bg-muted hover:text-foreground"
                    }`;
                    const inner = (
                      <>
                        {active && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                        {link.label}
                      </>
                    );
                    return link.isRoute ? (
                      <Link
                        key={link.label}
                        to={link.href}
                        className={className}
                      >
                        {inner}
                      </Link>
                    ) : (
                      <a
                        key={link.label}
                        href={link.href}
                        className={className}
                      >
                        {inner}
                      </a>
                    );
                  })}
                </div>

                <div className="border-t border-border p-4 flex flex-col gap-3">
                  <Link
                    to="/contact"
                    className="flex items-center justify-center gap-1.5 bg-primary text-primary-foreground text-sm font-semibold px-5 py-3 rounded-lg shadow-md shadow-primary/20"
                  >
                    Contact Us
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                    <a href="tel:+917550042242" className="flex items-center gap-1">
                      <Phone className="w-3 h-3" /> +91 7550042242
                    </a>
                    <a href="mailto:info@solverines.com" className="flex items-center gap-1">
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
