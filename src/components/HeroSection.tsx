import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

const trustedLogos = ["Heineken", "Bosch", "Western Union", "Syngenta", "Oracle"];

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBanner} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/30" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Strategic OutSystems Partner</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 text-foreground"
          >
            Accelerate{" "}
            <span className="gradient-text">Digital Transformation</span>{" "}
            Through Low-Code
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed"
          >
            With a decade of low-code expertise, we leverage our strategic partnership with OutSystems to deliver innovative, efficient solutions that drive rapid digital transformation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#services"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-lg font-display font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border-2 border-primary/30 px-7 py-3.5 rounded-lg font-display font-semibold text-sm text-foreground hover:border-primary/60 hover:bg-primary/5 transition-all"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        {/* Trusted By Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-20"
        >
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-5">Trusted by leading enterprises</p>
          <div className="flex flex-wrap items-center gap-8">
            {trustedLogos.map((name) => (
              <span key={name} className="text-muted-foreground/50 font-display font-bold text-lg tracking-wide">{name}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
