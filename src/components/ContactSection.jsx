import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  SquareArrowOutUpRight,
  Check,
  Copy,
  Calendar,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Clock,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import GooeyLinkPreview from './GooeyLinkPreview';

export default function ContactSection({ onOpenContact, onOpenBookCall }) {
  const [copied, setCopied] = useState(false);
  const [kolkataTime, setKolkataTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: PERSONAL_INFO.timezone,
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setKolkataTime(formatted.toLowerCase());
      } catch {
        setKolkataTime('local time');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PERSONAL_INFO.email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <section id="contact" className="reveal-section">
      <div className="bento-card contact-bento-card">
        {/* Bauhaus Geometric Artwork Block */}
        <div className="contact-art-block" aria-hidden="true">
          <div className="art-circle-orange" />
          <div className="art-square-red" />
        </div>

        {/* Main CTA Block */}
        <div className="contact-cta-block">
          <span className="section-badge">Contact</span>

          <h2 className="editorial-heading contact-heading">
            Let&apos;s Work Together.{' '}
            <SquareArrowOutUpRight size={20} strokeWidth={2.3} className="inline-heading-icon" />
          </h2>

          <p className="contact-subcopy">
            Have a project, a role, or just want to chat? Pick a time or drop a message.
          </p>

          <div className="contact-time-note">
            <Clock size={14} strokeWidth={2.2} />
            <span>15 or 30 min · {kolkataTime} in Kolkata</span>
          </div>

          <div className="contact-btn-row">
            <button type="button" className="btn btn-primary" onClick={onOpenContact}>
              <span>Get In Touch</span>
              <ArrowRight size={17} strokeWidth={2.3} />
            </button>

            <button type="button" className="btn btn-secondary" onClick={onOpenBookCall}>
              <Calendar size={16} strokeWidth={2.2} />
              <span>Book a Call</span>
            </button>
          </div>
        </div>

        <div className="contact-divider" aria-hidden="true" />

        {/* Contact Info & Socials */}
        <div className="contact-details-block">
          <ul className="contact-info-list">
            <li className="contact-info-item">
              <Mail size={17} strokeWidth={2.2} className="contact-info-icon" />
              <a href={`mailto:${PERSONAL_INFO.email}`} className="contact-info-link">
                {PERSONAL_INFO.email}
              </a>
              <button
                type="button"
                className="copy-icon-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={copied ? 'Copied!' : 'Copy email'}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </li>
            <li className="contact-info-item">
              <Phone size={17} strokeWidth={2.2} className="contact-info-icon" />
              <a href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`} className="contact-info-link">
                {PERSONAL_INFO.phone}
              </a>
            </li>
            <li className="contact-info-item">
              <MapPin size={17} strokeWidth={2.2} className="contact-info-icon" />
              <span>{PERSONAL_INFO.location}</span>
            </li>
          </ul>

          <div className="social-icons-row" aria-label="Social Media Links">
            <GooeyLinkPreview
              href={PERSONAL_INFO.socials.github}
              platform="github"
              label="GitHub"
              handle={`@${PERSONAL_INFO.githubUsername}`}
              description="Open-source repositories, 3D skyline activity & experiments."
              accentColor="#111111"
              className="social-circle-btn"
              ariaLabel="GitHub"
            >
              <Github size={17} strokeWidth={2.1} />
            </GooeyLinkPreview>

            <GooeyLinkPreview
              href={PERSONAL_INFO.socials.linkedin}
              platform="linkedin"
              label="LinkedIn"
              handle="Sibsankar Maity"
              description="Professional profile, experience & collaborations."
              accentColor="#064BFF"
              className="social-circle-btn"
              ariaLabel="LinkedIn"
            >
              <Linkedin size={17} strokeWidth={2.1} />
            </GooeyLinkPreview>

            <GooeyLinkPreview
              href={PERSONAL_INFO.socials.twitter}
              platform="twitter"
              label="X / Twitter"
              handle="@Siba0798"
              description="Build-in-public updates, UI thoughts & dev notes."
              accentColor="#FF873D"
              className="social-circle-btn"
              ariaLabel="Twitter / X"
            >
              <Twitter size={17} strokeWidth={2.1} />
            </GooeyLinkPreview>

            <GooeyLinkPreview
              href={PERSONAL_INFO.socials.instagram}
              platform="instagram"
              label="Instagram"
              handle="@oii_siba_07"
              description="Visual snapshots, design sketches & life outside code."
              accentColor="#F43F46"
              className="social-circle-btn"
              ariaLabel="Instagram"
            >
              <Instagram size={17} strokeWidth={2.1} />
            </GooeyLinkPreview>

            <GooeyLinkPreview
              href={PERSONAL_INFO.socials.facebook}
              platform="facebook"
              label="Facebook"
              handle="Sibsankar Maity"
              description="Connect & follow updates on Facebook."
              accentColor="#064BFF"
              className="social-circle-btn"
              ariaLabel="Facebook"
            >
              <Facebook size={17} strokeWidth={2.1} />
            </GooeyLinkPreview>
          </div>
        </div>

        <div className="contact-divider contact-motto-divider" aria-hidden="true" />

        {/* Far-right Editorial Motto */}
        <div className="contact-motto-block" aria-hidden="true">
          <span className="motto-star">✦</span>
          <div className="motto-words">
            <span>Build</span>
            <span>Create</span>
            <span>Innovate</span>
          </div>
        </div>
      </div>
    </section>
  );
}
