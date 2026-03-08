import { motion } from "framer-motion";
import { Bot, FileText, GitBranch, MessageSquareText, ShoppingCart, ArrowRight, Sparkles } from "lucide-react";

const solutions = [
  {
    icon: GitBranch,
    name: "AgileGen AI",
    tagline: "Requirement-to-Test Automation",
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
    description:
      "IntelliBuy Assistant streamlines procurement by understanding user intent and automating request workflows.",
    bullets: [
      "Automatically launches the appropriate procurement request forms based on user input.",
      "Recommends alternatives by searching external marketplaces when items are unavailable internally.",
    ],
  },
];

const AgenticSolutionsSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-5">
            <Sparkles className="w-4 h-4" />
            Agentic AI Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground leading-[1.15] mb-6">
            Agentic AI Solutions for the{" "}
            <span className="gradient-text">Modern Enterprise</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Solverines is building the next generation of Agentic AI solutions that automate decision-making,
            accelerate software delivery, and enhance enterprise operations. Our AI agents seamlessly integrate
            with enterprise systems to transform workflows across the entire digital lifecycle—from requirements
            engineering to procurement automation.
          </p>
        </motion.div>

        {/* Solution Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {solutions.map((sol, i) => (
            <motion.div
              key={sol.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                {/* Icon + Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <sol.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-foreground">
                      {sol.name}
                    </h3>
                    <p className="text-primary text-sm font-semibold">{sol.tagline}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-4">{sol.description}</p>

                {/* Bullets */}
                <ul className="space-y-3">
                  {sol.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto border-t border-border pt-12"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Bot className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">
              Accelerating Enterprise Transformation with Agentic AI
            </span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Solverines enables organizations to deploy AI agents that integrate with enterprise platforms,
            automate complex workflows, and deliver intelligent decision support across the digital enterprise.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AgenticSolutionsSection;
