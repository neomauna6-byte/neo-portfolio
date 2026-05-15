"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "SOC Workflow Automation",
    desc: "Exploring SOAR concepts, N8N automation workflows, and SIEM rule optimisation to reduce analyst fatigue and improve response times in MSP environments.",
    tags: ["N8N", "Elastic SIEM", "Sentinel", "SOAR", "Detection Logic"],
  },
  {
    title: "Threat Detection Labs",
    desc: "Hands-on threat hunting exercises, log analysis simulations, and blue team lab work mapping attacker TTPs to the MITRE ATT&CK framework.",
    tags: ["Splunk", "MITRE ATT&CK", "Threat Hunting", "DFIR", "TryHackMe"],
  },
  {
    title: "Cybersecurity Content — @tchana.neo",
    desc: "Creating educational content on TikTok and LinkedIn that documents the real journey of becoming a cybersecurity analyst — certs, tools, and the day-to-day.",
    tags: ["TikTok", "LinkedIn", "Education", "Career Guidance"],
  },
  {
    title: "Security Mentorship",
    desc: "Helping beginners navigate the cybersecurity industry — from choosing the right certifications to understanding SOC workflows and breaking into blue team roles.",
    tags: ["Mentorship", "Blue Team", "Career", "Certifications"],
  },
];

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="label mb-3">Projects</div>
          <h2 className="section-title mb-10">Featured Work</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-3">
          {projects.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card card-hover" style={{ padding: "24px", display: "flex",
                flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--text-1)" }}>{p.title}</div>
                <ArrowUpRight size={16} style={{ color: "var(--text-3)", flexShrink: 0, marginTop: "2px" }} />
              </div>
              <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.7 }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "auto" }}>
                {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
