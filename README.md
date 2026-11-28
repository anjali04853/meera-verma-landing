<div align="center">

# 🎯 Meera Verma — Landing Page

**A high-fidelity, mobile-responsive marketing landing page built with modern React.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white&style=flat-square)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white&style=flat-square)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white&style=flat-square)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Live Demo](#) · [Report a Bug](https://github.com/anjali04853/meera-verma-landing/issues) · [SkillNexa Submission](https://skillnexahub.com/submit-work/3mdSWBd2ALMmLrZLUgN5L342HyH2_TlSMB6eI9miuLSBB4WIr)

</div>

---

## 📸 Preview

| Mobile | Tablet | Desktop |
|:---:|:---:|:---:|
| ![Mobile view](https://placehold.co/180x320/4f46e5/ffffff?text=Mobile) | ![Tablet view](https://placehold.co/260x320/4338ca/ffffff?text=Tablet) | ![Desktop view](https://placehold.co/400x240/1e1b4b/ffffff?text=Desktop) |

> Replace the placeholder images above with real screenshots once deployed.

---

## ✨ Sections

| # | Section | Description |
|---|---|---|
| 1 | **Header** | Sticky navigation with logo, nav links, and responsive hamburger menu |
| 2 | **Hero** | Gradient hero with headline, sub-copy, dual CTAs, and SVG wave divider |
| 3 | **Features** | 6-card responsive grid highlighting platform benefits |
| 4 | **How It Works** | 4-step numbered process with visual connector decoration |
| 5 | **Testimonials** | 3-card social proof grid with star ratings |
| 6 | **Call To Action** | Registration section with an inline sign-up form |
| 7 | **Footer** | Multi-column footer with quick links, legal links, and copyright |

---

## 🛠 Tech Stack

| Tool | Version | Role |
|---|---|---|
| [React](https://react.dev/) | 19 | UI framework |
| [Vite](https://vitejs.dev/) | 8 | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Utility-first styling |
| [@tailwindcss/vite](https://tailwindcss.com/docs/installation/using-vite) | 4 | Tailwind v4 Vite plugin |

---

## 📁 Project Structure

```
meera-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Sticky nav + mobile hamburger
│   │   ├── Hero.jsx            # Above-the-fold hero section
│   │   ├── Features.jsx        # 6-card benefits grid
│   │   ├── HowItWorks.jsx      # 4-step numbered process
│   │   ├── Testimonials.jsx    # Learner quote cards
│   │   ├── CallToAction.jsx    # Registration CTA + form
│   │   └── Footer.jsx          # Site footer
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # React DOM entry point
│   └── index.css               # Tailwind v4 CSS config + globals
├── index.html                  # HTML shell (meta, fonts)
├── vite.config.js              # Vite + Tailwind plugin config
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18 — [Download](https://nodejs.org/)
- **npm** ≥ 9

### 1. Clone the repo

```bash
git clone https://github.com/anjali04853/meera-verma-landing.git
cd meera-verma-landing
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The page hot-reloads on save.

### 4. Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

---

## ☁️ Deployment

### ▲ Vercel *(Recommended)*

```bash
npm i -g vercel
vercel --prod
```

Or connect your GitHub repo at [vercel.com/new](https://vercel.com/new) — Vite is auto-detected.

### Netlify

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |

Connect at [app.netlify.com/start](https://app.netlify.com/start) and import the repo.

---

## 🎨 Design Principles

- **📱 Mobile-first** — Base styles target small screens; `sm:` / `md:` / `lg:` override upward. No fixed-width containers.
- **🏷️ Semantic HTML5** — `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`, `<ol>`, `<blockquote>` used for every landmark. Zero generic `<div>` page-level wrappers.
- **♻️ DRY components** — Repeating UI (cards, steps, links) is driven by a single data array rendered with a reusable sub-component.
- **🎨 No inline styles** — All styling via Tailwind utility classes; no `style={{}}` props anywhere.
- **♿ Accessible** — Skip-to-content link, `aria-label` / `aria-labelledby` / `aria-expanded`, proper heading hierarchy, keyboard-focusable interactives.
- **✅ W3C HTML5 compliant** — `lang` attribute on `<html>`, valid structure, correct heading levels.

---

## 🔮 Integration Notes

> These are `TODO` markers left intentionally for the next developer:

- **Registration form** — `CallToAction.jsx` has a stub `<form>`. Replace with your backend or service (Formspree, Firebase, REST API).
- **Hero illustration** — Emoji placeholder in `Hero.jsx`. Swap with the final design asset.
- **Favicon** — Replace `public/favicon.svg` with the Meera Verma brand icon.

---

## ✅ Acceptance Criteria

- [x] Semantic HTML5 tags — `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>` etc.
- [x] No inline styles — 100% Tailwind utility classes
- [x] Functional React components following DRY principles
- [x] Mobile-first fluid responsive breakpoints (no fixed widths)
- [x] W3C-compliant HTML structure
- [x] Component-based architecture (Header · Hero · Features · Footer + extras)
- [x] Vite + React + Tailwind CSS v4 stack
- [x] README with setup and deployment instructions

---

## 📋 Submission Details

| Field | Value |
|---|---|
| **SkillNexa Job ID** | `TlSMB6eI9miuLSBB4WIr` |
| **Assignment Ref** | `3mdSWBd2ALMmLrZLUgN5L342HyH2_TlSMB6eI9miuLSBB4WIr` |
| **Client** | Meera Verma |
| **Budget** | ₹987 |
| **Assigned** | 28 Nov 2026 |
| **Deadline** | 29 Nov 2026 |

---

<div align="center">

Made with ❤️ for **Meera Verma** via [SkillNexa](https://skillnexahub.com)

</div>
