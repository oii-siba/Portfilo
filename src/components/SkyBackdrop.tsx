import { useEffect, useId, useState } from 'react';
import {
  MapPin,
  Clock,
  Sun,
  Moon,
  CloudSun,
  Cloud,
  CloudFog,
  CloudRain,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface WeatherState {
  tempC: number | null;
  condition: string;
  code: number | null;
}

type RGB = [number, number, number];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpColor(c1: RGB, c2: RGB, t: number): string {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return `rgb(${r}, ${g}, ${b})`;
}

function sampleGradient(stops: { at: number; color: RGB }[], t: number): string {
  if (t <= stops[0].at) return lerpColor(stops[0].color, stops[0].color, 0);
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (t >= a.at && t <= b.at) {
      const local = (t - a.at) / (b.at - a.at || 1);
      return lerpColor(a.color, b.color, local);
    }
  }
  const last = stops[stops.length - 1].color;
  return lerpColor(last, last, 0);
}

const SKY_TOP_STOPS: { at: number; color: RGB }[] = [
  { at: 0, color: [104, 148, 194] },   // Crisp daytime sky
  { at: 0.32, color: [134, 160, 206] }, // Soft afternoon blue
  { at: 0.58, color: [122, 136, 188] }, // Dreamy sunset lavender-blue
  { at: 0.8, color: [42, 50, 96] },     // Twilight indigo
  { at: 1, color: [9, 15, 36] },        // Midnight sky
];

const SKY_MID_STOPS: { at: number; color: RGB }[] = [
  { at: 0, color: [176, 204, 230] },   // Soft horizon blue
  { at: 0.32, color: [248, 212, 164] }, // Warm champagne gold
  { at: 0.58, color: [246, 178, 146] }, // Soft apricot-rose sunset
  { at: 0.8, color: [112, 84, 136] },   // Soft dusk plum
  { at: 1, color: [20, 32, 64] },       // Deep night indigo
];

function weatherCodeToLabel(code: number): string {
  if (code === 0) return 'clear sky';
  if (code <= 3) return 'partly cloudy';
  if (code <= 48) return 'misty';
  if (code <= 67) return 'light rain';
  if (code <= 77) return 'chilly';
  if (code <= 82) return 'showers';
  return 'overcast';
}

