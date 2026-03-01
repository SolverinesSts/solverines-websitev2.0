import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Briefcase, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const openings = [
  { title: "Senior OutSystems Developer", location: "Chennai, India", type: "Full-time", department: "Engineering" },
  { title: "Agentic AI Engineer", location: "Chennai, India", type: "Full-time", department: "AI & Innovation" },
  { title: "Cloud Solutions Architect", location: "Chennai, India", type: "Full-time", department: "Cloud Services" },
  { title: "Business Analyst", location: "Chennai, India", type: "Full-time", department: "Consulting" },
];

const perks = [
  "Competitive compensation & benefits",
  "Work on cutting-edge technologies",
  "Continuous learning & certifications",
  "Collaborative & inclusive culture",
  "Career growth opportunities",
  "Flexible work environment",
];

const CareersPage = () => {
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
              Join <span className="gradient-text">Our Team</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Build your career with Solverines. Work on transformative projects with talented people who share your passion for technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6 text-center">Why Work With Us</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {perks.map((perk, i) => (
                <motion.div
                  key={perk}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card rounded-lg border border-border px-5 py-4 text-sm text-foreground font-medium"
                >
                  {perk}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-display font-bold text-foreground mb-8 text-center">Open Positions</h2>
            <div className="space-y-4">
              {openings.map((job, i) => (
                <motion.div
                  key={job.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-card rounded-xl border border-border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{job.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
                    </div>
                  </div>
                  <a
                    href="mailto:info@solverines.com?subject=Application: ${job.title}"
                    className="inline-flex items-center justify-center bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity shadow-md shadow-primary/20 whitespace-nowrap"
                  >
                    Apply Now
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CareersPage;
