"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const i = setInterval(() => {
      setProgress(p => { const n = p + Math.random() * 20 + 6; return n >= 100 ? 100 : n; });
    }, 90);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8"
      style={{ background: "var(--bg)" }}>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }} className="text-center">
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "0.65rem",
          letterSpacing: "0.3em", color: "var(--text-3)", marginBottom: "12px", textTransform: "uppercase" }}>
          Portfolio
        </div>
        <div style={{ fontSize: "1.75rem", fontWeight: 700, letterSpacing: "-0.03em", color: "var(--text-1)" }}>
          Neo Maunatlala
        </div>
      </motion.div>
      <div style={{ width: "180px" }}>
        <div style={{ width: "100%", height: "1px", background: "var(--border)", overflow: "hidden" }}>
          <motion.div style={{ height: "100%", background: "var(--text-2)", width: `${progress}%` }} />
        </div>
        <div style={{ marginTop: "8px", textAlign: "right", fontFamily: "'JetBrains Mono',monospace",
          fontSize: "0.62rem", color: "var(--text-3)" }}>
          {Math.floor(progress)}%
        </div>
      </div>
    </div>
  );
}
