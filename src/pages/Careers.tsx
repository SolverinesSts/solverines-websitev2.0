import { useState } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  Clock,
  Upload,
  FileText,
  CheckCircle2,
  X,
  User,
  Mail,
  Phone,
  ChevronDown,
  Rocket,
  GraduationCap,
  Heart,
  Users,
  Zap,
  Shield,
  ArrowRight,
  Sparkles,
  Building2,
  Code2,
  Brain,
  Cloud,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import careersBanner from "@/assets/hero-careers.jpg";

const openings = [
  {
    title: "Senior OutSystems Developer",
    location: "Chennai, India",
    type: "Full-time",
    department: "Engineering",
    icon: Code2,
    color: "primary" as const,
    description: "Build enterprise-grade applications using OutSystems low-code platform with 3+ years of experience.",
  },
  {
    title: "Agentic AI Engineer",
    location: "Chennai, India",
    type: "Full-time",
    department: "AI & Innovation",
    icon: Brain,
    color: "teal" as const,
    description: "Design and implement AI-driven automation solutions for enterprise workflows and decision systems.",
  },
  {
    title: "Cloud Solutions Architect",
    location: "Chennai, India",
    type: "Full-time",
    department: "Cloud Services",
    icon: Cloud,
    color: "amber" as const,
    description: "Architect scalable cloud infrastructure and lead migration strategies for enterprise clients.",
  },
  {
    title: "Business Analyst",
    location: "Chennai, India",
    type: "Full-time",
    department: "Consulting",
    icon: Briefcase,
    color: "accent" as const,
    description: "Bridge the gap between business needs and technology solutions through requirements analysis.",
  },
];

const perks = [
  { icon: Rocket, title: "Cutting-Edge Tech", description: "Work with OutSystems, AI, and cloud-native technologies" },
  { icon: GraduationCap, title: "Learning & Certs", description: "Sponsored certifications and continuous upskilling" },
  { icon: Heart, title: "Work-Life Balance", description: "Flexible hours and hybrid work environment" },
  { icon: Users, title: "Team Culture", description: "Collaborative, inclusive, and innovation-driven" },
  { icon: Zap, title: "Career Growth", description: "Clear career paths with mentorship programs" },
  { icon: Shield, title: "Great Benefits", description: "Competitive pay, health insurance, and more" },
];

const stats = [
  { value: "75+", label: "Team Members" },
  { value: "200+", label: "Certifications" },
  { value: "6+", label: "Industries" },
  { value: "12+", label: "Years Growing" },
];

