export interface InkTransitionOptions {
  x: number;
  y: number;
  nextTheme: 'light' | 'dark';
  onSwitchTheme: () => void;
  onComplete?: () => void;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function buildOrganicInkPath(
  cx: number,
  cy: number,
  baseRadius: number,
  lobeCount: number,
  lobeSpeeds: number[],
  lobePhases: number[],
  timePhase: number
): string {
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < lobeCount; i++) {
    const angle = (i / lobeCount) * Math.PI * 2;
    const speed = lobeSpeeds[i];
    const phase = lobePhases[i];
    const harmonic =
      Math.sin(angle * 3 + timePhase * 1.4 + phase) * 0.16 +
      Math.cos(angle * 7 - timePhase * 2.1 + phase * 1.7) * 0.11 +
      Math.sin(angle * 13 + timePhase * 0.9) * 0.05;
    const r = Math.max(2, baseRadius * speed * (1 + harmonic));
    pts.push({
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    });
  }

  // Smooth closed Catmull-Rom / quadratic spline through organic points
  let d = '';
  for (let i = 0; i < pts.length; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % pts.length];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    if (i === 0) {
      const prev = pts[pts.length - 1];
      d += `M ${(prev.x + curr.x) / 2} ${(prev.y + curr.y) / 2} `;
    }
    d += `Q ${curr.x} ${curr.y} ${midX} ${midY} `;
  }
  return d + 'Z';
}

