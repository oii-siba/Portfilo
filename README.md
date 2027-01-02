<div align="center">

# Sibsankar Maity — Interactive Developer Portfolio

A Swiss-grid bento portfolio crafted with **React**, **Vite**, and **TypeScript** — featuring an SVG-filtered **Liquid Ink Diffusion** theme transition, a live **Day → Sunset → Night** scroll sky with real-time weather, and dedicated editorial detail pages for projects and certifications.

[![React](https://img.shields.io/badge/React-18.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)

</div>

---

## ✨ Highlights

| Feature | Implementation | Description |
| :--- | :--- | :--- |
| **Liquid Ink Theme Toggle** | `src/lib/inkTransition.ts` | Dual-octave SVG `<feTurbulence>` + `<feDisplacementMap>` fluid ink spread from the exact toggle coordinates with branching tendrils, watercolor halo, and natural paper absorption. |
| **Dynamic Sky & Weather** | `src/components/SkyBackdrop.tsx` | Smoothly morphs from daytime sky to sunset and starry midnight on scroll, synced with live weather & local time via Open-Meteo. |
| **Editorial Detail Pages** | `ProjectDetailView.jsx`, `CertificateDetailView.jsx` | Full-page views with adaptive night-sky contrast, stack logos, high-res certificate galleries, native Web Share API (`navigator.share`), and Previous/Next navigation. |
| **Focus-Blur Hover Previews** | `ProjectsSection.jsx`, `CertificationsSection.jsx` | Hovering any list row keeps it sharp while softly blurring sibling rows and revealing an instant preview card. |
| **Persistent Scroll Pill** | `src/App.jsx` | Fixed bottom-center indicator displaying the active section and a live circular scroll-progress ring across every page. |
| **Interactive Extras** | `GithubHeatmap.tsx`, `MusicPlayer.tsx`, `OnekoCompanion.tsx` | GitHub contribution graph, live/recent Spotify widget, Oneko cat companion, sound feedback toggle, and interactive modals. |

---

## 🛠️ Tech Stack

- **Core:** React 18, TypeScript, Vite 6
- **Styling:** Custom CSS3 design system (`src/styles/index.css`) with Light/Dark themes & Swiss-grid bento cards
- **Graphics & Icons:** Lucide React, custom SVG tech & brand icons, SVG turbulence/displacement filters

---

## 📁 Project Structure

```text
Portfilo/
├── public/
│   ├── certificates/          # High-res certificate images & original PDFs
│   ├── images/                # Project previews, logos & avatars
│   └── resume/                # Resume PDF
├── src/
│   ├── components/            # Modular UI sections & detail views
│   ├── data/portfolioData.js  # Centralized projects, experience & certifications data
│   ├── lib/inkTransition.ts   # Liquid ink diffusion theme transition engine
│   ├── styles/index.css       # Global design tokens, themes & responsive styles
│   └── App.jsx                # Root application state & layout
├── CONTRIBUTING.md
├── LICENSE
└── package.json
```

---

## 🚀 Local Development

```bash
# 1. Clone the repository
git clone https://github.com/oii-siba/Portfilo.git
cd Portfilo

# 2. Install dependencies
npm install

# 3. Start the Vite dev server
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## 🤝 Contributing

Contributions, bug reports, and feature suggestions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">
  Made with care by <a href="https://github.com/oii-siba">Sibsankar Maity</a> · <a href="mailto:maitysibsankar56@gmail.com">maitysibsankar56@gmail.com</a>
</div>
