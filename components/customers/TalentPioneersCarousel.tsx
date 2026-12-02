'use client';

import { useEffect, useRef, type PointerEvent, type MouseEvent, type ReactNode } from 'react';
import {
  shouldSuppressCarouselClick,
  wrapCarouselOffset,
} from './talent-pioneers-carousel';

const LOOP_SECONDS = 45;
/** Once fully in view, the strip holds still this long before it moves. */
const START_DELAY_MS = 1500;

export default function TalentPioneersCarousel({ children, className }: { children: ReactNode; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // The strip waits where it starts, first card on the content edge, until it
  // is in view. Running from page load, it had travelled ~450px by the time a
  // visitor scrolled down to it, and met them with a card cut in half.
  const startedRef = useRef(false);
  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const draggingRef = useRef(false);
  const pausedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const suppressClickRef = useRef(false);
  const capturedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const applyTransform = () => {
    if (trackRef.current) trackRef.current.style.transform = `translateX(${-offsetRef.current}px)`;
  };

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) loopWidthRef.current = trackRef.current.scrollWidth / 2;
    };
    measure();
    window.addEventListener('resize', measure);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let io: IntersectionObserver | null = null;
    let startTimer: ReturnType<typeof setTimeout> | undefined;
    if (rootRef.current && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        ([entry]) => {
          // In view: 90% of it, or most of the screen when the strip is taller
          // than a short (landscape phone) viewport and can never reach 90%.
          const inView = entry.intersectionRatio >= 0.9 || entry.intersectionRect.height >= window.innerHeight * 0.8;
          if (!inView) return;
          io?.disconnect();
          startTimer = setTimeout(() => { startedRef.current = true; }, START_DELAY_MS);
        },
        { threshold: [0, 0.25, 0.5, 0.75, 0.9, 1] },
      );
      io.observe(rootRef.current);
    } else {
      startedRef.current = true;
    }

    const tick = (time: number) => {
      const dt = (time - (lastTimeRef.current ?? time)) / 1000;
      lastTimeRef.current = time;
      if (startedRef.current && !draggingRef.current && !pausedRef.current && !reduceMotion && loopWidthRef.current) {
        offsetRef.current = wrapCarouselOffset(offsetRef.current + (loopWidthRef.current / LOOP_SECONDS) * dt, loopWidthRef.current);
        applyTransform();
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', measure);
      io?.disconnect();
      clearTimeout(startTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    dragStartXRef.current = event.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    dragDistanceRef.current = 0;
    event.currentTarget.style.cursor = 'grabbing';
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = event.clientX - dragStartXRef.current;
    dragDistanceRef.current = Math.abs(dx);
    if (!capturedRef.current && shouldSuppressCarouselClick(dragDistanceRef.current)) {
      event.currentTarget.setPointerCapture(event.pointerId);
      capturedRef.current = true;
    }
    offsetRef.current = wrapCarouselOffset(dragStartOffsetRef.current - dx, loopWidthRef.current);
    applyTransform();
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    event.currentTarget.style.cursor = 'grab';
    suppressClickRef.current = shouldSuppressCarouselClick(dragDistanceRef.current);
    if (capturedRef.current) {
      event.currentTarget.releasePointerCapture(event.pointerId);
      capturedRef.current = false;
    }
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  return (
    // `className` may pad the root: overflow clips at the padding box, so the
    // track starts after the padding yet stays visible as it slides into it,
    // and the edge mask falls on the padding instead of on the first card.
    <div
      ref={rootRef}
      className={`relative w-full overflow-hidden select-none${className ? ` ${className}` : ''}`}
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 2%, black 98%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 2%, black 98%, transparent 100%)',
        cursor: 'grab',
        touchAction: 'pan-y',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
      onClickCapture={handleClickCapture}
    >
      <div ref={trackRef} className="flex items-stretch" style={{ width: 'max-content', willChange: 'transform' }}>
        {children}
      </div>
    </div>
  );
}
