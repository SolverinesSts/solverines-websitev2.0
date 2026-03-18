import { motion } from "framer-motion";
import {
  Rocket,
  Users,
  DollarSign,
  Globe,
  Award,
  Star,
  MapPin,
  Calendar,
  ExternalLink,
  ChevronRight,
  Shield,
  Zap,
} from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import outsystemsHero from "@/assets/outsystems-hero.jpg";
import silverPartnerBadge from "@/assets/outsystems-silver-partner.png";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Rocket,
    title: "Accelerate Development",
    description:
      "Significantly reduce development time with visual tools, pre-built templates, and reusable components.",
  },
  {
    icon: Users,
    title: "Enhance Collaboration",
    description:
      "Promote collaboration between IT and business teams through intuitive, strategic guidance.",
  },
  {
    icon: DollarSign,
    title: "Optimize Costs",
    description:
      "Reduce development and maintenance costs with low-code, maximizing ROI and minimizing time-to-market.",
  },
  {
    icon: Globe,
    title: "Drive Digital Transformation",
    description:
      "Strategic insights and innovative solutions tailored to your industry for exceptional experiences.",
  },
];

const stats = [
  { label: "OutSystems Experts", value: 75, suffix: "+" },
  { label: "Projects Delivered", value: 120, suffix: "+" },
  { label: "Certifications", value: 200, suffix: "" },
  { label: "Years Experience", value: 12, suffix: "+" },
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
  { name: "Agentic AI Specialist", count: 17, badge: "/badges/agentic-ai.svg" },
  { name: "DevOps", count: 2, badge: "/badges/devops.svg" },
  { name: "Traditional Web Developer", count: 2, badge: "/badges/traditional-web.svg" },
  { name: "Platform Ops", count: 1, badge: "/badges/platform-ops.svg" },
];

function AnimatedCounter({ target, suffix = "+" }: { target: number; suffix?: string }) {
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

  return (
    <div ref={ref}>
      {count}
      {suffix}
    </div>
  );
}

/* ─── Certifications Carousel ─── */
const CertificationsCarousel = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: true },
    [Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  const allCerts = [...certifications, ...certifications];

  return (
    <div className="relative mt-10">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {allCerts.map((cert, i) => (
            <div key={`${cert.name}-${i}`} className="flex-[0_0_180px] min-w-0 group">
              <div className="relative bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-5 h-full hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300 text-center overflow-hidden">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="w-14 h-14 mx-auto mb-3 relative">
                    <div className="absolute inset-0 bg-primary/5 rounded-full scale-[1.4] group-hover:bg-primary/10 transition-colors duration-300" />
                    <img
                      src={cert.badge}
                      alt={cert.name}
                      className="w-full h-full object-contain relative z-10 group-hover:scale-110 transition-transform duration-300 drop-shadow-md"
                    />
                  </div>
                  <div className="font-display text-xl font-bold text-foreground">{cert.count}</div>
                  <p className="text-[10px] text-muted-foreground leading-snug font-medium mt-0.5">
                    {cert.name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── Main Section ─── */
const OutSystemsSection = () => {
  return (
    <section id="outsystems" className="py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] via-background to-primary/[0.02]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/[0.03] rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* ── Hero Block ── */}
        <div className="grid lg:grid-cols-2 gap-14 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-5 border border-primary/20">
              <Zap className="w-4 h-4" />
              Official OutSystems Partner
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground leading-[1.1]">
              Enhance Your Low-Code{" "}
              <span className="gradient-text">Innovation</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mt-6 text-lg">
              In today's fast-paced digital world, businesses need to innovate rapidly. OutSystems offers
              a revolutionary low-code platform that empowers organizations to develop, deploy, and manage
              applications quickly and efficiently.
            </p>

            {/* Partner badges inline */}
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2.5">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Since 2020</span>
              </div>
              <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2.5">
                <Star className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium text-foreground">4.7 / 5</span>
                <span className="text-xs text-muted-foreground">(30 Reviews)</span>
              </div>
              <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2.5">
                <Shield className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Silver Partner</span>
              </div>
              <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2.5">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">India • Singapore</span>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <Link
                to="/outsystems"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Explore OutSystems <ChevronRight className="w-4 h-4" />
              </Link>
              <a
                href="https://www.outsystems.com/partners/solverines-technology-solutions-pvt-ltd/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border bg-card text-foreground px-6 py-3 rounded-lg font-display font-semibold text-sm hover:bg-accent/10 transition-colors"
              >
                View Profile <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Image + Stats overlay */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border border-border">
              <img
                src={outsystemsHero}
                alt="OutSystems partnership"
                className="w-full h-80 object-cover"
              />
            </div>
            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-8 left-4 right-4 bg-card/95 backdrop-blur-md border border-border rounded-xl p-5 shadow-xl"
            >
              <div className="grid grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-display text-2xl sm:text-3xl font-bold text-primary">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* ── Features Grid ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-16 mb-16">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card/80 backdrop-blur-sm rounded-2xl border border-border p-6 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500 text-center"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-base mb-2 text-foreground">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Certifications ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-primary/[0.04] via-background to-accent/[0.04] rounded-3xl border border-border p-8 sm:p-12 overflow-hidden"
        >
          {/* Dot pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-2">
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-3 border border-primary/20">
                  <Award className="w-3.5 h-3.5" />
                  Certified Team
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-foreground">
                  <span className="gradient-text">200</span> Certifications
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  across 16 specializations on the OutSystems platform
                </p>
              </div>

              {/* Top 3 highlight badges */}
              <div className="flex items-center gap-3">
                {certifications.slice(0, 3).map((cert) => (
                  <div
                    key={cert.name}
                    className="w-16 h-16 bg-card border border-border rounded-xl p-2 shadow-sm"
                  >
                    <img src={cert.badge} alt={cert.name} className="w-full h-full object-contain" />
                  </div>
                ))}
                <div className="w-16 h-16 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
                  <span className="text-primary font-display font-bold text-sm">+13</span>
                </div>
              </div>
            </div>

            <CertificationsCarousel />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OutSystemsSection;
