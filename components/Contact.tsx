"use client";
import { useState, FormEvent } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { Linkedin, Github, Mail, Send } from "lucide-react";

const socials = [
  { label: "LinkedIn", sub: "neo-maunatlala-b62790304",
    href: "https://za.linkedin.com/in/neo-maunatlala-b62790304", Icon: Linkedin },
  { label: "TikTok", sub: "@tchana.neo",
    href: "https://tiktok.com/@tchana.neo",
    Icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 18, height: 18 }}>
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.3 6.3 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.52V6.75a4.85 4.85 0 01-1.02-.06z"/>
      </svg>
    )},
  { label: "Email", sub: "neomauna6@gmail.com",
    href: "mailto:neomauna6@gmail.com", Icon: Mail },
];

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const field = (name: string) => ({
    style: {
      width: "100%", padding: "11px 14px", borderRadius: "8px",
      background: "var(--bg-card)",
      border: `1px solid ${focused === name ? "var(--border-hover)" : "var(--border)"}`,
      color: "var(--text-1)", fontSize: "0.875rem", outline: "none",
      fontFamily: "'Inter',sans-serif",
      transition: "border-color 0.2s",
    },
    onFocus: () => setFocused(name),
    onBlur:  () => setFocused(""),
  });

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="label mb-3">Contact</div>
          <h2 className="section-title mb-3">Get in Touch</h2>
          <p style={{ color: "var(--text-2)", fontSize: "0.9rem", marginBottom: "36px", maxWidth: "440px" }}>
            Open to SOC roles, security consulting, content collaborations, and mentorship. Response within 24 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="card" style={{ padding: "28px" }}>
            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={{ display: "block", fontFamily: "'JetBrains Mono',monospace",
                  fontSize: "0.65rem", color: "var(--text-3)", textTransform: "uppercase",
                  letterSpacing: "0.12em", marginBottom: "7px" }}>Name</label>
                <input type="text" required placeholder="Your name"
                  value={form.name} onChange={e => setForm(s => ({ ...s, name: e.target.value }))}
                  {...field("name")} />
              </div>
              <div>
                <label style={{ display: "block", fontFamily: "'JetBrains Mono',monospace",
                  fontSize: "0.65rem", color: "var(--text-3)", textTransform: "uppercase",
                  letterSpacing: "0.12em", marginBottom: "7px" }}>Email</label>
                <input type="email" required placeholder="your@email.com"
                  value={form.email} onChange={e => setForm(s => ({ ...s, email: e.target.value }))}
                  {...field("email")} />
              </div>
              <div>
                <label style={{ display: "block", fontFamily: "'JetBrains Mono',monospace",
                  fontSize: "0.65rem", color: "var(--text-3)", textTransform: "uppercase",
                  letterSpacing: "0.12em", marginBottom: "7px" }}>Message</label>
                <textarea required rows={4} placeholder="What would you like to discuss?"
                  value={form.message} onChange={e => setForm(s => ({ ...s, message: e.target.value }))}
                  {...field("message")} style={{ ...field("message").style, resize: "none" }} />
              </div>

              <button type="submit" className="btn-primary" style={{ justifyContent: "center",
                background: sent ? "#4ade80" : undefined }}>
                <Send size={15} />
                {sent ? "Message Sent!" : "Send Message"}
              </button>
            </form>
          </motion.div>

          {/* Socials */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

            {/* Availability */}
            <div className="card" style={{ padding: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%",
                  background: "#4ade80", display: "inline-block" }} />
                <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-1)" }}>
                  Open to opportunities
                </span>
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--text-2)", lineHeight: 1.6 }}>
                Actively exploring SOC analyst positions, detection engineering roles, and security
                consultancy. Based in Cape Town — open to remote.
              </p>
            </div>

            {/* Social links */}
            {socials.map((s, i) => (
              <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, x: 16 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                className="card card-hover"
                style={{ padding: "16px 20px", display: "flex", alignItems: "center",
                  gap: "14px", textDecoration: "none" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "8px",
                  background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--text-2)", flexShrink: 0 }}>
                  <s.Icon size={18} />
                </div>
                <div>
                  <div style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-1)" }}>
                    {s.label}
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem",
                    color: "var(--text-3)", marginTop: "2px" }}>{s.sub}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
