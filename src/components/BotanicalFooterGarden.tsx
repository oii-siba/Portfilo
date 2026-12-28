import { useEffect, useRef, useState } from 'react';

interface FlyingLeaf {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  phase: number;
  color: string;
}

interface GlowingButterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  color: string;
}

const LEAF_COLORS = ['#947A52', '#AA8E60', '#BFA26E', '#7C633F', '#B69969'];
const GLOW_BUTTERFLY_COLORS = ['#FFE066', '#7DD3FC', '#FDBA74', '#FDE047'];

/**
 * Vintage Botanical Footer Backdrop:
 * - Light Mode: Keys out the cream sky of /images/footer-day.jpg into pure transparency
 *   (leaving only the golden-brown trees & meadow grass over the crisp #FFFFFF grid card)
 *   and erases any baked-in center text.
 * - Dark Mode: Crossfades to /images/footer-night.jpg with starry night, moon & fireflies.
 * - Live Overlay Canvas: Animates realistic autumn leaves drifting gently across the breeze.
 */
export default function BotanicalFooterGarden() {
  const [dayTransparentSrc, setDayTransparentSrc] = useState<string | null>(null);
  const leafCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Key out the cream parchment background of footer-day.jpg -> pure transparent PNG
  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;

    const img = new Image();
    img.src = '/images/footer-day.jpg';
    img.onload = () => {
      if (cancelled) return;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = frame.data;
        const w = canvas.width;
        const h = canvas.height;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const r = d[i];
            const g = d[i + 1];
            const b = d[i + 2];

            // Erase center baked-in text/pills area completely
            const xNorm = x / w;
            const yNorm = y / h;
            if (xNorm > 0.22 && xNorm < 0.78 && yNorm < 0.85) {
              d[i + 3] = 0;
              continue;
            }

            // Key out cream/ivory sky pixels while preserving golden-brown trees & grass
            const minCh = Math.min(r, g, b);
            const avg = (r + g + b) / 3;
            if (avg > 218 && minCh > 180) {
              d[i + 3] = 0;
            } else if (avg > 192 && minCh > 152) {
              const t = 1 - (avg - 192) / 26;
              d[i + 3] = Math.max(0, Math.min(255, Math.round(t * 255)));
            }
          }
        }

        ctx.putImageData(frame, 0, 0);
        canvas.toBlob((blob) => {
          if (cancelled || !blob) return;
          objectUrl = URL.createObjectURL(blob);
          setDayTransparentSrc(objectUrl);
        }, 'image/png');
      } catch {
        setDayTransparentSrc('/images/footer-day.jpg');
      }
    };

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  // Overlay Canvas: Gentle Flying Autumn Leaves (Light) & Glowing Butterflies (Night)
  useEffect(() => {
    const canvas = leafCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let cw = 0;
    let ch = 0;
    let dpr = 1;

    const leaves: FlyingLeaf[] = Array.from({ length: 14 }, (_, idx) => {
      const fromLeft = idx % 2 === 0;
      return {
        x: fromLeft ? Math.random() * 220 : 800 + Math.random() * 220,
        y: Math.random() * 260,
        vx: fromLeft ? 0.35 + Math.random() * 0.4 : -(0.35 + Math.random() * 0.4),
        vy: 0.25 + Math.random() * 0.35,
        size: 5.5 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        phase: Math.random() * Math.PI * 2,
        color: LEAF_COLORS[idx % LEAF_COLORS.length],
      };
    });

    const butterflies: GlowingButterfly[] = Array.from({ length: 10 }, (_, idx) => ({
      x: 40 + Math.random() * 900,
      y: 40 + Math.random() * 240,
      vx: (Math.random() > 0.5 ? 1 : -1) * (0.28 + Math.random() * 0.32),
      vy: (Math.random() - 0.5) * 0.24,
      size: 0.72 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      color: GLOW_BUTTERFLY_COLORS[idx % GLOW_BUTTERFLY_COLORS.length],
    }));

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(300, Math.round(rect.width));
      ch = Math.max(240, Math.round(rect.height));
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(canvas);

    const drawLeaf = (leaf: FlyingLeaf) => {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rot);
      ctx.fillStyle = leaf.color;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(0, -leaf.size);
      ctx.quadraticCurveTo(leaf.size * 0.65, -leaf.size * 0.2, 0, leaf.size);
      ctx.quadraticCurveTo(-leaf.size * 0.65, -leaf.size * 0.2, 0, -leaf.size);
      ctx.fill();
      ctx.restore();
    };

    const drawGlowingButterfly = (bf: GlowingButterfly, t: number) => {
      const flap = Math.abs(Math.sin(t * 8.5 + bf.phase));
      const pulse = 0.72 + 0.28 * Math.sin(t * 2.5 + bf.phase);
      ctx.save();
      ctx.translate(bf.x, bf.y);
      ctx.scale(bf.size, bf.size);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = bf.color;
      ctx.shadowColor = bf.color;
      ctx.shadowBlur = 14;

      // Upper wings
      ctx.beginPath();
      ctx.ellipse(-3.6 * flap, -2, 4.4 * flap + 0.9, 3.3, -0.4, 0, Math.PI * 2);
      ctx.ellipse(3.6 * flap, -2, 4.4 * flap + 0.9, 3.3, 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Lower wings
      ctx.beginPath();
      ctx.ellipse(-2.6 * flap, 2.2, 3.0 * flap + 0.6, 2.3, 0.35, 0, Math.PI * 2);
      ctx.ellipse(2.6 * flap, 2.2, 3.0 * flap + 0.6, 2.3, -0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = (timeMs: number) => {
      if (cancelled) return;
      const t = timeMs * 0.001;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      if (isDark) {
        for (const bf of butterflies) {
          bf.x += bf.vx + Math.sin(t * 1.3 + bf.phase) * 0.28;
          bf.y += bf.vy + Math.cos(t * 1.8 + bf.phase) * 0.24;
          if (bf.x < 16 || bf.x > cw - 16) bf.vx *= -1;
          if (bf.y < 24 || bf.y > ch - 26) bf.vy *= -1;
          bf.x = Math.min(cw - 16, Math.max(16, bf.x));
          bf.y = Math.min(ch - 26, Math.max(24, bf.y));
          drawGlowingButterfly(bf, t);
        }
      } else {
        for (const leaf of leaves) {
          leaf.x += leaf.vx + Math.sin(t * 1.4 + leaf.phase) * 0.35;
          leaf.y += leaf.vy + Math.cos(t * 1.1 + leaf.phase) * 0.12;
          leaf.rot += leaf.vRot;

          if (leaf.y > ch + 14 || leaf.x < -20 || leaf.x > cw + 20) {
            const fromLeft = Math.random() > 0.5;
            leaf.x = fromLeft ? Math.random() * (cw * 0.22) : cw - Math.random() * (cw * 0.22);
            leaf.y = -10;
            leaf.vx = fromLeft ? 0.35 + Math.random() * 0.45 : -(0.35 + Math.random() * 0.45);
          }

          drawLeaf(leaf);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="botanical-garden-layer" aria-hidden="true">
      {dayTransparentSrc && (
        <img
          src={dayTransparentSrc}
          alt=""
          className="botanical-theme-bg botanical-bg-day"
        />
      )}
      <img
        src="/images/footer-night.jpg"
        alt=""
        className="botanical-theme-bg botanical-bg-night"
        loading="lazy"
      />
      <div className="botanical-center-veil" />
      <canvas ref={leafCanvasRef} className="botanical-wind-canvas" />
    </div>
  );
}
