import React, { useEffect, useState } from 'react';
import { ArrowRight, Mail, Monitor, Moon, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

function formatLastOnline(lastSeenMs) {
  if (!lastSeenMs) return 'Offline';
  const diffSec = Math.max(0, Math.floor((Date.now() - lastSeenMs) / 1000));
  if (diffSec < 60) return 'Last online just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `Last online ${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `Last online ${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `Last online ${diffDay}d ago`;
}

export default function Hero({ onOpenContact }) {
  const [presence, setPresence] = useState({
    online: false,
    lastSeen: null,
  });

  useEffect(() => {
    let active = true;

    const fetchPresence = async () => {
      if (document.visibilityState === 'hidden') return;
      try {
        const res = await fetch('/api/presence', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (active && data && typeof data.online === 'boolean') {
          setPresence({
            online: data.online,
            lastSeen: data.lastSeen || null,
          });
        }
      } catch {
        // Ignore transient network errors
      }
    };

    fetchPresence();
    const timer = window.setInterval(fetchPresence, 3_000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') fetchPresence();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', fetchPresence);
    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', fetchPresence);
    };
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero-section reveal-section">
      <div className="bento-card hero-card">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PERSONAL_INFO.status}</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line hero-greeting">
              {PERSONAL_INFO.heroHeadingLine1}
            </span>
            <span className="hero-title-line hero-name-highlight">
              {PERSONAL_INFO.heroHeadingLine2}
            </span>
          </h1>

          <p className="hero-subtitle">{PERSONAL_INFO.heroSubtitle}</p>

          <div className="hero-cta-row">
            <button type="button" className="btn btn-primary" onClick={scrollToProjects}>
              <span>View My Projects</span>
              <ArrowRight size={17} strokeWidth={2.3} />
            </button>

            <button type="button" className="btn btn-secondary" onClick={onOpenContact}>
              <Mail size={17} strokeWidth={2.1} />
              <span>Contact Me</span>
            </button>
          </div>

          <div className="hero-editorial-tags" aria-label="Focus areas">
            <span>Full-Stack Web</span>
            <span className="hero-tag-dot" aria-hidden="true" />
            <span>Real-Time AI</span>
            <span className="hero-tag-dot" aria-hidden="true" />
            <span>UI Systems</span>
          </div>

          <div className="presence-status-card" aria-live="polite">
            <div className={`presence-icon-box ${presence.online ? 'is-online' : ''}`}>
              {presence.online ? (
                <Monitor size={15} strokeWidth={1.9} />
              ) : (
                <Moon size={15} strokeWidth={1.8} />
              )}
            </div>

            <div className="presence-meta">
              <div className="presence-title-row">
                <span className="presence-title">
                  {presence.online ? 'Online' : 'Offline'}
                </span>
                <span
                  className={`presence-dot ${presence.online ? 'is-online' : 'is-offline'}`}
                  aria-hidden="true"
                />
              </div>
              <p className="presence-subtext">
                {presence.online ? (
                  'Active on laptop · Available for projects'
                ) : (
                  <>
                    {formatLastOnline(presence.lastSeen)} ·{' '}
                    <button
                      type="button"
                      className="presence-msg-link"
                      onClick={onOpenContact}
                    >
                      Leave a message
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <span className="geo-star geo-star-top" aria-hidden="true">
            ✦
          </span>

          <div className="portrait-stage">
            <div className="geo-circle-orange" aria-hidden="true" />
            <div className="geo-pill-yellow" aria-hidden="true" />

            <div className="floating-role-card" aria-label="Roles: Developer, Designer, Dreamer">
              <div className="floating-role-row">
                <Sparkles size={14} strokeWidth={2.2} className="floating-sparkle" />
                <span>Developer</span>
              </div>
              <div className="floating-role-line">Designer</div>
              <div className="floating-role-line">Dreamer</div>
            </div>

            <div className="portrait-frame">
              <img
                src="/images/hero-portrait.jpg"
                alt="Monochrome anime-inspired editorial portrait of Sibsankar Maity"
                className="portrait-img"
                loading="eager"
              />
            </div>

            <span className="geo-star geo-star-bottom" aria-hidden="true">
              ✦
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
