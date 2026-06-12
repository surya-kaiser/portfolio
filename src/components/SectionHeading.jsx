import { motion } from "framer-motion";

/**
 * SectionHeading — terminal-style eyebrow + big display title
 * with a neon underline that sweeps in on scroll.
 */
export default function SectionHeading({ eyebrow, title, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 max-w-2xl"
    >
      <p className="mb-3 font-mono text-sm tracking-widest text-neon-cyan">
        <span className="text-slate-600">{"// "}</span>
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
        className="mt-4 h-px w-32 origin-left bg-gradient-to-r from-neon-cyan to-transparent shadow-neon-sm"
      />
      {sub && <p className="mt-4 text-slate-400">{sub}</p>}
    </motion.div>
  );
}
