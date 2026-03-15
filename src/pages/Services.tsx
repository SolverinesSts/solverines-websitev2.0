import { useState } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2, Cloud, AppWindow, Cpu, BarChart3, Users, ArrowRight, UserCheck, Clock, Layers, Handshake, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import servicesLowcode from "@/assets/services-lowcode.jpg";
import servicesCloud from "@/assets/services-cloud.jpg";
import servicesApps from "@/assets/services-apps.jpg";
import servicesProduct from "@/assets/services-product.jpg";
import servicesAnalytics from "@/assets/services-analytics.jpg";
import servicesConsulting from "@/assets/services-consulting.jpg";
import heroServices from "@/assets/hero-services.jpg";

const services = [
  {
    icon: Code2,
    title: "Low Code Development",
    slug: "low-code",
    subtitle: "Accelerate application development with low-code platforms",
    description:
      "Accelerate application development with low-code platforms for rapid deployment and scalability. OutSystems' low-code platform significantly reduces the time required to develop applications with visual tools, pre-built templates, and reusable components.",
    highlights: [
      "Visual drag-and-drop development",
      "Pre-built templates & reusable components",
      "Rapid deployment & scalability",
      "Reduced time-to-market by up to 50%",
    ],
    image: servicesLowcode,
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    slug: "cloud",
    subtitle: "Transform Your Business with the Power of the Cloud",
    description:
      "Across the evolving business landscape, cloud technology serves as a key enabler of agility, scalability, and efficiency. Cloud solutions empower organizations to enhance flexibility, optimize costs, and strengthen operational performance.",
    highlights: [
      "Cloud Strategy & Planning",
      "Cloud Management & Support",
      "Security & Data Protection",
      "Cloud Application Development",
      "Business Continuity & Backup",
    ],
    image: servicesCloud,
  },
  {
    icon: AppWindow,
    title: "Application Services",
    slug: "application",
    subtitle: "Custom-Built Applications for Your Business Needs",
    description:
      "In today's fast-paced digital world, applications are the backbone of modern business operations. Whether you're looking to enhance customer experiences, streamline operations, or gain a competitive edge.",
    highlights: [
      "Full Customization",
      "Scalability",
      "Enhanced Efficiency",
      "Custom Application Development",
      "Application Modernization",
    ],
    image: servicesApps,
  },
  {
    icon: Cpu,
    title: "Product Engineering",
    slug: "product",
    subtitle: "Unlock the Full Potential of Your Digital Platform",
    description:
      "Modern businesses need platforms that accelerate application delivery, streamline operations, and support growth. Platform services help organizations maximize the value of their development environment.",
    highlights: [
      "Platform Health Checks",
      "Environment Architecture",
      "Lifecycle Management",
      "Performance Optimization",
      "Certified OutSystems Experts",
    ],
    image: servicesProduct,
  },
  {
    icon: BarChart3,
    title: "Data Analytics & AI",
    slug: "data-ai",
    subtitle: "Enhance Applications with Intelligent Insights",
    description:
      "Comprehensive analytics and AI solutions tailored for OutSystems applications. Transform raw data into meaningful insights that drive strategic business decisions.",
    highlights: [
      "Data Strategy & Planning",
      "Analytics & Reporting with Power BI / Tableau",
      "AI & Intelligent Automation Integrations",
      "Data Management & Connectivity",
      "Accelerated Development up to 10x",
    ],
    image: servicesAnalytics,
  },
  {
    icon: Users,
    title: "IT Consulting",
    slug: "it-consulting",
    subtitle: "Strategic Technology Guidance for Business Growth",
    description:
      "IT consulting helps organizations align technology initiatives with business goals. By analyzing existing systems, processes, and workflows, IT consulting services provide actionable strategies.",
    highlights: [
      "Technology Strategy & Planning",
      "Digital Transformation Advisory",
      "Platform & Application Consulting",
      "Process Optimization & Innovation",
    ],
    image: servicesConsulting,
  },
];

