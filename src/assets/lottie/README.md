# Fable / Lottie animations go here

Export each animation from Fable as **Lottie JSON** and save it in this
folder with these exact names (or update the imports if you prefer
different names):

| File                         | Used in                       | Drop-in comment      |
| ---------------------------- | ----------------------------- | -------------------- |
| `hero-neural-network.json`   | `src/components/Hero.jsx`     | FABLE DROP-IN ①      |
| `sentinel-vitals.json`       | `src/components/Projects.jsx` | FABLE DROP-IN ②      |
| `autovision-pipeline.json`   | `src/components/Projects.jsx` | FABLE DROP-IN ②      |
| `carbon-scheduler.json`      | `src/components/Projects.jsx` | FABLE DROP-IN ②      |
| `deepfake-scan.json`         | `src/components/Projects.jsx` | FABLE DROP-IN ②      |

Then, in the corresponding component, uncomment the `import` line and
replace the `null` with the imported animation. Until you do, every slot
renders an animated neural-network placeholder so the site still looks
finished.
