import React, { useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function CertificationsSection() {
  const [hoveredCert, setHoveredCert] = useState(null);

  return (
    <section id="certifications" className="reveal-section">
      <div className="bento-card certs-wrapper-card">
        <div className="section-header-row">
          <div className="section-title-cluster">
            <span className="section-badge">Certifications</span>
            <p className="section-lead-note">
              Hover to preview credentials, or click to verify (editable placeholders).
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
                    <span className="cert-meta-mobile">{cert.issuer} · {cert.date}</span>
                  </div>
                </div>

                <div className="cert-right">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-verify-pill">
                    <span>Verify</span>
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
    </section>
  );
}
