import { useState } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Filter, Building2, Truck, Shield, Factory } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgenticSolutionsSection from "@/components/AgenticSolutionsSection";

import caseAutomotive from "@/assets/case-automotive.jpg";
import caseLogistics from "@/assets/case-logistics.jpg";
import caseSecurity from "@/assets/case-security.jpg";
import caseManufacturing from "@/assets/case-manufacturing.jpg";

const industries = ["All", "Automotive", "Logistics", "Security Services", "Manufacturing"] as const;
type Industry = (typeof industries)[number];

const industryImages: Record<string, string> = {
  Automotive: caseAutomotive,
  Logistics: caseLogistics,
  "Security Services": caseSecurity,
  Manufacturing: caseManufacturing,
};

const industryIcons: Record<string, React.ReactNode> = {
  Automotive: <Building2 className="w-4 h-4" />,
  Logistics: <Truck className="w-4 h-4" />,
  "Security Services": <Shield className="w-4 h-4" />,
  Manufacturing: <Factory className="w-4 h-4" />,
};

interface CaseStudy {
  title: string;
  industry: string;
  overview: string;
  capabilities: string[];
}

const caseStudies: CaseStudy[] = [
  {
    title: "Project Audit Evaluation Management",
    industry: "Automotive",
    overview:
      "Solverines developed a centralized platform to streamline and automate the audit process for project production releases. The solution replaces traditional email-driven and document-heavy workflows with a structured digital system where audits, ratings, and evaluation criteria are maintained in a unified repository.",
    capabilities: [
      "Centralized audit repository",
      "Structured evaluation frameworks for production releases",
      "Standardized rating mechanisms",
      "Improved audit transparency and compliance tracking",
    ],
  },
  {
    title: "Asset Orchestrator Tool",
    industry: "Automotive",
    overview:
      "The Asset Orchestrator Tool automates the computation and retrieval of Net Asset Value (NAV) metrics through direct integration with backend financial platforms such as Building Block. The system eliminates manual data processing by orchestrating the complete NAV workflow—from data ingestion to calculation and reporting.",
    capabilities: [
      "Automated NAV computation and reporting",
      "Real-time data integration with backend financial systems",
      "Workflow orchestration and dependency tracking",
      "Standardized calculation logic ensuring audit-ready outputs",
    ],
  },
  {
    title: "Performance Metrics Dashboard",
    industry: "Automotive",
    overview:
      "Solverines implemented an enterprise-grade financial analytics dashboard designed to provide Finance Operations teams with a comprehensive view of critical business metrics. The platform consolidates actuals, budgets, forecasts, and financial plans into a single analytical environment.",
    capabilities: [
      "Unified financial analytics workspace",
      "Real-time performance tracking",
      "Advanced data visualizations and variance analysis",
      "Forecasting and scenario planning capabilities",
    ],
  },
  {
    title: "Project Value Realization Tracker",
    industry: "Logistics",
    overview:
      "The Project Value Realization Tracker provides organizations with a structured framework for measuring and validating project-level financial benefits. The platform standardizes the process of capturing, reviewing, and approving savings associated with transformation initiatives.",
    capabilities: [
      "Structured savings validation workflows",
      "Financial performance tracking at project level",
      "Real-time dashboards for leadership insights",
      "Audit-ready documentation and reporting",
    ],
  },
  {
    title: "Digital Data Collection Management",
    industry: "Logistics",
    overview:
      "Solverines developed a digital platform that modernizes how field teams capture and manage property and unit-level data. The solution replaces manual processes involving spreadsheets and paper forms with a streamlined digital ecosystem.",
    capabilities: [
      "Digital field data collection",
      "Real-time validation and structured data models",
      "Reduced manual rework and data inconsistencies",
      "Centralized property information management",
    ],
  },
  {
    title: "Fee Verification Management",
    industry: "Logistics",
    overview:
      "This solution automates property-level fee determination using a policy-driven rules engine. By evaluating property attributes and operational parameters, the system ensures accurate, transparent, and consistent fee calculations across the organization.",
    capabilities: [
      "Automated fee calculation engine",
      "Transparent fee breakdowns and validation",
      "Policy-based rule enforcement",
      "Comprehensive audit logs and traceability",
    ],
  },
  {
    title: "Data Comparison Platform using Dataiku",
    industry: "Logistics",
    overview:
      "Solverines implemented a data validation platform that leverages Dataiku APIs to compare and validate lease data across production and non-production environments. The solution ensures data consistency between Yardi systems by automatically identifying mismatches and discrepancies.",
    capabilities: [
      "Automated cross-environment data comparison",
      "Dataiku-powered validation engine",
      "Visual discrepancy detection and reporting",
      "Improved data governance and quality assurance",
    ],
  },
  {
    title: "Smart Asset Management System",
    industry: "Logistics",
    overview:
      "The Smart Asset Management System is an integrated platform designed to manage properties, assets, and IoT-enabled infrastructure across an organization's portfolio. It consolidates data from devices, sensors, and legacy systems into a unified management environment.",
    capabilities: [
      "IoT-powered asset monitoring",
      "Real-time operational visibility",
      "Predictive maintenance alerts",
      "Centralized asset and property management",
    ],
  },
  {
    title: "Leaderboard Portal",
    industry: "Automotive",
    overview:
      "Solverines developed a gamified developer engagement platform that enhances the effectiveness of code review processes. The portal analyzes Merge Request data and introduces gamification elements such as points, badges, milestones, and leaderboards to encourage active participation.",
    capabilities: [
      "Automated code review analytics",
      "Developer performance leaderboards",
      "Gamification through badges and milestones",
      "Increased developer engagement and code quality",
    ],
  },
  {
    title: "Program Management Platform (PMP)",
    industry: "Automotive",
    overview:
      "The Program Management Platform is a comprehensive planning and collaboration environment designed to support the entire program lifecycle. The solution centralizes planning activities, enabling cross-functional teams to collaborate more effectively and maintain real-time visibility into project execution.",
    capabilities: [
      "Collaborative program planning tools",
      "Real-time dashboards and project visibility",
      "Dependency and risk management",
      "Agile planning and execution support",
    ],
  },
  {
    title: "Content Extraction System",
    industry: "Security Services",
    overview:
      "An AI-powered solution that automatically extracts relevant information from incoming emails and evaluates it against predefined criteria. The system intelligently generates complaint or commendation records based on the content detected.",
    capabilities: [
      "AI-driven email content analysis",
      "Automated complaint and commendation creation",
      "Structured case documentation",
      "Improved response efficiency",
    ],
  },
  {
    title: "Staff Mobility Platform",
    industry: "Security Services",
    overview:
      "The Staff Mobility Platform provides operational teams with a structured system to plan and manage employee transportation logistics. Using a map-based interface, supervisors can track boarding points, drop-off locations, and route allocations in real time.",
    capabilities: [
      "Route planning and tracking",
      "Map-based workforce mobility management",
      "Real-time operational monitoring",
      "Improved transportation oversight",
    ],
  },
  {
    title: "Billing Reconciliation Platform",
    industry: "Security Services",
    overview:
      "Solverines developed a billing reconciliation platform for a Singapore-based security services organization. The system reconciles contract-based resource deployments with actual worked hours to generate accurate invoices.",
    capabilities: [
      "Automated billing reconciliation",
      "Contract and workforce data integration",
      "Accurate invoice generation",
      "Reduced financial discrepancies",
    ],
  },
  {
    title: "Feedback Management Portal",
    industry: "Security Services",
    overview:
      "A comprehensive web platform designed to manage and track customer feedback including complaints and compliments. The solution enables users to create, update, and monitor feedback cases while providing dashboards for management oversight.",
    capabilities: [
      "Customer complaint and compliment management",
      "Case tracking dashboards",
      "Role-based access controls",
      "Compliance and audit logging",
    ],
  },
  {
    title: "Equipment Tracking System",
    industry: "Security Services",
    overview:
      "Solverines implemented a mobile-enabled equipment monitoring solution for airport security devices. Ground staff use a mobile application to update calibration status and device conditions in real time.",
    capabilities: [
      "Mobile device monitoring",
      "Calibration status updates",
      "Maintenance tracking dashboards",
      "Operational oversight for supervisors",
    ],
  },
  {
    title: "SAP Order Approval Application",
    industry: "Manufacturing",
    overview:
      "Solverines developed a mobile-first application that enables executives to approve or reject SAP orders without needing to access the SAP portal via desktop. The application integrates securely with SAP and supports Single Sign-On authentication.",
    capabilities: [
      "Mobile SAP order approval workflow",
      "Secure SAP integration with SSO",
      "Faster decision-making for executives",
      "Improved operational agility",
    ],
  },
  {
    title: "Vehicle Fleet Management System",
    industry: "Security Services",
    overview:
      "A web and mobile platform designed to manage and monitor organizational vehicle fleets. The system allows administrators to configure inspection checklists dynamically and assign them across vehicle groups and departments.",
    capabilities: [
      "Fleet monitoring and management",
      "Configurable inspection checklists",
      "Mobile inspection reporting",
      "Department-based vehicle management",
    ],
  },
  {
    title: "Resource Center Tracking Management System (RCTMS)",
    industry: "Security Services",
    overview:
      "RCTMS is a request and approval platform designed to manage employee access passes for casino assignments. Employees can request daily or annual passes, which are routed through approval workflows based on organizational policies.",
    capabilities: [
      "Pass request and approval workflows",
      "Policy-driven approval thresholds",
      "Resource center access management",
      "Improved compliance and oversight",
    ],
  },
];

