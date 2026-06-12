import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * ProjectCard — typography-first card with a per-project gradient accent
 * and a springy 3D tilt that follows the cursor (holographic-card feel).
 */
export default function ProjectCard({ project, index }) {
  const ref = useRef(null);

  /* tilt motion values (±6°), smoothed with springs */
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 … 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 12);
    rotateX.set(-py * 12);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="glass group relative flex flex-col overflow-hidden rounded-2xl p-7 transition-colors duration-300 hover:border-neon-cyan/40 hover:shadow-neon-sm"
    >
      {/* per-project gradient beam along the top edge */}
      <div
        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${project.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* corner glow that wakes up on hover */}
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-neon-cyan/0 blur-2xl transition-all duration-500 group-hover:bg-neon-cyan/15" />

      {/* index + flyout arrow */}
      <div className="mb-6 flex items-start justify-between">
        <span
          className={`bg-gradient-to-br ${project.accent} bg-clip-text font-display text-5xl font-bold text-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-90`}
        >
          {project.index}
        </span>
        <span
          aria-hidden
          className="mt-1 font-display text-xl text-slate-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-neon-cyan"
        >
          ↗
        </span>
      </div>

      <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-neon-cyan">
        {project.title}
      </h3>
      <p className="mt-0.5 font-mono text-xs text-neon-cyan/80">
        {project.tagline}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-neon-blue/30 bg-neon-blue/10 px-2 py-0.5 font-mono text-[11px] text-neon-cyan"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
