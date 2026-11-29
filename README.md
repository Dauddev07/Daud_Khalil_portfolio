<div align="center">

# Daud Khalil — Portfolio

**AI/ML Engineer · Full-Stack Developer**

A single-page personal portfolio built with React, Vite, Tailwind CSS and Framer Motion.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)](https://motion.dev)

<a href="https://github.com/Dauddev07">GitHub</a> ·
<a href="https://www.linkedin.com/in/daud-khalil-558913308/">LinkedIn</a> ·
<a href="mailto:daudkhalil101@gmail.com">Email</a>

<img src="docs/preview.jpg" alt="Portfolio homepage — dark theme with amber gold accents" width="100%">

</div>

---

## Overview

A portfolio site that presents my work as an AI/ML engineer and full-stack developer:
LangChain agents and RAG pipelines on the AI side, FastAPI and Nest.js services on the
backend, React and Next.js on the frontend.

The site is fully static. There is no backend, no database and no API keys — it builds to
plain HTML, CSS and JavaScript and deploys anywhere that serves files.

**Sections:** Hero · About · Skills · Experience · Selected Work · Education · Contact

## Features

- **Content-driven** — every project, skill, link and paragraph lives in a single file
  ([`src/data/content.js`](src/data/content.js)). Adding a project means appending an
  object to an array; no component code changes.
- **Scroll-triggered animations** — sections fade and slide into view through a shared
  `Reveal` wrapper, and replay each time they re-enter the viewport.
- **Animated hero** — role text types and deletes on a loop, with a continuous tech-stack
  marquee along the bottom.
- **Animated counters** — stats count up from zero when scrolled into view.
- **Responsive down to 320px** — no horizontal overflow at any width.
- **Accessible by default** — see [Accessibility](#accessibility) below.
- **Design tokens** — colours, fonts and keyframes are defined once in
  [`tailwind.config.js`](tailwind.config.js); changing the accent colour restyles the
  entire site.

## Tech Stack

| Area | Technology | Role |
| --- | --- | --- |
| UI | React 18 | Components, hooks, local state |
| Build | Vite 5 | Dev server with HMR, production bundle |
| Styling | Tailwind CSS 3 | Utility-first styling, design tokens |
| Animation | Framer Motion 11 | Scroll reveals, layout transitions, gestures |
| Icons | Lucide React | SVG icon set |
| Fonts | Playfair Display · Inter · JetBrains Mono | Display serif, body sans, monospace |
| Tooling | PostCSS · Autoprefixer | Tailwind compilation, vendor prefixes |

## Getting Started

### Prerequisites

- **Node.js 18+** and npm

### Installation

```bash
git clone https://github.com/Dauddev07/Daud_Khalil_portfolio.git
cd Daud_Khalil_portfolio
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot module replacement.

> **Note:** edits to `tailwind.config.js` are not picked up by HMR. Restart the dev server
> after changing colours, fonts or keyframes.

### Production build

```bash
npm run build    # outputs to dist/
npm run preview  # serves the built bundle locally
```

## Project Structure

```
.
├── index.html              # HTML shell, meta tags, font links
├── tailwind.config.js      # design tokens: colours, fonts, keyframes
├── postcss.config.js       # runs Tailwind + Autoprefixer
├── vite.config.js          # Vite + React plugin
├── public/                 # served as-is, never processed
│   ├── Daud_Khalil_Resume.pdf
│   └── favicon.svg
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # section order
    ├── index.css           # Tailwind directives, base styles, .card/.chip
    ├── assets/             # images imported by components
    ├── data/
    │   └── content.js      # ← all site content lives here
    └── components/
        ├── Nav.jsx  Hero.jsx  About.jsx  Skills.jsx
        ├── Experience.jsx  Projects.jsx  ProjectVisual.jsx
        ├── Education.jsx  Contact.jsx  Footer.jsx
        └── Reveal.jsx  SectionHeading.jsx  Background.jsx  ScrollProgress.jsx
```

## Customising

| To change | Edit |
| --- | --- |
| Any text, project, skill or link | `src/data/content.js` |
| Profile photo | `src/assets/daud.jpg` (keep the filename) |
| Resume PDF | `public/Daud_Khalil_Resume.pdf` (keep the filename) |
| Accent colour, fonts, animations | `tailwind.config.js` |
| Section order | `src/App.jsx` |
| Layout of one section | that file in `src/components/` |
| SEO title and link previews | `index.html` |

**Adding a project:** append an object to the `projects` array in `content.js`. Set
`featured: true` for the large alternating layout, or leave it off for the compact grid.

## Deployment

### Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new)
2. Vercel auto-detects Vite — the defaults are correct:

   | Setting | Value |
   | --- | --- |
   | Framework Preset | Vite |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |

3. Deploy. No environment variables are required.

### Netlify

Build command `npm run build`, publish directory `dist`.

Any static host works — the build output is plain files.

## Accessibility

Verified in-browser rather than assumed:

- **Contrast** — all body and UI text clears a 7:1 ratio against the background,
  above the WCAG AA requirement of 4.5:1.
- **Tap targets** — every interactive element meets the 44×44px minimum.
- **Keyboard navigation** — a visible `:focus-visible` ring on all focusable elements.
- **Reduced motion** — `prefers-reduced-motion` disables every animation and transition.
- **Semantics** — `aria-label` on all icon-only controls, alt text on images.
- **No horizontal scroll** at 320px, 375px, 768px or above.

## Contact

**Daud Khalil** — Bahawalpur, Pakistan

- Email — [daudkhalil101@gmail.com](mailto:daudkhalil101@gmail.com)
- LinkedIn — [linkedin.com/in/daud-khalil-558913308](https://www.linkedin.com/in/daud-khalil-558913308/)
- GitHub — [github.com/Dauddev07](https://github.com/Dauddev07)

Open to AI/ML and full-stack roles, internships and freelance work.

## License

Released under the [MIT License](LICENSE). The code is free to reuse; the personal
content, profile photo and resume are not.
