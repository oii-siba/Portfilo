import React from 'react';
import { TECH_STACK_CATEGORIES } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import GooeyLinkPreview from './GooeyLinkPreview';

const TECH_URLS = {
  React: 'https://react.dev',
  'Next.js': 'https://nextjs.org',
  JavaScript: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  TypeScript: 'https://www.typescriptlang.org',
  HTML: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  CSS: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  'Tailwind CSS': 'https://tailwindcss.com',
  'Node.js': 'https://nodejs.org',
  Express: 'https://expressjs.com',
  Python: 'https://www.python.org',
  APIs: 'https://developer.mozilla.org/en-US/docs/Web/API',
  Git: 'https://git-scm.com',
  GitHub: 'https://github.com',
  Figma: 'https://www.figma.com',
  'VS Code': 'https://code.visualstudio.com',
  Docker: 'https://www.docker.com',
};

export default function TechStackSection() {
  const allTechs = TECH_STACK_CATEGORIES.flatMap((category) => category.items);

  return (
    <section id="skills" className="reveal-section">
      <div className="bento-card tech-stack-section-card">
        <div className="section-header-row">
          <div className="section-title-cluster">
            <span className="section-badge">Tech Stack</span>
            <p className="section-lead-note">
              Core languages, frameworks, and developer tools I build with.
            </p>
          </div>
          <span className="skills-subtitle">Always Learning...</span>
        </div>

        <div className="tech-minimal-grid">
          {allTechs.map((tech) => {
            const url = TECH_URLS[tech.name] || 'https://github.com/oii-siba';
            return (
              <GooeyLinkPreview
                key={tech.name}
                href={url}
                label={tech.name}
                handle={url.replace(/^https?:\/\//, '')}
                description={`Official ${tech.name} documentation & website`}
                className="tech-minimal-item"
                ariaLabel={`${tech.name} official website`}
              >
                <span className="tech-minimal-icon" aria-hidden="true">
                  <TechIcon name={tech.icon} size={20} />
                </span>
                <span className="tech-minimal-name">{tech.name}</span>
              </GooeyLinkPreview>
            );
          })}
        </div>
      </div>
    </section>
  );
}
