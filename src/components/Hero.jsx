import React from 'react';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero({ onOpenContact }) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero-section reveal-section">
      <div className="bento-card hero-card">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PERSONAL_INFO.status}</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line hero-greeting">
              {PERSONAL_INFO.heroHeadingLine1}
            </span>
            <span className="hero-title-line hero-name-highlight">
              {PERSONAL_INFO.heroHeadingLine2}
            </span>
          </h1>

          <p className="hero-subtitle">{PERSONAL_INFO.heroSubtitle}</p>

          <div className="hero-cta-row">
            <button type="button" className="btn btn-primary" onClick={scrollToProjects}>
              <span>View My Projects</span>
              <ArrowRight size={17} strokeWidth={2.3} />
            </button>

            <button type="button" className="btn btn-secondary" onClick={onOpenContact}>
              <Mail size={17} strokeWidth={2.1} />
              <span>Contact Me</span>
            </button>
          </div>

          <div className="hero-editorial-tags" aria-label="Focus areas">
            <span>Full-Stack Web</span>
            <span className="hero-tag-dot" aria-hidden="true" />
            <span>Real-Time AI</span>
            <span className="hero-tag-dot" aria-hidden="true" />
            <span>UI Systems</span>
          </div>
        </div>

        <div className="hero-visual">
          <span className="geo-star geo-star-top" aria-hidden="true">
            ✦
          </span>

          <div className="portrait-stage">
            <div className="geo-circle-orange" aria-hidden="true" />
            <div className="geo-pill-yellow" aria-hidden="true" />

            <div className="floating-role-card" aria-label="Roles: Developer, Designer, Dreamer">
              <div className="floating-role-row">
                <Sparkles size={14} strokeWidth={2.2} className="floating-sparkle" />
                <span>Developer</span>
              </div>
              <div className="floating-role-line">Designer</div>
              <div className="floating-role-line">Dreamer</div>
            </div>

            <div className="portrait-frame">
              <img
                src="/images/hero-portrait.jpg"
                alt="Monochrome anime-inspired editorial portrait of Sibsankar Maity"
                className="portrait-img"
                loading="eager"
              />
            </div>

            <span className="geo-star geo-star-bottom" aria-hidden="true">
              ✦
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
