# Shakthisurya S — Portfolio

A futuristic, dark-mode, neon cyan/blue personal portfolio built with
**React + Vite + Tailwind CSS + Framer Motion + lottie-react**.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Structure

```
src/
  App.jsx                    # page shell (Hero → Stack → Projects → Contact)
  components/
    Background.jsx           # fixed grid + aurora orbs + particles + cursor spotlight
    Navbar.jsx               # glass navbar with neon scroll-progress bar
    Hero.jsx                 # full-screen hero  🎬 FABLE DROP-IN ①
    TechStack.jsx            # stagger-fade category grid + skill marquee
    Projects.jsx             # featured Sentinel card + grid  🎬 FABLE DROP-IN ②
    ProjectCard.jsx          # scroll-triggered card with 3D cursor tilt
    Contact.jsx              # contact CTA + socials + footer
    LottieBlock.jsx          # universal Lottie slot (animated placeholder until JSON lands)
    SectionHeading.jsx       # eyebrow + title + neon underline sweep
  assets/lottie/             # 📂 drop your Fable JSON exports here (see its README)
```

## Customization checklist

- [ ] Drop Fable Lottie JSON files into `src/assets/lottie/` and wire the
      imports (search the codebase for `FABLE DROP-IN`).
- [ ] Update LinkedIn/GitHub URLs in `src/components/Contact.jsx`
      (search for `your-handle`).
- [ ] Tweak neon palette / fonts in `tailwind.config.js` (`neon.*`, `ink.*`).
