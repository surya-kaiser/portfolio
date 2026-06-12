import { useEffect, useRef } from "react";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import CameraReveal from "./CameraReveal.jsx";

/* ── Powerlifting data (bar fills are relative to the deadlift max) ── */
const LIFTS = [
  { name: "BENCH", kg: 95, accent: "from-neon-cyan to-neon-blue" },
  { name: "SQUAT", kg: 140, accent: "from-neon-blue to-neon-violet" },
  { name: "DEADLIFT", kg: 190, accent: "from-neon-violet to-neon-cyan" },
];
const MAX_KG = Math.max(...LIFTS.map((l) => l.kg));
const TOTAL_KG = LIFTS.reduce((sum, l) => sum + l.kg, 0);

export default function Personal() {
  return (
    <section id="personal" className="relative mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <CameraReveal>
        <SectionHeading
          eyebrow="beyond_the_code"
          title={
            <>
              The Human Behind the <span className="gradient-text">Models</span>
            </>
          }
          sub="What keeps me sharp when the GPUs are cooling down."
        />

        {/* bento grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* ── Powerlifting (showpiece, spans 2 cols) ── */}
          <BentoCard className="md:col-span-2">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="font-mono text-xs tracking-widest text-neon-cyan">
                  POWERLIFTING
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                  Chasing the Total
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Avid powerlifter with a massive passion to excel in the sport.
                </p>
              </div>
              {/* barbell glyph */}
              <svg viewBox="0 0 48 24" className="mt-1 h-7 w-14 text-neon-cyan" fill="currentColor" aria-hidden>
                <rect x="0" y="9" width="4" height="6" rx="1" />
                <rect x="5" y="5" width="5" height="14" rx="1.5" />
                <rect x="11" y="7" width="4" height="10" rx="1.5" />
                <rect x="16" y="11" width="16" height="2" />
                <rect x="33" y="7" width="4" height="10" rx="1.5" />
                <rect x="38" y="5" width="5" height="14" rx="1.5" />
                <rect x="44" y="9" width="4" height="6" rx="1" />
              </svg>
            </div>

            <div className="space-y-5">
              {LIFTS.map((lift, i) => (
                <div key={lift.name}>
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="font-mono text-xs tracking-widest text-slate-400">
                      {lift.name}
                    </span>
                    <span className="font-display text-2xl font-bold text-white">
                      <CountUp to={lift.kg} />
                      <span className="ml-1 text-sm font-medium text-slate-500">kg</span>
                    </span>
                  </div>
                  {/* loading-the-bar fill */}
                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(lift.kg / MAX_KG) * 100}%` }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 1.4, delay: 0.2 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full bg-gradient-to-r ${lift.accent} shadow-neon-sm`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-white/5 pt-4 font-mono text-sm text-slate-500">
              platform_total: <span className="text-neon-cyan"><CountUp to={TOTAL_KG} />kg</span>
              <span className="ml-2 text-slate-600">// and climbing</span>
            </p>
          </BentoCard>

          {/* ── Cricket ── */}
          <BentoCard>
            <CardEyebrow>CRICKET</CardEyebrow>
            {/* cricket ball */}
            <svg viewBox="0 0 40 40" className="my-4 h-12 w-12" aria-hidden>
              <circle cx="20" cy="20" r="17" fill="none" stroke="#22d3ee" strokeWidth="1.6" />
              <path d="M13 5 Q24 20 13 35" fill="none" stroke="#3b82f6" strokeWidth="1.4" strokeDasharray="3 3" />
              <path d="M27 5 Q16 20 27 35" fill="none" stroke="#3b82f6" strokeWidth="1.4" strokeDasharray="3 3" />
            </svg>
            <h3 className="font-display text-xl font-semibold text-white">
              Huge cricket fan
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Favourite player: <span className="text-neon-cyan">MS Dhoni</span> —
              Captain Cool. Calm under pressure, finishes the job. The mindset I
              bring to production incidents.
            </p>
            <p className="mt-4 font-display text-4xl font-bold text-white/10">#7</p>
          </BentoCard>

          {/* ── Tech explorer ── */}
          <BentoCard>
            <CardEyebrow>ALWAYS ONLINE</CardEyebrow>
            {/* radar sweep */}
            <div className="relative my-4 h-12 w-12">
              <span className="absolute inset-0 rounded-full border border-neon-cyan/30" />
              <span className="absolute inset-2 rounded-full border border-neon-cyan/20" />
              <span className="absolute inset-4 rounded-full border border-neon-cyan/10" />
              <motion.span
                className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-neon-sm"
                animate={{
                  x: [0, 14, -10, 6, 0],
                  y: [0, -10, 6, 14, 0],
                  opacity: [1, 0.5, 1, 0.5, 1],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <h3 className="font-display text-xl font-semibold text-white">
              Perpetual explorer
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Constantly digging through new tech, tools, and systems across the
              internet — if it ships, I&apos;ve probably read its docs at 2am.
            </p>
          </BentoCard>

          {/* ── Diet Coke ── */}
          <BentoCard>
            <CardEyebrow>FUEL SOURCE</CardEyebrow>
            {/* fizzing glass */}
            <div className="relative my-4 h-12 w-9 overflow-hidden rounded-b-lg rounded-t-sm border border-neon-cyan/30 bg-neon-blue/5">
              {[0, 1, 2, 3, 4].map((b) => (
                <motion.span
                  key={b}
                  className="absolute h-1 w-1 rounded-full bg-neon-cyan/70"
                  style={{ left: `${15 + b * 16}%` }}
                  animate={{ y: [44, -6], opacity: [0, 1, 0] }}
                  transition={{
                    duration: 2 + b * 0.4,
                    delay: b * 0.5,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
            <h3 className="font-display text-xl font-semibold text-white">
              Runs on Diet Coke
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Zero sugar, infinite uptime. The unofficial sponsor of every
              late-night training run.
            </p>
          </BentoCard>

          {/* ── Vision (full-width banner) ── */}
          <BentoCard className="md:col-span-2 lg:col-span-3">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <CardEyebrow>ULTIMATE VISION</CardEyebrow>
                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Engineer today.{" "}
                  <span className="gradient-text">Entrepreneur tomorrow.</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                  The end goal is to build and lead a successful company of my
                  own — turning intelligent systems into products people rely on.
                </p>
              </div>
              {/* rising trajectory */}
              <svg viewBox="0 0 160 80" className="w-40 shrink-0" aria-hidden>
                <motion.path
                  d="M6 70 C 50 70, 70 48, 92 34 S 138 12, 152 8"
                  fill="none"
                  stroke="url(#trajectory)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: "easeOut" }}
                />
                <motion.circle
                  cx="152"
                  cy="8"
                  r="4"
                  fill="#22d3ee"
                  style={{ filter: "drop-shadow(0 0 6px rgba(34,211,238,0.9))" }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: [0, 1.4, 1] }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.5, duration: 0.5 }}
                />
                <defs>
                  <linearGradient id="trajectory" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0" stopColor="#3b82f6" />
                    <stop offset="1" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </BentoCard>
        </div>
      </CameraReveal>
    </section>
  );
}

/* ── Bits ── */

function BentoCard({ children, className = "" }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`glass group relative overflow-hidden rounded-2xl p-7 transition-colors duration-300 hover:border-neon-cyan/40 hover:shadow-neon-sm ${className}`}
    >
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-neon-cyan/0 blur-2xl transition-all duration-500 group-hover:bg-neon-cyan/15" />
      {children}
    </motion.article>
  );
}

function CardEyebrow({ children }) {
  return (
    <p className="font-mono text-xs tracking-widest text-neon-cyan">{children}</p>
  );
}

/** Animated number that counts up from 0 when it scrolls into view. */
function CountUp({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [inView, to, value]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
    </span>
  );
}
