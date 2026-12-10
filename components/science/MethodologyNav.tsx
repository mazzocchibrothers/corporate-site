'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

export const STEPS = ['define', 'train', 'contextualise', 'generate', 'score', 'explain'] as const;

/**
 * The "you are here" pill that follows the six methodology sections. It sits
 * in a zero-height sticky row at the top of their wrapper, so it appears with
 * the first section and leaves with the last. The step whose section crosses
 * a line 30% down the viewport is the current one.
 *
 * It sticks 12px under the navbar (fixed, 81px at every width). Sticky needs
 * the body not to be a scroll container, which the site-wide
 * `overflow-x: hidden` makes it: `data-sticky-steps` switches the body to
 * `overflow-x: clip` on this page only (styles/globals.css).
 */
export function MethodologyNav() {
  const t = useTranslations('science.methodology');
  const [active, setActive] = useState('');
  const navRef = useRef<HTMLElement>(null);

  // On a phone the six labels can be wider than the pill (Italian at 390px):
  // slide the row so the current step is centred in it. The row only, never the page.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current]');
    if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return;
    const left = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nav.scrollTo({ left, behavior: still ? 'auto' : 'smooth' });
  }, [active]);

  useEffect(() => {
    let ticking = false;
    const spy = () => {
      ticking = false;
      const line = window.innerHeight * 0.3;
      const current = STEPS.find((id) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return r && r.top <= line && r.bottom > line;
      });
      setActive(current ?? '');
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(spy);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    spy();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div data-sticky-steps className="sticky top-[81px] z-20 flex h-0 justify-center">
      <nav
        ref={navRef}
        aria-label={t('navLabel')}
        className="relative mt-3 flex h-fit max-w-[calc(100%-40px)] gap-1 overflow-x-auto rounded-full border border-[#e5e7eb] bg-white p-1 shadow-[0_2px_6px_rgba(16,24,40,.06)]"
      >
        {STEPS.map((id) => {
          const on = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={on ? 'step' : undefined}
              className={`type-body-sm whitespace-nowrap rounded-full px-[14px] py-2 font-medium no-underline transition-colors duration-[250ms] ${
                on ? 'bg-[#121212] !text-white' : '!text-[#4B4B4B] hover:!text-[#121212] focus-visible:!text-[#121212]'
              }`}
            >
              {t(`steps.${id}`)}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
