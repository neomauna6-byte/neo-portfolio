"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const facts = [
  { label: "Location",     value: "Cape Town, South Africa" },
  { label: "Role",         value: "Cybersecurity Analyst" },
  { label: "Environment",  value: "MSP / SOC" },
  { label: "Focus",        value: "SIEM · EDR · Incident Response" },
  { label: "Languages",    value: "English · Zulu · Sepedi" },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="label mb-3">About</div>
          <h2 className="section-title mb-8">Background</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Bio */}
            <div>
              <p style={{ color: "var(--text-2)", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "16px" }}>
                I'm a cybersecurity analyst with hands-on SOC experience gained across multiple MSP environments.
                My day-to-day involves monitoring and investigating security events, triaging alerts in SIEM platforms,
                performing EDR investigations, and responding to incidents across client environments.
              </p>
              <p style={{ color: "var(--text-2)", fontSize: "0.95rem", lineHeight: 1.8 }}>
                Beyond the SOC, I create content documenting the real journey of building a cybersecurity career —
                helping beginners understand the industry, navigate certifications, and break into blue team roles.
              </p>
            </div>

            {/* Facts */}
            <div className="card" style={{ padding: "24px" }}>
              <div className="space-y-4">
                {facts.map((f, i) => (
                  <motion.div key={f.label}
                    initial={{ opacity: 0, x: 12 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                    style={{ display: "flex", justifyContent: "space-between",
                      alignItems: "baseline", gap: "16px",
                      paddingBottom: i < facts.length - 1 ? "16px" : 0,
                      borderBottom: i < facts.length - 1 ? "1px solid var(--border)" : "none" }}>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.7rem",
                      color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.1em",
                      flexShrink: 0 }}>{f.label}</span>
                    <span style={{ fontSize: "0.88rem", color: "var(--text-1)",
                      textAlign: "right" }}>{f.value}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
