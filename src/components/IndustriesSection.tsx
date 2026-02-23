import { motion } from "framer-motion";
import { ArrowUpRight, Factory, ShoppingBag, Landmark, Truck, Heart, Building2 } from "lucide-react";

const industries = [
  { name: "Automotive", icon: Factory, color: "bg-primary/5 hover:bg-primary/10" },
  { name: "Consumer Goods", icon: ShoppingBag, color: "bg-accent/5 hover:bg-accent/10" },
  { name: "Financial Services", icon: Landmark, color: "bg-primary/5 hover:bg-primary/10" },
  { name: "Logistics", icon: Truck, color: "bg-accent/5 hover:bg-accent/10" },
  { name: "Health Care", icon: Heart, color: "bg-primary/5 hover:bg-primary/10" },
  { name: "Real Estate", icon: Building2, color: "bg-accent/5 hover:bg-accent/10" },
];

const IndustriesSection = () => {
  return (
    <section id="industries" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/40 to-background" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Industries</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 text-foreground">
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
              className={`group rounded-xl p-8 border border-border ${industry.color} transition-all duration-500 cursor-pointer`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <industry.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-foreground">{industry.name}</h3>
                </div>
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
