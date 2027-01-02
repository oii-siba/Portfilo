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
import { runLiquidInkTransition } from './lib/inkTransition';
import { PERSONAL_INFO, EXPERIENCE_DATA, PROJECTS, CERTIFICATIONS } from './data/portfolioData';

const SECTION_LABELS = {
  home: 'Home',
  about: 'About',
  experience: 'Experience',
  projects: 'Projects',
  certifications: 'Certifications',
  skills: 'Tech Stack',
  contact: 'Contact',
};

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
  const [homeScrollPct, setHomeScrollPct] = useState(0);

  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [expModalOpen, setExpModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [bookCallModalOpen, setBookCallModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formSending, setFormSending] = useState(false);
  const [formError, setFormError] = useState('');

  const [callDuration, setCallDuration] = useState('15 min');
  const [callSlot, setCallSlot] = useState('10:30 AM IST');
  const [customCallDate, setCustomCallDate] = useState('');
  const [customCallTime, setCustomCallTime] = useState('');
  const [callEmail, setCallEmail] = useState('');
  const [callBooked, setCallBooked] = useState(false);
  const [callSending, setCallSending] = useState(false);
  const [callError, setCallError] = useState('');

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

  useEffect(() => {
    if (selectedProject || selectedCertificate) return undefined;
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setHomeScrollPct(Math.min(100, Math.round((window.scrollY / max) * 100)));
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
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

  const inkTransitioningRef = useRef(false);

  const toggleTheme = (event) => {
    if (inkTransitioningRef.current) return;
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const rect = event?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : event?.clientX ?? window.innerWidth - 36;
    const y = rect ? rect.top + rect.height / 2 : event?.clientY ?? 32;

    inkTransitioningRef.current = true;
    runLiquidInkTransition({
      x,
      y,
      nextTheme,
      onSwitchTheme: () => {
        document.documentElement.setAttribute('data-theme', nextTheme);
        flushSync(() => {
          setTheme(nextTheme);
        });
      },
      onComplete: () => {
        inkTransitioningRef.current = false;
      },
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
    setFormError('');
    setContactModalOpen(true);
  };

  const handleOpenBookCall = () => {
    playClickTone();
    setCallBooked(false);
    setCallError('');
    setBookCallModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (formSending) return;
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    playClickTone();
    setFormSending(true);
    setFormError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name: formState.name.trim(),
          email: formState.email.trim(),
          message: formState.message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Could not send message. Please try again.');
      }
      setFormSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
    } catch (err) {
      setFormError(err?.message || 'Could not send message. Please try again.');
    } finally {
      setFormSending(false);
    }
  };

  const formatCustomSlot = () => {
    if (!customCallDate && !customCallTime) return '';
    const datePart = customCallDate
      ? new Date(`${customCallDate}T00:00:00`).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : '';
    let timePart = '';
    if (customCallTime) {
      const [hhStr, mmStr] = customCallTime.split(':');
      const hh = Number(hhStr);
      const suffix = hh >= 12 ? 'PM' : 'AM';
      const h12 = hh % 12 || 12;
      timePart = `${h12}:${mmStr} ${suffix}`;
    }
    return [datePart, timePart].filter(Boolean).join(' · ');
  };

  const resolvedCallSlot = callSlot === 'Custom' ? formatCustomSlot() : callSlot;

  const handleCallSubmit = async (e) => {
    e.preventDefault();
    if (callSending) return;
    if (!callEmail.trim()) return;
    if (callSlot === 'Custom' && (!customCallDate || !customCallTime)) {
      setCallError('Please select your preferred date and time.');
      return;
    }
    const finalSlot = callSlot === 'Custom' ? formatCustomSlot() : callSlot;
    playClickTone();
    setCallSending(true);
    setCallError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'call',
          email: callEmail.trim(),
          duration: callDuration,
          slot: finalSlot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Could not book call. Please try again.');
      }
      setCallBooked(true);
      setCallEmail('');
    } catch (err) {
      setCallError(err?.message || 'Could not book call. Please try again.');
    } finally {
      setCallSending(false);
    }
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

      {!selectedProject && !selectedCertificate && (
        <div className="pd-floating-pill" aria-hidden="true">
          <span className="pd-floating-dot" />
          <span className="pd-floating-label">
            {SECTION_LABELS[activeSection] || 'Home'}
          </span>
          <span
            className="pd-floating-ring"
            style={{
              background: `conic-gradient(#ffffff ${homeScrollPct * 3.6}deg, rgba(255,255,255,0.2) 0deg)`,
            }}
          >
            <span className="pd-floating-ring-inner" />
          </span>
        </div>
      )}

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

            {formError && <p className="form-error-msg">{formError}</p>}

            <button type="submit" className="btn btn-primary form-submit-btn" disabled={formSending}>
              <span>{formSending ? 'Sending...' : 'Send Message'}</span>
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
              Selected <strong>{callDuration}</strong> at{' '}
              <strong>{resolvedCallSlot || callSlot}</strong>. Feel free to also email{' '}
              <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>.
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
                {['10:30 AM IST', '04:00 PM IST', '08:30 PM IST', 'Custom'].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`slot-pill-btn ${callSlot === slot ? 'is-selected' : ''}`}
                    onClick={() => {
                      setCallSlot(slot);
                      setCallError('');
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {callSlot === 'Custom' && (
                <div className="custom-slot-inputs">
                  <input
                    type="date"
                    aria-label="Preferred Date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={customCallDate}
                    onChange={(e) => setCustomCallDate(e.target.value)}
                  />
                  <input
                    type="time"
                    aria-label="Preferred Time"
                    required
                    value={customCallTime}
                    onChange={(e) => setCustomCallTime(e.target.value)}
                  />
                </div>
              )}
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

            {callError && <p className="form-error-msg">{callError}</p>}

            <button type="submit" className="btn btn-primary form-submit-btn" disabled={callSending}>
              <Calendar size={16} />
              <span>{callSending ? 'Booking...' : `Confirm ${callDuration} Call`}</span>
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
