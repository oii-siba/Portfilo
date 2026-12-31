import React, { useState } from 'react';
import { X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

function CertBrandLogo({ badgeCode }) {
  if (badgeCode === 'OR') {
    return (
      <span
        className="cert-logo-badge"
        style={{ backgroundColor: '#C74634' }}
        aria-hidden="true"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect
            x="3.5"
            y="7.5"
            width="17"
            height="9"
            rx="4.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
          />
        </svg>
      </span>
    );
  }

  if (badgeCode === 'FS') {
    return (
      <span
        className="cert-logo-badge"
        style={{ backgroundColor: '#FEF9C3', border: '1px solid rgba(234, 179, 8, 0.45)' }}
        aria-hidden="true"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M5 7l4 4-4 4" stroke="#16A34A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 4l4 4-4 4" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 12l4 4-4 4" stroke="#EAB308" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 8l4 4-4 4" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }

  if (badgeCode === 'FK') {
    return (
      <span
        className="cert-logo-badge"
        style={{ backgroundColor: '#FFE500' }}
        aria-hidden="true"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path
            d="M15.5 4H13c-2.2 0-3.5 1.3-3.5 3.5V10H7v3h2.5v7h3.2v-7H15l.6-3h-2.9V7.8c0-.7.4-1.1 1.1-1.1h1.7V4z"
            fill="#2874F0"
          />
        </svg>
      </span>
    );
  }

  return (
    <span className="cert-logo-badge" aria-hidden="true">
      {badgeCode}
    </span>
  );
}

export default function CertificationsSection() {
  const [hoveredCert, setHoveredCert] = useState(null);
  const [activeCertModal, setActiveCertModal] = useState(null);

  const handleCertClick = (e, cert) => {
    if (cert.previewImages && cert.previewImages.length > 0) {
      e.preventDefault();
      setActiveCertModal(cert);
    }
  };

  return (
    <section id="certifications" className="reveal-section">
      <div className="bento-card certs-wrapper-card">
        <div className="section-header-row">
          <div className="section-title-cluster">
            <span className="section-badge">Certifications</span>
            <p className="section-lead-note">
              Courses and certifications I&apos;ve completed. Hover to preview one, or click to view it.
            </p>
          </div>
        </div>

        <div className="certs-list">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="cert-row-wrap"
              onMouseEnter={() => setHoveredCert(cert.id)}
              onMouseLeave={() => setHoveredCert(null)}
            >
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-row-card"
                onClick={(e) => handleCertClick(e, cert)}
              >
                <div className="cert-left">
                  <CertBrandLogo badgeCode={cert.badgeCode} />
                  <div className="cert-text">
                    <h3 className="cert-title">{cert.title}</h3>
                    <span className="cert-meta-mobile">
                      {cert.issuer} · {cert.date}
                    </span>
                  </div>
                </div>

                <div className="cert-right">
                  <span className="cert-issuer">{cert.issuer}</span>
                </div>
              </a>

              {hoveredCert === cert.id && (
                <div className="cert-hover-preview" role="tooltip">
                  {cert.previewImages && cert.previewImages[0] && (
                    <img
                      src={cert.previewImages[0]}
                      alt={cert.title}
                      className="cert-preview-thumb"
                    />
                  )}
                  <div className="cert-preview-top">
                    <span className="cert-preview-id">{cert.credentialId}</span>
                    <span>{cert.date}</span>
                  </div>
                  <p>{cert.previewSummary}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {activeCertModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeCertModal.title}
          onClick={() => setActiveCertModal(null)}
        >
          <div
            className="modal-card cert-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3 className="modal-title">{activeCertModal.title}</h3>
                <p className="cert-modal-subtitle">
                  {activeCertModal.issuer} · {activeCertModal.date} · ID: {activeCertModal.credentialId}
                </p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveCertModal(null)}
                aria-label="Close certificate preview"
              >
                <X size={18} strokeWidth={2.3} />
              </button>
            </div>

            <div className="cert-modal-gallery">
              {activeCertModal.previewImages.map((imgSrc, idx) => (
                <img
                  key={imgSrc}
                  src={imgSrc}
                  alt={`${activeCertModal.title} — Page ${idx + 1}`}
                  className="cert-modal-img"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
