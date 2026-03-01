import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Target, Eye, Users, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const values = [
  { icon: Target, title: "Mission", description: "To empower businesses with cutting-edge technology solutions that drive digital transformation and sustainable growth." },
  { icon: Eye, title: "Vision", description: "To be the most trusted technology partner for enterprises seeking innovation, efficiency, and digital excellence." },
  { icon: Users, title: "Our People", description: "A team of 75+ passionate technologists, consultants, and innovators dedicated to solving complex business challenges." },
  { icon: Award, title: "Excellence", description: "200+ certifications and 120+ projects delivered with a commitment to quality and client satisfaction." },
];

const AboutPage = () => {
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
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-6 text-foreground">
              About <span className="gradient-text">Solverines</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are a technology solutions company specializing in OutSystems, Agentic AI, Cloud, and Digital Transformation — helping enterprises innovate and scale.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border p-6 text-center"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto bg-card rounded-xl border border-border p-8 sm:p-12"
          >
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                With over 12 years of experience in the OutSystems ecosystem and a growing expertise in Agentic AI, Solverines has established itself as a trusted partner for enterprises undergoing digital transformation.
              </p>
              <p>
                Based in Chennai, India, our team of 75+ experts combines deep technical knowledge with industry-specific insights to deliver solutions that create real business impact — from low-code application development to intelligent automation.
              </p>
              <p>
                We believe technology should simplify, not complicate. That's why every solution we build is designed for scalability, maintainability, and measurable outcomes.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
