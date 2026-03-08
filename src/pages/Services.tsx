import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2, Cloud, AppWindow, Cpu, BarChart3, Users, ArrowRight, ArrowLeft, UserCheck, Clock, Layers, Handshake, CheckCircle2, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import servicesLowcode from "@/assets/services-lowcode.jpg";
import servicesCloud from "@/assets/services-cloud.jpg";
import servicesApps from "@/assets/services-apps.jpg";
import servicesProduct from "@/assets/services-product.jpg";
import servicesAnalytics from "@/assets/services-analytics.jpg";
import servicesConsulting from "@/assets/services-consulting.jpg";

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
  const [activeModel, setActiveModel] = useState(0);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <span className="block text-sm font-semibold text-primary uppercase tracking-widest mb-3">
              What We Do
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-6 text-foreground">
              We Combine Logic, Creativity &{" "}
              <span className="gradient-text">Curiosity</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From consulting to implementation and support, our comprehensive suite of services ensures a seamless journey from concept to deployment and beyond.
            </p>
          </motion.div>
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
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/40 to-background" />

        <div className="relative z-10">
          {/* Header */}
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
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
          </div>

          {/* Bento-style models */}
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto space-y-6">

              {/* Row 1: Two large cards */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Project-Based — tall hero card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary p-[1px] min-h-[360px]"
                >
                  <div className="relative h-full rounded-[calc(1.5rem-1px)] bg-gradient-to-br from-primary/95 to-primary-dark p-8 md:p-10 flex flex-col justify-between overflow-hidden">
                    {/* Background pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-8 right-8 w-48 h-48 border border-primary-foreground/20 rounded-full" />
                      <div className="absolute top-16 right-16 w-32 h-32 border border-primary-foreground/15 rounded-full" />
                      <div className="absolute -bottom-10 -left-10 w-64 h-64 border border-primary-foreground/10 rounded-full" />
                    </div>

                    <div className="relative">
                      <span className="text-8xl font-display font-bold text-primary-foreground/10 absolute -top-4 -left-2 select-none">01</span>
                      <div className="relative pt-10">
                        <div className="w-14 h-14 rounded-2xl bg-primary-foreground/15 backdrop-blur-sm flex items-center justify-center mb-5">
                          <Layers className="w-7 h-7 text-primary-foreground" />
                        </div>
                        <h3 className="font-display font-bold text-2xl md:text-3xl text-primary-foreground mb-2">
                          Project-Based
                        </h3>
                        <p className="text-primary-foreground/60 text-xs font-semibold uppercase tracking-wider mb-4">
                          Defined Scope. Predictable Outcomes.
                        </p>
                        <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-md">
                          Fixed-scope engagements with defined deliverables, timelines, and budgets — ideal for well-defined projects with clear requirements.
                        </p>
                      </div>
                    </div>

                    <div className="relative flex flex-wrap gap-2 mt-6">
                      {["Fixed scope & budget", "Defined milestones", "End-to-end delivery", "Risk-free engagement"].map((f) => (
                        <span key={f} className="inline-flex items-center gap-1.5 bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-full border border-primary-foreground/10">
                          <CheckCircle2 className="w-3 h-3" />
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Dedicated Team — glass card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-teal/20 to-teal/5 border border-teal/20 min-h-[360px] hover:border-teal/40 transition-all duration-500 hover:shadow-2xl hover:shadow-teal/10"
                >
                  <div className="relative h-full p-8 md:p-10 flex flex-col justify-between">
                    {/* Glow */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-teal/10 rounded-full blur-[80px] group-hover:bg-teal/15 transition-colors duration-700" />

                    <div className="relative">
                      <span className="text-8xl font-display font-bold text-teal/[0.07] absolute -top-4 -left-2 select-none group-hover:text-teal/[0.12] transition-colors duration-500">02</span>
                      <div className="relative pt-10">
                        <div className="w-14 h-14 rounded-2xl bg-teal/15 flex items-center justify-center mb-5 group-hover:bg-teal/20 transition-colors">
                          <UserCheck className="w-7 h-7 text-teal" />
                        </div>
                        <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2 group-hover:text-teal transition-colors">
                          Dedicated Team
                        </h3>
                        <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-4">
                          Your Team. Our Talent.
                        </p>
                        <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
                          A dedicated team of developers, architects, and QA professionals working exclusively on your project as an extension of your team.
                        </p>
                      </div>
                    </div>

                    <div className="relative flex flex-wrap gap-2 mt-6">
                      {["Full-time resources", "Seamless collaboration", "Scalable team size", "Knowledge retention"].map((f) => (
                        <span key={f} className="inline-flex items-center gap-1.5 bg-teal/8 text-foreground text-xs font-medium px-3 py-1.5 rounded-full border border-teal/15">
                          <CheckCircle2 className="w-3 h-3 text-teal" />
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Row 2: Two cards */}
              <div className="grid md:grid-cols-5 gap-6">
                {/* Time & Material — wider */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="md:col-span-3 group relative rounded-3xl overflow-hidden bg-card border border-border hover:border-amber/30 transition-all duration-500 hover:shadow-2xl hover:shadow-amber/10"
                >
                  <div className="relative p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-8">
                    {/* Decorative */}
                    <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-amber/8 rounded-full blur-[60px] group-hover:bg-amber/15 transition-colors duration-700" />
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber via-amber-light to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 rounded-2xl bg-amber/15 flex items-center justify-center group-hover:bg-amber/20 transition-colors">
                          <Clock className="w-7 h-7 text-amber" />
                        </div>
                        <span className="text-6xl font-display font-bold text-amber/[0.08] select-none group-hover:text-amber/[0.15] transition-colors duration-500">03</span>
                      </div>
                      <h3 className="font-display font-bold text-2xl text-foreground mb-1 group-hover:text-amber transition-colors">
                        Time & Material
                      </h3>
                      <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-3">
                        Agile Flexibility. Transparent Billing.
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                        Pay for the actual time and resources used — perfect for evolving projects where requirements may change or expand over time.
                      </p>
                    </div>

                    <div className="relative md:w-56 shrink-0 space-y-2.5">
                      {["Flexible scope", "Transparent billing", "Agile adaptability", "Quick ramp-up"].map((f) => (
                        <div key={f} className="flex items-center gap-2.5 bg-amber/5 rounded-lg px-3 py-2 border border-amber/10">
                          <CheckCircle2 className="w-4 h-4 text-amber shrink-0" />
                          <span className="text-sm text-foreground font-medium">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Managed Services — compact tall */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="md:col-span-2 group relative rounded-3xl overflow-hidden border border-border bg-gradient-to-b from-accent/8 to-card hover:border-accent/30 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10"
                >
                  <div className="relative p-8 md:p-10 h-full flex flex-col">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-primary-light to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-accent/10 rounded-full blur-[50px] group-hover:bg-accent/20 transition-colors duration-700" />

                    <span className="text-7xl font-display font-bold text-accent/[0.06] select-none absolute top-4 right-6 group-hover:text-accent/[0.12] transition-colors duration-500">04</span>

                    <div className="relative flex-1">
                      <div className="w-14 h-14 rounded-2xl bg-accent/15 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                        <Handshake className="w-7 h-7 text-accent" />
                      </div>
                      <h3 className="font-display font-bold text-2xl text-foreground mb-1 group-hover:text-accent transition-colors">
                        Managed Services
                      </h3>
                      <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-3">
                        Always On. Always Optimizing.
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        Ongoing support, maintenance, and optimization ensuring peak performance and continuous improvement.
                      </p>
                    </div>

                    <div className="relative flex flex-wrap gap-2">
                      {["24/7 support", "Proactive monitoring", "Continuous optimization", "SLA-backed"].map((f) => (
                        <span key={f} className="inline-flex items-center gap-1.5 bg-accent/8 text-foreground text-xs font-medium px-3 py-1.5 rounded-full border border-accent/15">
                          <CheckCircle2 className="w-3 h-3 text-accent" />
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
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
