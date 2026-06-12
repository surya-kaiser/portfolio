import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";
import LottieBlock from "./LottieBlock.jsx";

/* ────────────────────────────────────────────────────────────────
 * 🎬 FABLE DROP-IN ② — Project animations
 *
 * Export each project's Fable animation as Lottie JSON into
 * src/assets/lottie/ and uncomment the matching import, then
 * replace the `null` in PROJECTS below with the imported name.
 * ──────────────────────────────────────────────────────────────── */
// import sentinelAnimation from "../assets/lottie/sentinel-vitals.json";
// import autovisionAnimation from "../assets/lottie/autovision-pipeline.json";
// import carbonAnimation from "../assets/lottie/carbon-scheduler.json";
// import deepfakeAnimation from "../assets/lottie/deepfake-scan.json";

const FEATURED = {
  title: "Sentinel",
  tagline: "Real-time patient-deterioration prediction platform",
  description:
    "Ingests synthetic patient vital-sign streams and ward video to predict patient deterioration in real-time. Supports clinical decisions and medical-image triage with strong privacy and tamper-evidence guarantees — plus a business layer tracking hospital operations.",
  tags: ["PyTorch", "Streaming", "Computer Vision", "FastAPI", "Privacy", "Healthcare AI"],
  animationData: null, // ← replace with `sentinelAnimation` once imported
  lottieFile: "sentinel-vitals.json",
};

const PROJECTS = [
  {
    title: "AutoVision",
    tagline: "End-to-End MLOps Platform",
    description:
      "A full-stack no-code ML platform to train and deploy tabular, image (ResNet18), and NLP models — built with FastAPI, React, and Claude API integration.",
    tags: ["FastAPI", "React", "ResNet18", "NLP", "Claude API"],
    animationData: null, // ← replace with `autovisionAnimation`
    lottieFile: "autovision-pipeline.json",
  },
  {
    title: "Carbon-Aware Spark Scheduler",
    tagline: "Greener big-data compute",
    description:
      "A PySpark scheduler that lowers compute carbon footprints by analyzing grid carbon-intensity signals and optimizing job execution windows.",
    tags: ["PySpark", "Carbon Signals", "Scheduling", "Sustainability"],
    animationData: null, // ← replace with `carbonAnimation`
    lottieFile: "carbon-scheduler.json",
  },
  {
    title: "Deepfake Image Classifier",
    tagline: "Defending digital identity",
    description:
      "AI-powered computer-vision system using CNNs and transfer learning (ResNet / EfficientNet) to detect AI-generated images and combat digital identity fraud.",
    tags: ["CNNs", "Transfer Learning", "ResNet", "EfficientNet"],
    animationData: null, // ← replace with `deepfakeAnimation`
    lottieFile: "deepfake-scan.json",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <SectionHeading
        eyebrow="featured_projects"
        title={
          <>
            Systems I&apos;ve <span className="gradient-text">Shipped</span>
          </>
        }
        sub="Scroll-triggered deep dives into the platforms I've architected."
      />

      {/* ── Featured: Sentinel (full-width spotlight card) ── */}
      <motion.article
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="animate-gradient-x mb-10 rounded-3xl bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-violet bg-[length:200%_200%] p-px shadow-neon"
      >
        <div className="glass relative grid overflow-hidden rounded-3xl bg-ink-900/90 lg:grid-cols-2">
          {/* copy side */}
          <div className="relative p-8 sm:p-12">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-1 font-mono text-xs tracking-widest text-neon-cyan shadow-neon-sm"
            >
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-neon-cyan" />
              FEATURED · HEALTHCARE AI
            </motion.span>

            <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
              {FEATURED.title}
            </h3>
            <p className="mt-1 font-mono text-sm text-neon-cyan">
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
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.35 }}
                  className="rounded-md border border-neon-blue/30 bg-neon-blue/10 px-2.5 py-1 font-mono text-xs text-neon-cyan"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Fable animation side */}
          <div className="relative flex items-center justify-center border-t border-white/5 bg-ink-800/40 p-8 lg:border-l lg:border-t-0">
            {/* scanline sweep */}
            <div className="animate-scan pointer-events-none absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-neon-cyan/10 to-transparent" />
            <LottieBlock
              animationData={FEATURED.animationData}
              label={FEATURED.lottieFile}
              className="w-full max-w-sm"
            />
          </div>
        </div>
      </motion.article>

      {/* ── Remaining projects: responsive tilt-card grid ── */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
