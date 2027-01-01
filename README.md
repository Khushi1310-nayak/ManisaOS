<div align="center">

<img src="./public/assets/manisa-mark.svg" alt="Manisa Nayak M mark" width="72" height="72" />

# ManisaOS

### Editorial Portfolio · Full-Stack & AI Product Builder

*An editorial personal portfolio for Manisa Nayak — built to present three flagship products, real experience, and selected credentials with restraint, typography, and craft.*

<br/>

<br/>

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Radix-black?style=for-the-badge&logo=shadcnui)](https://ui.shadcn.com/)
[![React Bits](https://img.shields.io/badge/React_Bits-Motion-7C3AED?style=for-the-badge)](https://reactbits.dev/)
[![EmailJS](https://img.shields.io/badge/EmailJS-Contact-green?style=for-the-badge&logo=emailjs)](https://www.emailjs.com/)
[![Status](https://img.shields.io/badge/Project-Live_&_Verified-success?style=for-the-badge)](https://manisaos.is-a.dev/)

</div>

---

## Overview

Most developer portfolios try to impress with volume: animated 3D scenes, live telemetry widgets, dozens of half-documented cards, and glowing dashboards. ManisaOS takes the opposite approach — a short, magazine-grade editorial site where every section earns its place.

The palette is **Paper · Ink · Oxblood · Brass** (`#F5F0E6`, `#161411`, `#7A2330`, `#B08D57`), set in **Instrument Serif** and **Geist**. Three flagship products — **ContriTrack**, **STYLA**, and **PulseMark** — are documented from problem statement through architecture, with dedicated full-width case study pages instead of cramped modals.

---

## Core Features

| Feature | What it does |
| --- | --- |
| **Editorial brand system** | Paper/ink/oxblood/brass tokens, hairline rules, drop caps, controlled measure (`ch`), static paper grain |
| **SplitText opening hero** | Staggered name reveal, editorial positioning, founder note, and direct work and résumé links |
| **Editorial index sections** | About focused on three product domains, applied AI, open-source stewardship, and product ownership; skills taxonomy; and a merged Journey (experience + leadership + credentials) |
| **Three flagship case studies** | ContriTrack, STYLA, and PulseMark with real README-derived details, exact project thumbnails, live app + repository links |
| **Dedicated case study routes** | `/work/contritrack`, `/work/styla`, `/work/pulsemark` — full-width pages with architecture, engineering challenges and resolutions, constraints, and next-case navigation |
| **Six selected certifications** | HackerRank, Kaggle × Google, McKinsey.org, Microsoft SQL AI Developer Associate, Oracle Agentic AI Foundations, Google for Startups |
| **EmailJS contact form** | Four-field form (`user_name`, `user_email`, `subject`, `message`) with loading, success, and direct-email fallback states |
| **Soft glass & glow interactions** | Translucent paper glass, oxblood border glow, light sheen sweep, spotlight hover, subtle click ripple |
| **Motion & sound** | GSAP / React Bits scroll reveals, magnetic-free stationary CTAs, scroll progress hairline, soft synthesized click tick (with footer mute toggle) |
| **Responsive navigation** | Fixed transparent-to-paper header with shadcn Sheet drawer on mobile |

---

## System Architecture

```mermaid
graph TD
    Browser["Client Browser (Next.js 16 App Router)"]

    subgraph Pages ["App Router Pages"]
        Home["Home (/)<br/>Hero · About · Work · Skills · Journey · Contact"]
        CaseStudies["Case Studies (/work/[slug])<br/>Static params: contritrack · styla · pulsemark"]
    end

    subgraph UILayer ["Component & Design Layer"]
        Shadcn["shadcn/ui (Radix Nova)<br/>Button · Sheet · Input · Textarea · Label"]
        ReactBits["React Bits (GSAP)<br/>SplitText · FadeContent · AnimatedContent · SpotlightCard · GlareHover · ShinyText · Noise"]
        Motion["Custom Editorial Motion<br/>ClickFeedback · ScrollProgress"]
    end

    subgraph Content ["Static Content & Assets"]
        Data["src/data/content.ts<br/>Identity · Projects · Experience · Certifications"]
        Public["public/<br/>Hero preview · M brand mark · 3 project thumbnails · certificates"]
    end

    subgraph External ["External Services"]
        EmailJS["EmailJS<br/>Contact form delivery"]
        Vercel["Vercel<br/>Build & deployment"]
    end

    Browser --> Home
    Browser --> CaseStudies
    Home --> Shadcn
    Home --> ReactBits
    CaseStudies --> Shadcn
    CaseStudies --> ReactBits
    Pages --> Motion
    Pages --> Data
    Pages --> Public
    Home -- "Form submit" --> EmailJS
    Vercel -- "Serves" --> Browser
```

---

## Tech Stack

| Category | Technology |
| --- | --- |
| **Framework** | Next.js 16.5 (App Router, Server Components, Static Generation) |
| **Language** | TypeScript (Strict Mode) |
| **Styling & UI** | Tailwind CSS 4, shadcn/ui (Radix Nova), CSS design tokens |
| **Typography** | Instrument Serif (display) + Geist (body / UI) via `next/font/google` |
| **Animation** | React Bits (GSAP 3, `@gsap/react`), custom Web Audio click feedback |
| **Icons** | Lucide React + inline brand SVGs |
| **Forms** | EmailJS (`@emailjs/browser`) |
| **Deployment** | Vercel · `manisaos.is-a.dev` |

---

## Routes & Pages

| Route | Type | Description |
| :--- | :---: | :--- |
| `/` | Static | Editorial homepage: hero, about, three flagship projects, skills, journey (experience + leadership + six certifications), contact |
| `/work/contritrack` | Static | Case study — AI-powered academic collaboration & contribution analytics |
| `/work/styla` | Static | Case study — multi-agent fashion intelligence system |
| `/work/pulsemark` | Static | Case study — event-driven temporal change engine for Indian equities |
| `/_not-found` | Static | Branded 404 page |

---

## Design System

| Token / Primitive | Value / Purpose |
| --- | --- |
| `--paper` | `#F5F0E6` — warm editorial ground |
| `--paper-deep` | `#EBE3D3` — secondary surface |
| `--ink` | `#161411` — primary type |
| `--oxblood` | `#7A2330` — brand signature, CTAs, kicker, hairline accents |
| `--brass` | `#B08D57` — index numbers, rules, quiet details |
| `--rule` | `rgba(22, 20, 17, 0.16)` — hairline dividers |
| `.editorial-glass` | Translucent paper glass with backdrop blur and inset highlight |
| `.editorial-glow` | Oxblood border glow on hover (no position shift) |
| `.editorial-sheen` | Light sweep across buttons on hover |
| `.editorial-display` | Instrument Serif display type with tight tracking |
| `.editorial-dropcap` | Oxblood drop cap for the opening paragraph |

Content lives in a single typed module: `src/data/content.ts` — identity, drives, skills, flagship projects, experience, open-source leadership, certifications, and EmailJS configuration.

---

## Screenshots

Captured from the live site at [manisaos.is-a.dev](https://manisaos.is-a.dev/). Click any screenshot to open that page.

| Homepage | Case study pages |
| :---: | :---: |
| **01 · Editorial hero**<br/>[![Editorial hero](./public/screenshots/home-hero.png)](https://manisaos.is-a.dev/)<br/><sub>[Open home ↗](https://manisaos.is-a.dev/)</sub> | **01 · ContriTrack**<br/>[![ContriTrack case study](./public/screenshots/contritrack.png)](https://manisaos.is-a.dev/work/contritrack)<br/><sub>[Read case study ↗](https://manisaos.is-a.dev/work/contritrack)</sub> |
| **02 · Selected work**<br/>[![Selected work](./public/screenshots/home-work.png)](https://manisaos.is-a.dev/#work)<br/><sub>[Explore work ↗](https://manisaos.is-a.dev/#work)</sub> | **02 · STYLA**<br/>[![STYLA case study](./public/screenshots/styla.png)](https://manisaos.is-a.dev/work/styla)<br/><sub>[Read case study ↗](https://manisaos.is-a.dev/work/styla)</sub> |
| **03 · Journey & credentials**<br/>[![Journey and credentials](./public/screenshots/home-journey.png)](https://manisaos.is-a.dev/#journey)<br/><sub>[View journey ↗](https://manisaos.is-a.dev/#journey)</sub> | **03 · PulseMark**<br/>[![PulseMark case study](./public/screenshots/pulsemark.png)](https://manisaos.is-a.dev/work/pulsemark)<br/><sub>[Read case study ↗](https://manisaos.is-a.dev/work/pulsemark)</sub> |
| **04 · Contact**<br/>[![Contact](./public/screenshots/home-contact.png)](https://manisaos.is-a.dev/#contact)<br/><sub>[Get in touch ↗](https://manisaos.is-a.dev/#contact)</sub> | **04 · SkillVerse**<br/>[![SkillVerse maintainer case study](./public/screenshots/skillverse.png)](https://manisaos.is-a.dev/case-studies/skillverse)<br/><sub>[Read case study ↗](https://manisaos.is-a.dev/case-studies/skillverse)</sub> |

---

## Getting Started

### 1. Clone

```bash
git clone https://github.com/Khushi1310-nayak/ManisaOS.git
cd ManisaOS
```

### 2. Install

```bash
npm install
```

### 3. Environment

No environment variables are required. Contact form delivery uses the public EmailJS service, template, and key configured in `src/data/content.ts`:

```ts
export const emailjs = {
  serviceId: "service_zx3woab",
  templateId: "template_99b8pxu",
  publicKey: "F2QOgnDZ3MLTP5-7N",
};
```

### 4. Run

```bash
npm run dev       # development server
npm run build     # production build
npm run lint      # eslint
```

Open [http://localhost:3000](http://localhost:3000).

---

## Roadmap

- Long-form writing / engineering notes alongside the case studies
- Optional dark editorial reading mode
- Expanded visual gallery per flagship project
- Case-study metrics and post-launch updates as products grow

## Explore

- **Live portfolio:** https://manisaos.is-a.dev
- **ContriTrack:** https://www.contritrack.app · [Repository](https://github.com/Khushi1310-nayak/ContriTrack)
- **STYLA:** https://styla-eta.vercel.app · [Repository](https://github.com/Khushi1310-nayak/STYLA)
- **PulseMark:** https://pulse-mark-web.vercel.app · [Repository](https://github.com/Khushi1310-nayak/PulseMark)
- **Résumé:** [View on Google Drive](https://drive.google.com/file/d/1_JkLc8eKLlHoRjEFT-WGsPMXlQ97QvOy/view?usp=drive_link)

---

## License

MIT License.

---

## Author

**Manisa Nayak** — Student · Full-Stack Developer · AI Product Builder

| Platform | Link |
| --- | --- |
| GitHub | [@Khushi1310-nayak](https://github.com/Khushi1310-nayak) |
| LinkedIn | [Manisa Nayak](https://www.linkedin.com/in/manisa-nayak-185bb5378/) |
| Email | [khushinayak127@gmail.com](mailto:khushinayak127@gmail.com) |

---

<div align="center">

If you found ManisaOS interesting or useful, please consider giving it a **Star** on GitHub.

</div>
