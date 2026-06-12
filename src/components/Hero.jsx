import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import LottieBlock from "./LottieBlock.jsx";

/* ────────────────────────────────────────────────────────────────
 * 🎬 FABLE DROP-IN ① — Hero neural-network animation
 *
 * 1. Export your Fable animation as Lottie JSON
 * 2. Save it as  src/assets/lottie/hero-neural-network.json
 * 3. Uncomment the import below and delete the `null` line
 * ──────────────────────────────────────────────────────────────── */
// import heroAnimation from "../assets/lottie/hero-neural-network.json";
const heroAnimation = null; // ← delete once the import above is live

const ROLES = [
  "AI/ML Engineer",
  "MLOps Builder",
  "Data Systems Architect",
  "PyTorch × Spark Developer",
];

const HEADLINE_WORDS = ["Architecting", "AI", "&", "Data", "Systems"];

/* staggered word-reveal variants */
const headlineContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } },
};
const headlineWord = {
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  /* parallax: content drifts up + fades as you scroll away */
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 600], [0, 120]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0.15]);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 sm:px-10"
    >
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-2"
      >
        {/* ── Left: copy ── */}
        <div>
          {/* availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
            </span>
            <span className="font-mono text-xs text-slate-300">
              Open to AI/ML opportunities
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mb-2 font-mono text-sm tracking-widest text-neon-cyan"
          >
            {"// Hello, I'm"}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-display text-2xl font-semibold text-white sm:text-3xl"
          >
            Shakthisurya S
          </motion.h2>

          {/* staggered headline */}
          <motion.h1
            variants={headlineContainer}
            initial="hidden"
            animate="show"
            className="text-glow mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
          >
            {HEADLINE_WORDS.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  variants={headlineWord}
                  className={`inline-block ${
                    word === "AI" || word === "Data" || word === "Systems"
                      ? "gradient-text"
                      : "text-white"
                  }`}
                >
                  {word}
                </motion.span>
                {i < HEADLINE_WORDS.length - 1 && <span>&nbsp;</span>}
              </span>
            ))}
          </motion.h1>

          {/* cycling role ticker */}
          <div className="mt-4 flex h-7 items-center gap-2 font-mono text-base text-slate-400">
            <span className="text-neon-cyan">{">"}</span>
            <RoleTicker />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Building end-to-end machine learning pipelines, predictive
            healthcare platforms, and scalable data solutions. Pre-final-year
            M.Tech CSE (Business Analytics) student specializing in PyTorch,
            Apache Spark, FastAPI, and end-to-end MLOps.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-neon-cyan to-neon-blue px-7 py-3 font-display font-semibold text-ink-950 transition-shadow hover:shadow-neon"
            >
              View Projects
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="glass rounded-lg px-7 py-3 font-display font-semibold text-neon-cyan transition-all hover:border-neon-cyan/50 hover:shadow-neon-sm"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        {/* ── Right: Fable hero animation ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg"
        >
          {/* glow halo behind the animation */}
          <div className="absolute inset-0 -z-10 scale-90 rounded-full bg-neon-blue/10 blur-3xl" />

          {/* animated gradient frame */}
          <div className="animate-gradient-x rounded-3xl bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-violet bg-[length:200%_200%] p-px">
            <div className="glass relative overflow-hidden rounded-3xl bg-ink-900/80 p-6">
              {/* scanline sweeping over the animation */}
              <div className="animate-scan pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-neon-cyan/10 to-transparent" />
              <LottieBlock
                animationData={heroAnimation}
                label="hero-neural-network.json"
                className="w-full"
              />
            </div>
          </div>

          {/* floating tech chips orbiting the frame */}
          {[
            { text: "PyTorch", className: "-left-3 top-8 animate-float" },
            { text: "Apache Spark", className: "-right-4 top-24 animate-float-slow" },
            { text: "FastAPI", className: "-left-6 bottom-24 animate-float-slow" },
            { text: "MLOps", className: "-right-2 bottom-8 animate-float" },
          ].map((chip, i) => (
            <motion.span
              key={chip.text}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + i * 0.15, duration: 0.5 }}
              className={`glass absolute hidden rounded-lg px-3 py-1.5 font-mono text-xs text-neon-cyan shadow-neon-sm sm:block ${chip.className}`}
            >
              {chip.text}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* scroll indicator */}
      <motion.a
        href="#stack"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-label="Scroll to tech stack"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-neon-cyan/40 p-1.5">
          <motion.div
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-neon-cyan shadow-neon-sm"
          />
        </div>
      </motion.a>
    </section>
  );
}

/* ── Cycling role text with enter/exit animation ── */
function RoleTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={index}
        initial={{ y: 14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -14, opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="text-neon-cyan"
      >
        {ROLES[index]}
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="ml-0.5"
        >
          _
        </motion.span>
      </motion.span>
    </AnimatePresence>
  );
}
