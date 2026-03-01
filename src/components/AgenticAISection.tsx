import { motion } from "framer-motion";
import { Bot, BrainCircuit, Workflow, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const capabilities = [
  {
    icon: BrainCircuit,
    title: "Autonomous Decision Making",
    description: "AI agents that reason, plan, and execute complex tasks independently.",
  },
  {
    icon: Workflow,
    title: "Multi-Agent Orchestration",
    description: "Coordinated agent systems that collaborate to solve enterprise challenges.",
  },
  {
    icon: Zap,
    title: "Real-Time Adaptability",
    description: "Agents that learn and adapt to changing business environments on the fly.",
  },
];

const AgenticAISection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">
              Our Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mt-3 mb-6 text-foreground leading-[1.15]">
              Pioneers in{" "}
              <span className="gradient-text">Agentic AI</span>{" "}
              Application Development
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              We design and build intelligent, autonomous AI agents that go beyond simple automation.
              Our Agentic AI solutions perceive context, make decisions, and take goal-directed actions —
              transforming how enterprises operate, innovate, and scale.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Explore Agentic AI <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Right — Capability cards */}
          <div className="space-y-5">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex items-start gap-5 bg-card/80 backdrop-blur-sm border border-border rounded-xl p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500 group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <cap.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                    {cap.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Decorative AI badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3 pt-2"
            >
              <Bot className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                Powered by cutting-edge LLMs, RAG pipelines & agent frameworks
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgenticAISection;
