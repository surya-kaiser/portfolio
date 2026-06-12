# Shakthisurya S — Portfolio

A futuristic, dark-mode, neon cyan/blue personal portfolio built with
**React + Vite + Tailwind CSS + Framer Motion**.

Live: https://surya-kaiser.github.io/portfolio/

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Structure

```
src/
  App.jsx                    # page shell (Hero → Stack → Projects → Beyond → Contact)
  components/
    CameraReveal.jsx         # cinematic scroll "camera": Z-zoom + rise + tilt per section
    Background.jsx           # fixed grid + aurora orbs + particles + cursor spotlight
    Navbar.jsx               # glass navbar with neon scroll-progress bar
    Hero.jsx                 # full-screen hero with animated ML terminal
    TechStack.jsx            # stagger-fade category grid + skill marquee
    Projects.jsx             # featured Sentinel (EKG telemetry) + typography cards
    ProjectCard.jsx          # gradient-accent card with 3D cursor tilt
    Personal.jsx             # "Beyond the Code" bento: powerlifting stats, cricket,
                             #   Diet Coke, explorer radar, entrepreneur vision
    Contact.jsx              # email + phone CTAs, socials, footer
    SectionHeading.jsx       # eyebrow + title + neon underline sweep
scripts/og-card.html         # static card rendered to public/og-image.png (cmd in header)
```

## Deployment

Pushes to `main` auto-deploy to GitHub Pages via
`.github/workflows/deploy.yml` (Vite `base` comes from `VITE_BASE`).

## Customization

- Neon palette / fonts: `tailwind.config.js` (`neon.*`, `ink.*`)
- Powerlifting numbers: `LIFTS` in `src/components/Personal.jsx`
- Project copy: data arrays at the top of `src/components/Projects.jsx`
