import { motion } from "framer-motion";
import { usePageTitle } from "@/hooks/use-page-title";
import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  Users,
  Award,
  MapPin,
  Calendar,
  ChevronRight,
  Zap,
  Shield,
  Heart,
  Lightbulb,
  Globe,
  Code2,
  Brain,
  Cloud,
  Rocket,
  Building2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgenticSolutionsSection from "@/components/AgenticSolutionsSection";
import heroBanner from "@/assets/hero-about.jpg";

const milestones = [
  { year: "2014", title: "Founded", description: "Solverines was established in Chennai, India, with a mission to simplify enterprise technology and help organizations accelerate digital transformation through modern application development." },
  { year: "2015", title: "OutSystems Practice Launch", description: "Solverines became one of the early adopters of the OutSystems platform in India, establishing a dedicated practice focused on delivering enterprise-grade low-code solutions." },
  { year: "2018", title: "50+ Projects Delivered", description: "Reached a major milestone by successfully delivering 50+ enterprise projects across industries including Automotive, Logistics, and Financial Services, helping organizations modernize their digital platforms." },
  { year: "2020", title: "OutSystems Delivery & Sales Partner", description: "Achieved OutSystems Silver Partner status, backed by 100+ platform certifications, demonstrating deep technical expertise and strong delivery capabilities within the OutSystems ecosystem." },
  { year: "2022", title: "Top 10 OutSystems Partner", description: "Recognized as a Top 10 OutSystems Partner across India and Singapore, reinforcing Solverines' position as a trusted partner for enterprise low-code transformation." },
  { year: "2023", title: "Agentic AI Expansion", description: "Expanded our innovation focus into Agentic AI, integrating intelligent automation and AI-driven decision-making capabilities into enterprise applications and workflows." },
  { year: "2025", title: "120+ Projects & Global Growth", description: "Successfully delivered 120+ enterprise projects, achieved 200+ certifications, and expanded our global footprint while continuing to drive innovation in low-code, AI, and enterprise digital transformation." },
];

const coreValues = [
  { icon: Lightbulb, title: "Innovation First", description: "We push boundaries with emerging technologies like Agentic AI and low-code platforms." },
  { icon: Shield, title: "Trust & Integrity", description: "Transparent partnerships built on honesty, reliability, and consistent delivery." },
  { icon: Heart, title: "Client Obsession", description: "Every solution is shaped by deep understanding of our clients' unique challenges." },
  { icon: Zap, title: "Speed & Agility", description: "Low-code acceleration means faster time-to-value without compromising quality." },
];

const expertise = [
  { icon: Code2, label: "OutSystems Low-Code", count: "200+ Certifications" },
  { icon: Brain, label: "Agentic AI", count: "AI-Powered Automation" },
  { icon: Cloud, label: "Cloud & DevOps", count: "Multi-Cloud Expertise" },
  { icon: Globe, label: "Digital Transformation", count: "End-to-End Consulting" },
];

const leadership = [
  { name: "Technology Leadership", description: "12+ years of OutSystems expertise driving platform innovation and best practices across enterprise implementations." },
  { name: "Delivery Excellence", description: "A proven track record of 120+ successful project deliveries with 100% client satisfaction across 6 industries." },
  { name: "Industry Knowledge", description: "Deep domain expertise in Automotive, Logistics, Security Services, Manufacturing, Healthcare, and Real Estate." },
];

