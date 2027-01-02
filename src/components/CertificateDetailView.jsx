import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ExternalLink,
  Share2,
  Check,
} from 'lucide-react';
import { CertBrandLogo } from './CertificationsSection';

const DETAIL_SECTIONS = [
  { id: 'cd-preview', label: 'Certificate' },
  { id: 'cd-glance', label: 'Details' },
];

export default function CertificateDetailView({
  certificate,
  certificates,
  onBack,
  onSelectCertificate,
}) {
  const [copied, setCopied] = useState(false);
  const [activePart, setActivePart] = useState('Certificate');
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
  }, [certificate.id]);

  const currentIndex = certificates.findIndex((c) => c.id === certificate.id);
  const prevCert =
    currentIndex > 0 ? certificates[currentIndex - 1] : certificates[certificates.length - 1];
  const nextCert =
    currentIndex < certificates.length - 1 ? certificates[currentIndex + 1] : certificates[0];

  const isPdf =
    certificate.verifyUrl && certificate.verifyUrl.toLowerCase().endsWith('.pdf');
  const hasImages =
    Array.isArray(certificate.previewImages) && certificate.previewImages.length > 0;

  const handleShare = async () => {
    const shareUrl = certificate.verifyUrl
      ? new URL(certificate.verifyUrl, window.location.origin).href
      : window.location.href;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: certificate.title,
          text: `${certificate.title} — ${certificate.issuer}`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <article
      className="project-detail-page reveal-section is-visible"
      aria-label={certificate.title}
    >
      <div className="project-detail-card">
        <button type="button" className="pd-back-btn" onClick={onBack}>
          <ArrowLeft size={15} strokeWidth={2.2} />
          <span>Back to Certifications</span>
        </button>

        <div className="pd-meta-row">
          <span className="pd-status-pill is-completed">
            <Award size={12} strokeWidth={2.3} />
            <span>Verified Credential</span>
          </span>
          <span className="pd-meta-text">
            {certificate.date} · {certificate.issuer}
          </span>
        </div>

        <div className="pd-header-block">
          <div className="pd-title-row">
            <CertBrandLogo badgeCode={certificate.badgeCode} />
            <h1 className="pd-title">{certificate.title}</h1>
          </div>
          <p className="pd-subtitle">{certificate.previewSummary}</p>
        </div>

        <div className="pd-actions-bar">
          <div className="pd-actions-left">
            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-action-pill is-primary"
              >
                <ExternalLink size={14} strokeWidth={2.2} />
                <span>Open Original File</span>
              </a>
            )}
          </div>

          <button type="button" className="pd-action-pill" onClick={handleShare}>
            {copied ? <Check size={14} strokeWidth={2.2} /> : <Share2 size={14} strokeWidth={2.2} />}
            <span>{copied ? 'Copied!' : 'Share'}</span>
          </button>
        </div>

        <div id="cd-preview" className="cert-detail-gallery">
          {hasImages ? (
            certificate.previewImages.map((imgSrc, idx) => (
              <div key={imgSrc} className="pd-hero-media">
                <img
                  src={imgSrc}
                  alt={`${certificate.title} — Page ${idx + 1}`}
                  className="pd-hero-img"
                />
              </div>
            ))
          ) : isPdf ? (
            <div className="pd-hero-media">
              <iframe
                src={certificate.verifyUrl}
                title={certificate.title}
                className="cert-pdf-frame"
              />
            </div>
          ) : null}
        </div>

        <div className="pd-content-sections">
          <section id="cd-glance" className="pd-section">
            <h2 className="pd-section-heading">Credential details</h2>
            <div className="pd-glance-grid">
              <div className="pd-glance-item">
                <span className="pd-glance-label">Issuer</span>
                <span className="pd-glance-value">{certificate.issuer}</span>
              </div>
              <div className="pd-glance-item">
                <span className="pd-glance-label">Issued</span>
                <span className="pd-glance-value">{certificate.date}</span>
              </div>
              <div className="pd-glance-item">
                <span className="pd-glance-label">Credential ID</span>
                <span className="pd-glance-value">{certificate.credentialId}</span>
              </div>
            </div>
          </section>
        </div>

        <nav className="pd-pager" aria-label="Certificate navigation">
          <button
            type="button"
            className="pd-pager-btn is-prev"
            onClick={() => onSelectCertificate(prevCert)}
          >
            <span className="pd-pager-dir">
              <ArrowLeft size={13} strokeWidth={2.2} />
              <span>Previous</span>
            </span>
            <span className="pd-pager-title">{prevCert.title}</span>
          </button>

          <button
            type="button"
            className="pd-pager-btn is-next"
            onClick={() => onSelectCertificate(nextCert)}
          >
            <span className="pd-pager-dir">
              <span>Next</span>
              <ArrowRight size={13} strokeWidth={2.2} />
            </span>
            <span className="pd-pager-title">{nextCert.title}</span>
          </button>
        </nav>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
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
          </div>,
          document.body
        )}
    </article>
  );
}
