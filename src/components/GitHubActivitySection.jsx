import React, { useState, useEffect, useMemo } from 'react';
import { Github, ArrowUpRight, Activity } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

function generateFallbackWeeks() {
  const weeks = [];
  const today = new Date();
  const totalDays = 52 * 7;
  const start = new Date(today);
  start.setDate(today.getDate() - totalDays + 1);

  for (let w = 0; w < 52; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const idx = w * 7 + d;
      const date = new Date(start);
      date.setDate(start.getDate() + idx);
      // Deterministic pseudo-random pattern for realistic fallback heatmap
      const seed = (w * 13 + d * 7 + (w % 5) * 3) % 17;
      const level = seed < 6 ? 0 : seed < 10 ? 1 : seed < 13 ? 2 : seed < 15 ? 3 : 4;
      const count = level === 0 ? 0 : level * 2 + (seed % 3);
      days.push({
        date: date.toISOString().slice(0, 10),
        count,
        level,
      });
    }
    weeks.push(days);
  }
  return weeks;
}

export default function GitHubActivitySection() {
  const [weeks, setWeeks] = useState(() => generateFallbackWeeks());
  const [totalContributions, setTotalContributions] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const [hoveredDay, setHoveredDay] = useState(null);

  const fallbackTotal = useMemo(
    () => weeks.flat().reduce((sum, day) => sum + day.count, 0),
    [weeks]
  );

  useEffect(() => {
    let cancelled = false;
    async function fetchGitHubContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${PERSONAL_INFO.githubUsername}?y=last`
        );
        if (!res.ok) throw new Error('GitHub API unavailable');
        const data = await res.json();
        if (cancelled || !Array.isArray(data.contributions)) return;

        const flat = data.contributions.slice(-52 * 7);
        const grouped = [];
        for (let i = 0; i < flat.length; i += 7) {
          grouped.push(
            flat.slice(i, i + 7).map((item) => ({
              date: item.date,
              count: item.count,
              level: item.level,
            }))
          );
        }
        if (grouped.length > 0) {
          setWeeks(grouped);
          const total =
            typeof data.total?.lastYear === 'number'
              ? data.total.lastYear
              : flat.reduce((s, item) => s + item.count, 0);
          setTotalContributions(total);
          setIsLive(true);
        }
      } catch {
        // Graceful fallback already initialized
        if (!cancelled) {
          setIsLive(false);
        }
      }
    }

    fetchGitHubContributions();
    return () => {
      cancelled = true;
    };
  }, []);

  const displayTotal = isLive ? totalContributions : fallbackTotal;

  return (
    <section id="github" className="reveal-section">
      <div className="bento-card github-card">
        <div className="section-header-row">
          <div className="github-header-left">
            <span className="section-badge">02. GitHub Activity</span>
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="github-username-pill"
            >
              <Github size={15} strokeWidth={2.2} />
              <span>@{PERSONAL_INFO.githubUsername}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="github-header-right">
            <span className="github-count-pill">
              <strong>{displayTotal.toLocaleString()}</strong> contributions in the last year
            </span>
            <span className={`github-status-pill ${isLive ? 'is-live' : ''}`}>
              <Activity size={13} />
              <span>{isLive ? 'Live from GitHub' : 'Demo Fallback'}</span>
            </span>
          </div>
        </div>

        <div className="heatmap-scroll-wrap">
          <div className="heatmap-grid" role="grid" aria-label="GitHub contribution heatmap">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="heatmap-col" role="row">
                {week.map((day) => (
                  <button
                    key={day.date}
                    type="button"
                    className={`heatmap-cell level-${day.level}`}
                    aria-label={`${day.count} contributions on ${day.date}`}
                    onMouseEnter={() => setHoveredDay(day)}
                    onFocus={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="github-footer-row">
          <div className="heatmap-hover-readout">
            {hoveredDay ? (
              <span>
                <strong>{hoveredDay.count}</strong> contributions on{' '}
                <span className="mono-text">{hoveredDay.date}</span>
              </span>
            ) : (
              <span>Hover any square to inspect daily contribution activity</span>
            )}
          </div>

          <div className="heatmap-legend" aria-hidden="true">
            <span>Less</span>
            <span className="heatmap-cell level-0" />
            <span className="heatmap-cell level-1" />
            <span className="heatmap-cell level-2" />
            <span className="heatmap-cell level-3" />
            <span className="heatmap-cell level-4" />
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
