import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, Mail, Linkedin, ArrowRight } from "lucide-react";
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
      <div
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-400 overflow-hidden bg-foreground ${
          scrolled ? "h-0 opacity-0 pointer-events-none" : "h-9 opacity-100"
        }`}
      >
        <div className="container mx-auto h-9 flex items-center justify-between px-6 text-xs">
          <span className="text-primary-foreground/50 hidden sm:inline">
            Empowering businesses through technology
          </span>
          <div className="flex items-center gap-5 text-primary-foreground/70">
            <a href="tel:+917550042242" className="flex items-center gap-1.5 hover:text-primary-foreground transition-colors">
              <Phone className="w-3 h-3" />
              <span className="hidden sm:inline">+91 7550042242</span>
            </a>
            <span className="w-px h-3 bg-primary-foreground/20" />
            <a href="mailto:info@solverines.com" className="flex items-center gap-1.5 hover:text-primary-foreground transition-colors">
              <Mail className="w-3 h-3" />
              <span className="hidden sm:inline">info@solverines.com</span>
            </a>
            <span className="w-px h-3 bg-primary-foreground/20" />
            <a
              href="https://www.linkedin.com/company/solverines-technology-solution-private-limited/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? "top-0 bg-background shadow-sm shadow-foreground/[0.04] border-b border-border"
            : "top-9 bg-background"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <img src={solverineLogo} alt="Solverines" className="h-9" />
            </Link>

            {/* Desktop links — flat with animated underline */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const active = isActive(link);
                const cls = `relative text-[13px] tracking-wide uppercase font-semibold transition-colors duration-200 py-1 ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`;

                const inner = (
                  <>
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-primary rounded-full"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}
                  </>
                );

                return link.isRoute ? (
                  <Link key={link.label} to={link.href} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <a key={link.label} href={link.href} className={cls}>
                    {inner}
                  </a>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-foreground"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden border-t border-border bg-background"
            >
              <div className="container mx-auto px-6 py-4 space-y-1">
                {navLinks.map((link) => {
                  const active = isActive(link);
                  const cls = `block py-3 text-sm font-semibold uppercase tracking-wide transition-colors ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`;
                  return link.isRoute ? (
                    <Link key={link.label} to={link.href} className={cls}>
                      {link.label}
                    </Link>
                  ) : (
                    <a key={link.label} href={link.href} className={cls}>
                      {link.label}
                    </a>
                  );
                })}
                <div className="pt-4 border-t border-border">
                  <Link
                    to="/contact"
                    className="flex items-center justify-center gap-2 bg-primary text-primary-foreground text-sm font-semibold px-5 py-3 rounded-lg"
                  >
                    Contact Us <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="flex items-center justify-center gap-5 pt-3 text-xs text-muted-foreground">
                  <a href="tel:+917550042242" className="flex items-center gap-1.5">
                    <Phone className="w-3 h-3" /> +91 7550042242
                  </a>
                  <span className="w-px h-3 bg-border" />
                  <a href="mailto:info@solverines.com" className="flex items-center gap-1.5">
                    <Mail className="w-3 h-3" /> info@solverines.com
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
