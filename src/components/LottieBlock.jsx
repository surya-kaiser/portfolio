import Lottie from "lottie-react";
import { motion } from "framer-motion";

/**
 * LottieBlock — the universal slot for your Fable exports.
 *
 * Usage once your Fable JSON is ready:
 *   import heroAnimation from "../assets/lottie/hero-neural-network.json";
 *   <LottieBlock animationData={heroAnimation} />
 *
 * While `animationData` is null/undefined it renders an animated
 * neural-network placeholder (SVG + Framer Motion) so the layout
 * already looks alive before you drop the real files in.
 */
export default function LottieBlock({
  animationData,
  label = "Fable animation",
  className = "",
}) {
  if (animationData) {
    return (
      <Lottie
        animationData={animationData}
        loop
        autoplay
        className={className}
        aria-label={label}
      />
    );
  }
  return <NeuralPlaceholder label={label} className={className} />;
}

/* ── Placeholder: pulsing 3-layer neural net with travelling signals ── */

const LAYER_1 = [70, 130, 190, 250].map((y) => ({ x: 60, y }));
const LAYER_2 = [50, 110, 170, 230, 280].map((y) => ({ x: 200, y }));
const LAYER_3 = [90, 165, 240].map((y) => ({ x: 340, y }));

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
  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 400 330"
        className="h-auto w-full max-w-md"
        role="img"
        aria-label={label}
      >
        {/* synapses */}
        {EDGES.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="#22d3ee"
            strokeWidth="0.6"
            animate={{ opacity: [0.06, 0.3, 0.06] }}
            transition={{
              duration: 3 + (i % 4),
              delay: (i % 7) * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* travelling signals */}
        {SIGNAL_PATHS.map((path, i) => (
          <motion.circle
            key={`signal-${i}`}
            r="3.5"
            fill="#22d3ee"
            style={{ filter: "drop-shadow(0 0 6px #22d3ee)" }}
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

        {/* neurons */}
        {[...LAYER_1, ...LAYER_2, ...LAYER_3].map((n, i) => (
          <g key={`node-${i}`}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="11"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="0.8"
              animate={{ opacity: [0.15, 0.6, 0.15] }}
              transition={{
                duration: 2.6,
                delay: i * 0.18,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="5"
              fill="#0a0f1e"
              stroke="#22d3ee"
              strokeWidth="1.2"
              style={{ filter: "drop-shadow(0 0 5px rgba(34,211,238,0.7))" }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 2.2,
                delay: i * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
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
