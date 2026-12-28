import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { DEMO_INSIGHTS } from '../data/portfolioData';

export default function InsightsSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const series = DEMO_INSIGHTS.weeklySeries;

  // Compute SVG polyline points
  const width = 620;
  const height = 160;
  const padX = 24;
  const padY = 20;
  const maxVal = Math.max(...series.map((d) => Math.max(d.views, d.visitors)), 36);

  const getCoord = (idx, val) => {
    const x = padX + (idx / (series.length - 1)) * (width - padX * 2);
    const y = height - padY - (val / maxVal) * (height - padY * 2);
    return { x, y };
  };

  const viewsPath = series
    .map((d, i) => {
      const { x, y } = getCoord(i, d.views);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const visitorsPath = series
    .map((d, i) => {
      const { x, y } = getCoord(i, d.visitors);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return (
    <section id="insights" className="reveal-section">
      <div className="bento-card insights-card">
        <div className="section-header-row">
          <div className="section-title-cluster">
            <span className="section-badge">07. Insights</span>
            <span className="demo-data-pill">
              <BarChart3 size={13} />
              <span>Demo Data · Privacy-Friendly</span>
            </span>
          </div>
          <span className="insights-range">{DEMO_INSIGHTS.dateRange}</span>
        </div>

        <p className="insights-desc">
          Cookie-free visitor overview. Currently displaying clearly labeled demo data until live
          analytics is connected.
        </p>

        <div className="insights-stats-grid">
          <div className="insight-stat-box">
            <span className="insight-stat-label">Total Visitors</span>
            <span className="insight-stat-num">{DEMO_INSIGHTS.visitors}</span>
          </div>
          <div className="insight-stat-box">
            <span className="insight-stat-label">Total Page Views</span>
            <span className="insight-stat-num">{DEMO_INSIGHTS.views}</span>
          </div>
          <div className="insight-stat-box">
            <span className="insight-stat-label">Today&apos;s Visitors</span>
            <span className="insight-stat-num">{DEMO_INSIGHTS.today}</span>
          </div>
        </div>

        <div className="insights-chart-box">
          <div className="chart-legend-row">
            <span className="legend-item">
              <span className="legend-dot dot-views" /> Page Views
            </span>
            <span className="legend-item">
              <span className="legend-dot dot-visitors" /> Visitors
            </span>
            {activeIndex !== null && (
              <span className="chart-tooltip-inline">
                <strong>{series[activeIndex].day}:</strong> {series[activeIndex].views} views ·{' '}
                {series[activeIndex].visitors} visitors
              </span>
            )}
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="insights-svg"
            role="img"
            aria-label="Weekly demo visitor and page view line chart"
          >
            {/* Horizontal dashed guides */}
            {[0.25, 0.5, 0.75].map((ratio) => (
              <line
                key={ratio}
                x1={padX}
                y1={padY + ratio * (height - padY * 2)}
                x2={width - padX}
                y2={padY + ratio * (height - padY * 2)}
                stroke="var(--divider)"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
            ))}

            {/* Views Line */}
            <path
              d={viewsPath}
              fill="none"
              stroke="var(--blue)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Visitors Line */}
            <path
              d={visitorsPath}
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interactive Points */}
            {series.map((d, i) => {
              const pViews = getCoord(i, d.views);
              const pVisitors = getCoord(i, d.visitors);
              return (
                <g
                  key={d.day}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={pViews.x - 22}
                    y={0}
                    width={44}
                    height={height}
                    fill="transparent"
                  />
                  <circle
                    cx={pViews.x}
                    cy={pViews.y}
                    r={activeIndex === i ? 5.5 : 3.5}
                    fill="var(--blue)"
                    stroke="var(--card-bg)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={pVisitors.x}
                    cy={pVisitors.y}
                    r={activeIndex === i ? 5.5 : 3.5}
                    fill="var(--text-primary)"
                    stroke="var(--card-bg)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={pViews.x}
                    y={height - 3}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--text-secondary)"
                    fontFamily="var(--font-mono)"
                  >
                    {d.day}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
