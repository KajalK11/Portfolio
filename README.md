# Kajal Katiyar — Personal Portfolio

A premium, dark-themed developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and React Icons.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Customize Before Deploying

1. **Resume PDF** — Your resume is served from `public/assets/resume/Kajal_Katiyar_Resume.pdf`. To update it, replace that file (or copy a new `.docx` and convert to PDF). Auto-generation only runs if the PDF is missing or very small.
2. **Contact form (EmailJS)** — Follow [EMAILJS_SETUP.md](./EMAILJS_SETUP.md), copy `.env.example` to `.env`, and add your keys so form submissions reach your inbox.
3. **Profile photo** — Replace the initials avatar in `src/components/ui/ProfileAvatar.jsx` with your photo in `public/`.
4. **Project links** — Update `github` and `demo` URLs in `src/data/portfolioData.js` when you add repositories.

## Project Structure

```
src/
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Hero, About, Skills, Projects, Experience, Achievements, Contact
│   └── ui/           # Reusable UI (GlassCard, Button, backgrounds, etc.)
├── data/
│   └── portfolioData.js   # All resume content
├── hooks/
│   └── useScrollSpy.js
├── App.jsx
├── main.jsx
└── index.css
```

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS 4
- Framer Motion
- React Icons
