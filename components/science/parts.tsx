import type { ReactNode } from 'react';

// The pieces every /science section repeats, from its design.

/** A light section: white, the hairline above it, the standard vertical rhythm. */
export const SECTION =
  'section-light scroll-mt-20 border-t border-[#e5e7eb] bg-white py-16 md:py-[88px] lg:py-[112px]';

export const CONTAINER = 'mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12 tablet:px-8';

/** The site's section title (h2). */
export const H2 = 'font-semibold tracking-[-0.02em] text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] text-[#121212]';

/** Copy beside a visual: the two share a row from 868px, each at least 420px. */
export const SPLIT = 'mx-auto grid max-w-[1144px] grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))]';

/** A card inside a window or on the white page. */
export const CARD_BG = 'bg-[#F7F7F7]';

/** The measured levels darken step by step, as on the Assess visuals. */
export const SHADES = ['#D9DAFF', '#A9AAFF', '#8385FF', '#6366F8', '#4B4DF7'];

/** The shortfall to the level a role needs. */
export const GAP = 'rgba(255,175,100,0.55)';

export function Check({ size = 16, stroke = 1.75, className = '' }: { size?: number; stroke?: number; className?: string }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Cross() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

/** The ticked list beside a section's title. */
export function Points({ items, className = 'mt-8', gap = 'gap-4' }: { items: ReactNode[]; className?: string; gap?: string }) {
  return (
    <ul className={`flex flex-col ${gap} ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-[14px]">
          <Check className="mt-1" />
          <span className="type-body text-[#4B4B4B]">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** `<b>` in a catalogue string: the lead-in of a point. */
export const bold = (chunks: ReactNode) => <strong className="font-semibold text-[#121212]">{chunks}</strong>;

/** The grey strip along the bottom of a window. */
export function WindowFoot({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] bg-[#fafafa] px-6 py-[14px]">
      {children}
    </div>
  );
}
