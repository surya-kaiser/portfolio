/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Deep "void" backgrounds
        ink: {
          950: "#02040a",
          900: "#050810",
          800: "#0a0f1e",
          700: "#101728",
        },
        // Neon accent palette
        neon: {
          cyan: "#22d3ee",
          blue: "#3b82f6",
          violet: "#8b5cf6",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        scan: {
          "0%": { top: "-10%" },
          "100%": { top: "110%" },
        },
      },
      animation: {
        "gradient-x": "gradient-x 6s ease infinite",
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "pulse-glow": "pulse-glow 2.4s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        scan: "scan 4.5s linear infinite",
      },
      boxShadow: {
        "neon-sm": "0 0 12px rgba(34, 211, 238, 0.35)",
        neon: "0 0 24px rgba(34, 211, 238, 0.35), 0 0 64px rgba(59, 130, 246, 0.2)",
        "neon-lg": "0 0 40px rgba(34, 211, 238, 0.4), 0 0 110px rgba(59, 130, 246, 0.25)",
      },
    },
  },
  plugins: [],
};