const engagementModels = [
  {
    icon: Layers,
    title: "Project-Based",
    tagline: "Defined Scope. Predictable Outcomes.",
    description: "Fixed-scope engagements with defined deliverables, timelines, and budgets — ideal for well-defined projects with clear requirements. We take full ownership from discovery to deployment.",
    features: ["Fixed scope & budget", "Defined milestones", "End-to-end delivery", "Risk-free engagement"],
    bestFor: "Well-defined projects with clear requirements and timelines.",
    color: "primary" as const,
  },
  {
    icon: UserCheck,
    title: "Dedicated Team",
    tagline: "Your Team. Our Talent.",
    description: "A dedicated team of developers, architects, and QA professionals working exclusively on your project as an extension of your in-house team. Scale up or down as needed.",
    features: ["Full-time resources", "Seamless collaboration", "Scalable team size", "Knowledge retention"],
    bestFor: "Long-term projects needing consistent, skilled resources.",
    color: "teal" as const,
  },
  {
    icon: Clock,
    title: "Time & Material",
    tagline: "Agile Flexibility. Transparent Billing.",
    description: "Pay for the actual time and resources used — perfect for evolving projects where requirements may change or expand. Full transparency with detailed time tracking and reporting.",
    features: ["Flexible scope", "Transparent billing", "Agile adaptability", "Quick ramp-up"],
    bestFor: "Agile projects with evolving or unclear requirements.",
    color: "amber" as const,
  },
  {
    icon: Handshake,
    title: "Managed Services",
    tagline: "Always On. Always Optimizing.",
    description: "Ongoing support, maintenance, and optimization of your applications and platforms. We ensure peak performance, security updates, and continuous improvement with SLA-backed delivery.",
    features: ["24/7 support", "Proactive monitoring", "Continuous optimization", "SLA-backed delivery"],
    bestFor: "Post-launch support, maintenance, and platform operations.",
    color: "accent" as const,
  },
];

