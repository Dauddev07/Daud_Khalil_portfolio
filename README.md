<div align="center">

# Daud Khalil — Portfolio

**Associate Software Engineer · Full-Stack & AI Engineer**

A single-page, award-style portfolio built with React, Vite, GSAP and Lenis.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white)](https://gsap.com)

<a href="https://daudkhalil.vercel.app">Live site</a> ·
<a href="https://github.com/Dauddev07">GitHub</a> ·
<a href="https://www.linkedin.com/in/daud-khalil-558913308/">LinkedIn</a> ·
<a href="mailto:daudkhalil101@gmail.com">Email</a>

<img src="docs/preview.jpg" alt="Portfolio hero — Daud Khalil in large serif type around an oval portrait, warm black with gold accents" width="100%">

</div>

---

## Overview

A portfolio for my work as a full-stack and AI engineer: React and Next.js on the
frontend, Nest.js and FastAPI on the backend, LangChain agents and RAG pipelines on the AI side.

The site is fully static. There is no backend, no database and no API keys. It builds to
plain HTML, CSS and JavaScript and deploys anywhere that serves files.

**Sections:** Hero · About · Experience · Selected Work · Skills & Education · Contact

## Features

- **Preloader** with a 0–100 counter and cycling words, then a curtain reveal of the hero.
- **Kinetic hero** where the name slides in letter by letter around an oval portrait; on
  scroll the hero pins, the words part and the portrait grows.
- **Smooth scrolling** (Lenis) synced with GSAP ScrollTrigger.
- **Velocity marquee** that speeds up and reverses with scroll direction.
- **Word-by-word about text** that lights up as you scroll, with counting stats.
- **Horizontal project gallery**: vertical scroll drives six pinned project panels sideways,
  each with its own illustration and a progress bar. Stacks vertically on phones.
- **Custom cursor** that grows and labels links ("Open", "Code", "Copy"), desktop only.
- **Full-screen menu**, film-grain overlay and a live Pakistan clock in the footer.
- **Content-driven**: every project, skill, link and paragraph lives in
  [`src/data/content.js`](src/data/content.js).

## Tech Stack

| Area | Technology | Role |
| --- | --- | --- |
| UI | React 18 | Components and local state |
| Build | Vite 5 | Dev server with HMR, production bundle |
| Animation | GSAP 3 + ScrollTrigger | Preloader, pins, scroll-linked and reveal animations |
| Scrolling | Lenis | Smooth scroll |
| Styling | Plain CSS | Design tokens and section styles in `src/styles.css` |
| Fonts | Playfair Display · Anton · Inter Tight · JetBrains Mono | Display serif, big type, body, labels |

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

### Production build

```bash
npm run build    # outputs to dist/
npm run preview  # serves the built bundle locally
```

## Project Structure

```
.
├── index.html              # HTML shell, meta tags, font links
├── vite.config.js          # Vite + React plugin
├── public/                 # served as-is, never processed
│   ├── Daud_Khalil_Resume.pdf
│   └── favicon.svg
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # section order, starts the animations
    ├── animations.js       # all GSAP / Lenis / cursor logic
    ├── styles.css          # tokens and styles for every section
    ├── assets/             # images imported by components
    ├── data/
    │   └── content.js      # all site content lives here
    └── components/
        ├── Chrome.jsx      # preloader, grain, cursor, nav, overlay menu
        ├── Hero.jsx        # hero + marquee
        ├── Sections.jsx    # about, experience, skills & education
        ├── Work.jsx        # horizontal project gallery and illustrations
        ├── Contact.jsx     # contact cards and footer
        └── Split.jsx       # letter / word splitting helpers
```

## Customising

| To change | Edit |
| --- | --- |
| Any text, project, skill or link | `src/data/content.js` |
| Profile photo | `src/assets/daud.jpg` (keep the filename) |
| Resume PDF | `public/Daud_Khalil_Resume.pdf` (keep the filename) |
| Colours and fonts | the `:root` tokens at the top of `src/styles.css` |
| Animation timing | `src/animations.js` |
| Section order | `src/App.jsx` |
| SEO title and link previews | `index.html` |

**Adding a project:** append an object to the `projects` array in `content.js`. Set
`visual` to one of `chat`, `money`, `order`, `board`, `digit` or `invoice` to choose its illustration.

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

- **Reduced motion**: with `prefers-reduced-motion`, the preloader, smooth scroll and all
  scroll animations are switched off and the page renders static.
- **Keyboard**: visible `:focus-visible` outlines; the menu closes with Escape and its links
  are inert while it is closed.
- **Touch**: the custom cursor only appears on devices with a fine pointer.
- **Semantics**: alt text on images, `aria-label` on the split hero heading.

## Contact

**Daud Khalil** — Bahawalpur, Pakistan

- Email — [daudkhalil101@gmail.com](mailto:daudkhalil101@gmail.com)
- LinkedIn — [linkedin.com/in/daud-khalil-558913308](https://www.linkedin.com/in/daud-khalil-558913308/)
- GitHub — [github.com/Dauddev07](https://github.com/Dauddev07)

Open to full-stack and AI engineering roles, freelance projects and collaborations.

## License

Released under the [MIT License](LICENSE). The code is free to reuse; the personal
content, profile photo and resume are not.
