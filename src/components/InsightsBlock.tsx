import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ANALYTICS_CONFIG } from '../data/portfolioData';
import {
  fetchGlobalRealInsights,
  recordAndReadRealInsights,
  type InsightsSnapshot,
} from '../lib/realInsights';

type SeriesFilter = 'all' | 'visitors' | 'views';

/**
 * Fritsch-Carlson monotone cubic spline interpolation.
 */
function buildMonotoneSplinePath(points: { x: number; y: number }[]): string {
  const n = points.length;
  if (n === 0) return '';
  if (n === 1) return `M ${points[0].x} ${points[0].y}`;
  if (n === 2) return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;

  const dx: number[] = [];
  const dy: number[] = [];
  const slopes: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    const deltaX = points[i + 1].x - points[i].x || 1;
    const deltaY = points[i + 1].y - points[i].y;
    dx.push(deltaX);
    dy.push(deltaY);
    slopes.push(deltaY / deltaX);
  }

  const tangents: number[] = new Array(n).fill(0);
  tangents[0] = slopes[0];
  tangents[n - 1] = slopes[n - 2];

  for (let i = 1; i < n - 1; i++) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents[i] = 0;
    } else {
      const common = dx[i - 1] + dx[i];
      tangents[i] =
        (3 * common) / ((common + dx[i]) / slopes[i - 1] + (common + dx[i - 1]) / slopes[i]);
    }
  }

  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const step = dx[i] / 3;
    const cp1x = p0.x + step;
    const cp1y = p0.y + tangents[i] * step;
    const cp2x = p1.x - step;
    const cp2y = p1.y - tangents[i + 1] * step;
    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }

  return path;
}

