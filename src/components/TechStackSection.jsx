import React from 'react';
import { TECH_STACK_CATEGORIES } from '../data/portfolioData';
import { TechIcon } from './TechIcons';

export default function TechStackSection() {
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

        <div className="tech-categories-grid">
          {TECH_STACK_CATEGORIES.map((category) => (
            <div key={category.id} className="tech-category-box">
              <div className="tech-category-head">
                <span
                  className="tech-cat-dot"
                  style={{ backgroundColor: category.accent }}
                  aria-hidden="true"
                />
                <h3 className="tech-category-title">{category.title}</h3>
              </div>

              <div className="tech-pills-wrap">
                {category.items.map((tech) => (
                  <span
                    key={tech.name}
                    className="tech-pill"
                    style={{ '--pill-bg': tech.bg }}
                  >
                    <TechIcon name={tech.icon} size={15} />
                    <span>{tech.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
