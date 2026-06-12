import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import CameraReveal from "./CameraReveal.jsx";

/* ── Data ─────────────────────────────────────────────────────── */

const CATEGORIES = [
  {
    title: "Deep Learning",
    skills: ["PyTorch", "TensorFlow"],
    blurb: "Neural architectures, CV & transfer learning",
    icon: (
      // brain-circuit
      <path d="M12 4a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5 3 3 0 0 0 2 5v1a3 3 0 0 0 6 0v-1a3 3 0 0 0 2-5 3 3 0 0 0-2-5V7a3 3 0 0 0-3-3Zm0 5v6m-3-3h6" />
    ),
  },
  {
    title: "Data Analytics",
    skills: ["Apache Spark", "Pandas"],
    blurb: "Distributed processing & insight pipelines",
    icon: (
      // bar chart
      <path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />
    ),
  },
  {
    title: "Backend / Web",
    skills: ["FastAPI", "React"],
    blurb: "High-throughput APIs & reactive UIs",
    icon: (
      // code brackets
      <path d="m8 6-5 6 5 6m8-12 5 6-5 6m-3-14-2 16" />
    ),
  },
  {
    title: "DevOps",
    skills: ["Docker", "AWS"],
    blurb: "Containerized, cloud-native ML delivery",
    icon: (
      // cloud + box
      <path d="M7 17a4 4 0 0 1-.6-7.95 5.5 5.5 0 0 1 10.8 1.2A3.5 3.5 0 0 1 17.5 17H7Zm3 0v4m4-4v4m-6 2h8" />
    ),
  },
];

const MARQUEE = [
  "Python", "PyTorch", "TensorFlow", "Apache Spark", "Pandas", "FastAPI",
  "React", "Docker", "AWS", "MLflow", "Scikit-learn", "Hugging Face",
  "SQL", "Kafka", "Git", "Linux",
];

/* ── Stagger variants (cards cascade in as the grid scrolls into view) ── */

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 48, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function TechStack() {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <CameraReveal>
      <SectionHeading
        eyebrow="tech_stack"
        title={
          <>
            Tools I <span className="gradient-text">Think</span> In
          </>
        }
        sub="The stack behind my ML pipelines — from tensor to production."
      />

      {/* category grid: 1 col → 2 cols → 4 cols */}
      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {CATEGORIES.map((cat) => (
          <motion.article
            key={cat.title}
            variants={cardVariants}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="glass group relative overflow-hidden rounded-2xl p-6 transition-colors duration-300 hover:border-neon-cyan/40 hover:shadow-neon-sm"
          >
            {/* corner glow that wakes up on hover */}
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-neon-cyan/0 blur-2xl transition-all duration-500 group-hover:bg-neon-cyan/20" />

            <div className="mb-5 inline-flex rounded-xl border border-neon-cyan/30 bg-neon-cyan/5 p-3 text-neon-cyan">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                {cat.icon}
              </svg>
            </div>

            <h3 className="font-display text-lg font-semibold text-white">
              {cat.title}
            </h3>
            <p className="mt-1 text-sm text-slate-500">{cat.blurb}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-neon-blue/30 bg-neon-blue/10 px-2.5 py-1 font-mono text-xs text-neon-cyan"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* infinite marquee of the wider toolbox */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative mt-16 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
      >
        <div className="animate-marquee flex w-max gap-10">
          {/* list duplicated so the -50% translate loops seamlessly */}
          {[...MARQUEE, ...MARQUEE].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-3 font-mono text-sm text-slate-500 transition-colors hover:text-neon-cyan"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan/60 shadow-neon-sm" />
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
      </CameraReveal>
    </section>
  );
}
