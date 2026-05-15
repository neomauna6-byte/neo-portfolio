"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const categories = [
  {
    title: "SIEM & Monitoring",
    skills: [
      { name: "Elastic SIEM",        pct: 88 },
      { name: "Microsoft Sentinel",  pct: 82 },
      { name: "RocketCyber SIEM",    pct: 80 },
      { name: "Splunk",              pct: 72 },
    ],
  },
  {
    title: "EDR & Endpoint",
    skills: [
      { name: "MS Defender for Endpoint", pct: 85 },
      { name: "Microsoft MDR",            pct: 80 },
      { name: "Datto EDR",                pct: 76 },
      { name: "IronScales",               pct: 74 },
    ],
  },
  {
    title: "Threat Operations",
    skills: [
      { name: "Alert Triage & FP Analysis", pct: 88 },
      { name: "Incident Response",          pct: 84 },
      { name: "MITRE ATT&CK Mapping",       pct: 80 },
      { name: "Phishing Analysis",          pct: 85 },
    ],
  },
  {
    title: "Forensics & Intel",
    skills: [
      { name: "Digital Forensic Analysis", pct: 76 },
      { name: "Log Analysis",              pct: 86 },
      { name: "Dark Web Monitoring",       pct: 72 },
      { name: "Threat Intelligence",       pct: 75 },
    ],
  },
  {
    title: "Vulnerability & Awareness",
    skills: [
      { name: "Tenable / Nessus",     pct: 78 },
      { name: "KnowBe4",              pct: 85 },
      { name: "Remediation Planning", pct: 76 },
      { name: "Risk Prioritisation",  pct: 78 },
    ],
  },
  {
    title: "Infrastructure & Tools",
    skills: [
      { name: "Active Directory / IAM", pct: 78 },
      { name: "ConnectWise",            pct: 82 },
      { name: "Mimecast",               pct: 76 },
      { name: "Azure AD / O365",        pct: 74 },
    ],
  },
];

const allTags = [
  "SIEM Monitoring", "Log Review", "Alert Triage", "False Positive Analysis",
  "Incident Response", "Forensic Analysis", "MITRE ATT&CK", "EDR",
  "IAM", "Phishing Analysis", "Email Security", "Cloud Security",
  "Threat Intelligence", "Dark Web Monitoring", "Splunk KQL",
  "Linux", "PowerShell", "Python Basics", "Docker", "Kubernetes",
];

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="label mb-3">Skills</div>
          <h2 className="section-title mb-10">Technical Proficiency</h2>
        </motion.div>

        {/* Skill bar grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {categories.map((cat, ci) => (
            <motion.div key={cat.title}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
              className="card" style={{ padding: "22px" }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem",
                color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.15em",
                marginBottom: "16px" }}>{cat.title}</div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {cat.skills.map((s, si) => (
                  <div key={s.name}>
                    <div style={{ display: "flex", justifyContent: "space-between",
                      marginBottom: "5px" }}>
                      <span style={{ fontSize: "0.82rem", color: "var(--text-2)" }}>{s.name}</span>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.68rem",
                        color: "var(--text-3)" }}>{s.pct}%</span>
                    </div>
                    <div className="skill-track">
                      <motion.div className="skill-fill"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${s.pct}%` } : {}}
                        transition={{ duration: 1, delay: ci * 0.08 + si * 0.06 + 0.3, ease: "easeOut" }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tag cloud */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="card" style={{ padding: "22px" }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.67rem",
            color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.15em",
            marginBottom: "14px" }}>Full Skill Set</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
            {allTags.map((t, i) => (
              <motion.span key={t} className="tag"
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.7 + i * 0.03 }}>
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
