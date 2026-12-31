import React, { useState, useEffect, useRef, useCallback } from 'react';
import { flushSync } from 'react-dom';
import {
  ExternalLink,
  Github,
  Send,
  CheckCircle2,
  GraduationCap,
  Compass,
  Calendar,
  FileDown,
} from 'lucide-react';
import Navbar from './components/Navbar';
import SkyBackdrop from './components/SkyBackdrop';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import GithubHeatmap from './components/GithubHeatmap';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ProjectDetailView from './components/ProjectDetailView';
import CertificationsSection from './components/CertificationsSection';
import CertificateDetailView from './components/CertificateDetailView';
import TechStackSection from './components/TechStackSection';
import InsightsBlock from './components/InsightsBlock';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingControls from './components/FloatingControls';
import MusicPlayer from './components/MusicPlayer';
import OnekoCompanion from './components/OnekoCompanion';
import Modal from './components/Modal';
import { PERSONAL_INFO, EXPERIENCE_DATA, PROJECTS, CERTIFICATIONS } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [expModalOpen, setExpModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [bookCallModalOpen, setBookCallModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [callDuration, setCallDuration] = useState('15 min');
  const [callSlot, setCallSlot] = useState('10:30 AM IST');
  const [callEmail, setCallEmail] = useState('');
  const [callBooked, setCallBooked] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const revealEls = document.querySelectorAll('.reveal-section');

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
    revealEls.forEach((el) => revealObserver.observe(el));

    return () => {
      navObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [selectedProject, selectedCertificate]);

  const playClickTone = useCallback((freq = 540) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.032);
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // ignore audio errors
    }
  }, []);

  const audioCtxRef = useRef(null);

  useEffect(() => {
    if (!soundEnabled) return;
    const handleGlobalTap = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest(
        'button, a, [role="button"], [role="slider"], input, textarea, select, canvas'
      );
      if (interactive) {
        playClickTone(560);
      }
    };
    document.addEventListener('pointerdown', handleGlobalTap, { passive: true });
    return () => document.removeEventListener('pointerdown', handleGlobalTap);
  }, [soundEnabled, playClickTone]);

  const toggleTheme = (event) => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const rect = event?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : event?.clientX ?? window.innerWidth - 36;
    const y = rect ? rect.top + rect.height / 2 : event?.clientY ?? 32;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // Synchronized fullscreen canvas drawing organic ink-bleed lobes & droplets along the expanding edge
    const runInkWaveCanvas = (durationMs) => {
      const canvas = document.createElement('canvas');
      canvas.className = 'ink-wave-canvas';
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      canvas.width = vw * dpr;
      canvas.height = vh * dpr;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      document.body.appendChild(canvas);

      const inkColor = nextTheme === 'dark' ? '#121212' : '#F1F1EF';
      const edgeRimColor = nextTheme === 'dark' ? '#09090b' : '#111111';
      const startTime = performance.now();
      const lobes = 44;
      const lobeSeeds = Array.from({ length: lobes }, (_, i) => ({
        amp: 0.08 + ((i * 37) % 19) * 0.011,
        phase: (i * 1.7) % (Math.PI * 2),
      }));
      const drops = Array.from({ length: 24 }, (_, i) => ({
        angle: (i / 24) * Math.PI * 2 + ((i * 13) % 7) * 0.06,
        offset: 10 + ((i * 29) % 52),
        size: 3 + ((i * 17) % 8),
        speedMul: 0.92 + ((i * 11) % 5) * 0.05,
      }));

      const easeOut = (t) => 1 - Math.pow(1 - t, 2.4);

      const draw = (now) => {
        const raw = Math.min(1, (now - startTime) / durationMs);
        const p = easeOut(raw);
        const r = p * endRadius;

        ctx.clearRect(0, 0, vw, vh);

        // Draw organic ink-bleed ring right around the expanding theme edge
        if (r > 2) {
          ctx.save();
          ctx.beginPath();
          for (let i = 0; i <= lobes; i++) {
            const idx = i % lobes;
            const angle = (idx / lobes) * Math.PI * 2;
            const seed = lobeSeeds[idx];
            const wobble =
              Math.sin(angle * 5 + raw * 4 + seed.phase) * r * seed.amp * 0.55 +
              Math.cos(angle * 11 - seed.phase) * Math.min(34, r * seed.amp);
            const rr = Math.max(0, r + wobble + 10);
            const px = x + Math.cos(angle) * rr;
            const py = y + Math.sin(angle) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();

          // Punch out inner clean circle so the new theme inside stays 100% crisp
          ctx.arc(x, y, Math.max(0, r - 2), 0, Math.PI * 2, true);
          ctx.fillStyle = inkColor;
          ctx.fill('evenodd');

          // Subtle wet-ink outline
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = edgeRimColor;
          ctx.globalAlpha = Math.max(0, 0.45 * (1 - raw));
          ctx.stroke();
          ctx.restore();

          // Draw scattered ink droplets ahead of the ink edge
          ctx.save();
          ctx.fillStyle = inkColor;
          ctx.strokeStyle = edgeRimColor;
          ctx.lineWidth = 1;
          ctx.globalAlpha = Math.max(0, 0.92 * (1 - raw * 0.85));
          for (const d of drops) {
            const dr = r * d.speedMul + d.offset * (0.4 + p * 0.9);
            const dx = x + Math.cos(d.angle) * dr;
            const dy = y + Math.sin(d.angle) * dr;
            const rad = d.size * (1 - raw * 0.35);
            if (rad > 0.8) {
              ctx.beginPath();
              ctx.arc(dx, dy, rad, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
          }
          ctx.restore();
        }

        if (raw < 1) {
          requestAnimationFrame(draw);
        } else {
          canvas.remove();
        }
      };

      requestAnimationFrame(draw);
    };

    const supportsViewTransition =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function';

    if (!supportsViewTransition) {
      runInkWaveCanvas(680);
      window.setTimeout(() => setTheme(nextTheme), 180);
      return;
    }

    const duration = 820;
    const transition = document.startViewTransition(() => {
      document.documentElement.setAttribute('data-theme', nextTheme);
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.ready.then(() => {
      runInkWaveCanvas(duration);
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playClickTone(680);
      return next;
    });
  };

  const handleOpenContact = () => {
    playClickTone();
    setFormSubmitted(false);
    setContactModalOpen(true);
  };

  const handleOpenBookCall = () => {
    playClickTone();
    setCallBooked(false);
    setBookCallModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    playClickTone();
    setFormSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  const handleCallSubmit = (e) => {
    e.preventDefault();
    if (!callEmail.trim()) return;
    playClickTone();
    setCallBooked(true);
    setCallEmail('');
  };

  const openProjectDetail = (project) => {
    setSelectedCertificate(null);
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeProjectDetail = () => {
    setSelectedProject(null);
    window.setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const openCertificateDetail = (certificate) => {
    setSelectedProject(null);
    setSelectedCertificate(certificate);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeCertificateDetail = () => {
    setSelectedCertificate(null);
    window.setTimeout(() => {
      const el = document.getElementById('certifications');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <>
      <div className="page-shell">
        <SkyBackdrop theme={theme} />
        <Navbar
          activeSection={activeSection}
          onOpenContact={handleOpenContact}
          onNavigateSection={() => {
            setSelectedProject(null);
            setSelectedCertificate(null);
          }}
        />

        <main className="container main-stack">
          {selectedProject ? (
            <ProjectDetailView
              project={selectedProject}
              projects={PROJECTS}
              onBack={closeProjectDetail}
              onSelectProject={openProjectDetail}
            />
          ) : selectedCertificate ? (
            <CertificateDetailView
              certificate={selectedCertificate}
              certificates={CERTIFICATIONS}
              onBack={closeCertificateDetail}
              onSelectCertificate={openCertificateDetail}
            />
          ) : (
            <>
              <Hero onOpenContact={handleOpenContact} />
              <AboutSection
                onOpenAboutModal={() => setAboutModalOpen(true)}
                onOpenBookCall={handleOpenBookCall}
                onOpenResume={() => setResumeModalOpen(true)}
              />
              <GithubHeatmap />
              <ExperienceSection onOpenFullExperience={() => setExpModalOpen(true)} />
              <ProjectsSection onSelectProject={openProjectDetail} />
              <CertificationsSection onSelectCertificate={openCertificateDetail} />
              <TechStackSection />
              <InsightsBlock />
              <ContactSection
                onOpenContact={handleOpenContact}
                onOpenBookCall={handleOpenBookCall}
              />
            </>
          )}
        </main>

        <Footer />
      </div>

      <FloatingControls
        theme={theme}
        onToggleTheme={toggleTheme}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      <MusicPlayer soundEnabled={soundEnabled} />
      <OnekoCompanion />

      {/* About Me Modal */}
      <Modal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        badge="01. About Me"
        title="More About Sibsankar Maity"
      >
        <div className="modal-about-content">
          <p className="modal-lead">{PERSONAL_INFO.aboutExtended.philosophy}</p>

          <div className="modal-info-grid">
            <div className="modal-info-box">
              <div className="modal-info-label">
                <GraduationCap size={16} />
                <span>Education</span>
              </div>
              <p>{PERSONAL_INFO.aboutExtended.education}</p>
            </div>
            <div className="modal-info-box">
              <div className="modal-info-label">
                <Compass size={16} />
                <span>Core Focus</span>
              </div>
              <p>{PERSONAL_INFO.aboutExtended.focus}</p>
            </div>
          </div>

          <div className="modal-highlights">
            <h4>What I&apos;m Currently Building</h4>
            <ul>
              {PERSONAL_INFO.aboutExtended.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Modal>

      {/* Full Experience Modal */}
      <Modal
        isOpen={expModalOpen}
        onClose={() => setExpModalOpen(false)}
        badge="03. Experience"
        title="Full Experience Timeline"
      >
        <div className="modal-exp-list">
          {EXPERIENCE_DATA.map((item) => (
            <div key={item.id} className="modal-exp-item">
              <div className="modal-exp-head">
                <strong>{item.role}</strong>
                <span>
                  {item.startDate} – {item.endDate}
                </span>
              </div>
              <p className="modal-exp-org">{item.organization}</p>
              <p className="modal-exp-summary">{item.summary}</p>
              <ul>
                {item.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Modal>

      {/* Project Detail Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        badge={selectedProject?.category}
        title={selectedProject?.title || ''}
      >
        {selectedProject && (
          <div className="modal-project-content">
            <div className="modal-project-img-wrap">
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>
            <p className="modal-project-desc">{selectedProject.longDescription}</p>
            <div className="modal-project-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="modal-tag-pill">
                  {tag}
                </span>
              ))}
            </div>
            <div className="modal-project-actions">
              {selectedProject.liveUrl ? (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Open Live Preview</span>
                  <ExternalLink size={16} />
                </a>
              ) : (
                <span className="btn btn-secondary" aria-label="Deployment in progress">
                  <span>In Progress (Not Deployed Yet)</span>
                </span>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} />
                <span>Source Code</span>
              </a>
            </div>
          </div>
        )}
      </Modal>

      {/* Contact Modal */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        badge="08. Contact"
        title="Let's Work Together"
      >
        {formSubmitted ? (
          <div className="form-success-state">
            <CheckCircle2 size={42} strokeWidth={2} className="success-icon" />
            <h4>Message Sent!</h4>
            <p>
              Thanks for reaching out. You can also write directly to{' '}
              <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setContactModalOpen(false)}
            >
              Done
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleFormSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="John Doe"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="john@example.com"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Project Details</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Tell me about your idea, timeline, or how we can collaborate..."
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
              />
            </div>

            <button type="submit" className="btn btn-primary form-submit-btn">
              <span>Send Message</span>
              <Send size={16} />
            </button>
          </form>
        )}
      </Modal>

      {/* Book a Call Modal */}
      <Modal
        isOpen={bookCallModalOpen}
        onClose={() => setBookCallModalOpen(false)}
        badge="Schedule"
        title="Book a Quick Call"
      >
        {callBooked ? (
          <div className="form-success-state">
            <CheckCircle2 size={42} strokeWidth={2} className="success-icon" />
            <h4>Call Request Noted!</h4>
            <p>
              Selected <strong>{callDuration}</strong> at <strong>{callSlot}</strong>. Feel free to
              also email <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setBookCallModalOpen(false)}
            >
              Done
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleCallSubmit}>
            <div className="form-field">
              <label>Call Duration</label>
              <div className="slot-pills-row">
                {['15 min', '30 min'].map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    className={`slot-pill-btn ${callDuration === dur ? 'is-selected' : ''}`}
                    onClick={() => setCallDuration(dur)}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label>Preferred Time Slot</label>
              <div className="slot-pills-row">
                {['10:30 AM IST', '04:00 PM IST', '08:30 PM IST'].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`slot-pill-btn ${callSlot === slot ? 'is-selected' : ''}`}
                    onClick={() => setCallSlot(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="call-email">Your Email for Calendar Invite</label>
              <input
                id="call-email"
                type="email"
                required
                placeholder="you@example.com"
                value={callEmail}
                onChange={(e) => setCallEmail(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary form-submit-btn">
              <Calendar size={16} />
              <span>Confirm {callDuration} Call</span>
            </button>
          </form>
        )}
      </Modal>

      {/* Resume / CV Modal */}
      <Modal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        badge="Resume / CV"
        title="Sibsankar Maity — Resume"
      >
        <div className="modal-about-content">
          <iframe
            src={PERSONAL_INFO.resumeUrl}
            title="Sibsankar Maity Resume"
            className="resume-preview-frame"
          />
          <div className="modal-project-actions">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Sibsankar-Maity-Resume.pdf"
              className="btn btn-primary"
            >
              <FileDown size={16} />
              <span>Download Resume (PDF)</span>
            </a>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <span>Open Full PDF</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </Modal>
    </>
  );
}
