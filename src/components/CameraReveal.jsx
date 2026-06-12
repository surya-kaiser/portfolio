import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

/**
 * CameraReveal — the site-wide cinematic "camera" move.
 *
 * As a section scrolls into the viewport, the camera dollies in on it:
 * content rises from the depths (translateY), zooms along the Z-axis
 * (scale), and tips upright (rotateX) while coming into focus (opacity).
 * Progress is spring-smoothed so fast scrolling still feels like one
 * continuous sweep instead of discrete steps.
 *
 * Respects prefers-reduced-motion: those visitors get static content.
 */
export default function CameraReveal({ children, className = "", distance = 110 }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    // start animating when the section's top hits 95% of the viewport,
    // settle once it reaches 40% — i.e. the camera "arrives" early
    offset: ["start 0.95", "start 0.4"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  const y = useTransform(progress, [0, 1], [distance, 0]);
  const scale = useTransform(progress, [0, 1], [0.88, 1]);
  const rotateX = useTransform(progress, [0, 1], [9, 0]);
  const opacity = useTransform(progress, [0, 1], [0, 1]);

  if (prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} style={{ perspective: 1200 }} className={className}>
      <motion.div
        style={{ y, scale, rotateX, opacity, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
