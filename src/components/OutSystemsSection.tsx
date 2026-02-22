import { motion } from "framer-motion";
import { Rocket, Users, DollarSign, Globe } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const features = [
  {
    icon: Rocket,
    num: "01",
    title: "Accelerate Development",
    description: "OutSystems' low-code platform significantly reduces development time with visual tools, pre-built templates, and reusable components.",
  },
  {
    icon: Users,
    num: "02",
    title: "Enhance Collaboration",
    description: "Promote collaboration between IT and business teams through intuitive, strategic guidance aligned with business goals.",
  },
  {
    icon: DollarSign,
    num: "03",
    title: "Optimize Costs",
    description: "Reduce development and maintenance costs with low-code, maximizing ROI and minimizing time-to-market.",
  },
  {
    icon: Globe,
    num: "04",
    title: "Drive Digital Transformation",
    description: "Strategic insights and innovative solutions tailored to your industry, streamlining operations and delivering exceptional experiences.",
  },
];

const stats = [
  { label: "OutSystems Experts", value: 50 },
  { label: "Projects Delivered", value: 200 },
  { label: "Certifications", value: 100 },
  { label: "Years Of Experience", value: 10 },
];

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

const OutSystemsSection = () => {
  return (
    <section id="outsystems" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">OutSystems</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3">
            Enhance Your Low-Code{" "}
            <span className="gradient-text">Innovation</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-7 flex gap-5 hover:border-primary/30 transition-all duration-500"
            >
              <div className="flex-shrink-0">
                <span className="font-display text-3xl font-bold text-primary/30">{f.num}</span>
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-10"
        >
          <h3 className="font-display font-bold text-2xl text-center mb-10">
            Why Solverines for OutSystems?
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl lg:text-5xl font-bold text-primary glow-text">
                  <AnimatedCounter target={stat.value} />
                </div>
                <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OutSystemsSection;
