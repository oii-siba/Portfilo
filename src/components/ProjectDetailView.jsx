import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Github,
  Share2,
  Check,
} from 'lucide-react';

const DETAIL_SECTIONS = [
  { id: 'pd-glance', label: 'At a glance' },
  { id: 'pd-overview', label: 'Overview' },
  { id: 'pd-stack', label: 'Stack' },
];

export default function ProjectDetailView({
  project,
  projects,
  onBack,
  onSelectProject,
}) {
  const [copied, setCopied] = useState(false);
  const [activePart, setActivePart] = useState('At a glance');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.round((window.scrollY / max) * 100)));

      for (let i = DETAIL_SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(DETAIL_SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.55) {
          setActivePart(DETAIL_SECTIONS[i].label);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [project.id]);

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const isInProgress = project.status === 'In Progress' || !project.liveUrl;

  const handleShare = async () => {
    const shareUrl = project.liveUrl || project.githubUrl || window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <article className="project-detail-page reveal-section is-visible" aria-label={project.title}>
      <div className="project-detail-card">
        {/* Top Back Navigation */}
        <button type="button" className="pd-back-btn" onClick={onBack}>
          <ArrowLeft size={15} strokeWidth={2.2} />
          <span>Back to Projects</span>
        </button>

        {/* Status & Meta */}
        <div className="pd-meta-row">
          <span className={`pd-status-pill ${isInProgress ? 'is-progress' : 'is-completed'}`}>
            {isInProgress ? (
              <Clock3 size={12} strokeWidth={2.3} />
            ) : (
              <CheckCircle2 size={12} strokeWidth={2.3} />
            )}
            <span>{isInProgress ? 'In Progress' : 'Completed'}</span>
          </span>
          <span className="pd-meta-text">
            {project.date} · {project.category}
          </span>
        </div>

        {/* Title & Lead */}
        <div className="pd-header-block">
          <div className="pd-title-row">
            {project.logo && project.logo !== 'compressor-svg' && (
              <img
                src={project.logo}
                alt={`${project.title} logo`}
                className="pd-title-logo"
              />
            )}
            <h1 className="pd-title">{project.title}</h1>
          </div>
          <p className="pd-subtitle">{project.description}</p>
        </div>

        {/* Action Buttons */}
        <div className="pd-actions-bar">
          <div className="pd-actions-left">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pd-action-pill"
            >
              <Github size={14} strokeWidth={2.2} />
              <span>GitHub</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-action-pill is-primary"
              >
                <ExternalLink size={14} strokeWidth={2.2} />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button type="button" className="pd-action-pill" onClick={handleShare}>
            {copied ? <Check size={14} strokeWidth={2.2} /> : <Share2 size={14} strokeWidth={2.2} />}
            <span>{copied ? 'Copied!' : 'Share'}</span>
          </button>
        </div>

        {/* Large Showcase Image */}
        <div className="pd-hero-media">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="pd-hero-img"
          />
        </div>

        {/* Editorial Body Sections */}
        <div className="pd-content-sections">
          <section id="pd-glance" className="pd-section">
            <h2 className="pd-section-heading">At a glance</h2>
            <div className="pd-glance-grid">
              <div className="pd-glance-item">
                <span className="pd-glance-label">Category</span>
                <span className="pd-glance-value">{project.category}</span>
              </div>
              <div className="pd-glance-item">
                <span className="pd-glance-label">Status</span>
                <span className="pd-glance-value">
                  {isInProgress ? 'In Development' : 'Shipped & Live'}
                </span>
              </div>
              <div className="pd-glance-item">
                <span className="pd-glance-label">Timeline</span>
                <span className="pd-glance-value">{project.date}</span>
              </div>
            </div>
          </section>

          <section id="pd-overview" className="pd-section">
            <h2 className="pd-section-heading">Overview</h2>
            <p className="pd-body-copy">{project.longDescription}</p>
          </section>

          <section id="pd-stack" className="pd-section">
            <h2 className="pd-section-heading">Stack</h2>
            <div className="pd-stack-pills">
              {project.tags.map((tag) => (
                <span key={tag} className="pd-stack-pill">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Previous / Next Navigation */}
        <nav className="pd-pager" aria-label="Project navigation">
          <button
            type="button"
            className="pd-pager-btn is-prev"
            onClick={() => onSelectProject(prevProject)}
          >
            <span className="pd-pager-dir">
              <ArrowLeft size={13} strokeWidth={2.2} />
              <span>Previous</span>
            </span>
            <span className="pd-pager-title">{prevProject.title}</span>
          </button>

          <button
            type="button"
            className="pd-pager-btn is-next"
            onClick={() => onSelectProject(nextProject)}
          >
            <span className="pd-pager-dir">
              <span>Next</span>
              <ArrowRight size={13} strokeWidth={2.2} />
            </span>
            <span className="pd-pager-title">{nextProject.title}</span>
          </button>
        </nav>
      </div>

      {/* Floating Section Indicator Pill */}
      <div className="pd-floating-pill" aria-hidden="true">
        <span className="pd-floating-dot" />
        <span className="pd-floating-label">{activePart}</span>
        <span
          className="pd-floating-ring"
          style={{
            background: `conic-gradient(#ffffff ${scrollPct * 3.6}deg, rgba(255,255,255,0.2) 0deg)`,
          }}
        >
          <span className="pd-floating-ring-inner" />
        </span>
      </div>
    </article>
  );
}