const CaseStudyCard = ({ study, index }: { study: CaseStudy; index: number }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
    >
      {/* Image header */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={industryImages[study.industry]}
          alt={study.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold backdrop-blur-sm">
            {industryIcons[study.industry]}
            {study.industry}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
          {study.title}
        </h3>

        <p className={`text-sm text-muted-foreground leading-relaxed ${expanded ? "" : "line-clamp-3"}`}>
          {study.overview}
        </p>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-5 pt-5 border-t border-border">
                <h4 className="text-sm font-semibold text-foreground mb-3">Key Capabilities</h4>
                <ul className="space-y-2">
                  {study.capabilities.map((cap, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <ChevronRight className="w-3.5 h-3.5 mt-0.5 text-primary shrink-0" />
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          {expanded ? "Show Less" : "View Details"}
          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${expanded ? "rotate-90" : ""}`} />
        </button>
      </div>
    </motion.div>
  );
};

const CaseStudiesPage = () => {
  usePageTitle("Case Studies");
  const [activeFilter, setActiveFilter] = useState<Industry>("All");

  const filtered =
    activeFilter === "All"
      ? caseStudies
      : caseStudies.filter((s) => s.industry === activeFilter);

  const counts = industries.map((ind) => ({
    label: ind,
    count: ind === "All" ? caseStudies.length : caseStudies.filter((s) => s.industry === ind).length,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ═══ Cinematic Hero ═══ */}
      <section className="relative h-[75vh] min-h-[550px] overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 12, ease: "linear" }}
          className="absolute inset-0"
        >
          <img src={caseAutomotive} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

        <div className="absolute inset-0 flex items-center z-10">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-md text-white/80 px-5 py-2 rounded-full text-xs font-semibold mb-7 border border-white/[0.12]"
              >
                <ChevronRight className="w-3.5 h-3.5 text-primary-light" />
                Case Studies · Real Impact
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-7xl font-display font-bold leading-[1.08] mb-7 text-white"
              >
                Solutions That Drive{" "}
                <span className="bg-gradient-to-r from-purple-300 via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">
                  Real Impact
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="text-lg sm:text-xl text-white/55 max-w-xl mb-10 leading-relaxed"
              >
                Explore how Solverines has delivered transformative digital solutions across Automotive, Logistics, Security Services, and Manufacturing industries.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="flex flex-wrap gap-6"
              >
                {[
                  { value: "120+", label: "Projects" },
                  { value: "5+", label: "Industries" },
                  { value: "100%", label: "Satisfaction" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-white/50 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-[60px] z-40 bg-background/95 backdrop-blur-xl border-b border-border py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
            {counts.map(({ label, count }) => (
              <button
                key={label}
                onClick={() => setActiveFilter(label as Industry)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === label
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {label}
                <span className="ml-1.5 opacity-70">({count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((study, i) => (
                <CaseStudyCard key={study.title} study={study} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <AgenticSolutionsSection />
      <Footer />
    </div>
  );
};

export default CaseStudiesPage;
