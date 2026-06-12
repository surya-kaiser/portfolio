import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves the site from /portfolio/ — the deploy workflow
  // sets VITE_BASE; local dev and other hosts keep the default "/"
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
});