export default function InsightsBlock() {
  const uid = useId().replace(/:/g, '');
  const fadeMaskId = `insights-fade-${uid}`;
  const fadeGradId = `insights-grad-${uid}`;

  const [snapshot, setSnapshot] = useState<InsightsSnapshot | null>(null);
  const [filter, setFilter] = useState<SeriesFilter>('all');
  const [scrubIndex, setScrubIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadInsights() {
      // If an external global analytics endpoint is configured, fetch from it first
      if (ANALYTICS_CONFIG.isConfigured && ANALYTICS_CONFIG.endpoint) {
        try {
          const res = await fetch(ANALYTICS_CONFIG.endpoint);
          if (res.ok) {
            const remote: InsightsSnapshot = await res.json();
            if (!cancelled && Array.isArray(remote.series) && remote.series.length > 0) {
              setSnapshot(remote);
              return;
            }
          }
        } catch {
          // Fall back to local cookie-free visit tracking
        }
      }

      // Shared global cookie-free visit tracking (same numbers across all devices)
      const globalReal = await fetchGlobalRealInsights();
      if (!cancelled && globalReal) {
        setSnapshot(globalReal);
        return;
      }

      // Offline fallback
      const localReal = recordAndReadRealInsights();
      if (!cancelled) {
        setSnapshot(localReal);
      }
    }

    loadInsights();
    return () => {
      cancelled = true;
    };
  }, []);

  const series = snapshot?.series ?? [];
  const width = 640;
  const height = 190;
  const padX = 12;
  const padY = 22;

  const maxVal = useMemo(
    () => Math.max(...series.map((d) => Math.max(d.visitors, d.views)), 4),
    [series]
  );

  const visitorCoords = useMemo(
    () =>
      series.map((d, i) => ({
        x: padX + (i / Math.max(1, series.length - 1)) * (width - padX * 2),
        y: height - padY - (d.visitors / maxVal) * (height - padY * 2),
      })),
    [series, maxVal]
  );

  const viewCoords = useMemo(
    () =>
      series.map((d, i) => ({
        x: padX + (i / Math.max(1, series.length - 1)) * (width - padX * 2),
        y: height - padY - (d.views / maxVal) * (height - padY * 2),
      })),
    [series, maxVal]
  );

  const visitorPath = useMemo(() => buildMonotoneSplinePath(visitorCoords), [visitorCoords]);
  const viewPath = useMemo(() => buildMonotoneSplinePath(viewCoords), [viewCoords]);

  const handleScrub = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg || series.length === 0) return;
    const rect = svg.getBoundingClientRect();
    const relX = Math.max(0, Math.min(1, (clientX - rect.left) / (rect.width || 1)));
    const idx = Math.round(relX * (series.length - 1));
    setScrubIndex(idx);
  };

  return (
    <section id="insights" className="reveal-section">
      <div className="bento-card insights-card">
        <div className="section-header-row">
          <div className="insights-title-inline">
            <span className="section-badge">Insights</span>
            <span className="insights-date-muted">
              ({snapshot?.dateRange ?? 'Loading...'})
            </span>
          </div>

          <div className="insights-filter-group" role="group" aria-label="Chart series filter">
            {(['all', 'visitors', 'views'] as SeriesFilter[]).map((item) => (
              <button
                key={item}
                type="button"
                className={`mode-pill-btn ${filter === item ? 'is-active' : ''}`}
                onClick={() => setFilter(item)}
              >
                {item === 'all' ? 'All' : item === 'visitors' ? 'Visitors' : 'Views'}
              </button>
            ))}
          </div>
        </div>

        <p className="insights-desc">
          Who&apos;s been visiting, counted without third-party trackers or cookies.
        </p>

        {/* Live Cookie-Free Statistics */}
        <div className="insights-minimal-stats">
          <div className="insights-min-stat">
            <span className="insights-min-label">Visitors</span>
            <span className="insights-min-val">{snapshot?.totalVisitors ?? 0}</span>
          </div>
          <div className="insights-min-stat">
            <span className="insights-min-label">Views</span>
            <span className="insights-min-val">{snapshot?.totalViews ?? 0}</span>
          </div>
          <div className="insights-min-stat">
            <span className="insights-min-label">Today</span>
            <span className="insights-min-val">{snapshot?.todayVisitors ?? 0}</span>
          </div>
        </div>

        {/* Edge-Faded Dual-Series Monotone Spline */}
        <div className="insights-clean-chart-wrap">
          {scrubIndex !== null && series[scrubIndex] && (
            <div className="insights-scrub-pill" role="status">
              <strong>{series[scrubIndex].date}</strong> · {series[scrubIndex].visitors} visitors ·{' '}
              {series[scrubIndex].views} views
            </div>
          )}

          <svg
            ref={svgRef}
            viewBox={`0 0 ${width} ${height}`}
            className="insights-svg"
            role="img"
            aria-label="Cookie-free analytics dual-series monotone spline chart"
            onMouseMove={(e) => handleScrub(e.clientX)}
            onMouseLeave={() => setScrubIndex(null)}
            onTouchStart={(e) => e.touches[0] && handleScrub(e.touches[0].clientX)}
            onTouchMove={(e) => e.touches[0] && handleScrub(e.touches[0].clientX)}
            onTouchEnd={() => setScrubIndex(null)}
          >
            <defs>
              <linearGradient id={fadeGradId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="white" stopOpacity="0" />
                <stop offset="10%" stopColor="white" stopOpacity="1" />
                <stop offset="90%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <mask id={fadeMaskId}>
                <rect x="0" y="0" width={width} height={height} fill={`url(#${fadeGradId})`} />
              </mask>
            </defs>

            {[0.25, 0.55, 0.85].map((ratio) => (
              <line
                key={ratio}
                x1={padX}
                y1={padY + ratio * (height - padY * 2)}
                x2={width - padX}
                y2={padY + ratio * (height - padY * 2)}
                stroke="var(--divider)"
                strokeOpacity={0.28}
                strokeDasharray="2 6"
                strokeWidth="1"
              />
            ))}

            {series.length > 1 && (
              <g mask={`url(#${fadeMaskId})`}>
                {(filter === 'all' || filter === 'views') && (
                  <path
                    d={viewPath}
                    fill="none"
                    className="insights-line-views"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                )}

                {(filter === 'all' || filter === 'visitors') && (
                  <path
                    d={visitorPath}
                    fill="none"
                    className="insights-line-visitors"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}
              </g>
            )}

            {scrubIndex !== null && viewCoords[scrubIndex] && visitorCoords[scrubIndex] && (
              <g>
                <line
                  x1={viewCoords[scrubIndex].x}
                  y1={padY - 4}
                  x2={viewCoords[scrubIndex].x}
                  y2={height - padY + 6}
                  stroke="var(--text-secondary)"
                  strokeOpacity={0.35}
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
                {(filter === 'all' || filter === 'views') && (
                  <circle
                    cx={viewCoords[scrubIndex].x}
                    cy={viewCoords[scrubIndex].y}
                    r="4.5"
                    fill="var(--text-secondary)"
                    stroke="var(--card-bg)"
                    strokeWidth="1.5"
                  />
                )}
                {(filter === 'all' || filter === 'visitors') && (
                  <circle
                    cx={visitorCoords[scrubIndex].x}
                    cy={visitorCoords[scrubIndex].y}
                    r="4.5"
                    fill="var(--text-primary)"
                    stroke="var(--card-bg)"
                    strokeWidth="1.5"
                  />
                )}
              </g>
            )}
          </svg>
        </div>
      </div>
    </section>
  );
}
