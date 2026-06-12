import { useState } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";

const LINKS = [
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Beyond", href: "#personal" },
  { label: "Contact", href: "#contact" },
];

/**
 * Navbar — fixed glassmorphism bar with a neon scroll-progress line
 * and an animated mobile menu.
 */
export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="glass fixed inset-x-0 top-0 z-50"
    >
      {/* neon scroll-progress line */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-violet"
      />

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* logo */}
        <a href="#top" className="font-display text-xl font-bold text-white">
          Shakthi<span className="gradient-text">surya</span>
          <span className="text-neon-cyan">.</span>
        </a>

        {/* desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative font-mono text-sm text-slate-400 transition-colors hover:text-neon-cyan"
              >
                <span className="mr-1 text-neon-cyan/60">/</span>
                {link.label}
                {/* underline sweep on hover */}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-neon-cyan shadow-neon-sm transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <a
              href="mailto:shakthisurya.s2023@gmail.com"
              className="rounded-lg border border-neon-cyan/40 px-4 py-1.5 font-mono text-sm text-neon-cyan transition-all hover:bg-neon-cyan/10 hover:shadow-neon-sm"
            >
              Hire&nbsp;Me
            </a>
          </li>
        </ul>

        {/* mobile hamburger */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="h-px w-6 bg-neon-cyan"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="h-px w-6 bg-neon-cyan"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="h-px w-6 bg-neon-cyan"
          />
        </button>
      </nav>

      {/* mobile menu panel */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/5 px-6 md:hidden"
          >
            {LINKS.map((link) => (
              <li key={link.href} className="border-b border-white/5 last:border-0">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-mono text-sm text-slate-300 hover:text-neon-cyan"
                >
                  <span className="mr-2 text-neon-cyan/60">/</span>
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
