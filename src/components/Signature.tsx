import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { layoutSignatureText } from '../lib/signature-paths';

export type SignatureInkMode = 'calligraphy' | 'outline';

export interface SignatureProps {
  text?: string;
  color?: string;
  duration?: number;
  delay?: number;
  strokeWidth?: number;
  inkMode?: SignatureInkMode;
  size?: 'sm' | 'md' | 'lg';
  inView?: boolean;
  once?: boolean;
  replayKey?: number;
  className?: string;
}

const SIZE_HEIGHTS: Record<NonNullable<SignatureProps['size']>, string> = {
  sm: '44px',
  md: '64px',
  lg: '92px',
};

export function Signature({
  text = 'Siba',
  color = 'var(--text-primary, currentColor)',
  duration = 1.25,
  delay = 0,
  strokeWidth = 2.2,
  inkMode = 'calligraphy',
  size = 'lg',
  inView = true,
  once = true,
  replayKey = 0,
  className = '',
}: SignatureProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [localReplay, setLocalReplay] = useState(0);
  const rawId = useId().replace(/:/g, '');
  const maskId = `signature-reveal-${rawId}`;

  const layout = useMemo(() => layoutSignatureText(text), [text]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setHasEntered(true);
      return;
    }

    if (!inView) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setHasEntered(false);
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, once]);

  const active = inView ? hasEntered : true;
  const stagger = Math.min(0.14, 0.85 / Math.max(1, layout.glyphs.length));

  const handleReplay = () => {
    setHasEntered(false);
    requestAnimationFrame(() => {
      setLocalReplay((n) => n + 1);
      setHasEntered(true);
    });
  };

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`${text.trim() || 'Siba'} signature`}
      className={`compose-signature-wrap ${className}`}
    >
      <div className="compose-signature-stage">
        <svg
          key={`${text}-${inkMode}-${replayKey}-${localReplay}`}
          viewBox={layout.viewBox}
          fill="none"
          aria-hidden="true"
          className="compose-signature-svg"
          style={{ height: SIZE_HEIGHTS[size], width: 'auto', maxWidth: '100%' }}
        >
          {inkMode === 'calligraphy' && (
            <defs>
              <mask
                id={maskId}
                maskUnits="userSpaceOnUse"
                x={0}
                y={0}
                width={layout.width}
                height={layout.height}
              >
                {layout.glyphs.map((g, i) => (
                  <g key={i} transform={`translate(${g.x.toFixed(1)}, ${g.y.toFixed(1)})`}>
                    <path
                      d={g.d}
                      pathLength={1}
                      stroke="white"
                      strokeWidth={22}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={active ? 'signature-stroke' : 'signature-hidden'}
                      style={
                        active
                          ? {
                              animationDuration: `${duration}s`,
                              animationDelay: `${delay + i * stagger}s`,
                            }
                          : undefined
                      }
                    />
                  </g>
                ))}
              </mask>
            </defs>
          )}

          {/* Delicate nib outline pass */}
          {layout.glyphs.map((g, i) => (
            <g key={i} transform={`translate(${g.x.toFixed(1)}, ${g.y.toFixed(1)})`}>
              <path
                d={g.d}
                pathLength={1}
                stroke={color}
                strokeWidth={strokeWidth}
                strokeOpacity={inkMode === 'outline' ? 1 : 0.35}
                vectorEffect="non-scaling-stroke"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={active ? 'signature-stroke' : 'signature-hidden'}
                style={
                  active
                    ? {
                        animationDuration: `${duration}s`,
                        animationDelay: `${delay + i * stagger}s`,
                      }
                    : undefined
                }
              />
            </g>
          ))}

          {/* Masked calligraphy ink fill pass */}
          {inkMode === 'calligraphy' && (
            <g mask={`url(#${maskId})`}>
              {layout.glyphs.map((g, i) => (
                <g key={i} transform={`translate(${g.x.toFixed(1)}, ${g.y.toFixed(1)})`}>
                  <path d={g.d} fill={color} />
                </g>
              ))}
            </g>
          )}
        </svg>

        <button
          type="button"
          className="sig-replay-btn"
          onClick={handleReplay}
          title="Replay signature animation"
          aria-label="Replay signature animation"
        >
          <RotateCcw size={13} strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
}

export default Signature;
