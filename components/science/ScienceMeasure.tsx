'use client';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/ui/reveal';
import { EASE } from '@/components/science/reveal-ease';
import { CARD_BG, CONTAINER, H2, SECTION } from '@/components/science/parts';

type Lens = { name: string; headline: string; summary: string };

/**
 * The five lenses on the figure, in the list's order, from the design: each
 * lens circle's centre, its node on the outer ring, and where its dot and
 * label sit, out towards the circle's far edge (a 540 × 560 viewBox, centred
 * on 270, 288).
 */
const LENSES: { c: [number, number]; node: [number, number]; mark: [number, number] }[] = [
  { c: [270, 196], node: [270, 30], mark: [270, 120] },
  { c: [357.5, 259.6], node: [515.4, 208.3], mark: [410.8, 222.3] },
  { c: [324.1, 362.4], node: [421.6, 496.7], mark: [357, 387.7] },
  { c: [215.9, 362.4], node: [118.4, 496.7], mark: [183, 387.7] },
  { c: [182.5, 259.6], node: [24.6, 208.3], mark: [129.2, 222.3] },
];

const FADE = 'transition-[opacity,fill,stroke] duration-300 motion-reduce:transition-none';

/**
 * What we measure: the five lenses as a list, beside a figure of five
 * overlapping circles that cross into one profile. Pointing at, focusing or
 * choosing a lens lights its circle, its node, dot and label; the labels sit
 * above every circle, the profile included. The figure is one image to a screen
 * reader, named by its own label; the list carries the words.
 */
export default function ScienceMeasure() {
  const t = useTranslations('science.measure');
  const lenses = t.raw('lenses') as Lens[];
  const profile = t.raw('profile') as string[];
  const [on, setOn] = useState(0);
  const core = `${useId()}-core`;

  return (
    <section id="measure" className={SECTION}>
      <div className={CONTAINER}>
        <Reveal y={24} duration={0.8} ease={EASE} className="mx-auto flex max-w-[880px] flex-col items-center gap-5 text-center">
          <p className="type-eyebrow text-[#707070]">{t('eyebrow')}</p>
          <h2 className={H2}>{t.rich('title', { br: () => <br /> })}</h2>
          <p className="type-body text-[#4B4B4B]">{t('body')}</p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-[1144px] grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-x-16 gap-y-12">
          <ul aria-label={t('tabsLabel')} className="flex flex-col gap-0.5">
            {lenses.map((lens, k) => {
              const selected = k === on;
              return (
                <li key={lens.name} className="flex">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setOn(k)}
                    onFocus={() => setOn(k)}
                    onMouseEnter={() => setOn(k)}
                    className={`flex min-w-0 flex-1 flex-col gap-0.5 rounded-xl border-0 px-4 py-3 text-left transition-colors duration-[250ms] motion-reduce:transition-none ${
                      selected ? CARD_BG : 'bg-transparent'
                    }`}
                  >
                    <span className="font-display block text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#121212]">{lens.name}</span>
                    <span className="type-body-sm block text-[#121212]">{lens.headline}</span>
                    <span className="type-caption block text-[#707070]">{lens.summary}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <figure className="m-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 540 560"
              role="img"
              aria-label={t('figureLabel')}
              className="mx-auto block h-auto w-full max-w-[540px]"
            >
              <defs>
                <radialGradient id={core}>
                  <stop offset="0%" stopColor="#4B4DF7" stopOpacity="0.32" />
                  <stop offset="45%" stopColor="#4B4DF7" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#4B4DF7" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="270" cy="288" r="258" fill="none" stroke="#e5e7eb" strokeWidth="1.2" />
              <circle cx="270" cy="288" r="240" fill="none" stroke="#121212" strokeOpacity="0.17" strokeWidth="1.4" strokeDasharray="0.5 8" strokeLinecap="round" />
              {LENSES.map(({ c }, k) => (
                <circle key={`ring-${k}`} cx={c[0]} cy={c[1]} r="118" fill="none" stroke="#121212" strokeOpacity="0.17" strokeWidth="1.3" />
              ))}
              <circle cx="270" cy="288" r="96" fill={`url(#${core})`} />
              {LENSES.map(({ c }, k) => (
                <circle
                  key={`lit-${k}`} cx={c[0]} cy={c[1]} r="118" fill="#4B4DF7" fillOpacity="0.06" stroke="#4B4DF7" strokeWidth="1.6"
                  className={FADE} style={{ opacity: k === on ? 1 : 0 }}
                />
              ))}
              <circle cx="270" cy="288" r="54" fill="#4B4DF7" fillOpacity="0.08" />
              <circle cx="270" cy="288" r="44" fill="#ffffff" stroke="#4B4DF7" strokeOpacity="0.3" strokeWidth="1" />
              <text x="270" y="284" textAnchor="middle" fontSize="15" fontWeight="600" fill="#4B4DF7">{profile[0]}</text>
              <text x="270" y="303" textAnchor="middle" fontSize="15" fontWeight="600" fill="#4B4DF7">{profile[1]}</text>
              {/* Nodes, dots and labels, above every circle. */}
              {LENSES.map(({ node, mark }, k) => {
                const lit = k === on;
                return (
                  <g key={`mark-${k}`}>
                    <circle cx={node[0]} cy={node[1]} r="7" fill="#ffffff" strokeWidth="1.6" className={FADE} style={{ stroke: lit ? '#4B4DF7' : 'rgba(18,18,18,0.25)' }} />
                    <circle cx={mark[0]} cy={mark[1]} r="5" className={FADE} style={{ fill: lit ? '#4B4DF7' : 'rgba(18,18,18,0.28)' }} />
                    <text
                      x={mark[0]} y={mark[1] + 28}
                      textAnchor="middle" fontSize="22" fontWeight="600"
                      stroke="#ffffff" strokeWidth="6" strokeLinejoin="round" paintOrder="stroke"
                      className={FADE} style={{ fill: lit ? '#4B4DF7' : '#707070' }}
                    >
                      {lenses[k]?.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </figure>
        </div>
      </div>
    </section>
  );
}
