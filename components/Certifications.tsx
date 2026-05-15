"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const certs = [
  { name: "CompTIA Security+",          issuer: "CompTIA",            year: "2023", status: "Active" },
  { name: "CompTIA Network+",           issuer: "CompTIA",            year: "2023", status: "Active" },
  { name: "Blue Team Level 1 (BTL1)",   issuer: "Security Blue Team", year: "2023", status: "Active" },
  { name: "SC-900",                     issuer: "Microsoft",          year: "2023", status: "Active" },
  { name: "AZ-900",                     issuer: "Microsoft",          year: "2025", status: "In Progress" },
  { name: "Fortinet Introductory Suite","issuer": "Fortinet",          year: "2023", status: "Active" },
];

const education = [
  {
    name: "Higher Certificate in Cybersecurity (NQF5)",
    institution: "Eduvos, Bedfordview",
    modules: ["Linux Fundamentals", "Cybersecurity Fundamentals", "Virtual Machine Basics"],
  },
  {
    name: "Cloud & DevOps Course",
    institution: "Digital Regenesys",
    modules: ["Cloud Basics", "Kubernetes", "Docker"],
  },
];

export default function Certifications() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="certifications" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="label mb-3">Credentials</div>
          <h2 className="section-title mb-10">Certifications & Education</h2>
        </motion.div>

        {/* Certs grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-10">
          {certs.map((c, i) => (
            <motion.div key={c.name}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="cert-card" style={{ padding: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between",
                alignItems: "flex-start", marginBottom: "10px" }}>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.65rem",
                  color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  {c.issuer}
                </span>
                <span style={{
                  fontFamily: "'JetBrains Mono',monospace", fontSize: "0.62rem",
                  padding: "2px 7px", borderRadius: "4px",
                  background: c.status === "In Progress" ? "rgba(251,191,36,0.07)" : "rgba(255,255,255,0.04)",
                  border: c.status === "In Progress" ? "1px solid rgba(251,191,36,0.2)" : "1px solid rgba(255,255,255,0.08)",
                  color: c.status === "In Progress" ? "#fbbf24" : "var(--text-3)" }}>
                  {c.status === "In Progress" ? "In Progress" : c.year}
                </span>
              </div>
              <div style={{ fontSize: "0.9rem", fontWeight: 500, color: "var(--text-1)",
                lineHeight: 1.3 }}>{c.name}</div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <div className="grid md:grid-cols-2 gap-3">
          {education.map((e, i) => (
            <motion.div key={e.name}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
              className="card" style={{ padding: "20px" }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.65rem",
                color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.1em",
                marginBottom: "8px" }}>{e.institution}</div>
              <div style={{ fontSize: "0.9rem", fontWeight: 500, color: "var(--text-1)",
                marginBottom: "12px" }}>{e.name}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {e.modules.map(m => <span key={m} className="tag">{m}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
