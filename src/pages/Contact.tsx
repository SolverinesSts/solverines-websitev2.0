import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Send, ArrowLeft } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-[1.1] mb-6 text-foreground">
              Let's <span className="gradient-text">Connect</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Reach out for any inquiries, support, or collaboration opportunities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Details + Form */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-6">
                {[
                  { icon: MapPin, title: "Office Address", value: "S-16, 3rd Floor, Siddharth, 15th Main Road, ThiruViKa / SIDCO Industrial Estate, Guindy, Chennai 600032, Tamil Nadu, India." },
                  { icon: Phone, title: "Call Us For Help", value: "+91 7550042242" },
                  { icon: Mail, title: "Mail Info", value: "info@solverines.com", isLink: true },
                ].map((item) => (
                  <div key={item.title} className="bg-card rounded-xl border border-border p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
                        {'isLink' in item && item.isLink ? (
                          <a href={`mailto:${item.value}`} className="text-primary text-sm hover:underline">{item.value}</a>
                        ) : (
                          <p className="text-muted-foreground text-sm leading-relaxed">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl overflow-hidden border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.585!2d80.2085938!3d13.0102848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525de467ff8df9%3A0xeb8488ebaf8aeb26!2sSolverines%20Technology%20Solutions%20-%20Certified%20OutSystems%20Partner!5e0!3m2!1sen!2sin!4v1709900000000"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Solverines Office Location"
                />
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="bg-card rounded-xl border border-border p-8 space-y-5 h-fit shadow-sm"
            >
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-foreground mb-2">Thank You!</h3>
                  <p className="text-muted-foreground text-sm">We'll get back to you shortly.</p>
                </div>
              ) : (
                <>
                  <h3 className="font-display font-semibold text-xl text-foreground">Send Us a Message</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Name" required className="bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    <input type="email" placeholder="Email" required className="bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  </div>
                  <input type="text" placeholder="Company" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <input type="text" placeholder="Subject" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <textarea placeholder="Your message..." rows={5} required className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
                  <button type="submit" className="w-full bg-primary text-primary-foreground py-3.5 rounded-lg font-display font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/25">
                    Send Message
                  </button>
                </>
              )}
            </motion.form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
