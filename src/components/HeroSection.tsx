import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

import banner1 from "@/assets/banner-1.jpg";
import banner2 from "@/assets/banner-2.jpg";
import banner3 from "@/assets/banner-3.jpg";
import banner4 from "@/assets/banner-4.jpg";

const SLIDE_DURATION = 10000;

const slides = [
  {
    image: banner1,
    label: "OutSystems Specialists",
    title: ["Specialists In ", "OutSystems", " Solutions"],
    description:
      "Delivering high-performance, scalable enterprise applications powered by our deep expertise in the OutSystems platform.",
    cta: { label: "Explore OutSystems", href: "/outsystems" },
  },
  {
    image: banner2,
    label: "Agentic AI",
    title: ["Engineering the Future with ", "Agentic AI", ""],
    description:
      "Designing and building intelligent, autonomous AI applications that accelerate business decision-making and operational efficiency.",
    cta: { label: "Our Services", href: "/services" },
  },
  {
    image: banner3,
    label: "Low-Code Excellence",
    title: ["12+ Years of ", "Low-Code", " Excellence"],
    description:
      "A decade of proven expertise in delivering rapid, scalable, and mission-critical applications using modern low-code platforms.",
    cta: { label: "Learn More", href: "/services" },
  },
  {
    image: banner4,
    label: "Global Partner",
    title: ["Strategic Global Partner of ", "OutSystems", ""],
    description:
      "Trusted by enterprises worldwide to deliver innovation through a strong and recognized partnership with OutSystems.",
    cta: { label: "Get Started", href: "/contact" },
  },
];

const HeroSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(Date.now());

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    // Reset progress
    setProgress(0);
    startTimeRef.current = Date.now();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi, onSelect]);

  // Auto-advance with progress
  useEffect(() => {
    if (!emblaApi) return;

    startTimeRef.current = Date.now();

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(elapsed / SLIDE_DURATION, 1);
      setProgress(pct);

      if (pct >= 1) {
        emblaApi.scrollNext();
      }
    }, 30);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [emblaApi, selectedIndex]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  return (
    <section id="home" className="relative h-screen overflow-hidden bg-foreground">
      {/* Carousel images */}
      <div ref={emblaRef} className="overflow-hidden h-full">
        <div className="flex h-full">
          {slides.map((slide, i) => (
            <div key={i} className="relative flex-[0_0_100%] min-w-0 h-full overflow-hidden">
              <motion.img
                src={slide.image}
                alt=""
                initial={{ scale: 1.15 }}
                animate={{ scale: i === selectedIndex ? 1.02 : 1.15 }}
                transition={{ duration: 10, ease: "linear" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
            </div>
          ))}
        </div>
      </div>

      {/* Content overlay */}
      <div className="absolute inset-0 flex items-center pointer-events-none z-10">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="max-w-3xl pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {/* Label */}
                <motion.span
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="inline-block text-xs sm:text-sm font-semibold text-white/60 uppercase tracking-[0.2em] mb-5"
                >
                  {slides[selectedIndex].label}
                </motion.span>

                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl sm:text-5xl lg:text-[3.8rem] xl:text-7xl font-display font-bold leading-[1.08] mb-6 text-white"
                >
                  {slides[selectedIndex].title[0]}
                  <span className="bg-gradient-to-r from-purple-300 via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">{slides[selectedIndex].title[1]}</span>
                  {slides[selectedIndex].title[2]}
                </motion.h1>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  className="text-base sm:text-lg text-white/60 max-w-xl mb-10 leading-relaxed"
                >
                  {slides[selectedIndex].description}
                </motion.p>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                >
                  <a
                    href={slides[selectedIndex].cta.href}
                    className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-xl font-semibold text-sm hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-px"
                  >
                    {slides[selectedIndex].cta.label}
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom bar: Tab navigation + arrows */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="flex items-end justify-between pb-8 md:pb-10">
            {/* Tab navigation */}
            <div className="flex items-end gap-0">
              {slides.map((slide, i) => {
                const isActive = i === selectedIndex;
                return (
                  <button
                    key={i}
                    onClick={() => scrollTo(i)}
                    className={`relative group text-left transition-all duration-300 px-5 md:px-6 py-4 ${
                      isActive ? "opacity-100" : "opacity-50 hover:opacity-75"
                    }`}
                  >
                    <span className={`block text-xs sm:text-sm font-semibold transition-colors duration-300 ${
                      isActive ? "text-white" : "text-white/70"
                    }`}>
                      {slide.label}
                    </span>

                    {/* Progress bar */}
                    <div className="mt-3 h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
                      {isActive ? (
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${progress * 100}%` }}
                        />
                      ) : (
                        <div className="h-full w-0 group-hover:w-full bg-white/20 rounded-full transition-all duration-500" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Arrows */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={scrollPrev}
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white/50 hover:bg-white/5 transition-all duration-300"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={scrollNext}
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white/50 hover:bg-white/5 transition-all duration-300"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
