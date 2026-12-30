import React, { useEffect, useState } from 'react';
import { FileText, Volume2, VolumeX, Sun, MoonStar } from 'lucide-react';

export default function FloatingControls({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenResume,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      className={`floating-control-panel ${scrolled ? 'is-scrolled' : ''}`}
      aria-label="Quick Floating Controls"
    >
      <button
        type="button"
        className="float-ctrl-btn"
        onClick={onOpenResume}
        title="Download / Preview Resume (CV)"
        aria-label="Download or preview resume"
      >
        <FileText size={17} strokeWidth={2.2} />
      </button>

      <button
        type="button"
        className={`float-ctrl-btn ${!soundEnabled ? 'is-muted' : ''}`}
        onClick={onToggleSound}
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
        onClick={onToggleTheme}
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
