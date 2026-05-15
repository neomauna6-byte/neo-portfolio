"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const jobs = [
  {
    role: "Cybersecurity Analyst",
    company: "Xperience Group",
    period: "Apr 2026 — Present",
    type: "Current",
    bullets: [
      "Monitor and analyse security events across client environments using Elastic SIEM and Microsoft Sentinel, performing log analysis, O365 alert triage, and EDR investigations.",
      "Investigate endpoint threats and behavioural anomalies using Microsoft Defender for Endpoint and Microsoft MDR, differentiating true positives from false positives.",
      "Manage and track security incidents, service requests, and escalations end-to-end using ConnectWise.",
      "Review and update incident response playbooks based on emerging threat intelligence and lessons learned.",
      "Conduct vulnerability assessments and support remediation prioritisation using Tenable.",
      "Plan and execute phishing simulation campaigns via KnowBe4 to assess user susceptibility.",
    ],
    tags: ["Elastic SIEM", "Microsoft Sentinel", "Defender for Endpoint", "Tenable", "KnowBe4", "ConnectWise"],
  },
  {
    role: "Cybersecurity Analyst",
    company: "Numata Business IT",
    period: "Feb 2025 — Mar 2026",
    type: "Previous",
    bullets: [
      "Performed continuous security monitoring and log reviews across multiple client environments using RocketCyber SIEM, Microsoft Defender, Datto EDR, and IronScales.",
      "Conducted alert triage and in-depth investigations, identifying malicious activity while filtering false positives.",
      "Analysed phishing emails including header analysis, URL reputation checks, and attachment inspection.",
      "Mapped detected threats and attacker behaviour to the MITRE ATT&CK framework for accurate escalation.",
      "Performed forensic analysis to determine root cause, attack vectors, persistence mechanisms, and impacted assets.",
      "Monitored dark web sources via DarkWeb ID to identify credential exposure and coordinate remediation.",
    ],
    tags: ["RocketCyber SIEM", "Datto EDR", "IronScales", "MITRE ATT&CK", "DFIR", "DarkWeb ID"],
  },
  {
    role: "Support Engineer",
    company: "Konica Minolta",
    period: "Jun 2024 — Jan 2025",
    type: "Previous",
    bullets: [
      "Administered Active Directory users, groups, and permissions in accordance with least-privilege principles.",
      "Reviewed system, server, and security logs during troubleshooting and incident resolution.",
      "Supported SAP environments by resolving access control, authentication, and system-related issues.",
      "Managed email security using Mimecast, including spam filtering, phishing investigations, and remediation.",
    ],
    tags: ["Active Directory", "Mimecast", "SAP", "Log Review", "IAM"],
  },
];

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="label mb-3">Experience</div>
          <h2 className="section-title mb-10">Work History</h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {jobs.map((job, i) => (
            <motion.div key={job.company + job.role}
              initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="card card-hover" style={{ padding: "28px" }}>

              {/* Header row */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
                <div>
                  <div style={{ fontWeight: 600, fontSize: "1rem", color: "var(--text-1)",
                    marginBottom: "4px" }}>{job.role}</div>
                  <div style={{ fontSize: "0.88rem", color: "var(--text-2)" }}>{job.company}</div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  {job.type === "Current" && (
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.65rem",
                      padding: "2px 8px", borderRadius: "4px", background: "rgba(74,222,128,0.08)",
                      border: "1px solid rgba(74,222,128,0.2)", color: "#4ade80" }}>
                      Current
                    </span>
                  )}
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.72rem",
                    color: "var(--text-3)" }}>{job.period}</span>
                </div>
              </div>

              {/* Bullets */}
              <ul style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
                {job.bullets.map((b, bi) => (
                  <li key={bi} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <span style={{ color: "var(--text-3)", fontSize: "0.7rem", marginTop: "5px",
                      flexShrink: 0 }}>—</span>
                    <span style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.7 }}>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {job.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
