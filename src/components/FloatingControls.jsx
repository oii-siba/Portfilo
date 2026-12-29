import React, { useEffect, useRef, useState } from 'react';
import { FileText, Volume2, VolumeX, Sun, MoonStar } from 'lucide-react';

export default function FloatingControls({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenResume,
}) {
  const panelRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const onOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setExpanded(false);
      }
    };
    document.addEventListener('pointerdown', onOutside);
    return () => document.removeEventListener('pointerdown', onOutside);
  }, [expanded]);

  const handleMobileAction = (action) => (e) => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768 && !expanded) {
      e.preventDefault();
      e.stopPropagation();
      setExpanded(true);
      return;
    }
    action();
  };

  return (
    <aside
      ref={panelRef}
      className={`floating-control-panel ${scrolled ? 'is-scrolled' : ''} ${
        expanded ? 'is-expanded' : ''
      }`}
      aria-label="Quick Floating Controls"
      onMouseEnter={() => {
        if (typeof window !== 'undefined' && window.innerWidth <= 768) {
          setExpanded(true);
        }
      }}
      onMouseLeave={() => {
        if (typeof window !== 'undefined' && window.innerWidth <= 768) {
          setExpanded(false);
        }
      }}
    >
      <button
        type="button"
        className="float-ctrl-btn"
        onClick={handleMobileAction(onOpenResume)}
        title="Download / Preview Resume (CV)"
        aria-label="Download or preview resume"
      >
        <FileText size={17} strokeWidth={2.2} />
      </button>

      <button
        type="button"
        className={`float-ctrl-btn ${!soundEnabled ? 'is-muted' : ''}`}
        onClick={handleMobileAction(onToggleSound)}
        title={soundEnabled ? 'Sound ON (Click to mute)' : 'Sound OFF (Click to enable)'}
        aria-label={soundEnabled ? 'Turn sound off' : 'Turn sound on'}
        aria-pressed={soundEnabled}
      >
        {soundEnabled ? (
          <Volume2 size={17} strokeWidth={2.2} />
        ) : (
          <VolumeX size={17} strokeWidth={2.2} />
        )}
      </button>

      <button
        type="button"
        className="float-ctrl-btn"
        onClick={handleMobileAction(onToggleTheme)}
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {theme === 'light' ? (
          <MoonStar size={17} strokeWidth={2.2} />
        ) : (
          <Sun size={17} strokeWidth={2.2} />
        )}
      </button>
    </aside>
  );
}