function getLocalClock(): string {
  try {
    return (
      new Intl.DateTimeFormat('en-US', {
        timeZone: PERSONAL_INFO.timezone,
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
        .format(new Date())
        .toLowerCase() + ' IST'
    );
  } catch {
    return 'local time';
  }
}

function WeatherConditionIcon({
  code,
  isNight,
}: {
  code: number | null;
  isNight: boolean;
}) {
  if (code === null || code === 0) {
    return isNight ? (
      <Moon size={13} strokeWidth={2.2} />
    ) : (
      <Sun size={13} strokeWidth={2.2} />
    );
  }
  if (code <= 3) return <CloudSun size={13} strokeWidth={2.2} />;
  if (code <= 48) return <CloudFog size={13} strokeWidth={2.2} />;
  if (code <= 82) return <CloudRain size={13} strokeWidth={2.2} />;
  return <Cloud size={13} strokeWidth={2.2} />;
}

export default function SkyBackdrop({ theme }: { theme: 'light' | 'dark' }) {
  const uid = useId().replace(/:/g, '');
  const cloudFilterId = `sky-cloud-${uid}`;
  const [weather, setWeather] = useState<WeatherState>({
    tempC: null,
    condition: 'clear sky',
    code: null,
  });
  const [timeStr, setTimeStr] = useState<string>(() => getLocalClock());
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setTimeStr(getLocalClock()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadWeather() {
      try {
        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=22.1422&longitude=87.7720&current=temperature_2m,weather_code'
        );
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled || !data?.current) return;
        const code = Number(data.current.weather_code);
        setWeather({
          tempC: Math.round(data.current.temperature_2m),
          condition: weatherCodeToLabel(code),
          code,
        });
      } catch {
        // Keep graceful fallback
      }
    }
    loadWeather();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(p);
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
  }, []);

  const p = theme === 'dark' ? 1 : scrollProgress;
  const topColor = sampleGradient(SKY_TOP_STOPS, p);
  const midColor = sampleGradient(SKY_MID_STOPS, p);

  // Sun descends smoothly across the sky and sets below the horizon
  const sunTopPct = lerp(16, 102, Math.min(1, p * 1.18));
  const sunLeftPct = lerp(72, 82, p);
  const sunOpacity = p < 0.7 ? 0.95 : Math.max(0, 0.95 * (1 - (p - 0.7) / 0.22));
  const sunColor =
    p < 0.3
      ? '#FFF8DC'
      : p < 0.62
        ? '#FF9E44'
        : '#F43F46';

  // Sunset horizon bloom peaks around p = 0.55
  const horizonGlowOpacity =
    p < 0.2
      ? 0
      : p < 0.58
        ? ((p - 0.2) / 0.38) * 0.62
        : Math.max(0, 0.62 * (1 - (p - 0.58) / 0.35));

  // Crescent moon rises softly into the exact sky position of the sun
  const moonOpacity = p < 0.72 ? 0 : Math.min(0.95, (p - 0.72) / 0.24);
  const moonTopPct = theme === 'dark' ? 16 : lerp(32, 16, Math.max(0, (p - 0.72) / 0.28));

  // Stars fade in smoothly during twilight -> night and stay steady at bottom
  const starsOpacity = p < 0.6 ? 0 : Math.min(0.98, ((p - 0.6) / 0.35) * 0.98);
  const nightWashOpacity = p < 0.68 ? 0 : Math.min(0.96, ((p - 0.68) / 0.26) * 0.96);
  const cloudOpacity = Math.max(0.16, 0.75 - p * 0.54);

  return (
    <div className={`sky-backdrop-wrap ${theme === 'dark' || p > 0.74 ? 'is-night' : 'is-day'}`}>
      {/* Full-Viewport Night Wash so Night View clearly transforms the whole background */}
      <div
        className="sky-night-fullwash"
        aria-hidden="true"
        style={{ opacity: theme === 'dark' ? 0 : nightWashOpacity }}
      />

      <div
        className="sky-clouds-layer"
        aria-hidden="true"
        style={{
          background: `linear-gradient(180deg, ${topColor} 0%, ${midColor} 56%, transparent 100%)`,
        }}
      >
        <svg className="sr-only-svg" focusable="false">
          <defs>
            <filter id={cloudFilterId}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.028"
                numOctaves="4"
                seed="7"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.55 -0.18"
              />
            </filter>
          </defs>
        </svg>

        {/* Warm Sunset Horizon Bloom */}
        <div
          className="sky-horizon-glow"
          style={{ opacity: horizonGlowOpacity }}
        />

        {/* Golden Afternoon Sunbeams (Bikaler View) */}
        <div
          className="sky-sunbeams"
          style={{
            opacity: horizonGlowOpacity * 0.65,
            left: `${sunLeftPct}%`,
            top: `${sunTopPct}%`,
          }}
        />

        {/* Soft Night Aurora Mist (Night View) */}
        <div
          className="sky-night-aurora"
          style={{ opacity: starsOpacity * 0.85 }}
        />

        {/* Shooting Star (Night View) */}
        {starsOpacity > 0.4 && <div className="sky-shooting-star" />}

        {/* Setting Sun */}
        <div
          className="sky-sun-orb"
          style={{
            top: `${sunTopPct}%`,
            left: `${sunLeftPct}%`,
            opacity: sunOpacity,
            backgroundColor: sunColor,
            boxShadow: `0 0 36px 10px ${sunColor}, 0 0 84px 26px rgba(255, 135, 61, ${
              sunOpacity * 0.45
            })`,
          }}
        />

        {/* Rising Crescent Moon at Night */}
        <svg
          viewBox="0 0 36 36"
          className="sky-moon-orb"
          style={{
            top: `${moonTopPct}%`,
            opacity: moonOpacity,
          }}
          aria-hidden="true"
        >
          <path
            d="M24.8 25.4A12.5 12.5 0 0 1 13.6 5.2a12.8 12.8 0 1 0 16.4 16.4 12.4 12.4 0 0 1-5.2 3.8Z"
            fill="#F8FAFC"
          />
        </svg>

        <div
          className="sky-cloud-texture"
          style={{ filter: `url(#${cloudFilterId})`, opacity: cloudOpacity }}
        />
        <div className="sky-cloud-band sky-cloud-band-1" style={{ opacity: cloudOpacity }} />
        <div className="sky-cloud-band sky-cloud-band-2" style={{ opacity: cloudOpacity * 0.8 }} />

        {/* Dual-Layer Twinkling Stars */}
        <div className="sky-stars-layer" style={{ opacity: starsOpacity }} />
        <div className="sky-stars-twinkle" style={{ opacity: starsOpacity * 0.9 }} />
      </div>

      {/* Top Live Weather, Location, Time & Handwritten Sky Note */}
      <div className="container sky-meta-bar">
        <div className="sky-weather-cluster">
          <div className="sky-weather-pill" aria-label="Live location, weather, and local time">
            <span className="sky-meta-item">
              <MapPin size={12} strokeWidth={2.3} aria-hidden="true" />
              <span>Purba Medinipur, WB</span>
            </span>
            <span className="sky-meta-sep" aria-hidden="true">·</span>
            <span className="sky-meta-item">
              <WeatherConditionIcon code={weather.code} isNight={p >= 0.72} />
              <span>
                {weather.tempC !== null
                  ? `${weather.tempC}°C, ${weather.condition}`
                  : weather.condition}
              </span>
            </span>
            <span className="sky-meta-sep" aria-hidden="true">·</span>
            <span className="sky-meta-item">
              <Clock size={12} strokeWidth={2.3} aria-hidden="true" />
              <span>{timeStr}</span>
            </span>
          </div>

          <span className="sky-hand-note" aria-hidden="true">
            <svg viewBox="0 0 42 18" className="sky-arrow-svg" fill="none">
              <path
                d="M38 5 C26 14, 14 14, 4 7 M9 4 L3 7 L7 12"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>that&apos;s the sky where i am</span>
          </span>
        </div>
      </div>

      <span className="sky-hand-note sky-dark-hint" aria-hidden="true">
        <span>psst. try the {theme === 'light' ? 'dark' : 'light'} side</span>
        <svg viewBox="0 0 40 20" className="sky-arrow-svg" fill="none">
          <path
            d="M3 14 C16 14, 28 10, 35 4 M29 4 L36 3 L34 10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
}
