import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Github, ArrowUpRight, RefreshCw, Flame, Trophy, Sparkles } from 'lucide-react';

export interface ContributionCount {
  date: string;
  count: number;
}

const ROWS = 7;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const GITHUB_USERNAME = 'oii-siba';
const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

const parseDay = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

function summarize(days: readonly ContributionCount[]) {
  let total = 0;
  let longest = 0;
  let run = 0;
  let busiest: ContributionCount | null = null;
  for (const day of days) {
    total += day.count;
    run = day.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
    if (!busiest || day.count > busiest.count) busiest = day;
  }
  let current = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i--;
  for (; i >= 0 && days[i].count > 0; i--) current++;
  return { total, longest, current, busiest };
}

function levelOf(count: number, max: number) {
  if (count <= 0 || max <= 0) return 0;
  const q = count / max;
  return q <= 0.25 ? 1 : q <= 0.5 ? 2 : q <= 0.75 ? 3 : 4;
}

const shortDate = (iso: string) => {
  const d = new Date(parseDay(iso));
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
};

type RGB = [number, number, number];
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const css = (c: RGB, alpha = 1) =>
  alpha >= 1
    ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`
    : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${alpha.toFixed(3)})`;

const BLACK: RGB = [0, 0, 0];
const WHITE: RGB = [255, 255, 255];

interface Palette {
  dark: boolean;
  base: RGB;
  empty: RGB;
  levels: RGB[];
  label: string;
  guide: string;
  ring: string;
  font: string;
}

const FOOT = 0.76;
const INSET = (1 - FOOT) / 2;
const MAX_H = 3.7;
const DEFAULT_YAW = 0.3;
const DEFAULT_PITCH = 0.58;
const PITCH_MIN = 0.16;
const PITCH_MAX = 1.3;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const easeOutBack = (t: number) => {
  const s = 1.35;
  const u = t - 1;
  return 1 + (s + 1) * u ** 3 + s * u ** 2;
};
const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

interface Cell {
  date: string;
  count: number;
  level: number;
  w: number;
  d: number;
  height: number;
}

type Quad = [number, number, number, number, number, number, number, number];

interface HitFace {
  quad: Quad;
  cell: number;
}

