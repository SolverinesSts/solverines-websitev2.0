import { motion } from "framer-motion";
import { Code2, Cloud, AppWindow, Cpu, BarChart3, Users } from "lucide-react";
import servicesOutsystems from "@/assets/services-outsystems.jpg";
import servicesAgentic from "@/assets/services-agentic.jpg";
import servicesApps from "@/assets/services-apps.jpg";
import servicesProduct from "@/assets/services-product.jpg";
import servicesAnalytics from "@/assets/services-analytics.jpg";
import servicesConsulting from "@/assets/services-consulting.jpg";

const services = [
  {
    icon: Code2,
    title: "OutSystems Application Development",
    description: "Accelerate enterprise application development using the OutSystems low-code platform. Build scalable, secure, and high-performance web and mobile applications with faster time-to-market.",
    image: servicesOutsystems,
  },
  {
    icon: Cpu,
    title: "Agentic App Development",
    description: "Design and develop intelligent agent-driven applications that automate workflows, enhance decision-making, and enable autonomous digital operations using modern AI and agentic frameworks.",
    image: servicesAgentic,
  },
  {
    icon: AppWindow,
    title: "Application Services",
    description: "Robust application services designed to support, enhance, and modernize enterprise applications to ensure reliability, performance, and continuous digital transformation.",
    image: servicesApps,
  },
  {
    icon: Cloud,
    title: "Product Engineering",
    description: "Innovate, design, and build high-quality digital products with modern architecture, scalable platforms, and agile engineering practices to stay competitive in today's fast-evolving market.",
    image: servicesProduct,
  },
  {
    icon: BarChart3,
    title: "Data Analytics & AI",
    description: "Leverage data, advanced analytics, and artificial intelligence to gain insights, automate processes, and drive smarter business decisions across the organization.",
    image: servicesAnalytics,
  },
  {
    icon: Users,
    title: "IT Consulting",
    description: "Strategic technology consulting to help organizations plan, adopt, and implement digital transformation initiatives with the right architecture, platforms, and governance.",
    image: servicesConsulting,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">What We Do</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 text-foreground">
            We Combine Logic, Creativity &{" "}
            <span className="gradient-text">Curiosity</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-full mt-4 leading-relaxed">
            From consulting to implementation and support, our comprehensive suite of services ensures a seamless journey from concept to deployment and beyond.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl border border-border overflow-hidden group hover:shadow-lg hover:shadow-primary/5 transition-all duration-500"
            >
              {service.image && (
                <div className="h-44 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-7">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
