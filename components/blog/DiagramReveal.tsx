'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

// The figure around a blog diagram. It sets `dg-shown` once the diagram is in
// view, and the CSS in styles/globals.css builds it step by step. The SVG
// itself stays server-rendered: this is the only client part.
export function DiagramReveal({ alt, className, children }: { alt: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setShown(true); return; }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setShown(true); return; }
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
    <figure ref={ref} role="img" aria-label={alt} className={shown ? `dg-shown ${className ?? ''}` : className}>
      {children}
    </figure>
  );
}
