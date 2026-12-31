import React, { useState } from 'react';
import { ArrowRight, Github, ExternalLink, LayoutGrid, List, Star } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import GooeyLinkPreview from './GooeyLinkPreview';

function CompressorLogo() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="28"
      height="28"
      className="project-title-svg-logo"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="comp-pink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF528E" />
          <stop offset="100%" stopColor="#FF1476" />
        </linearGradient>
        <linearGradient id="comp-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#12E0FF" />
          <stop offset="100%" stopColor="#0088FF" />
        </linearGradient>
        <linearGradient id="comp-purple" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#B84DFF" />
        </linearGradient>
        <linearGradient id="comp-orange" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFC812" />
          <stop offset="100%" stopColor="#FF6B00" />
        </linearGradient>
      </defs>

      {/* 4 Overlapping Clover Lobes */}
      <circle cx="21" cy="21" r="14.5" fill="url(#comp-pink)" />
      <circle cx="43" cy="21" r="14.5" fill="url(#comp-blue)" />
      <circle cx="43" cy="43" r="14.5" fill="url(#comp-purple)" />
      <circle cx="21" cy="43" r="14.5" fill="url(#comp-orange)" />

      {/* Center Dark Cutout & Rounded X-Star */}
      <path
        d="M21.5 18.2C25.2 21.5 38.8 21.5 42.5 18.2C44.8 16.2 47.8 19.2 45.8 21.5C42.5 25.2 42.5 38.8 45.8 42.5C47.8 44.8 44.8 47.8 42.5 45.8C38.8 42.5 25.2 42.5 21.5 45.8C19.2 47.8 16.2 44.8 18.2 42.5C21.5 38.8 21.5 25.2 18.2 21.5C16.2 19.2 19.2 16.2 21.5 18.2Z"
        fill="#3B3F4A"
        stroke="#111111"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [viewMode, setViewMode] = useState('grid');
  const [showAll, setShowAll] = useState(false);
  const [brokenImages, setBrokenImages] = useState({});
  const [hoveredListId, setHoveredListId] = useState(null);

  const displayedProjects = showAll ? PROJECTS : PROJECTS.slice(0, 4);

  const handleImageError = (id) => {
    setBrokenImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="reveal-section">
      <div className="bento-card projects-wrapper-card">
        <div className="section-header-row">
          <div className="section-title-cluster">
            <span className="section-badge">My Projects</span>
            <p className="section-lead-note">
              Shipped products and UI experiments.
            </p>
          </div>

          <div className="projects-header-controls">
            <div className="view-toggle-group" role="group" aria-label="Project layout view">
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                title="Grid view"
              >
                <LayoutGrid size={16} strokeWidth={2.2} />
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="List view"
                title="List view"
              >
                <List size={16} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </div>

        <div
          className={`projects-grid ${viewMode === 'list' ? 'is-list-view' : ''} ${
            viewMode === 'list' && hoveredListId ? 'has-hovered-row' : ''
          }`}
        >
          {displayedProjects.map((project) =>
            viewMode === 'list' ? (
              <article
                key={project.id}
                className={`project-list-row ${hoveredListId === project.id ? 'is-hovered' : ''}`}
                onMouseEnter={() => setHoveredListId(project.id)}
                onMouseLeave={() => setHoveredListId(null)}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                {hoveredListId === project.id && (
                  <div className="project-list-hover-preview" role="tooltip">
                    {!brokenImages[project.id] && project.image && (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="cert-preview-thumb"
                      />
                    )}
                    <div className="cert-preview-top">
                      <span className="cert-preview-id">{project.category}</span>
                      <span>{project.date}</span>
                    </div>
                    <p>{project.description}</p>
                  </div>
                )}
                <div className="project-list-logo-box" aria-hidden="true">
                  {project.logo === 'compressor-svg' ? (
                    <CompressorLogo />
                  ) : project.logo ? (
                    <img
                      src={project.logo}
                      alt=""
                      className="project-list-logo-img"
                    />
                  ) : (
                    <span
                      className="project-dot"
                      style={{ backgroundColor: project.dotColor }}
                    />
                  )}
                </div>

                <div className="project-list-main">
                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    {project.featured && (
                      <span className="project-inline-featured">
                        <Star size={10} fill="currentColor" strokeWidth={2} />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>
                  <p className="project-list-desc">{project.description}</p>
                </div>

                <span className="project-list-hover-arrow" aria-hidden="true">
                  <ArrowRight size={15} strokeWidth={2.2} />
                </span>

                <div
                  className="project-list-right"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="project-date-text">{project.date}</span>
                  <div className="project-list-icons">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-list-icon-btn"
                        aria-label={`${project.title} live demo`}
                        title="Open Live Demo"
                      >
                        <ExternalLink size={14} strokeWidth={2.1} />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-list-icon-btn"
                      aria-label={`${project.title} GitHub`}
                      title="Open GitHub"
                    >
                      <Github size={14} strokeWidth={2.1} />
                    </a>
                  </div>
                </div>
              </article>
            ) : (
              <article
                key={project.id}
                className="project-card is-editorial-clean"
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
              <div className="project-image-box">
                {brokenImages[project.id] ? (
                  <div className="project-image-fallback" aria-label={`${project.title} preview`}>
                    <span>{project.title}</span>
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-image"
                    loading="lazy"
                    onError={() => handleImageError(project.id)}
                  />
                )}
              </div>

              <div className="project-card-body">
                <div className="project-meta-top">
                  <div className="project-title-row">
                    {project.logo === 'compressor-svg' ? (
                      <CompressorLogo />
                    ) : project.logo ? (
                      <img
                        src={project.logo}
                        alt={`${project.title} logo`}
                        className="project-title-logo"
                      />
                    ) : (
                      <span
                        className="project-dot"
                        style={{ backgroundColor: project.dotColor }}
                        aria-hidden="true"
                      />
                    )}
                    <h3 className="project-title">{project.title}</h3>
                    {project.featured && (
                      <span className="project-inline-featured">
                        <Star size={10} fill="currentColor" strokeWidth={2} />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>
                  <span className="project-date-text">{project.date}</span>
                </div>

                <p className="project-desc">{project.description}</p>

                <div
                  className="project-actions-row"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="project-view-link"
                    onClick={() => onSelectProject(project)}
                  >
                    <span>View Project</span>
                    <ArrowRight size={15} strokeWidth={2.3} />
                  </button>

                  <div className="project-ext-links">
                    {project.liveUrl ? (
                      <GooeyLinkPreview
                        href={project.liveUrl}
                        label={`${project.title} — Live Demo`}
                        handle={project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                        description={project.description}
                        accentColor={project.dotColor}
                        className="project-github-link"
                        ariaLabel={`${project.title} live demo`}
                      >
                        <ExternalLink size={14} strokeWidth={2.1} />
                        <span>Demo</span>
                      </GooeyLinkPreview>
                    ) : (
                      <span className="project-status-badge" title="Currently in development">
                        In Progress
                      </span>
                    )}

                    <GooeyLinkPreview
                      href={project.githubUrl}
                      platform="github"
                      label={`${project.title} — GitHub`}
                      handle={`oii-siba/${project.title}`}
                      description="Inspect source code, commits & repository files."
                      accentColor="#111111"
                      className="project-github-link"
                      ariaLabel={`${project.title} GitHub repository`}
                    >
                      <Github size={14} strokeWidth={2.1} />
                      <span>GitHub</span>
                    </GooeyLinkPreview>
                  </div>
                </div>
              </div>
            </article>
            )
          )}
        </div>

        {PROJECTS.length > 4 && (
          <div className="projects-footer-action">
            <button
              type="button"
              className="btn btn-secondary projects-see-all-btn"
              onClick={() => setShowAll((prev) => !prev)}
            >
              <span>
                {showAll ? 'Show Less' : `See All Projects (${PROJECTS.length})`}
              </span>
              <ArrowRight size={16} strokeWidth={2.3} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
