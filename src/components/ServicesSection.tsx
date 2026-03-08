import { motion } from "framer-motion";
import { Code2, Cloud, AppWindow, Cpu, BarChart3, Users } from "lucide-react";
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
    description: "Accelerate application development with low-code platforms for rapid deployment and scalability.",
    image: servicesLowcode,
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description: "Agile, scalable, and secure Cloud & DevOps services for today's fast-paced digital landscape.",
    image: servicesCloud,
  },
  {
    icon: AppWindow,
    title: "Application Services",
    description: "Robust application services designed to deliver digital transformation at enterprise scale.",
    image: servicesApps,
  },
  {
    icon: Cpu,
    title: "Product Engineering",
    description: "Innovate, develop, and deliver high-quality products to stay competitive in today's market.",
    image: servicesProduct,
  },
  {
    icon: BarChart3,
    title: "Data Analytics & AI",
    description: "Harness data and automation to drive smarter decision-making and operational efficiency.",
    image: servicesAnalytics,
  },
  {
    icon: Users,
    title: "IT Consulting",
    description: "Expert advice to leverage technology for business growth and digital transformation.",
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
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mt-4 leading-relaxed">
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
