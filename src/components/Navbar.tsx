import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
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
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className={`transition-all duration-500 ${
          scrolled ? "pt-0" : "pt-3"
        }`}>
          <div className={`mx-auto transition-all duration-500 ${
            scrolled
              ? "max-w-full bg-background/90 backdrop-blur-2xl border-b border-border/50 shadow-lg shadow-foreground/[0.03]"
              : "max-w-[1360px] mx-4 lg:mx-auto bg-background/70 backdrop-blur-xl rounded-2xl border border-border/40 shadow-xl shadow-foreground/[0.04]"
          }`}>
            <div className="px-5 lg:px-8">
              <div className="flex items-center justify-between h-16">
                {/* Logo */}
                <Link to="/" className="flex items-center group shrink-0">
                  <img
                    src={solverineLogo}
                    alt="Solverines"
                    className="h-8 transition-all duration-300 group-hover:scale-105"
                  />
                </Link>

                {/* Desktop nav links */}
                <div className="hidden lg:flex items-center gap-0.5">
                  {navLinks.map((link) => {
                    const active = isActive(link);

                    const content = (
                      <span className="relative z-10 flex items-center gap-1.5">
                        {link.label}
                      </span>
                    );

                    const className = `relative text-[13px] font-medium px-3.5 py-2 rounded-lg transition-all duration-200 ${
                      active
                        ? "text-primary"
                        : "text-foreground/60 hover:text-foreground hover:bg-foreground/[0.04]"
                    }`;

                    const indicator = active ? (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    ) : null;

                    return link.isRoute ? (
                      <Link key={link.label} to={link.href} className={className}>
                        {content}
                        {indicator}
                      </Link>
                    ) : (
                      <a key={link.label} href={link.href} className={className}>
                        {content}
                        {indicator}
                      </a>
                    );
                  })}
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:flex items-center">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 bg-primary text-primary-foreground text-[13px] font-semibold pl-5 pr-4 py-2.5 rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-px"
                  >
                    Contact Us
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>

                {/* Mobile toggle */}
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-foreground/5 transition-colors"
                >
                  <div className="w-5 h-4 flex flex-col justify-between items-center">
                    <motion.span
                      animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="w-full h-[1.5px] bg-foreground rounded-full origin-center block"
                    />
                    <motion.span
                      animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                      transition={{ duration: 0.15 }}
                      className="w-full h-[1.5px] bg-foreground rounded-full block"
                    />
                    <motion.span
                      animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="w-full h-[1.5px] bg-foreground rounded-full origin-center block"
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 bg-foreground/20 backdrop-blur-sm lg:hidden"
                style={{ top: 0 }}
              />

              {/* Panel */}
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="lg:hidden relative mx-4 mt-2"
              >
                <div className="bg-background rounded-2xl border border-border shadow-2xl shadow-foreground/10 overflow-hidden">
                  <div className="p-2">
                    {navLinks.map((link, i) => {
                      const active = isActive(link);
                      const className = `flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-[15px] font-medium transition-all duration-200 ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                      }`;
                      const inner = (
                        <motion.span
                          initial={{ opacity: 0, x: -15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 + i * 0.03, ease: "easeOut" }}
                        >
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

                  <div className="p-3 pt-0">
                    <Link
                      to="/contact"
                      className="flex items-center justify-center gap-2 bg-primary text-primary-foreground text-sm font-semibold w-full py-3.5 rounded-xl shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30"
                    >
                      Contact Us
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
