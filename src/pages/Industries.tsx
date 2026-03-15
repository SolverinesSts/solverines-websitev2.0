import { useState } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { motion } from "framer-motion";
import heroImg from "@/assets/hero-industries.jpg";
import { Link } from "react-router-dom";
import {
  Factory,
  ShoppingBag,
  Landmark,
  Truck,
  Heart,
  Building2,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Zap,
  Target,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgenticSolutionsSection from "@/components/AgenticSolutionsSection";

const industries = [
  {
    id: "automotive",
    name: "Automotive",
    icon: Factory,
    tagline: "Accelerating Digital Transformation in Automotive",
    description:
      "We partner with leading automotive enterprises to digitize complex workflows — from production audit management to financial analytics and developer engagement platforms. Our solutions streamline operations across the vehicle lifecycle.",
    challenges: [
      "Complex multi-tier supply chain coordination",
      "Stringent compliance and audit requirements",
      "Legacy system modernization needs",
      "Real-time production monitoring demands",
    ],
    solutions: [
      "Centralized audit and evaluation management platforms",
      "Automated financial analytics and NAV computation",
      "Program management and collaboration tools",
      "Gamified developer engagement portals",
    ],
    stats: { projects: "10+", metric: "40%", metricLabel: "Faster Audits" },
  },
  {
    id: "consumer-goods",
    name: "Consumer Goods",
    icon: ShoppingBag,
    tagline: "Powering Agile Consumer Experiences",
    description:
      "We help consumer goods companies build responsive digital ecosystems — from supply chain visibility to customer engagement platforms. Our low-code solutions enable rapid adaptation to changing market demands.",
    challenges: [
      "Rapidly shifting consumer preferences",
      "Omnichannel distribution complexity",
      "Demand forecasting accuracy",
      "Brand consistency across touchpoints",
    ],
    solutions: [
      "Real-time inventory and supply chain dashboards",
      "Customer feedback and sentiment analysis tools",
      "Omnichannel order management systems",
      "AI-powered demand forecasting platforms",
    ],
    stats: { projects: "5+", metric: "60%", metricLabel: "Faster Time-to-Market" },
  },
  {
    id: "financial-services",
    name: "Financial Services",
    icon: Landmark,
    tagline: "Building Secure, Compliant Financial Platforms",
    description:
      "We deliver mission-critical applications for financial institutions — from asset valuation tools to billing reconciliation systems. Our platforms ensure regulatory compliance while maximizing operational efficiency.",
    challenges: [
      "Evolving regulatory compliance requirements",
      "Data security and privacy mandates",
      "Legacy infrastructure modernization",
      "Real-time transaction processing needs",
    ],
    solutions: [
      "Automated asset valuation and NAV computation",
      "Billing reconciliation and invoice management",
      "Regulatory compliance tracking platforms",
      "Real-time financial performance dashboards",
    ],
    stats: { projects: "8+", metric: "99.9%", metricLabel: "Uptime Achieved" },
  },
  {
    id: "logistics",
    name: "Logistics",
    icon: Truck,
    tagline: "Optimizing End-to-End Logistics Operations",
    description:
      "From smart asset management to digital data collection, we build platforms that give logistics companies real-time visibility across their entire operations. Our solutions reduce manual overhead and improve data-driven decision making.",
    challenges: [
      "Fragmented data across multiple systems",
      "Manual field data collection processes",
      "Asset tracking and maintenance complexity",
      "Fee and billing discrepancies",
    ],
    solutions: [
      "IoT-powered smart asset management systems",
      "Digital field data collection platforms",
      "Automated fee verification engines",
      "Cross-environment data comparison tools",
    ],
    stats: { projects: "15+", metric: "70%", metricLabel: "Less Manual Work" },
  },
  {
    id: "healthcare",
    name: "Health Care",
    icon: Heart,
    tagline: "Enabling Smarter Healthcare Delivery",
    description:
      "We develop digital health solutions that improve patient outcomes and operational efficiency. Our platforms help healthcare organizations manage workflows, track compliance, and leverage data for better clinical decisions.",
    challenges: [
      "Patient data privacy and HIPAA compliance",
      "Interoperability between clinical systems",
      "Staff scheduling and resource optimization",
      "Manual documentation and reporting burdens",
    ],
    solutions: [
      "Electronic health record integration platforms",
      "Staff scheduling and resource management tools",
      "Compliance tracking and audit-ready reporting",
      "Patient engagement and feedback portals",
    ],
    stats: { projects: "4+", metric: "50%", metricLabel: "Reduced Processing Time" },
  },
  {
    id: "real-estate",
    name: "Real Estate",
    icon: Building2,
    tagline: "Digitizing Property and Asset Management",
    description:
      "We transform how real estate companies manage properties, leases, and tenant operations. From digital data collection to value realization tracking, our platforms bring transparency and efficiency to property management workflows.",
    challenges: [
      "Scattered property and lease data",
      "Manual inspection and compliance processes",
      "Tenant communication inefficiencies",
      "Financial reconciliation complexity",
    ],
    solutions: [
      "Centralized property management platforms",
      "Digital inspection and compliance tools",
      "Automated lease and fee management systems",
      "Project value realization trackers",
    ],
    stats: { projects: "6+", metric: "45%", metricLabel: "Cost Reduction" },
  },
];

const whyChooseUs = [
  { icon: Zap, title: "Rapid Delivery", description: "Low-code platforms accelerate development by up to 10x" },
  { icon: Target, title: "Domain Expertise", description: "Deep understanding of industry-specific challenges" },
  { icon: TrendingUp, title: "Proven Results", description: "120+ projects delivered with measurable business impact" },
  { icon: CheckCircle2, title: "End-to-End Support", description: "From strategy consulting to ongoing maintenance" },
];

const IndustriesPage = () => {
  usePageTitle("Industries");
  const [activeIndustry, setActiveIndustry] = useState(industries[0].id);
  const active = industries.find((i) => i.id === activeIndustry)!;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ═══ Cinematic Hero ═══ */}
      <section className="relative h-[75vh] min-h-[550px] overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 12, ease: "linear" }}
          className="absolute inset-0"
        >
          <img src={heroImg} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

        <div className="absolute inset-0 flex items-center z-10">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-md text-white/80 px-5 py-2 rounded-full text-xs font-semibold mb-7 border border-white/[0.12]"
              >
                <Target className="w-3.5 h-3.5 text-primary-light" />
                Industries We Serve · 6 Key Sectors
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-7xl font-display font-bold leading-[1.08] mb-7 text-white"
              >
                Domain-Driven Solutions for{" "}
                <span className="bg-gradient-to-r from-purple-300 via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">
                  Every Industry
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="text-lg sm:text-xl text-white/55 max-w-xl mb-10 leading-relaxed"
              >
                We bring deep industry knowledge and cutting-edge technology to deliver transformative digital solutions across six key sectors.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="flex flex-wrap gap-6"
              >
                {[
                  { value: "120+", label: "Projects" },
                  { value: "6", label: "Industries" },
                  { value: "100%", label: "Satisfaction" },
                  { value: "10x", label: "Faster" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-white/50 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Selector + Detail */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Explore Our <span className="text-primary">Industry Expertise</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Select an industry to discover how we solve its unique challenges.
            </p>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {industries.map((ind) => {
              const Icon = ind.icon;
              const isActive = ind.id === activeIndustry;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveIndustry(ind.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {ind.name}
                </button>
              );
            })}
          </div>

          {/* Detail Card */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-xl shadow-primary/5"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-8 md:p-10 border-b border-border">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
                  <active.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">{active.name}</h3>
                  <p className="text-primary font-medium mt-1">{active.tagline}</p>
                </div>
              </div>
              <p className="mt-5 text-muted-foreground leading-relaxed max-w-3xl">
                {active.description}
              </p>

              {/* Mini stats */}
              <div className="flex flex-wrap gap-6 mt-6">
                <div className="bg-background/60 backdrop-blur-sm rounded-lg px-5 py-3 border border-border">
                  <div className="text-2xl font-bold text-primary">{active.stats.projects}</div>
                  <div className="text-xs text-muted-foreground">Projects</div>
                </div>
                <div className="bg-background/60 backdrop-blur-sm rounded-lg px-5 py-3 border border-border">
                  <div className="text-2xl font-bold text-primary">{active.stats.metric}</div>
                  <div className="text-xs text-muted-foreground">{active.stats.metricLabel}</div>
                </div>
              </div>
            </div>

            {/* Challenges & Solutions */}
            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
              <div className="p-8 md:p-10">
                <h4 className="text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-destructive" />
                  Industry Challenges
                </h4>
                <ul className="space-y-3">
                  {active.challenges.map((c, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 mt-1.5 shrink-0" />
                      {c}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="p-8 md:p-10">
                <h4 className="text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Our Solutions
                </h4>
                <ul className="space-y-3">
                  {active.solutions.map((s, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div className="p-8 md:p-10 bg-muted/30 border-t border-border flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                See how we've delivered results in {active.name}.
              </p>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
              >
                View Case Studies
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Why Industries <span className="text-primary">Trust Us</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-7 text-center hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Industries Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              All <span className="text-primary">Industries</span> at a Glance
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <motion.button
                  key={ind.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => {
                    setActiveIndustry(ind.id);
                    window.scrollTo({ top: 500, behavior: "smooth" });
                  }}
                  className="group text-left bg-card border border-border rounded-xl p-7 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 transition-all duration-500"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{ind.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{ind.tagline}</p>
                  <div className="mt-4 text-xs font-medium text-primary">
                    {ind.stats.projects} Projects • {ind.stats.metric} {ind.stats.metricLabel}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <AgenticSolutionsSection />
      <Footer />
    </div>
  );
};

export default IndustriesPage;