function inQuad(q: Quad, x: number, y: number) {
  let inside = false;
  for (let i = 0, j = 3; i < 4; j = i++) {
    const xi = q[i * 2];
    const yi = q[i * 2 + 1];
    const xj = q[j * 2];
    const yj = q[j * 2 + 1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function OrbitIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" aria-hidden="true" width="14" height="14">
      <ellipse cx="8" cy="8" rx="6.2" ry="2.6" />
      <path d="M12.6 4.6 14.2 5.4 13.6 7" />
      <path d="M8 3.2v9.6" opacity={0.45} />
    </svg>
  );
}

export default function GithubHeatmap() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [data, setData] = useState<ContributionCount[]>([]);
  const [status, setStatus] = useState<'loading' | 'live' | 'error'>('loading');
  const [hovered, setHovered] = useState<number | null>(null);
  const [tip, setTip] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [moved, setMoved] = useState(false);
  const [legend, setLegend] = useState<string[]>([
    '#EAEAE6',
    '#A7F3D0',
    '#6EE7B7',
    '#34D399',
    '#059669',
  ]);

  const fetchRealContributions = useCallback(async () => {
    setStatus('loading');
    try {
      const res = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      if (!Array.isArray(payload.contributions) || payload.contributions.length === 0) {
        throw new Error('Empty contribution payload');
      }
      const normalized: ContributionCount[] = payload.contributions
        .slice(-53 * 7)
        .map((item: { date: string; count: number }) => ({
          date: item.date,
          count: item.count,
        }));
      setData(normalized);
      setStatus('live');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    fetchRealContributions();
  }, [fetchRealContributions]);

  const model = useMemo(() => {
    const stats = summarize(data);
    const max = stats.busiest?.count ?? 0;
    const pad = data.length ? new Date(parseDay(data[0].date)).getUTCDay() : 0;
    const weeks = Math.max(1, Math.ceil((data.length + pad) / ROWS));
    const cells: Cell[] = data.map((day, i) => {
      const slot = i + pad;
      const level = levelOf(day.count, max);
      return {
        date: day.date,
        count: day.count,
        level,
        w: Math.floor(slot / ROWS),
        d: slot % ROWS,
        height: level ? 0.18 + Math.sqrt(day.count / max) * (MAX_H - 0.18) : 0,
      };
    });
    const months: { label: string; w: number }[] = [];
    cells.forEach((cell) => {
      const day = new Date(parseDay(cell.date));
      if (day.getUTCDate() !== 1 && cell !== cells[0]) return;
      const label = MONTHS[day.getUTCMonth()];
      const prev = months[months.length - 1];
      if (!prev || cell.w - prev.w >= 3) months.push({ label, w: cell.w });
      else if (prev.w === cells[0].w) months[months.length - 1] = { label, w: cell.w };
    });
    return { stats, weeks, cells, months };
  }, [data]);

  const sim = useRef({
    yaw: DEFAULT_YAW,
    pitch: DEFAULT_PITCH,
    velYaw: 0,
    tween: null as null | { from: [number, number]; to: [number, number]; start: number },
    growStart: null as number | null,
    reduced: false,
    raf: 0,
    hovered: null as number | null,
    hits: [] as HitFace[],
    tops: new Map<number, Quad>(),
    palette: null as Palette | null,
    size: { w: 0, h: 0, dpr: 1 },
    drag: null as null | { x: number; y: number; t: number; id: number },
  });

  const modelRef = useRef(model);
  useEffect(() => {
    modelRef.current = model;
  }, [model]);

  const readPalette = useCallback(() => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const base: RGB = dark ? [26, 26, 26] : [255, 255, 255];
    const empty: RGB = dark ? [38, 38, 36] : [234, 234, 230];
    const accent: RGB = [16, 185, 129]; // Emerald / mint green
    const levels: RGB[] = [
      empty,
      mix(base, accent, 0.3),
      mix(base, accent, 0.55),
      mix(base, accent, 0.8),
      dark ? mix(accent, WHITE, 0.14) : mix(accent, BLACK, 0.24),
    ];

    sim.current.palette = {
      dark,
      base,
      empty,
      levels,
      label: dark ? '#A3A3A0' : '#555555',
      ring: dark ? '#FFFFFF' : '#111111',
      guide: dark ? 'rgba(255,255,255,0.10)' : 'rgba(17,17,17,0.10)',
      font: 'JetBrains Mono, ui-monospace, monospace',
    };
    setLegend(levels.map((c) => css(c)));
  }, []);

  const draw = useCallback((now: number) => {
    const s = sim.current;
    const canvas = canvasRef.current;
    const pal = s.palette;
    if (!canvas || !pal) return false;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    const { w: cw, h: ch, dpr } = s.size;
    if (!cw || !ch) return false;
    const { cells, weeks, months } = modelRef.current;
    if (cells.length === 0) return false;
    let animating = false;

    const ca = Math.cos(s.yaw);
    const sa = Math.sin(s.yaw);
    const sp = Math.sin(s.pitch);
    const cp = Math.cos(s.pitch);
    const hx = weeks / 2;
    const hz = ROWS / 2;
    const rx = (x: number, z: number) => (x - hx) * ca + (z - hz) * sa;
    const rz = (x: number, z: number) => -(x - hx) * sa + (z - hz) * ca;

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const [x, z] of [
      [-1.8, -0.6],
      [weeks + 0.6, -0.6],
      [-1.8, ROWS + 1.6],
      [weeks + 0.6, ROWS + 1.6],
    ]) {
      const px = rx(x, z);
      const pz = rz(x, z);
      for (const y of [0, MAX_H]) {
        const py = pz * sp - y * cp;
        minX = Math.min(minX, px);
        maxX = Math.max(maxX, px);
        minY = Math.min(minY, py);
        maxY = Math.max(maxY, py);
      }
    }
    const pad = 12;
    const scale = Math.min((cw - pad * 2) / (maxX - minX), (ch - pad * 2) / (maxY - minY));
    const ox = cw / 2 - ((minX + maxX) / 2) * scale;
    const oy = ch / 2 - ((minY + maxY) / 2) * scale;
    const P = (x: number, y: number, z: number): [number, number] => [
      ox + rx(x, z) * scale,
      oy + (rz(x, z) * sp - y * cp) * scale,
    ];

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    ctx.lineJoin = 'round';

    const hits: HitFace[] = [];
    const tops = new Map<number, Quad>();
    const quad = (a: [number, number], b: [number, number], c: [number, number], d: [number, number]): Quad => [
      a[0], a[1], b[0], b[1], c[0], c[1], d[0], d[1],
    ];
    const path = (q: Quad) => {
      ctx.beginPath();
      ctx.moveTo(q[0], q[1]);
      ctx.lineTo(q[2], q[3]);
      ctx.lineTo(q[4], q[5]);
      ctx.lineTo(q[6], q[7]);
      ctx.closePath();
    };

    const grow = (cell: Cell) => {
      if (s.growStart === null) return { seed: 0, h: 0 };
      if (s.reduced) return { seed: 1, h: cell.height };
      const delay = cell.w * 16 + (ROWS - 1 - cell.d) * 26;
      const tSeed = clamp((now - s.growStart - delay) / 260, 0, 1);
      const tGrow = clamp((now - s.growStart - delay - 140) / 760, 0, 1);
      if (tGrow < 1) animating = true;
      return { seed: easeOutCubic(tSeed), h: cell.height * Math.max(0, easeOutBack(tGrow)) };
    };

    // Floor guides
    ctx.strokeStyle = pal.guide;
    ctx.lineWidth = 0.75;
    ctx.setLineDash([2, 3]);
    for (let d = 0; d <= ROWS; d++) {
      const a = P(0, 0, d);
      const b = P(weeks, 0, d);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Axis labels
    ctx.fillStyle = pal.label;
    ctx.font = `10px ${pal.font}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    for (const m of months) {
      const [x, y] = P(m.w + 0.5, 0, ROWS + 1);
      ctx.fillText(m.label, x, y);
    }
    for (const d of [1, 3, 5]) {
      const [x, y] = P(-1.1, 0, d + 0.5);
      ctx.fillText(WEEKDAYS[d].slice(0, 3), x, y);
    }

    const growth = cells.map(grow);
    const bars: number[] = [];
    cells.forEach((cell, i) => {
      const x0 = cell.w + INSET;
      const z0 = cell.d + INSET;
      const q = quad(P(x0, 0, z0), P(x0 + FOOT, 0, z0), P(x0 + FOOT, 0, z0 + FOOT), P(x0, 0, z0 + FOOT));
      const { seed, h } = growth[i];
      const color = cell.level ? mix(pal.empty, pal.levels[cell.level], seed) : pal.empty;
      path(q);
      ctx.fillStyle = css(color, cell.level ? 0.6 + 0.4 * seed : 0.72);
      ctx.fill();
      hits.push({ quad: q, cell: i });
      tops.set(i, q);
      if (h > 0.004) bars.push(i);
    });

    bars.sort((a, b) => {
      const A = cells[a];
      const B = cells[b];
      return rz(A.w + 0.5, A.d + 0.5) - rz(B.w + 0.5, B.d + 0.5);
    });

    const sides = [
      { nx: 1, nz: 0 },
      { nx: -1, nz: 0 },
      { nx: 0, nz: 1 },
      { nx: 0, nz: -1 },
    ]
      .map((n) => {
        const vx = n.nx * ca + n.nz * sa;
        const vz = -n.nx * sa + n.nz * ca;
        const lit = clamp(0.5 + 0.28 * -vx + 0.16 * vz, 0.3, 0.92);
        return { ...n, vz, lit };
      })
      .filter((n) => n.vz > 0.001);

    for (const i of bars) {
      const cell = cells[i];
      const h = growth[i].h;
      const top = pal.levels[cell.level];
      const x0 = cell.w + INSET;
      const x1 = x0 + FOOT;
      const z0 = cell.d + INSET;
      const z1 = z0 + FOOT;
      for (const f of sides) {
        let q: Quad;
        if (f.nx === 1) q = quad(P(x1, h, z0), P(x1, h, z1), P(x1, 0, z1), P(x1, 0, z0));
        else if (f.nx === -1) q = quad(P(x0, h, z1), P(x0, h, z0), P(x0, 0, z0), P(x0, 0, z1));
        else if (f.nz === 1) q = quad(P(x0, h, z1), P(x1, h, z1), P(x1, 0, z1), P(x0, 0, z1));
        else q = quad(P(x1, h, z0), P(x0, h, z0), P(x0, 0, z0), P(x1, 0, z0));
        const shade = css(mix(top, BLACK, 1 - f.lit));
        path(q);
        ctx.fillStyle = shade;
        ctx.fill();
        ctx.strokeStyle = shade;
        ctx.lineWidth = 0.6;
        ctx.stroke();
        hits.push({ quad: q, cell: i });
      }
      const tq = quad(P(x0, h, z0), P(x1, h, z0), P(x1, h, z1), P(x0, h, z1));
      path(tq);
      ctx.save();
      const glowAlpha = cell.level === 1 ? 0.35 : cell.level === 2 ? 0.5 : cell.level === 3 ? 0.65 : 0.8;
      const glowBlur = cell.level === 1 ? 5 : cell.level === 2 ? 8 : cell.level === 3 ? 12 : 16;
      ctx.shadowColor = css(pal.levels[Math.min(4, cell.level + 1)], glowAlpha);
      ctx.shadowBlur = glowBlur;
      ctx.fillStyle = css(top);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = css(mix(top, WHITE, pal.dark ? 0.35 : 0.45));
      ctx.lineWidth = 0.7;
      ctx.stroke();
      hits.push({ quad: tq, cell: i });
      tops.set(i, tq);
    }

    if (s.hovered !== null) {
      const q = tops.get(s.hovered);
      if (q) {
        path(q);
        ctx.strokeStyle = pal.ring;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }

    s.hits = hits;
    s.tops = tops;
    return animating;
  }, []);

  const kick = useCallback(() => {
    const s = sim.current;
    if (s.raf) return;
    const frame = (now: number) => {
      s.raf = 0;
      let busy = false;
      if (s.tween) {
        const t = clamp((now - s.tween.start) / 650, 0, 1);
        const e = easeOutCubic(t);
        s.yaw = s.tween.from[0] + (s.tween.to[0] - s.tween.from[0]) * e;
        s.pitch = s.tween.from[1] + (s.tween.to[1] - s.tween.from[1]) * e;
        if (t < 1) busy = true;
        else s.tween = null;
      } else if (!s.drag && Math.abs(s.velYaw) > 0.0004) {
        s.yaw += s.velYaw;
        s.velYaw *= 0.93;
        busy = true;
      }
      if (draw(now)) busy = true;
      if (busy) s.raf = requestAnimationFrame(frame);
    };
    s.raf = requestAnimationFrame(frame);
  }, [draw]);

  useEffect(() => {
    if (status !== 'live') return;
    const s = sim.current;
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    s.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    readPalette();

    const ro = new ResizeObserver(() => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      s.size = { w: rect.width, h: rect.height, dpr };
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      kick();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        if (s.growStart === null && entries.some((e) => e.isIntersecting)) {
          s.growStart = performance.now();
          kick();
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(root);

    let pending = 0;
    const mo = new MutationObserver(() => {
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        readPalette();
        kick();
      });
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      if (pending) cancelAnimationFrame(pending);
      if (s.raf) cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [status, kick, readPalette]);

  useEffect(() => {
    if (status === 'live') {
      if (sim.current.growStart === null) {
        sim.current.growStart = performance.now();
      }
      kick();
    }
  }, [model, status, kick]);

  const setHover = (index: number | null) => {
    const s = sim.current;
    if (s.hovered === index) return;
    s.hovered = index;
    setHovered(index);
    if (index !== null) {
      const q = s.tops.get(index);
      const canvas = canvasRef.current;
      const root = rootRef.current;
      if (q && canvas && root) {
        const c = canvas.getBoundingClientRect();
        const r = root.getBoundingClientRect();
        const cx = (q[0] + q[2] + q[4] + q[6]) / 4;
        const top = Math.min(q[1], q[3], q[5], q[7]);
        setTip({ x: c.left - r.left + cx, y: c.top - r.top + top });
      }
    }
    kick();
  };

  const hitTest = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const hits = sim.current.hits;
    for (let k = hits.length - 1; k >= 0; k--) {
      if (inQuad(hits[k].quad, x, y)) return hits[k].cell;
    }
    return null;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return;
    const s = sim.current;
    s.drag = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId };
    s.velYaw = 0;
    s.tween = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setHover(null);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = sim.current;
    if (s.drag && s.drag.id === e.pointerId) {
      const dx = e.clientX - s.drag.x;
      const dy = e.clientY - s.drag.y;
      const dt = Math.max(8, e.timeStamp - s.drag.t);
      s.yaw = wrapAngle(s.yaw + dx * 0.009);
      s.pitch = clamp(s.pitch + dy * 0.006, PITCH_MIN, PITCH_MAX);
      s.velYaw = ((dx * 0.009) / dt) * 16;
      s.drag = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId };
      if (!moved) setMoved(true);
      kick();
      return;
    }
    if (e.pointerType === 'mouse') setHover(hitTest(e.clientX, e.clientY));
  };

  const endDrag = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = sim.current;
    if (!s.drag || s.drag.id !== e.pointerId) return;
    const wasTap =
      Math.hypot(e.clientX - s.drag.x, e.clientY - s.drag.y) < 5 &&
      e.timeStamp - s.drag.t < 300;
    s.drag = null;
    if (s.reduced) s.velYaw = 0;
    setDragging(false);
    if (wasTap && e.pointerType !== 'mouse') {
      setHover(hitTest(e.clientX, e.clientY));
    }
    kick();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const s = sim.current;
    const step = 0.18;
    const to: [number, number] = [s.yaw, s.pitch];
    if (e.key === 'ArrowLeft') to[0] -= step;
    else if (e.key === 'ArrowRight') to[0] += step;
    else if (e.key === 'ArrowUp') to[1] = clamp(s.pitch - step, PITCH_MIN, PITCH_MAX);
    else if (e.key === 'ArrowDown') to[1] = clamp(s.pitch + step, PITCH_MIN, PITCH_MAX);
    else return;
    e.preventDefault();
    s.velYaw = 0;
    if (s.reduced) {
      s.yaw = to[0];
      s.pitch = to[1];
    } else {
      s.tween = { from: [s.yaw, s.pitch], to, start: performance.now() };
    }
    setMoved(true);
    kick();
  };

  const resetView = () => {
    const s = sim.current;
    s.velYaw = 0;
    const fromYaw = s.yaw;
    const toYaw = fromYaw + wrapAngle(DEFAULT_YAW - fromYaw);
    if (s.reduced) {
      s.yaw = DEFAULT_YAW;
      s.pitch = DEFAULT_PITCH;
    } else {
      s.tween = { from: [fromYaw, s.pitch], to: [toYaw, DEFAULT_PITCH], start: performance.now() };
      s.growStart = performance.now();
    }
    setMoved(false);
    kick();
  };

  const { stats, weeks, cells } = model;
  const hoveredCell = hovered === null ? null : cells[hovered];

  return (
    <section id="github" className="reveal-section">
      <div className="bento-card github-card" ref={rootRef}>
        <div className="section-header-row">
          <div className="github-header-left">
            <span className="section-badge">GitHub Activity</span>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="github-username-pill"
            >
              <Github size={15} strokeWidth={2.2} />
              <span>@{GITHUB_USERNAME}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="github-header-right">
            {status === 'live' && (
              <>
                <span className="skyline-orbit-hint">
                  <OrbitIcon />
                  <span>Drag to rotate</span>
                </span>
                <button type="button" onClick={resetView} className="mode-pill-btn">
                  {moved ? 'Reset view' : 'Replay'}
                </button>
              </>
            )}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link-btn"
            >
              <span>Inspect GitHub</span>
              <ArrowUpRight size={15} strokeWidth={2.3} />
            </a>
          </div>
        </div>

        {status === 'loading' && (
          <div className="heatmap-state-box" role="status">
            <span>Loading real GitHub contributions for @{GITHUB_USERNAME}...</span>
          </div>
        )}

        {status === 'error' && (
          <div className="heatmap-state-box is-fallback" role="status">
            <div>
              <strong>Unable to load live GitHub contribution data right now.</strong>
              <p>
                No synthetic activity is shown. You can inspect live repositories and commits
                directly on GitHub.
              </p>
            </div>
            <div className="heatmap-fallback-actions">
              <button type="button" className="btn btn-secondary" onClick={fetchRealContributions}>
                <RefreshCw size={15} />
                <span>Retry</span>
              </button>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Open @{GITHUB_USERNAME}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        )}

        {status === 'live' && (
          <>
            <p className="skyline-subtitle">
              <strong>{stats.total.toLocaleString('en-US')}</strong> contributions in the last year
            </p>

            <div className="skyline-canvas-wrap">
              <canvas
                ref={canvasRef}
                tabIndex={0}
                role="img"
                aria-roledescription="rotatable 3D chart"
                aria-label={`${stats.total} contributions across ${weeks} weeks as a 3D skyline. Use the arrow keys to rotate.`}
                className={`skyline-canvas ${dragging ? 'is-dragging' : ''}`}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onPointerLeave={() => setHover(null)}
                onKeyDown={onKeyDown}
              />

              {/* Floating 3D Bar Tooltip */}
              <div
                aria-live="polite"
                className={`skyline-tooltip ${hoveredCell ? 'is-visible' : ''}`}
                style={{
                  transform: `translate3d(${tip.x.toFixed(1)}px, ${tip.y.toFixed(1)}px, 0)`,
                }}
              >
                {hoveredCell && (
                  <div className="skyline-tooltip-card">
                    <strong>
                      {hoveredCell.count === 0
                        ? 'No contributions'
                        : `${hoveredCell.count} contribution${hoveredCell.count === 1 ? '' : 's'}`}
                    </strong>{' '}
                    on {WEEKDAYS[cells[hovered!]?.d ?? 0]}, {shortDate(hoveredCell.date)}
                  </div>
                )}
              </div>
            </div>

            <div className="github-footer-row">
              <div className="skyline-stats-row">
                <span className="skyline-stat-pill">
                  <span className="skyline-stat-icon">
                    <Flame size={12} color="#FF873D" />
                  </span>
                  <span>Current streak</span>
                  <strong>
                    {stats.current} day{stats.current === 1 ? '' : 's'}
                  </strong>
                </span>
                <span className="skyline-stat-pill">
                  <span className="skyline-stat-icon">
                    <Trophy size={12} color="#EAB308" />
                  </span>
                  <span>Longest streak</span>
                  <strong>{stats.longest} days</strong>
                </span>
                {stats.busiest && stats.busiest.count > 0 && (
                  <span className="skyline-stat-pill">
                    <span className="skyline-stat-icon">
                      <Sparkles size={12} color="#10B981" />
                    </span>
                    <span>Busiest day</span>
                    <strong>
                      {stats.busiest.count} on {shortDate(stats.busiest.date)}
                    </strong>
                  </span>
                )}
              </div>

              <div className="heatmap-legend" aria-hidden="true">
                <span>Less</span>
                {legend.map((bg, lv) => (
                  <span
                    key={lv}
                    className="skyline-legend-swatch"
                    style={{ backgroundColor: bg }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
