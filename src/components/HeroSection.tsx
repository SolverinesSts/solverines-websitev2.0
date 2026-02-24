import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Zap, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import banner1 from "@/assets/banner-1.jpg";
import banner2 from "@/assets/banner-2.jpg";
import banner3 from "@/assets/banner-3.jpg";
import banner4 from "@/assets/banner-4.jpg";

const slides = [
  {
    image: banner1,
    badge: "Strategic OutSystems Partner",
    title: ["Accelerate ", "Digital Transformation", " Through Low-Code"],
    description:
      "With a decade of low-code expertise, we leverage our strategic partnership with OutSystems to deliver innovative, efficient solutions that drive rapid digital transformation.",
    cta: { label: "Explore Services", href: "#services" },
  },
  {
    image: banner2,
    badge: "Low-Code Experts",
    title: ["Build ", "Enterprise Apps", " 10x Faster"],
    description:
      "Our certified OutSystems developers deliver high-performance applications with speed and precision, reducing time-to-market by up to 70%.",
    cta: { label: "Our Services", href: "#services" },
  },
  {
    image: banner3,
    badge: "Cloud Solutions",
    title: ["Seamless ", "Cloud Migration", " & Modernization"],
    description:
      "Modernize your legacy systems and migrate to the cloud with confidence. We ensure zero downtime and maximum ROI on your cloud investments.",
    cta: { label: "Learn More", href: "#services" },
  },
  {
    image: banner4,
    badge: "IT Consulting",
    title: ["Data-Driven ", "Consulting", " & Analytics"],
    description:
      "Transform raw data into actionable insights. Our consulting and analytics services empower smarter decisions and sustainable growth.",
    cta: { label: "Get Started", href: "#contact" },
  },
];

const trustedLogos = ["Heineken", "Bosch", "Western Union", "Syngenta", "Oracle"];

const HeroSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Carousel */}
      <div ref={emblaRef} className="overflow-hidden h-screen">
        <div className="flex h-full">
          {slides.map((slide, i) => (
            <div key={i} className="relative flex-[0_0_100%] min-w-0 h-full">
              <img
                src={slide.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
            </div>
          ))}
        </div>
      </div>

      {/* Content overlay — stays in sync with active slide */}
      <div className="absolute inset-0 flex items-center pointer-events-none">
        <div className="container mx-auto px-6 relative z-10 pt-16">
          <div className="max-w-3xl pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full">
                    <Zap className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary">
                      {slides[selectedIndex].badge}
                    </span>
                  </div>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 text-foreground">
                  {slides[selectedIndex].title[0]}
                  <span className="gradient-text">{slides[selectedIndex].title[1]}</span>
                  {slides[selectedIndex].title[2]}
                </h1>

                <p className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
                  {slides[selectedIndex].description}
                </p>

                <div className="flex flex-wrap gap-4">
                  <a
                    href={slides[selectedIndex].cta.href}
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-lg font-display font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
                  >
                    {slides[selectedIndex].cta.label}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 border-2 border-primary/30 px-7 py-3.5 rounded-lg font-display font-semibold text-sm text-foreground hover:border-primary/60 hover:bg-primary/5 transition-all"
                  >
                    Get in Touch
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-background/60 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-background/80 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-background/60 backdrop-blur-sm border border-border flex items-center justify-center text-foreground hover:bg-background/80 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === selectedIndex
                ? "w-10 bg-primary"
                : "w-2.5 bg-foreground/20 hover:bg-foreground/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Trusted by */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="container mx-auto px-6">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
            Trusted by leading enterprises
          </p>
          <div className="flex flex-wrap items-center gap-8">
            {trustedLogos.map((name) => (
              <span
                key={name}
                className="text-muted-foreground/50 font-display font-bold text-lg tracking-wide"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
