import React, { useEffect, useRef, useState } from 'react';

type PetState = 'idle' | 'run' | 'sleep';

export default function OnekoCompanion() {
  const [pos, setPos] = useState({ x: 110, y: 140 });
  const [facingLeft, setFacingLeft] = useState(false);
  const [petState, setPetState] = useState<PetState>('idle');
  const [frame, setFrame] = useState(0);

  const posRef = useRef({ x: 110, y: 140 });
  const targetRef = useRef({ x: 110, y: 140 });
  const idleTimerRef = useRef<number | null>(null);
  const stateRef = useRef<PetState>('idle');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const startX = Math.min(window.innerWidth - 60, 120);
    const startY = Math.min(window.innerHeight - 90, 150);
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
      }, 5000);
    };

    const setTarget = (x: number, y: number) => {
      targetRef.current = { x, y };
      resetIdleSleep();
    };

    const onPointerMove = (e: PointerEvent) => {
      setTarget(e.clientX, e.clientY);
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

    window.addEventListener('pointermove', onPointerMove, { passive: true });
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
      const goalX = Math.max(24, Math.min(window.innerWidth - 28, targetRef.current.x + 26));
      const goalY = Math.max(28, Math.min(window.innerHeight - 28, targetRef.current.y + 18));

      const dx = goalX - cur.x;
      const dy = goalY - cur.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 12) {
        const speed = Math.min(145, 88 + dist * 0.14);
        const step = Math.min(dist, speed * dt);
        const nx = cur.x + (dx / dist) * step;
        const ny = cur.y + (dy / dist) * step;
        posRef.current = { x: nx, y: ny };
        setPos({ x: nx, y: ny });

        if (Math.abs(dx) > 1.5) {
          setFacingLeft(dx < 0);
        }

        if (stateRef.current !== 'run') {
          stateRef.current = 'run';
          setPetState('run');
        }

        frameAccum += dt;
        if (frameAccum >= 0.13) {
          frameAccum = 0;
          setFrame((f) => (f + 1) % 4);
        }
      } else {
        if (stateRef.current === 'run') {
          stateRef.current = 'idle';
          setPetState('idle');
          resetIdleSleep();
        }
        frameAccum += dt;
        if (frameAccum >= 0.48) {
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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const isRunning = petState === 'run';
  const isSleeping = petState === 'sleep';
  // Gentle natural trot bounce while running
  const gallopBounceY = isRunning ? (frame === 1 || frame === 3 ? -1.5 : 0) : 0;

  return (
    <div
      aria-hidden="true"
      className={`oneko-companion is-${petState}`}
      style={{
        transform: `translate3d(${Math.round(pos.x - 18)}px, ${Math.round(
          pos.y - 18 + gallopBounceY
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

      {/* Side-profile Pixel Dog matching reference (white body, black floppy ear, wagging tail, galloping legs) */}
      <svg
        viewBox="0 0 36 32"
        width="36"
        height="32"
        shapeRendering="crispEdges"
        className="oneko-svg"
      >
        {isRunning ? (
          <>
            {/* Wagging upright tail */}
            <path
              d={
                frame % 2 === 0
                  ? 'M5 13h2v4H5zM4 10h2v3H4z'
                  : 'M6 12h2v4H6zM7 9h2v3H7z'
              }
              fill="#111111"
            />
            {/* Back legs (4-frame realistic dog gallop) */}
            {frame === 0 && (
              <>
                <rect x="6" y="21" width="3" height="5" fill="#111111" />
                <rect x="9" y="22" width="3" height="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
              </>
            )}
            {frame === 1 && (
              <>
                <rect x="9" y="22" width="3" height="5" fill="#111111" />
                <rect x="12" y="21" width="3" height="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
              </>
            )}
            {frame === 2 && (
              <>
                <rect x="11" y="22" width="3" height="4" fill="#111111" />
                <rect x="8" y="21" width="3" height="5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
              </>
            )}
            {frame === 3 && (
              <>
                <rect x="7" y="22" width="3" height="5" fill="#111111" />
                <rect x="11" y="22" width="3" height="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
              </>
            )}

            {/* Front legs (stretched out on leap frames) */}
            {frame === 0 && (
              <>
                <rect x="21" y="21" width="3" height="5" fill="#111111" />
                <rect x="24" y="20" width="4" height="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
              </>
            )}
            {frame === 1 && (
              <>
                <rect x="18" y="22" width="3" height="5" fill="#111111" />
                <rect x="21" y="22" width="3" height="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
              </>
            )}
            {frame === 2 && (
              <>
                <rect x="16" y="21" width="3" height="5" fill="#111111" />
                <rect x="22" y="21" width="4" height="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
              </>
            )}
            {frame === 3 && (
              <>
                <rect x="20" y="22" width="3" height="5" fill="#111111" />
                <rect x="23" y="21" width="3" height="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
              </>
            )}

            {/* Body */}
            <rect x="7" y="14" width="16" height="8" rx="3" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
            {/* Cute back spot */}
            <rect x="11" y="15" width="4" height="3" rx="1" fill="#111111" />

            {/* Collar */}
            <rect x="20" y="15" width="3" height="4" fill="#F43F46" />

            {/* Head & Snout */}
            <rect x="20" y="9" width="9" height="8" rx="2.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
            <rect x="27" y="12" width="5" height="4.5" rx="1.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.4" />
            {/* Nose */}
            <rect x="30" y="12" width="2.2" height="2" fill="#111111" />
            {/* Happy pink tongue */}
            <rect x="28" y="16.5" width="2" height="2.6" rx="0.8" fill="#FB7185" />
            {/* Eye */}
            <rect x="25" y="11" width="1.8" height="2" fill="#111111" />
            {/* Floppy Black Ear */}
            <rect x="20" y="10" width="4" height="6" rx="1.5" fill="#111111" />
          </>
        ) : isSleeping ? (
          <>
            {/* Curled sleeping puppy */}
            <ellipse cx="18" cy="22" rx="10" ry="5.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
            <rect x="12" y="18" width="4" height="3" rx="1" fill="#111111" />
            <rect x="21" y="16" width="8" height="7" rx="2.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
            <rect x="21" y="17" width="3.5" height="5" rx="1.2" fill="#111111" />
            <rect x="25" y="19" width="2" height="1" fill="#111111" />
            <rect x="28" y="20" width="2" height="1.6" fill="#111111" />
          </>
        ) : (
          <>
            {/* Sitting puppy beside cursor with gentle tail wag */}
            <path
              d={
                frame === 0
                  ? 'M8 19h2v4H8zM6 17h2v2H6z'
                  : 'M8 19h2v4H8zM10 17h2v2h-2z'
              }
              fill="#111111"
            />
            {/* Sitting body */}
            <rect x="10" y="15" width="11" height="10" rx="3.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
            <rect x="12" y="17" width="3.5" height="3" rx="1" fill="#111111" />
            {/* Front & back paws resting */}
            <rect x="11" y="24" width="4" height="3" rx="1" fill="#111111" />
            <rect x="18" y="24" width="4" height="3" rx="1" fill="#111111" />
            {/* Collar */}
            <rect x="17" y="15" width="4" height="2.2" fill="#F43F46" />
            {/* Head & Snout */}
            <rect x="16" y="7" width="9" height="8.5" rx="2.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
            <rect x="23" y="10.5" width="5" height="4.2" rx="1.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.4" />
            <rect x="26.2" y="10.5" width="2.2" height="2" fill="#111111" />
            <rect x="21.5" y="9.5" width="1.8" height="2" fill="#111111" />
            {/* Floppy Black Ear */}
            <rect x="16" y="8.5" width="4" height="6" rx="1.5" fill="#111111" />
          </>
        )}
      </svg>
    </div>
  );
}