const AboutPage = () => {
  usePageTitle("About");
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
          <img src={heroBanner} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-teal/10 rounded-full blur-[100px]" />

        <div className="absolute inset-0 flex items-center z-10">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-md text-white/80 px-5 py-2 rounded-full text-xs font-semibold mb-7 border border-white/[0.12]"
              >
                <Building2 className="w-3.5 h-3.5 text-primary-light" />
                About Solverines · Since 2014
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-7xl font-display font-bold leading-[1.08] mb-7 text-white"
              >
                Engineering Digital Futures with{" "}
                <span className="bg-gradient-to-r from-purple-300 via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">
                  Purpose & Precision
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="text-lg sm:text-xl text-white/55 max-w-xl mb-10 leading-relaxed"
              >
                We are a technology solutions company born from a passion for solving complex enterprise challenges — combining OutSystems low-code expertise, Agentic AI, and deep industry knowledge.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="flex flex-wrap gap-6"
              >
                {[
                  { value: "12+", label: "Years" },
                  { value: "120+", label: "Projects" },
                  { value: "75+", label: "Team" },
                  { value: "200+", label: "Certifications" },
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

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To empower enterprises with intelligent, scalable technology solutions that simplify 
                  complex operations, accelerate digital transformation, and create measurable business 
                  impact — all while maintaining the highest standards of quality and client partnership.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                  <Eye className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted technology partner for enterprises worldwide — recognized for 
                  innovation in low-code development, AI-driven automation, and an unwavering commitment 
                  to turning complex business challenges into elegant digital solutions.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                The Solverines <span className="text-primary">Story</span>
              </h2>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Chennai, India • Founded 2014</span>
              </div>
              <div className="space-y-5 text-muted-foreground leading-relaxed">
                <p>
                  Solverines was founded with a simple but powerful belief: <span className="text-foreground font-medium">technology should simplify, not complicate</span>. 
                  Starting as a small team of OutSystems specialists in Chennai, we set out to help enterprises 
                  replace legacy complexity with modern, maintainable digital solutions.
                </p>
                <p>
                  Over 12 years, we've grown into a team of 75+ technologists, consultants, and innovators 
                  serving clients across Automotive, Logistics, Security Services, Manufacturing, Healthcare, 
                  and Real Estate. Our journey from a focused low-code consultancy to a full-spectrum digital 
                  transformation partner reflects our commitment to evolving with our clients' needs.
                </p>
                <p>
                  Today, with 200+ platform certifications and 120+ successfully delivered projects, Solverines 
                  stands as a recognized OutSystems Silver Partner — and an emerging leader in Agentic AI, 
                  bringing intelligent automation to enterprise workflows across industries.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Growth Story Timeline */}
      <section className="py-24 bg-secondary/30 overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Evolution</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-3">
              Our <span className="text-primary">Growth Story</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
              Since its inception, Solverines has been driven by a vision to simplify enterprise technology through innovation, low-code development, and intelligent automation. Over the years, we have continuously evolved—expanding our expertise, strengthening partnerships, and delivering transformative solutions to global enterprises.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/60 via-primary/30 to-primary/10 md:-translate-x-px" />

            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative flex mb-12 last:mb-0 ${isLeft ? "md:justify-start" : "md:justify-end"}`}
                >
                  {/* Connector dot */}
                  <div className="absolute left-8 md:left-1/2 top-6 z-20 -translate-x-1/2">
                    <div className="w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/30 ring-4 ring-background" />
                  </div>

                  {/* Connector line (horizontal) */}
                  <div
                    className={`hidden md:block absolute top-[1.65rem] w-8 h-px bg-primary/30 ${
                      isLeft ? "left-[calc(50%+8px)]" : "right-[calc(50%+8px)]"
                    }`}
                    style={{ display: "none" }}
                  />

                  {/* Card */}
                  <div className={`ml-16 md:ml-0 md:w-[calc(50%-3rem)] ${isLeft ? "md:pr-0" : "md:pl-0"}`}>
                    <div className="group relative bg-card border border-border rounded-2xl p-6 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
                      {/* Year badge */}
                      <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold mb-3">
                        <Calendar className="w-3.5 h-3.5" />
                        {m.year}
                      </div>

                      <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {m.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {m.description}
                      </p>

                      {/* Decorative corner accent */}
                      <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-3xl rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* End dot */}
            <div className="absolute left-8 md:left-1/2 -bottom-2 z-20 -translate-x-1/2">
              <div className="w-3 h-3 rounded-full bg-primary/40 ring-4 ring-background" />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              What We <span className="text-primary">Stand For</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              The principles that guide every solution we build and every partnership we nurture.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {coreValues.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-7 text-center group hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/15 transition-colors">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Our <span className="text-primary">Expertise</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {expertise.map((e, i) => (
              <motion.div
                key={e.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-xl p-6 group hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <e.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-sm">{e.label}</h3>
                <p className="text-xs text-muted-foreground mt-1">{e.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Strengths */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Leadership <span className="text-primary">Strengths</span>
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-5">
            {leadership.map((l, i) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-7 flex items-start gap-5 group hover:border-primary/20 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1.5">{l.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{l.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Building2 className="w-10 h-10 text-primary mx-auto mb-5" />
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Build Something <span className="text-primary">Exceptional</span>?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Whether you're modernizing legacy systems, building new digital products, or exploring 
              AI-powered automation — let's talk about how Solverines can help.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
              >
                Get in Touch
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 border border-border bg-card text-foreground px-6 py-3 rounded-lg font-semibold hover:border-primary/30 transition-colors"
              >
                View Our Work
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <AgenticSolutionsSection />
      <Footer />
    </div>
  );
};

export default AboutPage;
