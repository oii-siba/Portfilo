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
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(29, 53, 103, 0.16)',
        }}
        aria-hidden="true"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M5.5 5.2l2.1 2-2.1 2" stroke="#16A34A" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.2 2.8l2.1 2-2.1 2" stroke="#0284C7" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.2 7.6l2.1 2-2.1 2" stroke="#FACC15" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.9 5.2l2.1 2-2.1 2" stroke="#EF4444" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M11.6 10.6c-1.4 0-2.1.8-2.1 2.1v1.1H8v2.1h1.5v5.3h2.4v-5.3h2l.4-2.1h-2.4v-1c0-.5.3-.8.9-.8h1.3v-1.4h-2.5z"
            fill="#1D3567"
          />
          <rect x="4" y="19.5" width="4.2" height="1.3" rx="0.65" fill="#EF4444" />
        </svg>
      </span>
    );
  }

  if (badgeCode === 'FK') {
    return (
      <span
        className="cert-logo-badge"
        style={{ backgroundColor: '#FFE500', border: '1px solid rgba(40, 116, 240, 0.2)' }}
        aria-hidden="true"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M8.5 7.5V6.2c0-1.8 1.5-3.2 3.5-3.2s3.5 1.4 3.5 3.2v1.3"
            stroke="#F59E0B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <rect x="4.5" y="7" width="15" height="13.5" rx="2.5" fill="#FFD400" />
          <path d="M8 9.2c1.2 1.8 6.8 1.8 8 0" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
          <path
            d="M14.7 10.8h-2c-1.5 0-2.4.9-2.4 2.4v1.1H8.8v1.9h1.5v4.3h2.2v-4.3h1.8l.4-1.9h-2.2v-.9c0-.5.3-.8.9-.8h1.3v-1.8z"
            fill="#1D6FE8"
          />
          <path d="M6.2 14.9h2.2M5.5 16.3h2.6" stroke="#1D6FE8" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  if (badgeCode === 'MLH') {
    return (
      <span
        className="cert-logo-badge"
        style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(29, 53, 87, 0.16)' }}
        aria-hidden="true"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M2.5 16V8h2.1l1.7 3.2L8 8h2.1v8H8.3v-4.5L6.7 14.5h-.8L4.3 11.5V16H2.5z" fill="#E73427" />
          <path d="M11.4 8h1.9v6.3h3.2V16h-5.1V8z" fill="#1D3557" />
          <path d="M17.2 8H19v3.1h2.2V8H23v8h-1.8v-3.2H19V16h-1.8V8z" fill="#F59E0B" />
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
