"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer ref={ref} style={{ borderTop: "1px solid var(--border)", padding: "32px 0" }}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center",
            justifyContent: "space-between", gap: "16px" }}>

          {/* Left */}
          <div>
            <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text-1)",
              letterSpacing: "-0.01em", marginBottom: "3px" }}>
              Neo Maunatlala
            </div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.65rem",
              color: "var(--text-3)" }}>
              Built by Neo Maunatlala · Cape Town, ZA
            </div>
          </div>

          {/* Right */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {[
              { Icon: Linkedin, href: "https://za.linkedin.com/in/neo-maunatlala-b62790304" },
              { Icon: () => (
                  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 16, height: 16 }}>
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.3 6.3 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.52V6.75a4.85 4.85 0 01-1.02-.06z"/>
                  </svg>
                ), href: "https://tiktok.com/@tchana.neo" },
              { Icon: Mail, href: "mailto:neomauna6@gmail.com" },
            ].map(({ Icon, href }, i) => (
              <motion.a key={i} href={href} target="_blank" rel="noopener noreferrer"
                whileHover={{ y: -2 }} transition={{ duration: 0.15 }}
                style={{ width: "34px", height: "34px", borderRadius: "8px",
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--text-3)", textDecoration: "none",
                  transition: "border-color 0.2s, color 0.2s" }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border-hover)";
                  el.style.color = "var(--text-1)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border)";
                  el.style.color = "var(--text-3)";
                }}>
                <Icon size={16} />
              </motion.a>
            ))}

            {/* Scroll top */}
            <motion.button onClick={scrollTop} whileHover={{ y: -2 }}
              transition={{ duration: 0.15 }}
              style={{ width: "34px", height: "34px", borderRadius: "8px",
                background: "var(--bg-card)", border: "1px solid var(--border)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--text-3)", cursor: "pointer",
                transition: "border-color 0.2s, color 0.2s" }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--border-hover)";
                el.style.color = "var(--text-1)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--border)";
                el.style.color = "var(--text-3)";
              }}>
              <ArrowUp size={15} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
