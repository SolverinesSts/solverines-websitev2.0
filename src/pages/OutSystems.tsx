import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Rocket, Users, DollarSign, Globe,
  Zap, Layers, Shield, Link2, CheckCircle2,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import outsystemsHero from "@/assets/outsystems-hero.jpg";

const whyChoose = [
  { icon: Zap, title: "Rapid Development", description: "Reduce development time by up to 50% using an intuitive drag-and-drop interface and pre-built templates." },
  { icon: Layers, title: "Full-Stack Capabilities", description: "OutSystems supports front-end and back-end development, ensuring a seamless and integrated solution." },
  { icon: Shield, title: "Scalability and Security", description: "Built for the enterprise, OutSystems ensures applications can scale while maintaining top-notch security." },
  { icon: Link2, title: "Integration-Friendly", description: "Easily integrate with existing systems and third-party applications with pre-built connectors and APIs." },
];

const features = [
  { icon: Rocket, num: "01", title: "Accelerate Development", description: "OutSystems' low-code platform significantly reduces the time required to develop applications with visual tools." },
  { icon: Users, num: "02", title: "Enhance Collaboration", description: "OutSystems promotes collaboration between IT and business teams through its intuitive platform." },
  { icon: DollarSign, num: "03", title: "Optimize Costs", description: "Low-code development reduces the need for extensive coding, lowering development and maintenance costs." },
  { icon: Globe, num: "04", title: "Drive Digital Transformation", description: "Strategic insights and innovative solutions tailored to your industry and business needs." },
];

const whyPartner = [
  "Certified OutSystems Expertise", "Tailored Solutions for Your Business", "End-to-End Support",
  "Proven Track Record of Success", "Agile and Collaborative Approach", "Innovation-Driven Solutions", "Commitment to Your Success",
];

const stats = [
  { label: "Years Of Experience", value: 10 },
  { label: "OutSystems Experts", value: 100 },
  { label: "Certifications", value: 70 },
];

const integrations = ["AWS", "Docusign", "LinkedIn", "Office 365", "Oracle", "OutSystems", "PayPal", "Salesforce", "Snowflake", "SQL Server"];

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

const OutSystemsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero with banner */}
      <section className="pt-24 pb-0 relative">
        <div className="w-full h-72 overflow-hidden">
          <img src={outsystemsHero} alt="OutSystems" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
        <div className="container mx-auto px-6 relative z-10 -mt-32">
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
              Low-code, high-performance
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-6 text-foreground">
              Empower Your Business with{" "}
              <span className="gradient-text">OutSystems</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              OutSystems offers a revolutionary low-code platform that empowers organizations to develop, deploy, and manage applications quickly and efficiently.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Choose OutSystems */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-display font-bold text-center mb-12 text-foreground"
          >
            Why Choose OutSystems?
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border p-7 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">Integrate with Any System</span>
            <h2 className="text-3xl font-display font-bold mt-3 text-foreground">
              The Power of Effortless <span className="gradient-text">Integration</span>
            </h2>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((name) => (
              <div key={name} className="bg-card rounded-lg border border-border px-6 py-3 text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/30 transition-all">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">How We Help</span>
            <h2 className="text-3xl font-display font-bold mt-3 text-foreground">Enhance Your Low-Code <span className="gradient-text">Innovation</span></h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border p-7 flex gap-5 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500"
              >
                <div className="flex-shrink-0"><span className="font-display text-3xl font-bold text-primary/30">{f.num}</span></div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{f.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">Why Choose Us</span>
              <h2 className="text-3xl font-display font-bold mt-3 mb-6 text-foreground">
                Your Trusted Partner for <span className="gradient-text">Digital Transformation</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Selecting the right partner for your OutSystems journey is crucial. We combine deep expertise, a customer-centric approach, and a commitment to excellence.
              </p>
              <ul className="space-y-3">
                {whyPartner.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="bg-primary rounded-2xl p-10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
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
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-card rounded-2xl border border-border p-12 text-center max-w-3xl mx-auto shadow-sm"
          >
            <h2 className="font-display font-bold text-3xl mb-4 text-foreground">OutSystems Free Edition</h2>
            <p className="text-muted-foreground mb-8">
              We offer you a free, cloud-based personal environment where you can build mobile, web, and progressive applications 50% faster.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-display font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/25">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OutSystemsPage;
