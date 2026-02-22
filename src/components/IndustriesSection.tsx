import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const industries = [
  { name: "Automotive", color: "from-primary/20 to-accent/10" },
  { name: "Consumer Goods", color: "from-accent/20 to-primary/10" },
  { name: "Financial Services", color: "from-primary/20 to-primary/5" },
  { name: "Logistics", color: "from-accent/15 to-primary/10" },
  { name: "Health Care", color: "from-primary/15 to-accent/15" },
  { name: "Real Estate", color: "from-accent/20 to-primary/5" },
];

const IndustriesSection = () => {
  return (
    <section id="industries" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Industries</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3">
            Industries We <span className="gradient-text">Serve</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`group glass rounded-xl p-8 bg-gradient-to-br ${industry.color} hover:border-primary/30 transition-all duration-500 cursor-pointer`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display font-semibold text-xl text-foreground">{industry.name}</h3>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
