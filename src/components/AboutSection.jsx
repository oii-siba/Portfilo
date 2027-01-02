import React from 'react';
import {
  Code2,
  Users,
  Trophy,
  ArrowRight,
  SquareArrowOutUpRight,
  GraduationCap,
  Sparkles,
  Github,
  Linkedin,
  Instagram,
  Facebook,
} from 'lucide-react';
import { PERSONAL_INFO, ABOUT_STATS, PROJECTS } from '../data/portfolioData';
import GooeyLinkPreview from './GooeyLinkPreview';
import XLogo from './XLogo';

function StatIcon({ type }) {
  switch (type) {
    case 'code':
      return <Code2 size={24} strokeWidth={2.2} />;
    case 'users':
      return <Users size={24} strokeWidth={2.2} />;
    case 'trophy':
      return <Trophy size={24} strokeWidth={2.2} />;
    default:
      return null;
  }
}

export default function AboutSection({
  onOpenAboutModal,
  onOpenBookCall,
  onOpenResume,
}) {
  const liveProjectsCount = PROJECTS.filter((p) => Boolean(p.liveUrl)).length;
  const dynamicStats = ABOUT_STATS.map((stat) => {
    if (stat.id === 'projects') {
      return { ...stat, value: String(PROJECTS.length) };
    }
    if (stat.id === 'clients') {
      return { ...stat, value: String(liveProjectsCount) };
    }
    return stat;
  });

  return (
    <section id="about" className="about-tech-grid reveal-section">
      {/* 01. About Me Card */}
      <div className="bento-card about-card">
        <div className="about-left">
          <span className="section-badge">About Me</span>

          <h2 className="editorial-heading">
            Turning Ideas Into Reality.{' '}
            <SquareArrowOutUpRight size={20} strokeWidth={2.3} className="inline-heading-icon" />
          </h2>

          <div className="about-editorial-paragraphs">
            <p className="about-copy">
              I&apos;m a B.Tech CSE student &amp; full-stack developer building real-time AI voice
              companions, web apps, and interactive UI systems. I care about the small details that
              make products feel right.
            </p>
            <p className="about-copy">
              Away from the terminal I&apos;m a member of{' '}
              <a
                href="https://titan-x-robotics.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="about-inline-link"
              >
                TitanX Robotics
              </a>
              , collaborating on autonomous rovers, drones, edge AI, and student engineering
              innovations.
            </p>
            <p className="about-copy">
              Reach out on{' '}
              <a
                href={PERSONAL_INFO.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="about-inline-link"
              >
                X
              </a>
              , email me at{' '}
              <a href={`mailto:${PERSONAL_INFO.email}`} className="about-inline-link">
                {PERSONAL_INFO.email}
              </a>
              ,{' '}
              <button type="button" className="about-inline-btn" onClick={onOpenBookCall}>
                book a call
              </button>
              , or explore my{' '}
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="about-inline-link"
              >
                GitHub
              </a>{' '}
              and{' '}
              <button type="button" className="about-inline-btn" onClick={onOpenResume}>
                resume
              </button>
              .
            </p>
          </div>

          {/* Find me pills matching reference */}
          <div className="about-findme-block">
            <span className="about-findme-label">Find me</span>
            <div className="about-findme-pills">
              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.github}
                platform="github"
                label="GitHub"
                handle={`@${PERSONAL_INFO.githubUsername}`}
                description="Repositories, 3D skyline & open-source builds."
                className="about-findme-pill"
              >
                <Github size={14} strokeWidth={2.2} />
                <span>GitHub</span>
              </GooeyLinkPreview>

              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.linkedin}
                platform="linkedin"
                label="LinkedIn"
                handle="Sibsankar Maity"
                description="Experience, education & professional profile."
                className="about-findme-pill"
              >
                <Linkedin size={14} strokeWidth={2.2} />
                <span>LinkedIn</span>
              </GooeyLinkPreview>

              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.twitter}
                platform="twitter"
                label="X"
                handle="@Siba0798"
                description="Build-in-public updates & dev notes."
                className="about-findme-pill"
              >
                <XLogo size={13} />
                <span>X</span>
              </GooeyLinkPreview>

              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.instagram}
                platform="instagram"
                label="Instagram"
                handle="@oii_siba_07"
                description="Visual snapshots & creative sketches."
                className="about-findme-pill"
              >
                <Instagram size={14} strokeWidth={2.2} />
                <span>Instagram</span>
              </GooeyLinkPreview>

              <GooeyLinkPreview
                href={PERSONAL_INFO.socials.facebook}
                platform="facebook"
                label="Facebook"
                handle="Sibsankar Maity"
                description="Connect & follow updates on Facebook."
                className="about-findme-pill"
              >
                <Facebook size={14} strokeWidth={2.2} />
                <span>Facebook</span>
              </GooeyLinkPreview>
            </div>
          </div>

          <button type="button" className="editorial-link-btn" onClick={onOpenAboutModal}>
            <span>Know More About Me</span>
            <ArrowRight size={16} strokeWidth={2.3} />
          </button>
        </div>

        <div className="about-divider" aria-hidden="true" />

        <div className="about-stats">
          {dynamicStats.map((stat) => (
            <div key={stat.id} className="stat-row">
              <div className="stat-icon-box" aria-hidden="true">
                <StatIcon type={stat.icon} />
              </div>
              <div className="stat-text">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Card */}
      <div className="bento-card edu-highlights-card">
        <div className="tech-card-header">
          <span className="section-badge">Education</span>
          <span className="corner-dot" aria-hidden="true" />
        </div>

        <div className="edu-timeline-stack">
          {PERSONAL_INFO.aboutExtended.educationTimeline.map((edu) => (
            <div key={edu.degree} className="edu-box">
              <div className="edu-box-row">
                {edu.id === 'adamas' ? (
                  <img
                    src="/images/logo-adamas.png"
                    alt="Adamas University logo"
                    className="edu-logo-img is-contain"
                  />
                ) : edu.id === 'haripur' ? (
                  <img
                    src="/images/logo-haripur.jpg"
                    alt="Haripur High School logo"
                    className="edu-logo-img"
                  />
                ) : (
                  <GraduationCap size={20} strokeWidth={2.2} />
                )}
                <div className="edu-box-info">
                  <div className="edu-label-row">
                    <span>{edu.degree}</span>
                  </div>
                  {edu.institution && <div className="edu-inst-text">{edu.institution}</div>}
                  <div className="edu-period-text">{edu.period}</div>
                  <p className="edu-focus-text">{edu.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <ul className="highlights-mini-list">
          {PERSONAL_INFO.aboutExtended.highlights.map((item) => (
            <li key={item}>
              <Sparkles size={13} strokeWidth={2.2} className="highlight-bullet-icon" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
