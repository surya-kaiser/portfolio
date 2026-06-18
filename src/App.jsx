import { MotionConfig } from "framer-motion";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Background from "./components/Background.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import TechStack from "./components/TechStack.jsx";
import Projects from "./components/Projects.jsx";
import Personal from "./components/Personal.jsx";
import Contact from "./components/Contact.jsx";

/**
 * Portfolio — Shakthisurya S
 * Dark, neon-cyan/blue, scroll-driven. Sections:
 *   Hero → Tech Stack → Featured Projects → Beyond the Code → Contact
 *
 * Each section enters through <CameraReveal /> — a scroll-linked
 * cinematic dolly-in (Z-zoom + rise + perspective tilt).
 */
export default function App() {
  return (
    /* reducedMotion="user" → animations automatically soften for
       visitors with "prefers-reduced-motion" enabled */
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-300">
        {/* Fixed futuristic backdrop: grid + aurora orbs + particles + cursor spotlight */}
        <Background />

        <Navbar />

        <main className="relative z-10">
          <Hero />
          <TechStack />
          <Projects />
          <Personal />
          <Contact />
        </main>
      </div>
      <SpeedInsights />
    </MotionConfig>
  );
}
