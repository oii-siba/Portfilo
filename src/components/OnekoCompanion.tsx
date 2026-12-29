import React, { useEffect, useRef, useState } from 'react';

type PetState = 'idle' | 'run' | 'sleep';

export default function OnekoCompanion() {
  const [pos, setPos] = useState({ x: 96, y: 120 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [petState, setPetState] = useState<PetState>('idle');
  const [frame, setFrame] = useState(0);

  const posRef = useRef({ x: 96, y: 120 });
  const targetRef = useRef({ x: 96, y: 120 });
  const idleTimerRef = useRef<number | null>(null);
  const stateRef = useRef<PetState>('idle');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const startX = Math.min(window.innerWidth - 60, 120);
    const startY = Math.min(window.innerHeight - 90, 140);
    posRef.current = { x: startX, y: startY };
    targetRef.current = { x: startX, y: startY };
    setPos({ x: startX, y: startY });

    const resetIdleSleep = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
      idleTimerRef.current = window.setTimeout(() => {
        if (stateRef.current === 'idle') {
          stateRef.current = 'sleep';
          setPetState('sleep');
        }
      }, 4500);
    };

    const setTarget = (x: number, y: number) => {
      targetRef.current = { x, y };
      resetIdleSleep();
    };

    const onMouseMove = (e: MouseEvent) => {
      setTarget(e.clientX, e.clientY);
    };

    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0] || e.changedTouches[0];
      if (t) setTarget(t.clientX, t.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      setTarget(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    let frameAccum = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const cur = posRef.current;
      // Sit slightly beside the cursor/touch so it never covers what you're clicking
      const goalX = Math.max(20, Math.min(window.innerWidth - 24, targetRef.current.x + 22));
      const goalY = Math.max(24, Math.min(window.innerHeight - 24, targetRef.current.y + 18));

      const dx = goalX - cur.x;
      const dy = goalY - cur.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 10) {
        const speed = Math.min(360, 175 + dist * 0.45);
        const step = Math.min(dist, speed * dt);
        const nx = cur.x + (dx / dist) * step;
        const ny = cur.y + (dy / dist) * step;
        posRef.current = { x: nx, y: ny };
        setPos({ x: nx, y: ny });

        if (Math.abs(dx) > 2) {
          setFacingLeft(dx < 0);
        }

        if (stateRef.current !== 'run') {
          stateRef.current = 'run';
          setPetState('run');
        }

        frameAccum += dt;
        if (frameAccum >= 0.11) {
          frameAccum = 0;
          setFrame((f) => (f + 1) % 2);
        }
      } else {
        if (stateRef.current === 'run') {
          stateRef.current = 'idle';
          setPetState('idle');
          resetIdleSleep();
        }
        frameAccum += dt;
        if (frameAccum >= 0.45) {
          frameAccum = 0;
          setFrame((f) => (f + 1) % 2);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const isRunning = petState === 'run';
  const isSleeping = petState === 'sleep';

  return (
    <div
      aria-hidden="true"
      className={`oneko-companion is-${petState}`}
      style={{
        transform: `translate3d(${Math.round(pos.x - 16)}px, ${Math.round(
          pos.y - 16
        )}px, 0) scaleX(${facingLeft ? -1 : 1})`,
      }}
    >
      {isSleeping && (
        <span
          className="oneko-zzz"
          style={{ transform: `scaleX(${facingLeft ? -1 : 1})` }}
        >
          z
        </span>
      )}

      {/* Pixel-art Oneko puppy/cat matching reference */}
      <svg
        viewBox="0 0 32 32"
        width="32"
        height="32"
        shapeRendering="crispEdges"
        className="oneko-svg"
      >
        {/* Tail */}
        <path
          d={
            isRunning && frame === 1
              ? 'M5 17h3v2H5zM4 15h2v2H4z'
              : 'M6 18h3v2H6zM4 16h2v2H4z'
          }
          fill="#111111"
        />

        {/* Body */}
        <rect x="8" y="15" width="13" height="9" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.6" />

        {/* Back & Front Paws (animated while running) */}
        {isRunning ? (
          frame === 0 ? (
            <>
              <rect x="7" y="23" width="4" height="3" fill="#111111" />
              <rect x="19" y="22" width="4" height="3" fill="#111111" />
            </>
          ) : (
            <>
              <rect x="10" y="22" width="4" height="3" fill="#111111" />
              <rect x="16" y="23" width="4" height="3" fill="#111111" />
            </>
          )
        ) : (
          <>
            <rect x="9" y="23" width="4" height="3" fill="#111111" />
            <rect x="17" y="23" width="4" height="3" fill="#111111" />
          </>
        )}

        {/* Floppy Black Ears */}
        <path d="M13 8h3v6h-4v-4z" fill="#111111" />
        <path d="M23 8h3v6h-3z" fill="#111111" />

        {/* Head */}
        <rect x="15" y="7" width="9" height="9" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.6" />

        {/* Eyes & Nose */}
        {isSleeping ? (
          <>
            <rect x="17" y="11" width="2" height="1" fill="#111111" />
            <rect x="21" y="11" width="2" height="1" fill="#111111" />
          </>
        ) : (
          <>
            <rect x="17" y="10" width="1.8" height="2" fill="#111111" />
            <rect x="21" y="10" width="1.8" height="2" fill="#111111" />
          </>
        )}
        <rect x="19" y="12.6" width="2" height="1.5" fill="#111111" />
      </svg>
    </div>
  );
}
