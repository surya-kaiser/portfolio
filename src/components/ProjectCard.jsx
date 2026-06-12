import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import LottieBlock from "./LottieBlock.jsx";

/**
 * ProjectCard — scroll-triggered entrance + 3D tilt that follows
 * the cursor (springy, holographic-card feel).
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
      className="glass group flex flex-col overflow-hidden rounded-2xl transition-colors duration-300 hover:border-neon-cyan/40 hover:shadow-neon-sm"
    >
      {/* Fable animation slot */}
      <div className="relative border-b border-white/5 bg-ink-800/40 p-6">
        <div className="animate-scan pointer-events-none absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-neon-cyan/10 to-transparent" />
        <LottieBlock
          animationData={project.animationData}
          label={project.lottieFile}
          className="mx-auto w-full max-w-[240px]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-neon-cyan">
          {project.title}
        </h3>
        <p className="mt-0.5 font-mono text-xs text-neon-cyan/80">
          {project.tagline}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-neon-blue/30 bg-neon-blue/10 px-2 py-0.5 font-mono text-[11px] text-neon-cyan"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