const CareersPage = () => {
  usePageTitle("Careers");
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    message: "",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [hoveredJob, setHoveredJob] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file && isValidFile(file)) setResumeFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && isValidFile(file)) setResumeFile(file);
  };

  const isValidFile = (file: File) => {
    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!allowed.includes(file.type)) {
      toast({ title: "Invalid file type", description: "Please upload a PDF or DOC/DOCX file.", variant: "destructive" });
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "File too large", description: "Resume must be under 5MB.", variant: "destructive" });
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.position) {
      toast({ title: "Missing fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    const subject = encodeURIComponent(`Career Application: ${formData.position}`);
    const body = encodeURIComponent(
      `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nPosition: ${formData.position}\nExperience: ${formData.experience}\n\nMessage:\n${formData.message}\n\n(Resume attached separately)`
    );
    window.open(`mailto:info@solverines.com?subject=${subject}&body=${body}`, "_blank");
    setSubmitted(true);
    toast({ title: "Application initiated!", description: "Your email client has been opened. Please attach your resume and send." });
  };

  const colorMap = {
    primary: { bg: "bg-primary/10", text: "text-primary", border: "border-primary/20", hoverBorder: "hover:border-primary/40", fill: "bg-primary" },
    teal: { bg: "bg-teal/10", text: "text-teal", border: "border-teal/20", hoverBorder: "hover:border-teal/40", fill: "bg-teal" },
    amber: { bg: "bg-amber/10", text: "text-amber", border: "border-amber/20", hoverBorder: "hover:border-amber/40", fill: "bg-amber" },
    accent: { bg: "bg-accent/10", text: "text-accent", border: "border-accent/20", hoverBorder: "hover:border-accent/40", fill: "bg-accent" },
  };

  const inputClass = "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all duration-200";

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
          <img src={careersBanner} alt="" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />

        <div className="absolute inset-0 flex items-center z-10">
          <div className="container mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-md text-white/80 px-5 py-2 rounded-full text-xs font-semibold mb-7 border border-white/[0.12]"
              >
                <Sparkles className="w-3.5 h-3.5 text-primary-light" />
                We're Hiring · Join Our Team
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-7xl font-display font-bold leading-[1.08] mb-7 text-white"
              >
                Build the Future{" "}
                <span className="bg-gradient-to-r from-purple-300 via-violet-200 to-fuchsia-300 bg-clip-text text-transparent">
                  With Us
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="text-lg sm:text-xl text-white/55 max-w-xl mb-10 leading-relaxed"
              >
                Join a team of passionate technologists solving complex enterprise challenges with OutSystems, AI, and cloud innovation.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="flex flex-wrap gap-4"
              >
                <a
                  href="#openings"
                  className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-sm hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-px"
                >
                  View Open Roles
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a
                  href="#apply"
                  className="group inline-flex items-center gap-2 bg-white/[0.08] backdrop-blur-md text-white border border-white/[0.15] px-7 py-4 rounded-xl font-semibold text-sm hover:bg-white/[0.12] transition-all duration-300"
                >
                  Apply Directly
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.65 }}
                className="flex flex-wrap gap-6 mt-10"
              >
                {stats.map((stat) => (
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

      {/* Why Join Us */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-semibold text-teal uppercase tracking-wider bg-teal-muted px-4 py-1.5 rounded-full mb-4">
              Life at Solverines
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3">
              Why You'll <span className="gradient-text-warm">Love It Here</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {perks.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative bg-card border border-border rounded-2xl p-7 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                    <perk.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {perk.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{perk.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="openings" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/4 via-background to-teal/3" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[150px]" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider bg-primary-muted px-4 py-1.5 rounded-full mb-4">
              Open Roles
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3">
              Find Your <span className="gradient-text">Perfect Role</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              Explore our current openings and take the next step in your career journey.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-5">
            {openings.map((job, i) => {
              const c = colorMap[job.color];
              const isHovered = hoveredJob === i;

              return (
                <motion.div
                  key={job.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onMouseEnter={() => setHoveredJob(i)}
                  onMouseLeave={() => setHoveredJob(null)}
                  className={`group relative bg-card border rounded-2xl overflow-hidden transition-all duration-500 ${
                    isHovered ? `${c.border} shadow-xl` : "border-border"
                  }`}
                >
                  {/* Top accent line */}
                  <div className={`absolute top-0 left-0 right-0 h-0.5 ${c.fill} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />

                  <div className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                      {/* Icon */}
                      <motion.div
                        animate={{ scale: isHovered ? 1.05 : 1 }}
                        transition={{ duration: 0.3 }}
                        className={`w-14 h-14 rounded-2xl ${c.bg} flex items-center justify-center shrink-0`}
                      >
                        <job.icon className={`w-7 h-7 ${c.text}`} />
                      </motion.div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-bold text-xl text-foreground mb-1 group-hover:text-primary transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-3">{job.description}</p>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary rounded-lg px-3 py-1.5">
                            <Building2 className="w-3 h-3" />{job.department}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary rounded-lg px-3 py-1.5">
                            <MapPin className="w-3 h-3" />{job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-secondary rounded-lg px-3 py-1.5">
                            <Clock className="w-3 h-3" />{job.type}
                          </span>
                        </div>
                      </div>

                      {/* CTA */}
                      <a
                        href="#apply"
                        className={`inline-flex items-center gap-2 ${c.fill} text-white text-sm font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-all shadow-lg shrink-0`}
                      >
                        Apply <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-background to-secondary/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[180px]" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">

              {/* Left: Info panel */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:sticky lg:top-32"
              >
                <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider bg-primary-muted px-4 py-1.5 rounded-full mb-4">
                  Apply Now
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
                  Ready to Make an <span className="gradient-text">Impact</span>?
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Fill out the form and we'll get back to you within 48 hours. Don't see a perfect role? Apply anyway — we're always looking for exceptional talent.
                </p>

                {/* Trust signals */}
                <div className="space-y-4">
                  {[
                    { icon: CheckCircle2, text: "Response within 48 hours" },
                    { icon: Users, text: "Interview with the team, not just HR" },
                    { icon: Rocket, text: "Fast-tracked for experienced candidates" },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm text-foreground font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right: Form */}
              <div>
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-card border border-primary/20 rounded-3xl p-10 text-center"
                    >
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-primary" />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-foreground mb-3">Application Submitted!</h3>
                      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                        Thank you for your interest. Please complete the email in your mail client with your resume attached. Our team will review and get back to you soon.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ fullName: "", email: "", phone: "", position: "", experience: "", message: "" });
                          setResumeFile(null);
                        }}
                        className="text-sm text-primary font-semibold hover:underline"
                      >
                        Submit Another Application
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="bg-card border border-border rounded-3xl p-8 md:p-10 space-y-5 shadow-xl shadow-primary/3"
                    >
                      {/* Name & Email */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-primary" />
                            Full Name <span className="text-destructive">*</span>
                          </label>
                          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Your full name" required maxLength={100} className={inputClass} />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-primary" />
                            Email <span className="text-destructive">*</span>
                          </label>
                          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required maxLength={255} className={inputClass} />
                        </div>
                      </div>

                      {/* Phone & Position */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-primary" />
                            Phone Number
                          </label>
                          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 9876543210" maxLength={20} className={inputClass} />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 text-primary" />
                            Position <span className="text-destructive">*</span>
                          </label>
                          <div className="relative">
                            <select name="position" value={formData.position} onChange={handleChange} required className={`${inputClass} appearance-none pr-10`}>
                              <option value="">Select a position</option>
                              {openings.map((job) => (
                                <option key={job.title} value={job.title}>{job.title}</option>
                              ))}
                              <option value="Other">Other</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      {/* Experience */}
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5 text-primary" />
                          Years of Experience
                        </label>
                        <div className="relative">
                          <select name="experience" value={formData.experience} onChange={handleChange} className={`${inputClass} appearance-none pr-10`}>
                            <option value="">Select experience level</option>
                            <option value="0-1">0 – 1 years</option>
                            <option value="1-3">1 – 3 years</option>
                            <option value="3-5">3 – 5 years</option>
                            <option value="5-8">5 – 8 years</option>
                            <option value="8+">8+ years</option>
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        </div>
                      </div>

                      {/* Resume Upload */}
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-primary" />
                          Upload Resume
                        </label>
                        <div
                          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                          onDragLeave={() => setDragActive(false)}
                          onDrop={handleFileDrop}
                          className={`relative rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 cursor-pointer ${
                            dragActive
                              ? "border-primary bg-primary/5 scale-[1.01]"
                              : resumeFile
                              ? "border-primary/30 bg-primary/5"
                              : "border-border hover:border-primary/30 hover:bg-primary/[0.02]"
                          }`}
                        >
                          <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileSelect} className="absolute inset-0 opacity-0 cursor-pointer" />
                          {resumeFile ? (
                            <div className="flex items-center justify-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <FileText className="w-6 h-6 text-primary" />
                              </div>
                              <div className="text-left">
                                <p className="text-sm font-semibold text-foreground">{resumeFile.name}</p>
                                <p className="text-xs text-muted-foreground">{(resumeFile.size / 1024).toFixed(0)} KB</p>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setResumeFile(null); }}
                                className="ml-2 p-2 rounded-xl hover:bg-destructive/10 transition-colors"
                              >
                                <X className="w-4 h-4 text-destructive" />
                              </button>
                            </div>
                          ) : (
                            <>
                              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                <Upload className="w-6 h-6 text-primary" />
                              </div>
                              <p className="text-sm text-muted-foreground">
                                <span className="text-primary font-semibold">Click to upload</span> or drag and drop
                              </p>
                              <p className="text-xs text-muted-foreground mt-1.5">PDF, DOC, DOCX — max 5MB</p>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Cover Letter */}
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Cover Letter / Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          maxLength={2000}
                          placeholder="Tell us about yourself, your relevant experience, and why you'd like to join Solverines..."
                          className={`${inputClass} resize-none`}
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="w-full bg-primary text-primary-foreground font-semibold py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/25 text-sm flex items-center justify-center gap-2"
                      >
                        Submit Application <ArrowRight className="w-4 h-4" />
                      </button>
                      <p className="text-xs text-muted-foreground text-center">
                        Your application will be sent via email. Please attach your resume in the email that opens.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CareersPage;
