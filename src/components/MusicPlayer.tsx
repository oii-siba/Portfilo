import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { SPOTIFY_CONFIG } from '../data/portfolioData';

export interface MusicTrack {
  title: string;
  artists: string;
  durationMs: number;
  cover?: string;
  palette?: [string, string, string];
  songUrl?: string;
}

export const DEMO_TRACKS: MusicTrack[] = [
  {
    title: 'Velvet Static',
    artists: 'Lumen Drive, Ava Kessler, Northbound',
    durationMs: 156_000,
    palette: ['#5b0f14', '#c2412b', '#f4b860'],
  },
  {
    title: 'Glass Harbour',
    artists: 'Mira Okafor, Tidepool',
    durationMs: 203_000,
    palette: ['#0b2a4a', '#2f7fd1', '#9be3f5'],
  },
  {
    title: 'Paper Satellites',
    artists: 'Hollow Pines',
    durationMs: 178_000,
    palette: ['#1d1240', '#7b3fe4', '#f08fd0'],
  },
];

const SPOTIFY_GREEN = '#1DB954';
const CARD_W = 300;
const CARD_H = 208;
const DROP = 24;
const GAP = 12;
const GUTTER = 24;

const LIQUID =
  'transform 520ms cubic-bezier(0.34, 1.42, 0.64, 1), width 520ms cubic-bezier(0.34, 1.42, 0.64, 1), height 520ms cubic-bezier(0.34, 1.42, 0.64, 1), border-radius 520ms cubic-bezier(0.34, 1.42, 0.64, 1)';