export function runLiquidInkTransition({
  x,
  y,
  nextTheme,
  onSwitchTheme,
  onComplete,
}: InkTransitionOptions): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    onSwitchTheme();
    onComplete?.();
    return;
  }

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  if (prefersReduced) {
    onSwitchTheme();
    onComplete?.();
    return;
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const maxDist = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y));
  const targetRadius = maxDist * 1.25;
  const durationMs = 1080;
  const seed = Math.floor(Math.random() * 900) + 10;

  const isDarkTarget = nextTheme === 'dark';
  const coreFill = isDarkTarget ? '#08090d' : '#ffffff';
  const haloFill = isDarkTarget ? '#161b2e' : '#e2e8f0';

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'ink-diffusion-overlay');
  svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
  svg.setAttribute('width', String(vw));
  svg.setAttribute('height', String(vh));
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(SVG_NS, 'defs');

  // Primary fluid ink filter (multi-octave fractal noise + dual displacement + soft edge blur)
  const coreFilter = document.createElementNS(SVG_NS, 'filter');
  coreFilter.setAttribute('id', `ink-core-${seed}`);
  coreFilter.setAttribute('x', '-30%');
  coreFilter.setAttribute('y', '-30%');
  coreFilter.setAttribute('width', '160%');
  coreFilter.setAttribute('height', '160%');

  const turb1 = document.createElementNS(SVG_NS, 'feTurbulence');
  turb1.setAttribute('type', 'fractalNoise');
  turb1.setAttribute('baseFrequency', '0.012 0.015');
  turb1.setAttribute('numOctaves', '4');
  turb1.setAttribute('seed', String(seed));
  turb1.setAttribute('result', 'noise1');

  const disp1 = document.createElementNS(SVG_NS, 'feDisplacementMap');
  disp1.setAttribute('in', 'SourceGraphic');
  disp1.setAttribute('in2', 'noise1');
  disp1.setAttribute('scale', '28');
  disp1.setAttribute('xChannelSelector', 'R');
  disp1.setAttribute('yChannelSelector', 'G');
  disp1.setAttribute('result', 'disp1');

  const turb2 = document.createElementNS(SVG_NS, 'feTurbulence');
  turb2.setAttribute('type', 'fractalNoise');
  turb2.setAttribute('baseFrequency', '0.036 0.042');
  turb2.setAttribute('numOctaves', '2');
  turb2.setAttribute('seed', String(seed + 23));
  turb2.setAttribute('result', 'noise2');

  const disp2 = document.createElementNS(SVG_NS, 'feDisplacementMap');
  disp2.setAttribute('in', 'disp1');
  disp2.setAttribute('in2', 'noise2');
  disp2.setAttribute('scale', '12');
  disp2.setAttribute('xChannelSelector', 'B');
  disp2.setAttribute('yChannelSelector', 'A');
  disp2.setAttribute('result', 'disp2');

  const blurCore = document.createElementNS(SVG_NS, 'feGaussianBlur');
  blurCore.setAttribute('in', 'disp2');
  blurCore.setAttribute('stdDeviation', '0.8');

  coreFilter.append(turb1, disp1, turb2, disp2, blurCore);

  // Watercolor halo diffusion filter
  const haloFilter = document.createElementNS(SVG_NS, 'filter');
  haloFilter.setAttribute('id', `ink-halo-${seed}`);
  haloFilter.setAttribute('x', '-35%');
  haloFilter.setAttribute('y', '-35%');
  haloFilter.setAttribute('width', '170%');
  haloFilter.setAttribute('height', '170%');

  const turbHalo = document.createElementNS(SVG_NS, 'feTurbulence');
  turbHalo.setAttribute('type', 'fractalNoise');
  turbHalo.setAttribute('baseFrequency', '0.009 0.012');
  turbHalo.setAttribute('numOctaves', '3');
  turbHalo.setAttribute('seed', String(seed + 41));
  turbHalo.setAttribute('result', 'hnoise');

  const dispHalo = document.createElementNS(SVG_NS, 'feDisplacementMap');
  dispHalo.setAttribute('in', 'SourceGraphic');
  dispHalo.setAttribute('in2', 'hnoise');
  dispHalo.setAttribute('scale', '54');
  dispHalo.setAttribute('xChannelSelector', 'R');
  dispHalo.setAttribute('yChannelSelector', 'G');
  dispHalo.setAttribute('result', 'hdisp');

  const blurHalo = document.createElementNS(SVG_NS, 'feGaussianBlur');
  blurHalo.setAttribute('in', 'hdisp');
  blurHalo.setAttribute('stdDeviation', '6');

  haloFilter.append(turbHalo, dispHalo, blurHalo);
  defs.append(coreFilter, haloFilter);
  svg.appendChild(defs);

  // Layer 1: Translucent watercolor diffusion halo
  const haloGroup = document.createElementNS(SVG_NS, 'g');
  haloGroup.setAttribute('filter', `url(#ink-halo-${seed})`);
  haloGroup.setAttribute('opacity', '0.45');

  const haloPath = document.createElementNS(SVG_NS, 'path');
  haloPath.setAttribute('fill', haloFill);
  haloGroup.appendChild(haloPath);

  // Layer 2: Dense organic ink core + branching tendrils + pigment particles
  const coreGroup = document.createElementNS(SVG_NS, 'g');
  coreGroup.setAttribute('filter', `url(#ink-core-${seed})`);

  const corePath = document.createElementNS(SVG_NS, 'path');
  corePath.setAttribute('fill', coreFill);
  coreGroup.appendChild(corePath);

  const tendrilCount = 9;
  const tendrils = Array.from({ length: tendrilCount }, (_, i) => {
    const el = document.createElementNS(SVG_NS, 'path');
    el.setAttribute('fill', coreFill);
    coreGroup.appendChild(el);
    return {
      el,
      angle: (i / tendrilCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.45,
      speed: 0.85 + Math.random() * 0.42,
      curve: (Math.random() - 0.5) * 0.45,
      width: 14 + Math.random() * 22,
    };
  });

  const particleCount = 22;
  const particles = Array.from({ length: particleCount }, (_, i) => {
    const el = document.createElementNS(SVG_NS, 'circle');
    el.setAttribute('fill', coreFill);
    coreGroup.appendChild(el);
    return {
      el,
      angle: (i / particleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35,
      speed: 0.92 + Math.random() * 0.38,
      lead: 12 + Math.random() * 48,
      baseR: 3 + Math.random() * 9,
      opacity: 0.5 + Math.random() * 0.45,
    };
  });

  svg.append(haloGroup, coreGroup);
  document.body.appendChild(svg);

  const lobeCount = 28;
  const lobeSpeeds = Array.from({ length: lobeCount }, () => 0.82 + Math.random() * 0.36);
  const lobePhases = Array.from({ length: lobeCount }, () => Math.random() * Math.PI * 2);
  const haloSpeeds = Array.from({ length: lobeCount }, () => 0.9 + Math.random() * 0.42);

  let switched = false;
  const startTime = performance.now();

  const frame = (now: number) => {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / durationMs);

    // Phase 1 (0 -> 0.66): Organic ink spread across the viewport
    const spreadProgress = easeOutQuart(Math.min(1, t / 0.66));
    const currentRadius = 6 + spreadProgress * targetRadius;

    // Phase 2 (0.64 -> 1.0): Switch theme underneath dense ink, then absorb & diffuse
    if (t >= 0.64 && !switched) {
      switched = true;
      onSwitchTheme();
    }

    const absorbProgress = t < 0.64 ? 0 : easeInOutCubic((t - 0.64) / 0.36);

    // Continuously morph turbulence & displacement so edges never stay static
    const freqShift = 0.013 - spreadProgress * 0.004;
    turb1.setAttribute('baseFrequency', `${freqShift.toFixed(4)} ${(freqShift * 1.2).toFixed(4)}`);
    disp1.setAttribute('scale', String(Math.round(24 + spreadProgress * 78 + absorbProgress * 45)));
    disp2.setAttribute('scale', String(Math.round(10 + spreadProgress * 18)));
    blurCore.setAttribute('stdDeviation', (0.7 + spreadProgress * 0.9 + absorbProgress * 18).toFixed(2));
    dispHalo.setAttribute('scale', String(Math.round(42 + spreadProgress * 90)));

    // Fade out naturally during absorption
    const masterOpacity = t < 0.64 ? 1 : Math.max(0, 1 - absorbProgress);
    svg.style.opacity = masterOpacity.toFixed(3);

    // Update organic main ink & halo paths
    const timePhase = t * 5.2;
    corePath.setAttribute(
      'd',
      buildOrganicInkPath(x, y, currentRadius, lobeCount, lobeSpeeds, lobePhases, timePhase)
    );
    haloPath.setAttribute(
      'd',
      buildOrganicInkPath(
        x,
        y,
        currentRadius * 1.12,
        lobeCount,
        haloSpeeds,
        lobePhases,
        timePhase * 0.85
      )
    );

    // Update branching ink tendrils
    for (const tr of tendrils) {
      const len = currentRadius * tr.speed * 1.18;
      const tipX = x + Math.cos(tr.angle + tr.curve * spreadProgress) * len;
      const tipY = y + Math.sin(tr.angle + tr.curve * spreadProgress) * len;
      const ctrlAngle = tr.angle + tr.curve * 0.5;
      const ctrlX = x + Math.cos(ctrlAngle) * (len * 0.55);
      const ctrlY = y + Math.sin(ctrlAngle) * (len * 0.55);
      const perpX = -Math.sin(tr.angle);
      const perpY = Math.cos(tr.angle);
      const halfW = tr.width * (0.4 + spreadProgress * 0.8);

      const d = [
        `M ${x + perpX * halfW * 0.45} ${y + perpY * halfW * 0.45}`,
        `Q ${ctrlX + perpX * halfW * 0.35} ${ctrlY + perpY * halfW * 0.35} ${tipX} ${tipY}`,
        `Q ${ctrlX - perpX * halfW * 0.35} ${ctrlY - perpY * halfW * 0.35} ${x - perpX * halfW * 0.45} ${y - perpY * halfW * 0.45}`,
        'Z',
      ].join(' ');
      tr.el.setAttribute('d', d);
    }

    // Update drifting pigment particles
    for (const pt of particles) {
      const dist = currentRadius * pt.speed + pt.lead * (0.25 + spreadProgress);
      const px = x + Math.cos(pt.angle) * dist;
      const py = y + Math.sin(pt.angle) * dist;
      const pr = pt.baseR * (0.6 + spreadProgress * 0.7) * (1 - absorbProgress * 0.5);
      pt.el.setAttribute('cx', px.toFixed(1));
      pt.el.setAttribute('cy', py.toFixed(1));
      pt.el.setAttribute('r', Math.max(0.5, pr).toFixed(1));
      pt.el.setAttribute('opacity', (pt.opacity * (1 - absorbProgress)).toFixed(2));
    }

    if (t < 1) {
      requestAnimationFrame(frame);
    } else {
      svg.remove();
      onComplete?.();
    }
  };

  requestAnimationFrame(frame);
}
