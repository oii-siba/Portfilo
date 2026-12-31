import React, { useState } from 'react';
import { Briefcase, ChevronDown } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { TechIcon } from './TechIcons';

const TAG_ICON_MAP = {
  React: 'react',
  JavaScript: 'javascript',
  'Node.js': 'nodejs',
  'Tailwind CSS': 'tailwind',
  'Next.js': 'nextjs',
  TypeScript: 'typescript',
  Git: 'git',
  Figma: 'figma',
  CSS: 'css',
  Firebase: 'firebase',
  'Robotics & 3D CAD': 'robotics',
};

export default function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState({ [EXPERIENCE_DATA[0]?.id]: true });

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="reveal-section">
      <div className="bento-card experience-wrapper-card">
        <div className="section-header-row">
          <div className="section-title-cluster">
            <span className="section-badge">Experience</span>
            <p className="section-lead-note">
              Teams and initiatives I&apos;ve founded and collaborated with.
            </p>
          </div>
        </div>

        <div className="experience-timeline">
          {EXPERIENCE_DATA.map((item) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            return (
              <article key={item.id} className="experience-card">
                <div className="experience-card-top">
                  <div className="experience-org-row">
                    <span
                      className="experience-logo-box"
                      style={{ backgroundColor: item.logoBg }}
                      aria-hidden="true"
                    >
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={`${item.organization} logo`}
                          className="experience-logo-img"
                        />
                      ) : (
                        item.logoText
                      )}
                    </span>
                    <div>
                      <h3 className="experience-org-name">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="experience-org-link"
                          >
                            {item.organization}
                          </a>
                        ) : (
                          item.organization
                        )}
                      </h3>
                      <div className="experience-role-line">
                        <Briefcase size={14} strokeWidth={2.2} />
                        <span className="experience-role-title">{item.role}</span>
                      </div>
                    </div>
                  </div>

                  <div className="experience-meta-right">
                    <span className="experience-date-pill">
                      {item.startDate} – {item.endDate} · {item.duration}
                    </span>
                    <button
                      type="button"
                      className={`expand-toggle-btn ${isExpanded ? 'is-open' : ''}`}
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${item.role} details`}
                    >
                      <ChevronDown size={17} strokeWidth={2.3} />
                    </button>
                  </div>
                </div>

                <p className="experience-summary">{item.summary}</p>

                {isExpanded && (
                  <ul className="experience-details-list">
                    {item.details.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                <div className="experience-tags-row">
                  {item.tags.map((tag) => (
                    <span key={tag} className="exp-tag-pill">
                      {TAG_ICON_MAP[tag] && <TechIcon name={TAG_ICON_MAP[tag]} size={13} />}
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
