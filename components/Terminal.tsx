"use client";
import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const COMMANDS: Record<string, string[]> = {
  help: [
    "",
    "  Available commands:",
    "",
    "  about      —  Background and summary",
    "  experience —  Work history",
    "  skills     —  Technical skills",
    "  certs      —  Certifications",
    "  contact    —  Get in touch",
    "  socials    —  Social links",
    "  status     —  Current availability",
    "  clear      —  Clear terminal",
    "",
  ],
  about: [
    "",
    "  Neo Maunatlala",
    "  Cybersecurity Analyst — Cape Town, South Africa",
    "",
    "  Hands-on SOC experience in SIEM monitoring, alert triage,",
    "  EDR investigations, phishing analysis, and incident response",
    "  across MSP environments.",
    "",
    "  Also a tech creator — documenting the cybersecurity journey",
    "  and helping beginners break into the industry.",
    "",
    "  Languages: English, Zulu, Sepedi",
    "",
  ],
  experience: [
    "",
    "  [Current]  Cybersecurity Analyst — Xperience Group",
    "             Apr 2026 – Present",
    "             Elastic SIEM · Sentinel · Defender · Tenable · KnowBe4",
    "",
    "  [Previous] Cybersecurity Analyst — Numata Business IT",
    "             Feb 2025 – Mar 2026",
    "             RocketCyber · Datto EDR · IronScales · MITRE ATT&CK",
    "",
    "  [Previous] Support Engineer — Konica Minolta",
    "             Jun 2024 – Jan 2025",
    "             Active Directory · Mimecast · SAP · Log Review",
    "",
  ],
  skills: [
    "",
    "  SIEM:      Elastic SIEM · Microsoft Sentinel · RocketCyber · Splunk",
    "  EDR:       MS Defender for Endpoint · MDR · Datto EDR",
    "  Detection: Alert Triage · False Positive Analysis · MITRE ATT&CK",
    "  Forensics: Log Analysis · DFIR · Dark Web Monitoring",
    "  Vuln:      Tenable · Remediation Planning · Risk Prioritisation",
    "  Tools:     ConnectWise · KnowBe4 · Mimecast · Azure AD",
    "  Other:     Linux · PowerShell · Python Basics · Docker",
    "",
  ],
  certs: [
    "",
    "  [✓] CompTIA Security+",
    "  [✓] CompTIA Network+",
    "  [✓] Blue Team Level 1 (BTL1) — Security Blue Team",
    "  [✓] SC-900 — Microsoft",
    "  [~] AZ-900 — In Progress",
    "  [✓] Fortinet Introductory Suite",
    "",
    "  Education:",
    "  Higher Certificate in Cybersecurity NQF5 — Eduvos",
    "  Cloud & DevOps Course — Digital Regenesys",
    "",
  ],
  contact: [
    "",
    "  Email:     neomauna6@gmail.com",
    "  Phone:     +27 60 355 1724",
    "  LinkedIn:  linkedin.com/in/neo-maunatlala-b62790304",
    "  Location:  Cape Town, South Africa",
    "",
  ],
  socials: [
    "",
    "  TikTok:   @tchana.neo",
    "  LinkedIn:  neo-maunatlala-b62790304",
    "",
  ],
  status: [
    "",
    "  Availability:  Open to opportunities",
    "  Location:      Cape Town, ZA (on-site / remote)",
    "  Focus:         SOC Analyst · Detection Engineer · Blue Team",
    "  Response:      Within 24 hours",
    "",
  ],
};

const BOOT = [
  "neo-portfolio v2.0.0",
  "──────────────────────",
  "Type 'help' to see available commands.",
  "",
];

export default function Terminal() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [lines, setLines] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [booted, setBooted] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!inView || booted) return;
    setBooted(true);
    let i = 0;
    const iv = setInterval(() => {
      if (i < BOOT.length) { setLines(p => [...p, BOOT[i]]); i++; }
      else clearInterval(iv);
    }, 180);
    return () => clearInterval(iv);
  }, [inView, booted]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [lines]);

  const run = (cmd: string) => {
    const t = cmd.trim().toLowerCase();
    if (t === "clear") { setLines([]); setInput(""); return; }
    const out = COMMANDS[t]
      ? [`$ ${cmd}`, ...COMMANDS[t]]
      : t === ""
      ? []
      : [`$ ${cmd}`, `  command not found: ${t} — try 'help'`, ""];
    setLines(p => [...p, ...out]);
    if (t) { setHistory(p => [cmd, ...p]); }
    setHistIdx(-1);
    setInput("");
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") { run(input); }
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      const i = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(i); setInput(history[i] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = Math.max(histIdx - 1, -1);
      setHistIdx(i); setInput(i === -1 ? "" : history[i]);
    }
  };

  return (
    <section id="terminal" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}>
          <div className="label mb-3">Terminal</div>
          <h2 className="section-title mb-8">Interactive Console</h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="terminal" onClick={() => inputRef.current?.focus()}>

          {/* Title bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "12px 18px", borderBottom: "1px solid var(--border)",
            background: "rgba(0,0,0,0.3)" }}>
            <div style={{ display: "flex", gap: "7px" }}>
              <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#ff5f57" }} />
              <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#ffbd2e" }} />
              <div style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#28c840" }} />
            </div>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.68rem",
              color: "var(--text-3)" }}>neo@portfolio ~ </span>
            <div style={{ width: "44px" }} />
          </div>

          {/* Body */}
          <div style={{ padding: "18px 20px", height: "320px", overflowY: "auto",
            color: "var(--text-2)" }}>
            {lines.map((line, i) => (
              <div key={i} style={{
                color: line.startsWith("$") ? "var(--text-1)"
                  : line.startsWith("  [✓]") ? "#4ade80"
                  : line.startsWith("  [~]") ? "#fbbf24"
                  : line.startsWith("  [Current]") ? "#4ade80"
                  : "var(--text-2)",
                whiteSpace: "pre",
              }}>{line}</div>
            ))}
            {/* Input row */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "4px" }}>
              <span style={{ color: "#4ade80", userSelect: "none" }}>$</span>
              <input ref={inputRef} value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={onKey}
                style={{ flex: 1, background: "transparent", border: "none", outline: "none",
                  color: "var(--text-1)", fontFamily: "'JetBrains Mono',monospace",
                  fontSize: "0.78rem", caretColor: "var(--text-1)" }}
                spellCheck={false} autoComplete="off" />
              <span className="terminal-cursor" />
            </div>
            <div ref={endRef} />
          </div>

          {/* Quick commands */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", padding: "12px 18px",
            borderTop: "1px solid var(--border)", background: "rgba(0,0,0,0.2)" }}>
            {["help", "experience", "skills", "certs", "contact"].map(cmd => (
              <button key={cmd} onClick={() => run(cmd)}
                style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.68rem",
                  padding: "3px 10px", borderRadius: "4px", cursor: "pointer",
                  background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)",
                  color: "var(--text-3)", transition: "color 0.2s, border-color 0.2s" }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = "var(--text-1)";
                  (e.target as HTMLElement).style.borderColor = "var(--border-hover)"; }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = "var(--text-3)";
                  (e.target as HTMLElement).style.borderColor = "var(--border)"; }}>
                {cmd}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
