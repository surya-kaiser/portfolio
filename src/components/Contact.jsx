import { motion } from "framer-motion";
import CameraReveal from "./CameraReveal.jsx";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shakthisurya-s-3718aa289/",
    icon: (
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.16h4.56V23H.22V8.16zM8.34 8.16h4.37v2.02h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 6.99V23h-4.55v-7.27c0-1.73-.03-3.96-2.41-3.96-2.42 0-2.79 1.89-2.79 3.84V23H8.34V8.16z" />
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/surya-kaiser",
    icon: (
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.35.77 1.04.77 2.1v3.11c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    ),
  },
];

export default function Contact() {
  return (
    <footer id="contact" className="relative overflow-hidden px-6 pb-10 pt-28 sm:px-10">
      {/* bottom glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-neon-blue/10 blur-[120px]" />

      <CameraReveal className="relative mx-auto max-w-4xl" distance={80}>
      <div className="text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-4 font-mono text-sm tracking-widest text-neon-cyan"
        >
          {"// initialize_connection"}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-glow font-display text-4xl font-bold text-white sm:text-5xl"
        >
          Let&apos;s Build Something{" "}
          <span className="gradient-text">Intelligent</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-5 max-w-xl text-slate-400"
        >
          Open to AI/ML engineering roles, research collaborations, and
          ambitious data-platform ideas. My inbox compiles fast.
        </motion.p>

        {/* primary email + phone CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="mailto:shakthisurya.s2023@gmail.com"
            className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue px-8 py-4 font-display text-lg font-semibold text-ink-950 transition-shadow hover:shadow-neon-lg"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:rotate-12"
            >
              <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
              <path d="m22 6-10 7L2 6" />
            </svg>
            shakthisurya.s2023@gmail.com
          </a>

          <a
            href="tel:+919363481642"
            className="glass group inline-flex items-center gap-3 rounded-xl px-8 py-4 font-display text-lg font-semibold text-neon-cyan transition-all hover:border-neon-cyan/50 hover:shadow-neon"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 transition-transform group-hover:-rotate-12"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
            </svg>
            +91 93634 81642
          </a>
        </motion.div>

        {/* socials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex items-center justify-center gap-5"
        >
          {SOCIALS.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              whileHover={{ y: -4, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="glass rounded-xl p-3.5 text-slate-400 transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan hover:shadow-neon-sm"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                {social.icon}
              </svg>
            </motion.a>
          ))}
        </motion.div>

        {/* footer line */}
        <div className="mt-16 border-t border-white/5 pt-6">
          <p className="font-mono text-xs text-slate-600">
            © 2026 Shakthisurya S · Designed &amp; engineered with React,
            Tailwind &amp; Framer Motion
          </p>
        </div>
      </div>
      </CameraReveal>
    </footer>
  );
}
