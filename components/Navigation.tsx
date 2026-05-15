"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About",    href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Certs",   href: "#certifications" },
  { label: "Skills",  href: "#skills" },
  { label: "Terminal",href: "#terminal" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(12,12,12,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border)" : "none",
          padding: scrolled ? "14px 0" : "20px 0",
        }}>
        <div className="container flex items-center justify-between">
          <button onClick={() => go("#hero")}
            style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--text-1)", letterSpacing: "-0.01em" }}>
            NM<span style={{ color: "var(--text-3)" }}>.</span>
          </button>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-7">
            {links.map(l => (
              <button key={l.label} onClick={() => go(l.href)} className="nav-link">{l.label}</button>
            ))}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden" onClick={() => setOpen(!open)}
            style={{ color: "var(--text-2)" }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
            style={{ background: "var(--bg)" }}>
            {links.map((l, i) => (
              <motion.button key={l.label}
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => go(l.href)}
                style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--text-1)" }}>
                {l.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
