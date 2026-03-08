import { motion } from "framer-motion";
import { Rocket, Users, DollarSign, Globe, Award, Star, MapPin, Calendar } from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import outsystemsHero from "@/assets/outsystems-hero.jpg";

const features = [
  {
    icon: Rocket,
    num: "01",
    title: "Accelerate Development",
    description: "OutSystems' low-code platform significantly reduces development time with visual tools, pre-built templates, and reusable components.",
  },
  {
    icon: Users,
    num: "02",
    title: "Enhance Collaboration",
    description: "Promote collaboration between IT and business teams through intuitive, strategic guidance aligned with business goals.",
  },
  {
    icon: DollarSign,
    num: "03",
    title: "Optimize Costs",
    description: "Reduce development and maintenance costs with low-code, maximizing ROI and minimizing time-to-market.",
  },
  {
    icon: Globe,
    num: "04",
    title: "Drive Digital Transformation",
    description: "Strategic insights and innovative solutions tailored to your industry, streamlining operations and delivering exceptional experiences.",
  },
];

const stats = [
  { label: "OutSystems Experts", value: 75 },
  { label: "Projects Delivered", value: 27 },
  { label: "Certifications", value: 187 },
  { label: "Years Of OutSystems Experience", value: 12 },
];

const certifications = [
  { name: "Mobile Developer Specialist", count: 30, badge: "/badges/mobile-specialist.svg" },
  { name: "Associate Developer (ODC)", count: 25, badge: "/badges/associate-dev-odc.svg" },
  { name: "Associate Developer (O11)", count: 22, badge: "/badges/associate-dev-o11.svg" },
  { name: "Front-end Developer Specialist", count: 18, badge: "/badges/frontend-specialist.svg" },
  { name: "Architecture Specialist (O11)", count: 15, badge: "/badges/architecture-o11.svg" },
  { name: "Security Specialist", count: 15, badge: "/badges/security-specialist.svg" },
  { name: "Web Developer Specialist (O11)", count: 12, badge: "/badges/web-dev-o11.svg" },
  { name: "Web Developer Specialist (ODC)", count: 12, badge: "/badges/web-dev-odc.svg" },
  { name: "Expert Developer (O11)", count: 10, badge: "/badges/expert-dev-o11.svg" },
  { name: "Tech Lead", count: 8, badge: "/badges/tech-lead.svg" },
  { name: "Architecture Specialist (ODC)", count: 6, badge: "/badges/architecture-odc.svg" },
  { name: "Expert Developer (ODC)", count: 5, badge: "/badges/expert-dev-odc.svg" },
  { name: "Agentic AI Specialist", count: 4, badge: "/badges/agentic-ai.svg" },
  { name: "DevOps", count: 2, badge: "/badges/devops.svg" },
  { name: "Traditional Web Developer", count: 2, badge: "/badges/traditional-web.svg" },
  { name: "Platform Ops", count: 1, badge: "/badges/platform-ops.svg" },
];

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 2000;
          const step = (ts: number) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref}>{count}+</div>;
}
const CertificationsCarousel = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: true, speed: 3 },
    [Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  // Duplicate for seamless infinite scroll feel
  const allCerts = [...certifications, ...certifications];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-20"
    >
      {/* Header with big counter */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-primary/20">
          <Award className="w-4 h-4" />
          OutSystems Certified Team
        </div>
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-foreground mb-4">
          Certified Expertise Across the{" "}
          <span className="gradient-text">OutSystems Platform</span>
        </h3>
        <div className="flex items-center justify-center gap-3 mt-6">
          <div className="font-display text-6xl sm:text-7xl font-bold text-primary">
            <AnimatedCounter target={187} />
          </div>
          <div className="text-left">
            <p className="text-foreground font-display font-semibold text-lg">Certifications</p>
            <p className="text-muted-foreground text-sm">across 16 specializations</p>
          </div>
        </div>
      </div>

      {/* Infinite scrolling ticker */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {allCerts.map((cert, i) => (
              <div
                key={`${cert.name}-${i}`}
                className="flex-[0_0_200px] min-w-0 group"
              >
                <div className="relative bg-card border border-border rounded-2xl p-5 h-full hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300 text-center overflow-hidden">
                  {/* Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10">
                    {/* Badge */}
                    <div className="w-16 h-16 mx-auto mb-3 relative">
                      <div className="absolute inset-0 bg-primary/5 rounded-full scale-[1.3] group-hover:bg-primary/10 transition-colors duration-300" />
                      <img
                        src={cert.badge}
                        alt={cert.name}
                        className="w-full h-full object-contain relative z-10 group-hover:scale-110 transition-transform duration-300 drop-shadow-md"
                      />
                    </div>

                    {/* Count */}
                    <div className="font-display text-2xl font-bold text-foreground mb-1">
                      {cert.count}
                    </div>

                    {/* Name */}
                    <p className="text-[11px] text-muted-foreground leading-snug font-medium">
                      {cert.name}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary pills */}
      <div className="flex flex-wrap justify-center gap-3 mt-10">
        {certifications.slice(0, 6).map((cert) => (
          <div
            key={cert.name}
            className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2 text-xs"
          >
            <img src={cert.badge} alt="" className="w-5 h-5 object-contain" />
            <span className="text-muted-foreground font-medium">{cert.name}</span>
            <span className="font-display font-bold text-foreground">{cert.count}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const OutSystemsSection = () => {
  return (
    <section id="outsystems" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Header with image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">OutSystems</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 text-foreground">
              Enhance Your Low-Code{" "}
              <span className="gradient-text">Innovation</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mt-6">
              In today's fast-paced digital world, businesses need to innovate rapidly. OutSystems offers a revolutionary low-code platform that empowers organizations to develop, deploy, and manage applications quickly and efficiently.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <img src={outsystemsHero} alt="OutSystems partnership" className="w-full h-72 object-cover" />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl border border-border p-7 flex gap-5 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500"
            >
              <div className="flex-shrink-0">
                <span className="font-display text-3xl font-bold text-primary/30">{f.num}</span>
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary rounded-2xl p-10"
        >
          <h3 className="font-display font-bold text-2xl text-center mb-10 text-primary-foreground">
            Why Solverines for OutSystems?
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl lg:text-5xl font-bold text-primary-foreground">
                  <AnimatedCounter target={stat.value} />
                </div>
                <p className="text-primary-foreground/70 text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Partner Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>Partner Since 2020</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>India • Singapore</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-primary" />
            <span>4.7 / 5 Rating (30 Reviews)</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-primary" />
            <span>Silver Partner • Authorized Sales & Delivery</span>
          </div>
        </motion.div>

        {/* Certifications Showcase */}
        <CertificationsCarousel />
      </div>
    </section>
  );
};

export default OutSystemsSection;
