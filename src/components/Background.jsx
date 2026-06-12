import { useEffect, useMemo } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";

/**
 * Background — fixed, full-viewport futuristic backdrop.
 *  1. Blueprint grid (CSS, fades at the edges)
 *  2. Two drifting "aurora" orbs (radial gradients — blur filters were
 *     too expensive on mobile GPUs)
 *  3. Twinkling particle field (smaller on touch devices)
 *  4. A soft spotlight that follows the cursor (mouse/trackpad only)
 */
export default function Background() {
  /* phones & tablets get a lighter scene; computed once on mount */
  const lite = useMemo(
    () => window.matchMedia("(max-width: 767px), (pointer: coarse)").matches,
    []
  );
  const hasPointer = useMemo(
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    []
  );

  /* ── Cursor spotlight ── */
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const spotX = useSpring(mouseX, { stiffness: 60, damping: 18 });
  const spotY = useSpring(mouseY, { stiffness: 60, damping: 18 });
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${spotX}px ${spotY}px, rgba(34,211,238,0.08), transparent 70%)`;

  useEffect(() => {
    if (!hasPointer) return;
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [hasPointer, mouseX, mouseY]);

  /* ── Particle field (positions generated once) ── */
  const particles = useMemo(
    () =>
      Array.from({ length: lite ? 12 : 36 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 2.5 + 1,
        duration: Math.random() * 6 + 5,
        delay: Math.random() * 5,
      })),
    [lite]
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* 1 — blueprint grid */}
      <div className="bg-grid absolute inset-0" />

      {/* 2 — aurora orbs (drift only on desktop; static glow on phones) */}
      <motion.div
        className="absolute -top-40 left-1/4 h-[34rem] w-[34rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.13), transparent 65%)",
        }}
        animate={lite ? undefined : { x: [0, 60, -40, 0], y: [0, 40, 20, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-48 right-1/5 h-[30rem] w-[30rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.13), transparent 65%)",
        }}
        animate={lite ? undefined : { x: [0, -50, 40, 0], y: [0, -30, -10, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 3 — twinkling particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-neon-cyan"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ opacity: [0.05, 0.7, 0.05], y: [0, -22, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* 4 — cursor spotlight (skipped entirely on touch devices) */}
      {hasPointer && (
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      )}
    </div>
  );
}
