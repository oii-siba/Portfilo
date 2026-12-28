import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onOpenContact, onNavigateSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (onNavigateSection) onNavigateSection();
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar" aria-label="Primary Navigation">
          <a
            href="#home"
            className="brand-pill"
            aria-label="Siba — Back to top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
          >
            <span className="brand-avatar-ring" aria-hidden="true">
              <img
                src="/images/hero-portrait.jpg"
                alt="Siba portrait"
                className="brand-avatar-img"
              />
            </span>
            <img
              src="/images/siba-wordmark.png"
              alt="Siba"
              className="brand-siba-wordmark"
            />
          </a>

          <ul className="nav-links-pill" role="menubar">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} role="none">
                <a
                  href={`#${item.id}`}
                  role="menuitem"
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="accent-action-btn desktop-only"
              onClick={onOpenContact}
              aria-label="Open quick contact form"
              title="Let's Work Together"
            >
              <ArrowUpRight size={17} strokeWidth={2.5} />
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X size={18} strokeWidth={2.4} /> : <Menu size={18} strokeWidth={2.4} />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
