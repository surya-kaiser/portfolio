import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";
import CameraReveal from "./CameraReveal.jsx";

const FEATURED = {
  title: "Sentinel",
  tagline: "Real-time patient-deterioration prediction platform",
  description:
    "Ingests synthetic patient vital-sign streams and ward video to predict patient deterioration in real-time. Supports clinical decisions and medical-image triage with strong privacy and tamper-evidence guarantees — plus a business layer tracking hospital operations.",
  tags: ["PyTorch", "Streaming", "Computer Vision", "FastAPI", "Privacy", "Healthcare AI"],
};

const PROJECTS = [
  {
    index: "02",
    title: "AutoVision",
    tagline: "End-to-End MLOps Platform",
    description:
      "A full-stack no-code ML platform to train and deploy tabular, image (ResNet18), and NLP models — built with FastAPI, React, and Claude API integration.",
    tags: ["FastAPI", "React", "ResNet18", "NLP", "Claude API"],
    accent: "from-neon-cyan to-neon-blue",
  },
  {
    index: "03",
    title: "Carbon-Aware Spark Scheduler",
    tagline: "Greener big-data compute",
    description:
      "A PySpark scheduler that lowers compute carbon footprints by analyzing grid carbon-intensity signals and optimizing job execution windows.",
    tags: ["PySpark", "Carbon Signals", "Scheduling", "Sustainability"],
    accent: "from-emerald-400 to-neon-cyan",
  },
  {
    index: "04",
    title: "Deepfake Image Classifier",
    tagline: "Defending digital identity",
    description:
      "AI-powered computer-vision system using CNNs and transfer learning (ResNet / EfficientNet) to detect AI-generated images and combat digital identity fraud.",
    tags: ["CNNs", "Transfer Learning", "ResNet", "EfficientNet"],
    accent: "from-neon-violet to-neon-blue",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28 sm:px-10">
      {/* camera sweep #1 — heading + featured card rise from the depths */}
      <CameraReveal>
        <SectionHeading
          eyebrow="featured_projects"
          title={
            <>
              Systems I&apos;ve <span className="gradient-text">Shipped</span>
            </>
          }
          sub="Scroll-triggered deep dives into the platforms I've architected."
        />

        {/* ── Featured: Sentinel (full-width spotlight) ── */}
        <article className="animate-gradient-x mb-10 rounded-3xl bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-violet bg-[length:200%_200%] p-px shadow-neon">
          <div className="glass relative grid overflow-hidden rounded-3xl bg-ink-900/90 lg:grid-cols-[1.15fr_1fr]">
            {/* giant ghost index behind the copy */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-7 right-6 select-none font-display text-[9rem] font-bold leading-none text-white/[0.04]"
            >
              01
            </span>

            {/* copy side */}
            <div className="relative p-8 sm:p-12">
              <motion.span
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-1 font-mono text-xs tracking-widest text-neon-cyan shadow-neon-sm"
              >
                <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-neon-cyan" />
                FEATURED · HEALTHCARE AI
              </motion.span>

              <h3 className="font-display text-4xl font-bold sm:text-5xl">
                <span className="gradient-text">{FEATURED.title}</span>
              </h3>
              <p className="mt-2 font-mono text-sm text-neon-cyan">
                {FEATURED.tagline}
              </p>
              <p className="mt-5 leading-relaxed text-slate-400">
                {FEATURED.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {FEATURED.tags.map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.07, duration: 0.35 }}
                    className="rounded-md border border-neon-blue/30 bg-neon-blue/10 px-2.5 py-1 font-mono text-xs text-neon-cyan"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* telemetry side — live EKG + monitor readout, pure SVG/CSS */}
            <div className="relative flex flex-col justify-center gap-6 border-t border-white/5 bg-ink-800/40 p-8 sm:p-10 lg:border-l lg:border-t-0">
              <div className="animate-scan pointer-events-none absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-neon-cyan/10 to-transparent" />

              <p className="font-mono text-xs tracking-widest text-slate-500">
                WARD TELEMETRY · LIVE
              </p>

              {/* heartbeat trace */}
              <svg viewBox="0 0 300 80" className="w-full" aria-hidden>
                <line x1="0" y1="40" x2="300" y2="40" stroke="#1e293b" strokeWidth="1" />
                <motion.path
                  d="M0 40 L42 40 L52 40 L60 16 L70 62 L80 40 L122 40 L132 40 L140 12 L152 66 L162 40 L208 40 L220 40 L228 20 L238 58 L248 40 L300 40"
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 6px rgba(34,211,238,0.8))" }}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: [0, 1], opacity: [1, 1, 0.4] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                />
              </svg>

              {/* monitor readout */}
              <div className="space-y-2 font-mono text-sm">
                {[
                  ["vitals_stream", "24/7 ingest"],
                  ["inference_latency", "< 200 ms"],
                  ["integrity", "tamper-evident"],
                  ["risk_alerts", "real-time"],
                ].map(([k, v], i) => (
                  <motion.div
                    key={k}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.12, duration: 0.4 }}
                    className="flex items-center justify-between border-b border-white/5 pb-2"
                  >
                    <span className="text-slate-500">{k}</span>
                    <span className="text-neon-cyan">{v}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </CameraReveal>

      {/* camera sweep #2 — the grid pans in as the sweep continues */}
      <CameraReveal distance={90}>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </CameraReveal>
    </section>
  );
}
