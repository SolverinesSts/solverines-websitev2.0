import { motion } from "framer-motion";
import { usePageTitle } from "@/hooks/use-page-title";
import { Link } from "react-router-dom";
import {
  ArrowRight, Zap, Layers, Shield, Link2,
  CheckCircle2, Sparkles, Monitor, Cpu, Building2,
  ArrowUpRight, Globe, Workflow, Code2, Blocks,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OutSystemsSection from "@/components/OutSystemsSection";
import outsystemsHero from "@/assets/hero-outsystems.jpg";
import silverPartnerBadge from "@/assets/outsystems-silver-partner.png";

const whyChoose = [
  { icon: Zap, title: "Rapid Development", description: "Reduce development time by up to 50% using an intuitive drag-and-drop interface and pre-built templates.", accent: "from-primary to-accent" },
  { icon: Layers, title: "Full-Stack Capabilities", description: "OutSystems supports front-end and back-end development, ensuring a seamless and integrated solution.", accent: "from-primary to-teal" },
  { icon: Shield, title: "Scalability & Security", description: "Built for the enterprise, OutSystems ensures applications can scale while maintaining top-notch security.", accent: "from-accent to-primary" },
  { icon: Link2, title: "Integration-Friendly", description: "Easily integrate with existing systems and third-party applications with pre-built connectors and APIs.", accent: "from-teal to-primary" },
];

const whyPartner = [
  { text: "Certified OutSystems Expertise", detail: "75+ certified developers across 16 specializations" },
  { text: "Tailored Solutions for Your Business", detail: "Custom-built applications aligned with your goals" },
  { text: "End-to-End Support", detail: "From discovery and design to deployment and maintenance" },
  { text: "Proven Track Record of Success", detail: "120+ successful projects delivered globally" },
  { text: "Agile and Collaborative Approach", detail: "Transparent sprints with continuous feedback" },
  { text: "Innovation-Driven Solutions", detail: "Leveraging the latest OutSystems capabilities" },
];

const integrations = [
  { name: "AWS", icon: Globe },
  { name: "Docusign", icon: Code2 },
  { name: "LinkedIn", icon: Blocks },
  { name: "Office 365", icon: Workflow },
  { name: "Oracle", icon: Cpu },
  { name: "OutSystems", icon: Zap },
  { name: "PayPal", icon: Globe },
  { name: "Salesforce", icon: Blocks },
  { name: "Snowflake", icon: Layers },
  { name: "SQL Server", icon: Cpu },
];

const useCases = [
  { icon: Monitor, title: "Customer Portals", description: "Self-service portals that delight users and reduce support costs.", stat: "60%", statLabel: "fewer support tickets" },
  { icon: Cpu, title: "Process Automation", description: "Digitize complex workflows and eliminate manual bottlenecks.", stat: "3x", statLabel: "faster processing" },
  { icon: Building2, title: "Legacy Modernization", description: "Transform aging systems into modern, scalable applications.", stat: "50%", statLabel: "cost reduction" },
  { icon: Sparkles, title: "Mobile Apps", description: "Native-quality mobile experiences built and deployed in weeks.", stat: "4wk", statLabel: "avg. delivery" },
];

const OutSystemsPage = () => {
  usePageTitle("OutSystems");
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ═══ Cinematic Hero ═══ */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        {/* Background image with zoom */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 12, ease: "linear" }}
          className="absolute inset-0"
        >
          <img src={outsystemsHero} alt="" className="w-full h-full object-cover" />
        </motion.div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center z-10">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-md text-white/80 px-5 py-2 rounded-full text-xs font-semibold mb-7 border border-white/[0.12]"
              >
                <Zap className="w-3.5 h-3.5 text-primary-light" />
                Official OutSystems Partner · Low-code, High-performance
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-7xl font-display font-bold leading-[1.08] mb-7 text-white"
              >
                Empower Your Business with{" "}
                <span className="bg-gradient-to-r from-purple-300 via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">
                  OutSystems
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="text-lg sm:text-xl text-white/55 max-w-xl mb-10 leading-relaxed"
              >
                OutSystems offers a revolutionary low-code platform that empowers organizations to develop, deploy, and manage applications quickly and efficiently.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="flex flex-wrap items-center gap-4"
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-sm hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-px"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href="https://www.outsystems.com/partners/solverines-technology-solutions-pvt-ltd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-md text-white border border-white/[0.15] px-7 py-4 rounded-xl font-semibold text-sm hover:bg-white/[0.12] transition-all duration-300"
                >
                  View Partner Profile
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.65 }}
                className="mt-8"
              >
                <img
                  src={silverPartnerBadge}
                  alt="OutSystems Silver Partner"
                  className="h-16 object-contain brightness-0 invert opacity-90"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* ═══ OutSystems Section (reusable from homepage) ═══ */}
      <OutSystemsSection />

      {/* ═══ Why Choose OutSystems — Bento Grid ═══ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] to-transparent" />
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">Platform Strengths</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 text-foreground">
              Why Choose <span className="gradient-text">OutSystems?</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-4 leading-relaxed">
              A platform built for speed, scale, and enterprise-grade security.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {whyChoose.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-card/80 backdrop-blur-sm rounded-2xl border border-border p-8 sm:p-10 hover:shadow-2xl hover:shadow-primary/[0.06] hover:border-primary/20 transition-all duration-500 overflow-hidden"
              >
                {/* Decorative gradient corner */}
                <div className={`absolute -top-20 -right-20 w-44 h-44 bg-gradient-to-br ${item.accent} opacity-[0.06] rounded-full group-hover:opacity-[0.12] group-hover:scale-125 transition-all duration-700`} />

                <div className="relative z-10 flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors duration-300">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl mb-3 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Use Cases — Cards with Stats ═══ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.015] to-transparent" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">What You Can Build</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 text-foreground">
              Common <span className="gradient-text">Use Cases</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((uc, i) => (
              <motion.div
                key={uc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-card rounded-2xl border border-border overflow-hidden hover:shadow-2xl hover:shadow-primary/[0.06] hover:border-primary/20 transition-all duration-500"
              >
                {/* Top accent bar */}
                <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="p-7">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors">
                    <uc.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2 text-foreground">{uc.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{uc.description}</p>

                  {/* Stat highlight */}
                  <div className="pt-4 border-t border-border">
                    <span className="font-display text-2xl font-bold text-primary">{uc.stat}</span>
                    <span className="text-xs text-muted-foreground ml-2">{uc.statLabel}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Integrations — Modern Pill Grid ═══ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] via-transparent to-primary/[0.02]" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">Seamless Connectivity</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 text-foreground">
              The Power of Effortless <span className="gradient-text">Integration</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mt-4 leading-relaxed">
              Connect OutSystems to your existing ecosystem with pre-built connectors and APIs.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {integrations.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group flex items-center gap-3 bg-card rounded-2xl border border-border px-6 py-4 hover:shadow-xl hover:shadow-primary/[0.06] hover:border-primary/25 transition-all duration-300 cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                  <item.icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground">{item.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Why Partner — Split with Accordion-style list ═══ */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">Why Choose Us</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 mb-6 text-foreground leading-[1.1]">
                Your Trusted Partner for{" "}
                <span className="gradient-text">Digital Transformation</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10 text-lg">
                Selecting the right partner for your OutSystems journey is crucial. We combine deep expertise, a customer-centric approach, and a commitment to excellence.
              </p>

              <div className="space-y-4">
                {whyPartner.map((item, i) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="group flex items-start gap-4 bg-card/60 rounded-xl border border-border p-4 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/[0.04] transition-all duration-300"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/15 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <span className="font-display font-semibold text-foreground text-sm">{item.text}</span>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-primary via-primary/90 to-accent rounded-3xl p-10 sm:p-14 shadow-2xl shadow-primary/20 overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.04] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/[0.04] rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-semibold text-primary-foreground/80 mb-6 border border-white/10">
                    <Sparkles className="w-3.5 h-3.5" />
                    Free to Start
                  </div>

                  <h3 className="font-display font-bold text-3xl text-primary-foreground mb-4">
                    OutSystems Free Edition
                  </h3>
                  <p className="text-primary-foreground/70 leading-relaxed mb-8 text-lg">
                    Get a free, cloud-based personal environment where you can build mobile, web, and progressive applications 50% faster.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/contact"
                      className="group inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-xl font-display font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg"
                    >
                      Get Started Free
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>

                  {/* Mini stats */}
                  <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/10">
                    <div className="text-center">
                      <div className="font-display text-2xl font-bold text-primary-foreground">75+</div>
                      <div className="text-xs text-primary-foreground/60 mt-1">Experts</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display text-2xl font-bold text-primary-foreground">120+</div>
                      <div className="text-xs text-primary-foreground/60 mt-1">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display text-2xl font-bold text-primary-foreground">200</div>
                      <div className="text-xs text-primary-foreground/60 mt-1">Certifications</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OutSystemsPage;