# Daud Khalil — Portfolio

Personal portfolio site. React 18 + Vite + Tailwind CSS + Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve the built bundle locally
```

## Where things live

| What | File |
|---|---|
| All text, projects, skills, links | `src/data/content.js` |
| Your photo | `src/assets/daud.jpg` |
| Your resume PDF (served at `/Daud_Khalil_Resume.pdf`) | `public/Daud_Khalil_Resume.pdf` |
| Colors, fonts, animations | `tailwind.config.js` |
| Global styles + reusable classes (`.card`, `.chip`, …) | `src/index.css` |
| Sections | `src/components/` |

**To add or edit a project**, open `src/data/content.js` and edit the `projects`
array. Set `featured: true` for the large alternating layout; leave it off for
the compact grid below. Nothing else needs touching.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com: **New Project** → import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output dir `dist`.
4. Deploy.

Netlify works the same way (build `npm run build`, publish `dist`).

## Sections

Hero → About → Skills → Experience → Selected Work → Education → Contact
