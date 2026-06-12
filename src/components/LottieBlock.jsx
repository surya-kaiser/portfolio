import { lazy, Suspense, useRef } from "react";
import { motion, useInView } from "framer-motion";

// lottie-web is ~300 KB — lazy-load it so visitors only pay for it once a
// real Fable JSON is wired in. While every slot is a placeholder, phones
// skip the download entirely.
const Lottie = lazy(() => import("lottie-react"));

/**
 * LottieBlock — the universal slot for your Fable exports.
 *
 * Usage once your Fable JSON is ready:
 *   import heroAnimation from "../assets/lottie/hero-neural-network.json";
 *   <LottieBlock animationData={heroAnimation} />
 *
 * While `animationData` is null/undefined it renders an animated
 * neural-network placeholder (SVG + Framer Motion) that pauses itself
 * whenever it scrolls out of view.
 */
export default function LottieBlock({
  animationData,
  label = "Fable animation",
  className = "",
}) {
  if (animationData) {
    return (
      <Suspense fallback={<div className={className} />}>
        <Lottie
          animationData={animationData}
          loop
          autoplay
          className={className}
          aria-label={label}
        />
      </Suspense>
    );
  }
  return <NeuralPlaceholder label={label} className={className} />;
}

/* ── Placeholder: 3-layer neural net, pulsing nodes + travelling signals.
     Synapse lines are static and everything pauses off-screen so five of
     these on one page don't bog down mobile devices. ── */

const LAYER_1 = [70, 130, 190, 250].map((y) => ({ x: 60, y }));
const LAYER_2 = [50, 110, 170, 230, 280].map((y) => ({ x: 200, y }));
const LAYER_3 = [90, 165, 240].map((y) => ({ x: 340, y }));
const NODES = [...LAYER_1, ...LAYER_2, ...LAYER_3];

const EDGES = [
  ...LAYER_1.flatMap((a) => LAYER_2.map((b) => [a, b])),
  ...LAYER_2.flatMap((a) => LAYER_3.map((b) => [a, b])),
];

// a few hand-picked paths for the travelling "signal" dots
const SIGNAL_PATHS = [
  [LAYER_1[0], LAYER_2[1], LAYER_3[0]],
  [LAYER_1[2], LAYER_2[3], LAYER_3[2]],
  [LAYER_1[3], LAYER_2[2], LAYER_3[1]],
];

function NeuralPlaceholder({ label, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.15 });

  return (
    <div
      ref={ref}
      className={`relative flex flex-col items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 400 330"
        className="h-auto w-full max-w-md"
        role="img"
        aria-label={label}
      >
        {/* synapses — static, animating 35 of these per card was a mobile perf killer */}
        {EDGES.map(([a, b], i) => (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="#22d3ee"
            strokeOpacity="0.13"
            strokeWidth="0.6"
          />
        ))}

        {/* travelling signals — mounted only while visible */}
        {inView &&
          SIGNAL_PATHS.map((path, i) => (
            <motion.circle
              key={`signal-${i}`}
              r="3.5"
              fill="#22d3ee"
              initial={{ opacity: 0 }}
              animate={{
                cx: path.map((p) => p.x),
                cy: path.map((p) => p.y),
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.4,
                delay: i * 1.1,
                repeat: Infinity,
                repeatDelay: 0.8,
                ease: "easeInOut",
              }}
            />
          ))}

        {/* neurons — glow faked with a soft disc (no per-element filters) */}
        {NODES.map((n, i) => (
          <g key={`node-${i}`}>
            <circle cx={n.x} cy={n.y} r="9" fill="#22d3ee" opacity="0.09" />
            <circle
              cx={n.x}
              cy={n.y}
              r="11"
              fill="none"
              stroke="#3b82f6"
              strokeOpacity="0.3"
              strokeWidth="0.8"
            />
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="5"
              fill="#0a0f1e"
              stroke="#22d3ee"
              strokeWidth="1.2"
              animate={inView ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.6 }}
              transition={
                inView
                  ? {
                      duration: 2.2,
                      delay: i * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0.3 }
              }
            />
          </g>
        ))}
      </svg>

      {/* subtle hint — disappears automatically once real JSON is passed in */}
      <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-600">
        {"// fable placeholder → "}
        {label}
      </p>
    </div>
  );
}
