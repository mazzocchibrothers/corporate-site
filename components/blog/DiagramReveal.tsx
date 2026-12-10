'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

// The figure around a blog diagram. The server renders it complete, so it shows
// without JavaScript. Once this runs it sets `dg-armed` (the steps hide) and,
// when the diagram is in view, `dg-shown`: the CSS in styles/globals.css then
// builds it step by step. With reduced motion, or no IntersectionObserver, it
// is never armed and stays as drawn. The SVG itself stays server-rendered.
export function DiagramReveal({ alt, className, children }: { alt: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    setArmed(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { rootMargin: '0px 0px -80px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} role="img" aria-label={alt} className={[armed && 'dg-armed', shown && 'dg-shown', className].filter(Boolean).join(' ')}>
      {children}
    </figure>
  );
}
