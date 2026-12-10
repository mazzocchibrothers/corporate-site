'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/ui/reveal';
import { EASE } from '@/components/science/reveal-ease';
import { CARD_BG, CONTAINER, Check, H2, SECTION } from '@/components/science/parts';

type Lens = { name: string; headline: string; factors: { t: string; d: string }[]; pers: string; uses: string[] };

const STEP: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

// What we measure: five lenses, one tab each. The panels share one grid cell,
// so the card keeps the height of the tallest and does not jump between tabs.
export default function ScienceMeasure() {
  const t = useTranslations('science.measure');
  const lenses = t.raw('lenses') as Lens[];
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = lenses.length;
    const next = e.key in STEP ? (on + STEP[e.key] + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : null;
    if (next === null) return;
    e.preventDefault();
    setOn(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="measure" className={SECTION}>
      <div className={CONTAINER}>
        <Reveal y={24} duration={0.8} ease={EASE} className="mx-auto flex max-w-[880px] flex-col items-center gap-5 text-center">
          <p className="type-eyebrow text-[#707070]">{t('eyebrow')}</p>
          <h2 className={H2}>{t.rich('title', { br: () => <br /> })}</h2>
          <p className="type-body text-[#4B4B4B]">{t('body')}</p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-[880px] gap-4">
          <ul role="tablist" aria-label={t('tabsLabel')} className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {lenses.map((lens, k) => {
              const selected = k === on;
              return (
                <li key={lens.name} role="presentation" className="flex flex-[1_1_auto]">
                  <button
                    ref={(el) => { tabs.current[k] = el; }}
                    type="button"
                    role="tab"
                    id={`lens-tab-${k}`}
                    aria-selected={selected}
                    aria-controls={`lens-panel-${k}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setOn(k)}
                    onKeyDown={onKey}
                    className={`flex min-w-0 flex-1 justify-center whitespace-nowrap rounded-full border-0 px-[18px] py-2.5 text-center transition-colors duration-[250ms] ${
                      selected ? 'bg-[#121212] text-white' : 'bg-transparent text-[#121212] hover:bg-[#F7F7F7] focus-visible:bg-[#F7F7F7]'
                    }`}
                  >
                    <span className="font-display block text-[16px] font-semibold leading-[1.25] tracking-[-0.01em]">{lens.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="grid">
            {lenses.map((lens, k) => {
              const selected = k === on;
              return (
                <div
                  key={lens.name}
                  role="tabpanel"
                  id={`lens-panel-${k}`}
                  aria-labelledby={`lens-tab-${k}`}
                  aria-hidden={!selected}
                  tabIndex={selected ? 0 : -1}
                  className={`${CARD_BG} col-start-1 row-start-1 grid min-w-0 content-start gap-x-8 gap-y-6 rounded-2xl border border-[#e5e7eb] p-[clamp(20px,4vw,32px)] transition-[opacity,visibility] duration-200 motion-reduce:transition-none md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)] ${
                    selected ? 'visible opacity-100' : 'invisible opacity-0'
                  }`}
                >
                  <div>
                    <h3 className="font-display text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#121212]">{lens.headline}</h3>
                  </div>
                  <div className="flex min-w-0 flex-col gap-2">
                    <span className="type-caption block text-[#707070]">{t('measureLabel')}</span>
                    <ul className="flex flex-col gap-1.5">
                      {lens.factors.map((f) => (
                        <li key={f.t} className="flex flex-col">
                          <span className="type-body-sm font-medium text-[#121212]">{f.t}</span>
                          <span className="type-caption text-[#4B4B4B]">{f.d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex min-w-0 flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                      <span className="type-caption block text-[#707070]">{t('persLabel')}</span>
                      <p className="type-body-sm text-[#4B4B4B]">{lens.pers}</p>
                    </div>
                    {lens.uses.length > 0 && (
                      <div className="flex flex-col gap-2">
                        <span className="type-caption block text-[#707070]">{t('usesLabel')}</span>
                        <ul className="flex flex-col gap-1.5">
                          {lens.uses.map((u) => (
                            <li key={u} className="type-body-sm flex items-start gap-[10px] text-[#121212]">
                              <Check size={14} stroke={2} className="mt-1" />
                              <span>{u}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
