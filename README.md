# Meera Verma – React Landing Page

> **SkillNexa Job** `TlSMB6eI9miuLSBB4WIr` · Assignment `3mdSWBd2ALMmLrZLUgN5L342HyH2_TlSMB6eI9miuLSBB4WIr`

A high-fidelity, mobile-responsive single-page React application built with **Vite + React + Tailwind CSS**, replacing the legacy marketing landing page for Meera Verma.

---

## ✨ Features

| Section | Description |
|---|---|
| **Header** | Sticky navigation with logo, nav links, and responsive hamburger menu |
| **Hero** | Full-bleed gradient hero with headline, sub-copy, dual CTAs, and SVG wave divider |
| **Features** | 6-card responsive grid highlighting platform benefits |
| **How It Works** | 4-step numbered process with connector-line decoration |
| **Testimonials** | 3-card social proof grid with star ratings |
| **Call To Action** | Registration section with an inline sign-up form |
| **Footer** | Multi-column footer with quick links, legal links, and copyright |

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [Vite](https://vitejs.dev/) | ^6.x | Build tool & dev server |
| [React](https://reactjs.org/) | ^19.x | UI framework |
| [Tailwind CSS](https://tailwindcss.com/) | ^4.x | Utility-first styling |
| [PostCSS](https://postcss.org/) | ^8.x | CSS processing |
| [Autoprefixer](https://github.com/postcss/autoprefixer) | ^10.x | CSS vendor prefixes |

---

## 📁 Project Structure

```
meera-landing/
├── public/                   # Static assets
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Sticky navigation bar
│   │   ├── Hero.jsx          # Hero / above-the-fold section
│   │   ├── Features.jsx      # Feature cards grid
│   │   ├── HowItWorks.jsx    # Numbered steps section
│   │   ├── Testimonials.jsx  # Learner quote cards
│   │   ├── CallToAction.jsx  # Registration CTA + form
│   │   └── Footer.jsx        # Site footer
│   ├── App.jsx               # Root component – composes all sections
│   ├── main.jsx              # React DOM entry point
│   └── index.css             # Tailwind directives + global resets
├── index.html                # HTML shell with meta tags & Inter font
├── tailwind.config.js        # Tailwind content paths & brand colours
├── postcss.config.js         # PostCSS config (auto-generated)
├── vite.config.js            # Vite config
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18 and **npm** ≥ 9

### Installation

```bash
# Clone the repository (replace <repo-url> with the actual URL)
git clone <repo-url>
cd meera-landing

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Vite starts a local dev server at `http://localhost:5173` with HMR (Hot Module Replacement).

### Production Build

```bash
npm run build        # Outputs to dist/
npm run preview      # Preview the production build locally
```

---

## ☁️ Deployment

### Vercel (Recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Vercel auto-detects Vite; click **Deploy**.
4. The deployment URL is your live preview link.

### Netlify

1. Push to GitHub.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**.
3. Build command: `npm run build`; Publish directory: `dist`.
4. Click **Deploy**.

---

## 📐 Design Decisions

- **Mobile-first** – All Tailwind classes use a base (mobile) style with `sm:`, `md:`, `lg:` overrides for wider breakpoints. No fixed-width containers.
- **Semantic HTML5** – `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`, `<ol>`, `<blockquote>`, `<figure>` etc. used throughout. Zero generic `<div>` wrappers for page landmarks.
- **DRY components** – Repeating elements (feature cards, testimonial cards, nav links, steps) are driven from a single data array and rendered with a reusable sub-component.
- **No inline styles** – All styling is via Tailwind utility classes. No `style={{}}` props.
- **Accessible** – Skip-to-content link, `aria-label`/`aria-labelledby`, `aria-expanded`, `role` attributes, and keyboard-focusable interactive elements.
- **W3C HTML5 compliant** – Validated structure, `lang` attribute on `<html>`, proper heading hierarchy.

---

## 🔮 Future Integration Notes

- The `<CallToAction>` component contains a stub `<form>` with a `TODO` comment. Replace it with your backend/form-service integration (e.g., Formspree, Firebase, REST API).
- The Hero illustration area uses an emoji placeholder; replace with the design asset from the client brief.
- Favicon is the default Vite SVG; replace `public/vite.svg` with the Meera Verma brand icon.

---

## ✅ Acceptance Criteria Checklist

- [x] Semantic HTML5 tags used (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, etc.)
- [x] No inline styles – all CSS via Tailwind utilities
- [x] Functional React components following DRY principles
- [x] Mobile-first responsive breakpoints (fluid, not fixed-width)
- [x] W3C-compliant HTML structure
- [x] Component-based architecture (Header, Hero, Features, Footer + extras)
- [x] Vite + React + Tailwind CSS stack
- [x] README with setup and deployment instructions

---

*Built for SkillNexa · Client: Meera Verma · Deadline: 29 Nov 2026*
