import React from 'react';
import { SKILLS } from '../data/portfolioData';
import { TechIcon } from './TechIcons';

export default function SkillsSection() {
  return (
    <section id="skills" className="reveal-section">
      <div className="bento-card skills-wrapper-card">
        <div className="section-header-row">
          <span className="section-badge">03. Skills</span>
          <span className="skills-subtitle">Always Learning...</span>
        </div>

        <div className="skills-list">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="skill-pill-card">
              <span className="skill-pill-icon">
                <TechIcon name={skill.icon} size={20} />
              </span>
              <span className="skill-pill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
