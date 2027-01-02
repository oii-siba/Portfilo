# Contributing to Sibsankar Maity's Portfolio

Thank you for your interest in contributing to this project! Whether it's fixing a UI bug, improving accessibility, optimizing animations, or refining documentation, your help is always appreciated.

---

## Ways to Contribute

- **Report a Bug:** Open an issue describing the unexpected behavior, steps to reproduce, browser/OS details, and screenshots if helpful.
- **Suggest an Enhancement:** Share ideas for new interactive effects, performance improvements, or layout refinements.
- **Submit a Pull Request:** Fix an open issue or implement an improvement directly.

---

## Getting Started

1. **Fork** the repository on GitHub (`oii-siba/Portfilo`).
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/<your-username>/Portfilo.git
   cd Portfilo
   ```
3. **Create a new branch** for your change:
   ```bash
   git checkout -b feat/your-feature-name
   ```
4. **Install dependencies & run locally:**
   ```bash
   npm install
   npm run dev
   ```
5. **Verify the production build** before committing:
   ```bash
   npm run build
   ```

---

## Code & Style Guidelines

- Keep components modular and single-purpose under `src/components/`.
- Store portfolio content (projects, experience, certifications, tech stack) in `src/data/portfolioData.js`.
- Use existing CSS custom properties in `src/styles/index.css` so both Light and Dark themes (plus `[data-sky-night='true']`) remain consistent.
- Respect `prefers-reduced-motion` for any new animations.
- Write clear, concise commit messages (e.g., `Fix mobile layout in CertificationsSection`).

---

## Pull Request Process

1. Ensure `npm run build` completes with zero errors.
2. Push your branch to your fork and open a Pull Request against `main`.
3. Include a brief summary of what changed and screenshots/recordings for visual updates.

---

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
