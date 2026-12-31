import React, { useState } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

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
              Hover to preview credentials, or click to view the full certificate.
            </p>
          </div>
          <Award size={20} strokeWidth={2.2} className="certs-header-icon" aria-hidden="true" />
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
                  <span
                    className="cert-logo-badge"
                    style={{ backgroundColor: cert.badgeColor }}
                    aria-hidden="true"
                  >
                    {cert.badgeCode}
                  </span>
                  <div className="cert-text">
                    <h3 className="cert-title">{cert.title}</h3>
                    <span className="cert-meta-mobile">
                      {cert.issuer} · {cert.date}
                    </span>
                  </div>
                </div>

                <div className="cert-right">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-verify-pill">
                    <span>View</span>
                    <ExternalLink size={13} strokeWidth={2.2} />
                  </span>
                </div>
              </a>

              {hoveredCert === cert.id && (
                <div className="cert-hover-preview" role="tooltip">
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