const ServicesPage = () => {
  usePageTitle("Services");
  const [activeModel, setActiveModel] = useState(0);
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
          <img src={heroServices} alt="" className="w-full h-full object-cover" />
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
                <Sparkles className="w-3.5 h-3.5 text-primary-light" />
                What We Do · End-to-End Solutions
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-7xl font-display font-bold leading-[1.08] mb-7 text-white"
              >
                We Combine Logic, Creativity &{" "}
                <span className="bg-gradient-to-r from-purple-300 via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">
                  Curiosity
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="text-lg sm:text-xl text-white/55 max-w-xl mb-10 leading-relaxed"
              >
                From consulting to implementation and support, our comprehensive suite of services ensures a seamless journey from concept to deployment and beyond.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-sm hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-px"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="space-y-20">
            {services.map((service, i) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="grid lg:grid-cols-2 gap-10 items-center"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-primary font-medium mb-3">{service.subtitle}</p>
                  <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-muted-foreground text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline"
                  >
                    Get Started <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="rounded-xl overflow-hidden shadow-lg">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-72 object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-secondary/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-[200px]" />

        <div className="container mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider bg-primary-muted px-4 py-1.5 rounded-full mb-4">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3">
              Engagement <span className="gradient-text">Models</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
              Flexible engagement models designed to match your project needs, timeline, and business goals.
            </p>
          </motion.div>

          {/* Interactive selector */}
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-[340px_1fr] gap-8 items-start">

              {/* Left: Selector tabs */}
              <div className="space-y-3">
                {engagementModels.map((model, i) => {
                  const isActive = activeModel === i;
                  const colorMap = {
                    primary: { activeBg: "bg-primary", activeText: "text-primary-foreground", hoverBorder: "hover:border-primary/30", iconBg: "bg-primary/15", iconColor: "text-primary" },
                    teal: { activeBg: "bg-teal", activeText: "text-teal-foreground", hoverBorder: "hover:border-teal/30", iconBg: "bg-teal/15", iconColor: "text-teal" },
                    amber: { activeBg: "bg-amber", activeText: "text-amber-foreground", hoverBorder: "hover:border-amber/30", iconBg: "bg-amber/15", iconColor: "text-amber" },
                    accent: { activeBg: "bg-accent", activeText: "text-accent-foreground", hoverBorder: "hover:border-accent/30", iconBg: "bg-accent/15", iconColor: "text-accent" },
                  };
                  const c = colorMap[model.color];

                  return (
                    <motion.button
                      key={model.title}
                      onClick={() => setActiveModel(i)}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className={`w-full text-left rounded-2xl p-5 transition-all duration-400 border relative overflow-hidden ${
                        isActive
                          ? `${c.activeBg} border-transparent shadow-xl`
                          : `bg-card border-border ${c.hoverBorder} hover:shadow-md`
                      }`}
                    >
                      {/* Active indicator line */}
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 top-0 bottom-0 w-1.5 bg-background/30 rounded-l-2xl"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}

                      <div className="flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive ? "bg-white/20" : c.iconBg
                        }`}>
                          <model.icon className={`w-5 h-5 ${isActive ? c.activeText : c.iconColor}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className={`font-display font-bold text-base ${isActive ? c.activeText : "text-foreground"}`}>
                              {model.title}
                            </h3>
                            <ChevronRight className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                              isActive ? `${c.activeText} rotate-0` : "text-muted-foreground -rotate-0"
                            }`} />
                          </div>
                          <p className={`text-xs mt-0.5 ${isActive ? `${c.activeText}/70` : "text-muted-foreground"}`}>
                            {model.tagline}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Right: Detail panel */}
              <div className="relative min-h-[420px]">
                <AnimatePresence mode="wait">
                  {engagementModels.map((model, i) => {
                    if (i !== activeModel) return null;
                    const colorMap = {
                      primary: { border: "border-primary/20", glow: "bg-primary/8", tag: "bg-primary/10 text-primary border-primary/15", check: "text-primary", accent: "bg-primary" },
                      teal: { border: "border-teal/20", glow: "bg-teal/8", tag: "bg-teal/10 text-teal border-teal/15", check: "text-teal", accent: "bg-teal" },
                      amber: { border: "border-amber/20", glow: "bg-amber/8", tag: "bg-amber/10 text-amber border-amber/15", check: "text-amber", accent: "bg-amber" },
                      accent: { border: "border-accent/20", glow: "bg-accent/8", tag: "bg-accent/10 text-accent border-accent/15", check: "text-accent", accent: "bg-accent" },
                    };
                    const c = colorMap[model.color];

                    return (
                      <motion.div
                        key={model.title}
                        initial={{ opacity: 0, y: 20, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className={`bg-card border ${c.border} rounded-3xl p-8 md:p-10 relative overflow-hidden`}
                      >
                        {/* Background glow */}
                        <div className={`absolute -top-20 -right-20 w-60 h-60 ${c.glow} rounded-full blur-[80px]`} />
                        <div className={`absolute -bottom-16 -left-16 w-40 h-40 ${c.glow} rounded-full blur-[60px] opacity-50`} />

                        {/* Number */}
                        <span className="absolute top-6 right-8 text-[7rem] font-display font-bold text-foreground/[0.03] select-none leading-none">
                          0{i + 1}
                        </span>

                        <div className="relative">
                          {/* Title area */}
                          <div className="mb-6">
                            <h3 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-2">
                              {model.title}
                            </h3>
                            <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider">
                              {model.tagline}
                            </p>
                          </div>

                          {/* Description */}
                          <p className="text-muted-foreground leading-relaxed mb-8 max-w-xl text-[15px]">
                            {model.description}
                          </p>

                          {/* Features grid */}
                          <div className="grid sm:grid-cols-2 gap-3 mb-8">
                            {model.features.map((f, fi) => (
                              <motion.div
                                key={f}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.15 + fi * 0.06 }}
                                className={`flex items-center gap-3 ${c.tag} rounded-xl px-4 py-3 border`}
                              >
                                <CheckCircle2 className={`w-4.5 h-4.5 shrink-0 ${c.check}`} />
                                <span className="text-sm font-semibold">{f}</span>
                              </motion.div>
                            ))}
                          </div>

                          {/* Best for + CTA */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-border/60">
                            <div>
                              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Best For</span>
                              <p className="text-sm text-foreground font-medium mt-1">{model.bestFor}</p>
                            </div>
                            <Link
                              to="/contact"
                              className={`inline-flex items-center gap-2 ${c.accent} text-white text-sm font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg shrink-0`}
                            >
                              Get Started <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center text-sm text-muted-foreground mt-14 max-w-lg mx-auto"
            >
              Not sure which model fits? <Link to="/contact" className="text-primary font-semibold hover:underline">Let's discuss</Link> — we'll recommend the best approach for your project.
            </motion.p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary rounded-2xl p-12 text-center max-w-3xl mx-auto"
          >
            <h2 className="font-display font-bold text-3xl mb-4 text-primary-foreground">Ready to Get Started?</h2>
            <p className="text-primary-foreground/70 mb-8">
              Let our experts help you leverage the right technology for your business growth.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-lg font-display font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
