import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  FileText,
  GitBranch,
  MessageSquareText,
  ShoppingCart,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const solutions = [
  {
    icon: GitBranch,
    name: "AgileGen AI",
    tagline: "Requirement-to-Test Automation",
    color: "from-violet-500/20 to-purple-600/20",
    borderColor: "group-hover:border-violet-400/40",
    iconBg: "bg-violet-500/10 group-hover:bg-violet-500/20",
    description:
      "AgileGen AI transforms how development teams move from business requirements to sprint execution.",
    bullets: [
      "Automatically converts business requirements into structured user stories and test cases.",
      "Reduces manual effort while ensuring end-to-end SDLC traceability and faster sprint readiness.",
    ],
  },
  {
    icon: MessageSquareText,
    name: "GraphRAG Copilot",
    tagline: "Agile Intelligence Assistant",
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "group-hover:border-blue-400/40",
    iconBg: "bg-blue-500/10 group-hover:bg-blue-500/20",
    description:
      "GraphRAG Copilot brings AI-powered intelligence to Agile project management.",
    bullets: [
      "Provides real-time sprint insights using graph and vector database technologies.",
      "Enables conversational queries on Agile data and secure updates to project artifacts.",
    ],
  },
  {
    icon: FileText,
    name: "BRDGen AI",
    tagline: "AI-Powered BRD Generation Assistant",
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "group-hover:border-emerald-400/40",
    iconBg: "bg-emerald-500/10 group-hover:bg-emerald-500/20",
    description:
      "BRDGen AI simplifies requirement documentation by turning conversations into structured business artifacts.",
    bullets: [
      "Automatically generates Business Requirement Documents (BRDs) from meeting transcripts or natural language inputs.",
      "Converts unstructured discussions into standardized, review-ready documentation.",
    ],
  },
  {
    icon: ShoppingCart,
    name: "IntelliBuy Assistant",
    tagline: "AI-Powered Procurement Assistant",
    color: "from-amber-500/20 to-orange-500/20",
    borderColor: "group-hover:border-amber-400/40",
    iconBg: "bg-amber-500/10 group-hover:bg-amber-500/20",
    description:
      "IntelliBuy Assistant streamlines procurement by understanding user intent and automating request workflows.",
    bullets: [
      "Automatically launches the appropriate procurement request forms based on user input.",
      "Recommends alternatives by searching external marketplaces when items are unavailable internally.",
    ],
  },
];

const AgenticSolutionsSection = () => {
  const [activeSolution, setActiveSolution] = useState(0);

  return (
    <section className="py-28 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-background to-primary/[0.03]" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/[0.06] rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/[0.04] rounded-full blur-3xl" />
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-primary/20"
          >
            <Sparkles className="w-4 h-4" />
            Agentic AI Solutions
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground leading-[1.1] mb-8">
            Agentic AI Solutions for the{" "}
            <span className="gradient-text">Modern Enterprise</span>
          </h2>
          <p className="text-muted-foreground text-lg lg:text-xl leading-relaxed <p className="text-muted-foreground text-lg lg:text-xl leading-relaxed max-w-full mx-auto">">
            Solverines is building the next generation of Agentic AI solutions
            that automate decision-making, accelerate software delivery, and
            enhance enterprise operations. Our AI agents seamlessly integrate
            with enterprise systems to transform workflows across the entire
            digital lifecycle.
          </p>
        </motion.div>

        {/* Interactive Solution Showcase */}
        <div className="grid lg:grid-cols-[340px_1fr] gap-10 mb-20">
          {/* Left Navigation Tabs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-3"
          >
            {solutions.map((sol, i) => (
              <button
                key={sol.name}
                onClick={() => setActiveSolution(i)}
                className={`w-full text-left p-5 rounded-xl border transition-all duration-300 group ${
                  activeSolution === i
                    ? "bg-primary/10 border-primary/30 shadow-lg shadow-primary/5"
                    : "bg-card/60 border-border hover:bg-card hover:border-border/80"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                      activeSolution === i
                        ? "bg-primary/20"
                        : "bg-muted"
                    }`}
                  >
                    <sol.icon
                      className={`w-5 h-5 transition-colors duration-300 ${
                        activeSolution === i
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4
                      className={`font-display font-bold text-base transition-colors duration-300 ${
                        activeSolution === i
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {sol.name}
                    </h4>
                    <p className="text-xs text-muted-foreground truncate">
                      {sol.tagline}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 flex-shrink-0 transition-all duration-300 ${
                      activeSolution === i
                        ? "text-primary translate-x-0 opacity-100"
                        : "text-muted-foreground -translate-x-1 opacity-0"
                    }`}
                  />
                </div>
              </button>
            ))}
          </motion.div>

          {/* Right Detail Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              {solutions.map(
                (sol, i) =>
                  activeSolution === i && (
                    <motion.div
                      key={sol.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.35 }}
                      className={`bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-10 relative overflow-hidden`}
                    >
                      {/* Background gradient per card */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${sol.color} opacity-50 rounded-2xl`}
                      />

                      <div className="relative z-10">
                        {/* Header */}
                        <div className="flex items-center gap-4 mb-6">
                          <div
                            className={`w-14 h-14 rounded-xl ${sol.iconBg} flex items-center justify-center transition-colors`}
                          >
                            <sol.icon className="w-7 h-7 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-display font-bold text-2xl text-foreground">
                              {sol.name}
                            </h3>
                            <p className="text-primary font-semibold text-sm">
                              {sol.tagline}
                            </p>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                          {sol.description}
                        </p>

                        {/* Capabilities */}
                        <div className="space-y-4">
                          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">
                            Key Capabilities
                          </p>
                          {sol.bullets.map((bullet, j) => (
                            <motion.div
                              key={j}
                              initial={{ opacity: 0, x: 10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.15 + j * 0.1 }}
                              className="flex items-start gap-3 bg-background/60 rounded-lg p-4 border border-border/50"
                            >
                              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-foreground/80 leading-relaxed text-sm">
                                {bullet}
                              </span>
                            </motion.div>
                          ))}
                        </div>

                        {/* Decorative number */}
                        <div className="absolute top-6 right-8 text-8xl font-display font-bold text-primary/[0.06] select-none">
                          0{i + 1}
                        </div>
                      </div>
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom tagline bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 rounded-2xl p-10 border border-primary/10 text-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }} />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 mb-4">
              <Bot className="w-5 h-5 text-primary" />
              <span className="text-sm font-bold text-primary uppercase tracking-[0.2em]">
                Accelerating Enterprise Transformation with Agentic AI
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto text-lg">
              Solverines enables organizations to deploy AI agents that integrate
              with enterprise platforms, automate complex workflows, and deliver
              intelligent decision support across the digital enterprise.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AgenticSolutionsSection;
