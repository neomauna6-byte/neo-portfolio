"use client";
import { useState, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navigation   from "@/components/Navigation";
import Hero         from "@/components/Hero";
import About        from "@/components/About";
import Experience   from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Projects     from "@/components/Projects";
import Skills       from "@/components/Skills";
import Terminal     from "@/components/Terminal";
import Contact      from "@/components/Contact";
import Footer       from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 2200); return () => clearTimeout(t); }, []);
  if (loading) return <LoadingScreen />;

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Certifications />
      <Projects />
      <Skills />
      <Terminal />
      <Contact />
      <Footer />
    </main>
  );
}