function formatTime(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

function WavesMark({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
      <circle cx="12" cy="12" r="12" fill={color} />
      <path
        d="M6.2 9.2c3.9-1.2 8.3-.9 11.6 1.1"
        stroke="#FFFFFF"
        strokeOpacity=".96"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M6.9 12.6c3.2-.9 6.7-.6 9.5 1"
        stroke="#FFFFFF"
        strokeOpacity=".96"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M7.6 15.7c2.5-.6 5.1-.4 7.3.8"
        stroke="#FFFFFF"
        strokeOpacity=".96"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function PlayPauseIcon({ playing }: { playing: boolean }) {
  return (
    <span className="mp-play-icon-wrap">
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={`mp-icon-svg ${playing ? 'is-hidden' : 'is-visible'}`}
      >
        <path
          d="M4.5 2.9v10.2c0 .7.8 1.1 1.4.7l7.6-5.1c.5-.4.5-1.1 0-1.5L5.9 2.2c-.6-.4-1.4 0-1.4.7Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={`mp-icon-svg ${playing ? 'is-visible' : 'is-hidden'}`}
      >
        <rect x="3.5" y="2.5" width="3" height="11" rx="1.1" fill="currentColor" />
        <rect x="9.5" y="2.5" width="3" height="11" rx="1.1" fill="currentColor" />
      </svg>
    </span>
  );
}

function Cover({
  track,
  playing,
  grainId,
}: {
  track: MusicTrack;
  playing: boolean;
  grainId: string;
}) {
  const [base, glow, light] = track.palette ?? ['#27272a', '#52525b', '#a1a1aa'];
  return (
    <div className="mp-cover-bg" style={{ backgroundColor: base }}>
      <div className={`mp-cover-motion ${playing ? 'is-playing' : ''}`}>
        {track.cover ? (
          <img src={track.cover} alt="" className="mp-cover-img" />
        ) : (
          <div
            className="mp-cover-gradient"
            style={{
              background: `radial-gradient(60% 70% at 78% 18%, ${light} 0%, transparent 60%), radial-gradient(70% 80% at 18% 78%, ${glow} 0%, transparent 65%), radial-gradient(40% 40% at 50% 50%, ${glow}aa 0%, transparent 70%), ${base}`,
            }}
          />
        )}
      </div>
      {!track.cover && (
        <svg aria-hidden="true" className="mp-cover-grain">
          <filter id={grainId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${grainId})`} />
        </svg>
      )}
    </div>
  );
}

export interface MusicPlayerProps {
  soundEnabled?: boolean;
  tracks?: MusicTrack[];
  trigger?: 'hover' | 'pinned';
  accent?: string;
  autoAdvance?: boolean;
}

export default function MusicPlayer({
  soundEnabled = true,
  tracks = DEMO_TRACKS,
  trigger = 'hover',
  accent = SPOTIFY_GREEN,
  autoAdvance = true,
}: MusicPlayerProps) {
  const filterId = `mp-goo-${useId().replace(/:/g, '')}`;
  const chipRef = useRef<HTMLButtonElement | null>(null);
  const closeTimer = useRef<number | null>(null);

  const pinned = trigger === 'pinned';
  const [hovered, setHoveredState] = useState(false);
  const [gooey, setGooey] = useState(false);
  const [chip, setChip] = useState({ w: 236, h: 32 });
  const [cardW, setCardW] = useState(CARD_W);
  const anchorRef = useRef<HTMLElement | null>(null);
  const isTouchInteractionRef = useRef(false);

  const [spotifyTrack, setSpotifyTrack] = useState<MusicTrack | null>(null);
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [scrub, setScrub] = useState<number | null>(null);

  // Live polling: tries /api/spotify first, falls back directly to ListenBrainz (CORS=*)
  useEffect(() => {
    let cancelled = false;
    const LB_USER = encodeURIComponent('Sibsankar Maity');

    const applyTrack = (
      next: {
        title: string;
        artists: string;
        durationMs: number;
        cover?: string;
        songUrl?: string;
        isPlaying: boolean;
        progressMs?: number;
      }
    ) => {
      if (cancelled) return;
      setSpotifyTrack({
        title: next.title,
        artists: next.artists,
        durationMs: next.durationMs || 180_000,
        cover: next.cover,
        songUrl: next.songUrl,
      });
      if (typeof next.progressMs === 'number') {
        posRef.current = next.progressMs;
        setPosition(next.progressMs);
      }
      setPlaying(next.isPlaying);
    };

    const fetchCoverFallback = async (title: string, artists: string) => {
      try {
        const res = await fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(
            `${title} ${artists}`
          )}&media=music&limit=1`
        );
        if (!res.ok) return '';
        const json = await res.json();
        const art = json?.results?.[0]?.artworkUrl100;
        return typeof art === 'string' ? art.replace('100x100bb', '600x600bb') : '';
      } catch {
        return '';
      }
    };

    const fetchDirectListenBrainz = async () => {
      try {
        const nowRes = await fetch(
          `https://api.listenbrainz.org/1/user/${LB_USER}/playing-now`,
          { cache: 'no-store' }
        );
        if (nowRes.ok) {
          const nowJson = await nowRes.json();
          const l = nowJson?.payload?.listens?.[0];
          const meta = l?.track_metadata;
          if (meta?.track_name) {
            const artists = meta.artist_name || 'Spotify';
            const cover = await fetchCoverFallback(meta.track_name, artists);
            applyTrack({
              title: meta.track_name,
              artists,
              durationMs: Number(meta.additional_info?.duration_ms) || 180_000,
              cover,
              songUrl: meta.additional_info?.spotify_id || meta.additional_info?.origin_url || '',
              isPlaying: true,
              progressMs: 12_000,
            });
            return;
          }
        }

        const recRes = await fetch(
          `https://api.listenbrainz.org/1/user/${LB_USER}/listens?count=1`,
          { cache: 'no-store' }
        );
        if (recRes.ok) {
          const recJson = await recRes.json();
          const l = recJson?.payload?.listens?.[0];
          const meta = l?.track_metadata;
          if (meta?.track_name) {
            const artists = meta.artist_name || 'Spotify';
            const cover = await fetchCoverFallback(meta.track_name, artists);
            applyTrack({
              title: meta.track_name,
              artists,
              durationMs: Number(meta.additional_info?.duration_ms) || 180_000,
              cover,
              songUrl: meta.additional_info?.spotify_id || meta.additional_info?.origin_url || '',
              isPlaying: false,
              progressMs: 0,
            });
          }
        }
      } catch {
        // Keep fallback demo track when offline
      }
    };

    const fetchSpotify = async () => {
      if (SPOTIFY_CONFIG.apiEndpoint) {
        try {
          const res = await fetch(SPOTIFY_CONFIG.apiEndpoint, { cache: 'no-store' });
          const ct = res.headers.get('content-type') || '';
          if (res.ok && ct.includes('application/json')) {
            const data = await res.json();
            if (data?.title) {
              const cover =
                data.cover || (await fetchCoverFallback(data.title, data.artists || ''));
              applyTrack({
                title: data.title,
                artists: data.artists || 'Spotify',
                durationMs: data.durationMs || 180_000,
                cover,
                songUrl: data.songUrl,
                isPlaying: Boolean(data.isPlaying),
                progressMs: typeof data.progressMs === 'number' ? data.progressMs : 0,
              });
              return;
            }
          }
        } catch {
          // Fall through to direct ListenBrainz fetch
        }
      }
      await fetchDirectListenBrainz();
    };

    fetchSpotify();
    const timer = window.setInterval(fetchSpotify, SPOTIFY_CONFIG.pollIntervalMs);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  const track = spotifyTrack ?? tracks[index % tracks.length];
  const open = pinned || hovered;

  useEffect(() => {
    const updateWidth = () => {
      setCardW(Math.min(CARD_W, Math.max(248, window.innerWidth - 24)));
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    if (!hovered || pinned) return;
    const handleOutside = (e: PointerEvent) => {
      if (anchorRef.current && !anchorRef.current.contains(e.target as Node)) {
        setHovered(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [hovered, pinned]);

  useEffect(() => {
    const el = chipRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      setChip({ w: Math.round(el.offsetWidth), h: Math.round(el.offsetHeight) })
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    };
  }, []);

  const posRef = useRef(0);
  const endRef = useRef({ duration: track.durationMs, autoAdvance, count: tracks.length });
  useEffect(() => {
    endRef.current = { duration: track.durationMs, autoAdvance, count: tracks.length };
  }, [track.durationMs, autoAdvance, tracks.length]);

  const setPos = (v: number) => {
    posRef.current = v;
    setPosition(v);
  };

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      posRef.current += now - last;
      last = now;
      const { duration, autoAdvance: advance, count } = endRef.current;
      if (posRef.current >= duration) {
        if (!spotifyTrack && advance && count > 1) {
          posRef.current = 0;
          setIndex((i) => (i + 1) % count);
        } else {
          posRef.current = duration;
          setPosition(duration);
          setPlaying(false);
          return;
        }
      }
      setPosition(posRef.current);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, spotifyTrack]);

  const setHovered = useCallback((next: boolean) => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setHoveredState(next);
    if (next) {
      setGooey(true);
      return;
    }
    closeTimer.current = window.setTimeout(() => setGooey(false), 520);
  }, []);

  const togglePlay = () => {
    if (!playing && position >= track.durationMs) setPos(0);
    setPlaying((p) => !p);
  };

  const seekTo = (ratio: number) => {
    const r = Math.min(1, Math.max(0, ratio));
    setPos(r * track.durationMs);
  };

  const ratioAt = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  };

  const progress = scrub ?? Math.min(1, position / track.durationMs);
  const shownPosition =
    scrub != null ? scrub * track.durationMs : Math.min(position, track.durationMs);

  const label = `${playing ? 'now playing' : 'last played'} — ${track.title}, ${track.artists}${
    !soundEnabled ? ' (muted)' : ''
  }`;

  const layerW = cardW + GUTTER * 2;
  const layerH = CARD_H + GAP + chip.h + GUTTER;
  const chipLeft = layerW - GUTTER - chip.w;
  const restX = Math.round(chipLeft + chip.w / 2 - DROP / 2);
  const restY = Math.round(layerH - chip.h / 2 - DROP / 2);
  const openX = layerW - GUTTER - cardW;
  const openY = layerH - chip.h - GAP - CARD_H;

  const blob: React.CSSProperties = open
    ? {
        width: cardW,
        height: CARD_H,
        borderRadius: 18,
        transform: `translate3d(${openX}px, ${openY}px, 0) scale(1)`,
        transition: LIQUID,
      }
    : {
        width: DROP,
        height: DROP,
        borderRadius: DROP,
        transform: `translate3d(${restX}px, ${restY}px, 0) scale(0)`,
        transition: LIQUID,
      };

  const tab = open ? 0 : -1;

  return (
    <aside
      ref={anchorRef}
      className="mp-floating-anchor"
      aria-label="Spotify Music Player"
      onPointerDown={(e) => {
        isTouchInteractionRef.current = e.pointerType !== 'mouse';
      }}
      onMouseEnter={
        pinned
          ? undefined
          : () => {
              if (!isTouchInteractionRef.current) setHovered(true);
            }
      }
      onMouseLeave={
        pinned
          ? undefined
          : () => {
              if (!isTouchInteractionRef.current) setHovered(false);
            }
      }
      onFocus={
        pinned
          ? undefined
          : () => {
              if (!isTouchInteractionRef.current) setHovered(true);
            }
      }
      onBlur={
        pinned
          ? undefined
          : (e) => {
              if (
                !isTouchInteractionRef.current &&
                !e.currentTarget.contains(e.relatedTarget as Node | null)
              ) {
                setHovered(false);
              }
            }
      }
    >
      <svg aria-hidden="true" className="sr-only-svg" focusable="false">
        <defs>
          <filter
            id={filterId}
            x="-80%"
            y="-80%"
            width="260%"
            height="260%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      {(open || gooey) && (
        <div
          className="mp-goo-layer"
          style={{ width: layerW, height: layerH, right: -12 }}
          aria-hidden={!open}
        >
          <div
            className="mp-goo-silhouette"
            style={gooey && !pinned ? { filter: `url(#${filterId})` } : undefined}
          >
            <div
              className="mp-goo-chip-shadow"
              style={{ width: chip.w, height: chip.h, left: chipLeft, top: layerH - chip.h }}
            />
            <div className="mp-goo-blob" style={blob} />
          </div>

          <div className={`mp-card-shell ${open ? 'is-open' : ''}`} style={blob}>
            <div
              className={`mp-card-inner ${open ? 'is-open' : ''}`}
              style={{ width: cardW - 12, height: CARD_H - 12 }}
            >
              <div className="mp-cover-frame">
                <Cover track={track} playing={playing} grainId={`${filterId}-grain`} />
                <div className="mp-cover-scrim" />
                <div key={`${track.title}-${index}`} className="mp-rise mp-track-meta">
                  <p className="mp-track-title">{track.title}</p>
                  <p className="mp-track-artists">{track.artists}</p>
                </div>
              </div>

              <div className="mp-controls-bar">
                <button
                  type="button"
                  onClick={togglePlay}
                  tabIndex={tab}
                  aria-label={playing ? 'Pause' : 'Play'}
                  className="mp-play-btn"
                  style={{ backgroundColor: accent }}
                >
                  {playing && (
                    <span
                      aria-hidden="true"
                      className="mp-pulse mp-play-pulse"
                      style={{ backgroundColor: accent }}
                    />
                  )}
                  <span className="mp-play-icon-rel">
                    <PlayPauseIcon playing={playing} />
                  </span>
                </button>

                <span className="mp-time-text">{formatTime(shownPosition)}</span>

                <div
                  role="slider"
                  tabIndex={tab}
                  aria-label="Seek"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(track.durationMs / 1000)}
                  aria-valuenow={Math.round(shownPosition / 1000)}
                  aria-valuetext={`${formatTime(shownPosition)} of ${formatTime(track.durationMs)}`}
                  className="mp-scrub-track"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setScrub(ratioAt(e));
                  }}
                  onPointerMove={(e) => {
                    if (scrub != null) setScrub(ratioAt(e));
                  }}
                  onPointerUp={(e) => {
                    if (scrub == null) return;
                    seekTo(ratioAt(e));
                    setScrub(null);
                  }}
                  onPointerCancel={() => setScrub(null)}
                  onKeyDown={(e) => {
                    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                    e.preventDefault();
                    const step = 5000 / track.durationMs;
                    seekTo(progress + (e.key === 'ArrowRight' ? step : -step));
                  }}
                >
                  <div className="mp-scrub-rail">
                    <div
                      className="mp-scrub-fill"
                      style={{ width: `${progress * 100}%`, backgroundColor: accent }}
                    />
                    <div
                      className={`mp-scrub-thumb ${scrub != null ? 'is-active' : ''}`}
                      style={{ left: `${progress * 100}%` }}
                    />
                  </div>
                </div>

                <span className="mp-time-text">{formatTime(track.durationMs)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hover bridge across gap */}
      <div
        aria-hidden="true"
        className={`mp-hover-bridge ${open ? 'is-open' : ''}`}
        style={{ bottom: chip.h, height: GAP }}
      />

      {/* Handwritten listening note */}
      <span
        aria-hidden="true"
        className={`mp-listening-note ${open ? 'is-hidden' : ''}`}
      >
        <span>what i&apos;m listening to.</span>
        <svg viewBox="0 0 38 22" className="mp-listening-arrow" fill="none">
          <path
            d="M2 5 C16 2, 27 8, 33 18 M26 16 L33 19 L35 12"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <button
        ref={chipRef}
        type="button"
        onClick={pinned ? togglePlay : () => setHovered(!hovered)}
        aria-expanded={open}
        aria-label={pinned ? (playing ? 'Pause' : 'Play') : label}
        className="mp-chip-btn"
      >
        <span className="mp-chip-icon">
          <WavesMark color={accent} />
        </span>
        <span className="mp-chip-label">{label}</span>
      </button>
    </aside>
  );
}
