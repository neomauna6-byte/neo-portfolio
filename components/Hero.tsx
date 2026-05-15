"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const go = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="section" style={{ paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-14">

          {/* Photo */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }} className="flex-shrink-0">
            <div style={{ width: "100px", height: "100px", borderRadius: "50%",
                overflow: "hidden", position: "relative",
                border: "2px solid var(--border)" }}>
              <Image src="/profile.jpg" alt="Neo Maunatlala" fill
                className="object-cover object-top" priority sizes="100px" />
            </div>
          </motion.div>

          {/* Text */}
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#4ade80" }} />
                <span className="label">Available for opportunities</span>
              </div>
              <h1 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 700,
                letterSpacing: "-0.03em", color: "var(--text-1)", lineHeight: 1.1,
                marginBottom: "10px" }}>
                Neo Maunatlala
              </h1>

              {/* Rotating role */}
              <div style={{ height: "28px", display: "flex", alignItems: "center",
                gap: "6px", marginBottom: "16px" }}>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.75rem",
                  color: "var(--text-3)" }}>~/</span>
                <TypeAnimation sequence={[
                  "Cybersecurity Analyst", 2200,
                  "SOC Analyst", 2000,
                  "Threat Detection", 2000,
                  "Incident Responder", 2000,
                  "Tech Creator", 2000,
                ]} speed={55} deletionSpeed={70} repeat={Infinity}
                  style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.85rem",
                    color: "var(--text-2)", letterSpacing: "0.02em" }} />
              </div>

              <p style={{ color: "var(--text-2)", fontSize: "0.95rem", lineHeight: 1.7,
                maxWidth: "500px", marginBottom: "24px" }}>
                Cybersecurity analyst with hands-on SOC experience in SIEM monitoring, alert triage,
                EDR investigations, and incident response — operating across MSP environments in Cape Town.
              </p>

              <div className="flex flex-wrap gap-3">
                <button className="btn-primary" onClick={() => go("#experience")}>View Experience</button>
                <button className="btn-secondary" onClick={() => go("#contact")}>Get in Touch</button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          onClick={() => go("#about")}
          className="flex items-center gap-2 mt-16"
          style={{ color: "var(--text-3)", fontSize: "0.78rem",
            fontFamily: "'JetBrains Mono',monospace" }}>
          <ArrowDown size={14} />
          scroll
        </motion.button>
      </div>
    </section>
  );
}
