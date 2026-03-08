import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Zap, Layers, Shield, Link2,
  CheckCircle2, Sparkles, Monitor, Cpu, Building2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OutSystemsSection from "@/components/OutSystemsSection";
import outsystemsHero from "@/assets/outsystems-hero.jpg";

const whyChoose = [
  { icon: Zap, title: "Rapid Development", description: "Reduce development time by up to 50% using an intuitive drag-and-drop interface and pre-built templates." },
  { icon: Layers, title: "Full-Stack Capabilities", description: "OutSystems supports front-end and back-end development, ensuring a seamless and integrated solution." },
  { icon: Shield, title: "Scalability & Security", description: "Built for the enterprise, OutSystems ensures applications can scale while maintaining top-notch security." },
  { icon: Link2, title: "Integration-Friendly", description: "Easily integrate with existing systems and third-party applications with pre-built connectors and APIs." },
];

const whyPartner = [
  "Certified OutSystems Expertise",
  "Tailored Solutions for Your Business",
  "End-to-End Support",
  "Proven Track Record of Success",
  "Agile and Collaborative Approach",
  "Innovation-Driven Solutions",
  "Commitment to Your Success",
];

const integrations = ["AWS", "Docusign", "LinkedIn", "Office 365", "Oracle", "OutSystems", "PayPal", "Salesforce", "Snowflake", "SQL Server"];

const useCases = [
  { icon: Monitor, title: "Customer Portals", description: "Self-service portals that delight users and reduce support costs." },
  { icon: Cpu, title: "Process Automation", description: "Digitize complex workflows and eliminate manual bottlenecks." },
  { icon: Building2, title: "Legacy Modernization", description: "Transform aging systems into modern, scalable applications." },
  { icon: Sparkles, title: "Mobile Apps", description: "Native-quality mobile experiences built and deployed in weeks." },
];

const OutSystemsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-0 relative">
        <div className="w-full h-80 overflow-hidden relative">
          <img src={outsystemsHero} alt="OutSystems" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
        </div>
        <div className="container mx-auto px-6 relative z-10 -mt-36">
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
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-5 border border-primary/20">
              <Zap className="w-3.5 h-3.5" />
              Low-code, High-performance
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-6 text-foreground">
              Empower Your Business with{" "}
              <span className="gradient-text">OutSystems</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              OutSystems offers a revolutionary low-code platform that empowers organizations to develop, deploy, and manage applications quickly and efficiently.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-lg font-display font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://www.outsystems.com/partners/solverines-technology-solutions-pvt-ltd/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border bg-card text-foreground px-7 py-3.5 rounded-lg font-display font-semibold text-sm hover:bg-accent/10 transition-colors"
              >
                View Partner Profile
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OutSystems Section (reusable from homepage) */}
      <OutSystemsSection />

      {/* Why Choose OutSystems */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border border-primary/20">
              Platform Strengths
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
              Why Choose <span className="gradient-text">OutSystems?</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-card/80 backdrop-blur-sm rounded-2xl border border-border p-7 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border border-primary/20">
              What You Can Build
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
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
                className="relative group bg-card rounded-2xl border border-border p-7 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/[0.03] rounded-bl-full group-hover:bg-primary/[0.06] transition-colors" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    <uc.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2 text-foreground">{uc.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{uc.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border border-primary/20">
              Seamless Connectivity
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
              The Power of Effortless <span className="gradient-text">Integration</span>
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((name, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-card rounded-xl border border-border px-6 py-3.5 text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-default"
              >
                {name}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border border-primary/20">
                Why Choose Us
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6 text-foreground">
                Your Trusted Partner for{" "}
                <span className="gradient-text">Digital Transformation</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                Selecting the right partner for your OutSystems journey is crucial. We combine deep expertise, a customer-centric approach, and a commitment to excellence.
              </p>
              <ul className="space-y-4">
                {whyPartner.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 text-foreground"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-12 shadow-2xl shadow-primary/20"
            >
              <h3 className="font-display font-bold text-2xl text-primary-foreground mb-8 text-center">
                OutSystems Free Edition
              </h3>
              <p className="text-primary-foreground/80 text-center leading-relaxed mb-8">
                We offer you a free, cloud-based personal environment where you can build mobile, web, and progressive applications 50% faster.
              </p>
              <div className="text-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-xl font-display font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg"
                >
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </Link>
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
