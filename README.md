# Sibsankar Maity — Portfolio

An interactive, editorial-style developer portfolio built with **React**, **Vite**, and **TypeScript**. Designed with a Swiss-grid bento layout, live sky-to-night scroll transitions, SVG-filtered liquid ink theme switching, and dedicated detail views for projects and certifications.

---

## ✨ Features

- **Liquid Ink Diffusion Theme Transition** (`src/lib/inkTransition.ts`)  
  Custom SVG `<feTurbulence>` + `<feDisplacementMap>` fluid ink spread starting from the exact toggle button coordinates, with branching tendrils, watercolor diffusion halo, and `prefers-reduced-motion` support.
- **Dynamic Sky Backdrop & Live Weather** (`src/components/SkyBackdrop.tsx`)  
  Smoothly transitions from daytime sky → warm sunset → starry midnight as you scroll, paired with live local weather & time via Open-Meteo.
- **Dedicated Project & Certificate Detail Pages** (`ProjectDetailView.jsx`, `CertificateDetailView.jsx`)  
  - Hover previews with focus-blur on non-hovered rows in both Projects (List view) and Certifications.
  - Full-page detail views with adaptive night-sky contrast, stack icons, high-res certificate galleries, native Web Share API (`navigator.share` with clipboard fallback), and Previous/Next navigation.
- **Persistent Scroll-Progress Pill**  
  Fixed bottom-center section indicator with a live circular scroll-progress ring across the home page and detail pages.
- **Interactive Extras**  
  - GitHub contribution heatmap (`GithubHeatmap.tsx`)
  - Live / Recently Played Spotify widget (`MusicPlayer.tsx`)
  - Interactive Oneko companion (`OnekoCompanion.tsx`)
  - Sound feedback toggle, Resume viewer, and Book-a-Call / Contact modals

---

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, JSX, CSS3 (Custom Properties & Grid Bento System)
- **Build Tool:** Vite 6
- **Icons & Graphics:** Lucide React, Custom SVG Brand & Tech Icons, SVG Fluid Filters

---

## 📁 Project Structure

```text
├── public/
│   ├── certificates/        # High-res certificate images & original PDFs
│   ├── images/              # Project previews, logos & avatars
│   └── resume/              # Resume PDF
├── src/
│   ├── components/
│   │   ├── CertificateDetailView.jsx
│   │   ├── CertificationsSection.jsx
│   │   ├── ProjectDetailView.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SkyBackdrop.tsx
│   │   ├── TechStackSection.jsx
│   │   ├── GithubHeatmap.tsx
│   │   ├── MusicPlayer.tsx
│   │   └── OnekoCompanion.tsx
│   ├── data/
│   │   └── portfolioData.js # Personal info, projects, experience & certifications
│   ├── lib/
│   │   └── inkTransition.ts # Liquid ink diffusion SVG filter animation
│   ├── styles/
│   │   └── index.css
│   └── App.jsx
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/oii-siba/<your-repo-name>.git
cd <your-repo-name>

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📬 Connect

- **GitHub:** [@oii-siba](https://github.com/oii-siba)
- **X (Twitter):** [@Siba0798](https://x.com/Siba0798)
- **Email:** maitysibsankar56@gmail.com
