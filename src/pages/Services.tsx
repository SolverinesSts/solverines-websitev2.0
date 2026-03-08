import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2, Cloud, AppWindow, Cpu, BarChart3, Users, ArrowRight, ArrowLeft, UserCheck, Clock, Layers, Handshake, CheckCircle2 } from "lucide-react";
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

const ServicesPage = () => {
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
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">How We Work</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mt-3">
              Engagement <span className="text-primary">Models</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
              Flexible engagement models designed to match your project needs, timeline, and business goals.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Layers,
                title: "Project-Based",
                description: "Fixed-scope engagements with defined deliverables, timelines, and budgets — ideal for well-defined projects with clear requirements.",
                features: ["Fixed scope & budget", "Defined milestones", "End-to-end delivery"],
                color: "primary",
              },
              {
                icon: UserCheck,
                title: "Dedicated Team",
                description: "A dedicated team of developers, architects, and QA professionals working exclusively on your project as an extension of your team.",
                features: ["Full-time resources", "Seamless collaboration", "Scalable team size"],
                color: "teal",
              },
              {
                icon: Clock,
                title: "Time & Material",
                description: "Pay for the actual time and resources used — perfect for evolving projects where requirements may change or expand over time.",
                features: ["Flexible scope", "Transparent billing", "Agile adaptability"],
                color: "amber",
              },
              {
                icon: Handshake,
                title: "Managed Services",
                description: "Ongoing support, maintenance, and optimization of your applications and platforms, ensuring peak performance and continuous improvement.",
                features: ["24/7 support", "Proactive monitoring", "Continuous optimization"],
                color: "primary",
              },
            ].map((model, i) => (
              <motion.div
                key={model.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-7 group hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500 flex flex-col"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors ${
                  model.color === "teal"
                    ? "bg-teal-muted group-hover:bg-teal/10"
                    : model.color === "amber"
                    ? "bg-amber-muted group-hover:bg-amber/10"
                    : "bg-primary-muted group-hover:bg-primary/15"
                }`}>
                  <model.icon className={`w-6 h-6 ${
                    model.color === "teal"
                      ? "text-teal"
                      : model.color === "amber"
                      ? "text-amber"
                      : "text-primary"
                  }`} />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {model.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  {model.description}
                </p>
                <ul className="space-y-2 pt-4 border-t border-border">
                  {model.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        model.color === "teal"
                          ? "bg-teal"
                          : model.color === "amber"
                          ? "bg-amber"
                          : "bg-primary"
                      }`} />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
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
