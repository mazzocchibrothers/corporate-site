'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Window } from '@/components/assess/visuals/frame';
import { CARD_BG, Check, GAP, SHADES, WindowFoot } from '@/components/science/parts';

type Group = { label: string; skills: { name: string }[] };

/**
 * Each example role's competency model: five skills of the framework, by their
 * place in it (0–23, in the catalogue's order), each with the person's measured
 * level and the level the role needs.
 */
const ROLES: [skill: number, measured: number, needed: number][][] = [
  [[10, 4, 4], [6, 4, 3], [12, 3, 4], [4, 5, 4], [15, 4, 4]],
  [[5, 4, 4], [11, 3, 4], [4, 5, 4], [0, 4, 4], [7, 4, 3]],
  [[12, 5, 4], [2, 3, 4], [18, 2, 3], [19, 4, 4], [20, 5, 4]],
];

/** On a role change, the gap between one dot lighting and the next, and how long each spoke waits after its dot. */
const DOT_STAGGER = 160;
const SPOKE_LAG = 80;

/** Where the "needed" tick sits on a bar of five 4px-spaced segments. */
const tick = (needed: number) =>
  needed >= 5 ? 'calc(100% - 2px)' : `calc((100% - 16px) * ${needed / 5} + ${4 * needed - 3}px)`;

const ITEM =
  'type-body-sm flex min-h-[44px] w-full items-center gap-[10px] rounded-lg border-0 px-3 py-2 text-left text-[#121212] ' +
  'transition-[background-color,transform] duration-300 hover:bg-[#F7F7F7] focus-visible:bg-[#F7F7F7] active:scale-[0.98]';

/**
 * "From science to your people": the 24 soft skills as dots on a ring, three example
 * roles, each role's competency model lit on the ring and joined by spokes to
 * the person at its centre, and an illustrative
 * person measured against it. The roles take turns every 4.5s until one is
 * chosen or the visual takes focus; they pause under the pointer, and with
 * reduced motion they stay put. The person panel is announced only once the
 * visitor drives it, so the rotation never talks over a screen reader.
 */
export function HeroVisual() {
  const t = useTranslations('science.hero.visual');
  const tf = useTranslations('science.framework');
  const skills = (tf.raw('groups') as Group[]).flatMap((g) => g.skills.map((s) => s.name));
  const roleNames = t.raw('roleNames') as string[];

  const [role, setRole] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!auto || hovered || still) return;
    const id = window.setInterval(() => setRole((r) => (r + 1) % ROLES.length), 4500);
    return () => window.clearInterval(id);
  }, [auto, hovered, still]);

  const model = ROLES[role];
  const lit = model.map(([k]) => k);
  const fit = model.filter(([, measured, needed]) => measured >= needed).length;

  return (
    <div onFocus={() => setAuto(false)} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
    <Window title={t('windowTitle')} fade={90}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,3fr)_minmax(0,4fr)]">
        {/* The science */}
        <div className="flex min-w-0 flex-col gap-4 p-4">
          <span className="type-caption block px-3 pb-2 pt-1 text-[#707070]">{t('science')}</span>
          <div className="relative mx-auto aspect-square w-full max-w-[232px]">
            <span aria-hidden="true" className="absolute inset-[8%] rounded-full border border-[#e5e7eb]" />
            <div aria-hidden="true" className="absolute inset-0">
              {skills.map((name, k) => {
                const a = (k / skills.length) * 360 - 90;
                const order = lit.indexOf(k);
                const on = order !== -1;
                return (
                  <i
                    key={name}
                    className="absolute left-1/2 top-1/2 h-px w-[42%] origin-left bg-[rgba(75,77,247,0.4)] transition-[transform,opacity] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
                    style={{
                      transform: `rotate(${a.toFixed(2)}deg) scaleX(${on ? 1 : 0})`,
                      opacity: on ? 1 : 0,
                      transitionDuration: on ? '450ms' : '300ms',
                      // Each spoke follows its own dot straight away, not the whole set.
                      transitionDelay: on ? `${DOT_STAGGER * order + SPOKE_LAG}ms` : '0ms',
                    }}
                  />
                );
              })}
            </div>
            <div aria-hidden="true" className="absolute inset-0">
              {skills.map((name, k) => {
                const a = (k / skills.length) * Math.PI * 2 - Math.PI / 2;
                const order = lit.indexOf(k);
                const on = order !== -1;
                return (
                  <i
                    key={name}
                    className={`absolute h-3 w-3 rounded-full transition-[transform,background-color,box-shadow] duration-[500ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${
                      on ? 'bg-[#4B4DF7] shadow-[0_0_0_3px_rgba(75,77,247,0.14)]' : 'bg-[#121212]/[0.17] shadow-[0_0_0_0_rgba(75,77,247,0)]'
                    }`}
                    style={{
                      left: `${(50 + 42 * Math.cos(a)).toFixed(2)}%`,
                      top: `${(50 + 42 * Math.sin(a)).toFixed(2)}%`,
                      transform: `translate(-50%, -50%) scale(${on ? 0.75 : 0.58})`,
                      // The role's dots light one after another, in the model's order, and dim at once.
                      transitionDelay: on ? `${DOT_STAGGER * order}ms` : '0ms',
                    }}
                  />
                );
              })}
            </div>
            <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-10 w-10 rounded-full shadow-[0_0_0_6px_rgba(75,77,247,0.07),0_0_28px_6px_rgba(75,77,247,0.16)]">
                <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                  <defs>
                    <clipPath id="science-hero-avatar">
                      <circle cx="20" cy="20" r="17.17" />
                    </clipPath>
                  </defs>
                  <circle cx="20" cy="20" r="20" fill="#4B4DF7" />
                  <circle cx="20" cy="16.13" r="6.6" fill="#ffffff" />
                  <circle cx="20" cy="41.05" r="14.66" fill="#ffffff" clipPath="url(#science-hero-avatar)" />
                </svg>
              </span>
            </div>
          </div>
          <p className="type-body-sm px-3 text-[#4B4B4B]">{t('note')}</p>
        </div>

        {/* Your roles, and the chosen role's competency model */}
        <div className="flex min-w-0 flex-col gap-1 border-t border-black/[0.06] p-4 lg:border-l lg:border-t-0">
          <span className="type-caption block px-3 pb-2 pt-1 text-[#707070]">{t('roles')}</span>
          {roleNames.map((label, k) => {
            const on = k === role;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                onClick={() => { setRole(k); setAuto(false); }}
                className={`${ITEM} ${on ? `${CARD_BG} font-medium` : 'bg-transparent font-normal'}`}
              >
                {label}
                <svg
                  width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="1.75"
                  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                  className="ml-auto shrink-0 transition-opacity duration-300 motion-reduce:transition-none" style={{ opacity: on ? 1 : 0 }}
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            );
          })}
          <div className="mt-3 border-t border-black/[0.06] p-3">
            <span className="type-caption block font-medium text-[#121212]">{t('model')}</span>
            <ul key={role} className="mt-2 flex flex-col">
              {model.map(([k], i) => (
                <li key={k} className="science-swap type-body-sm flex items-center gap-[10px] py-1.5 text-[#121212]" style={{ animationDelay: `${i * 60}ms` }}>
                  <Check size={14} stroke={2} />
                  {skills[k]}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The person, measured against the role */}
        <div aria-live={auto ? undefined : 'polite'} className="flex min-w-0 flex-col gap-5 border-t border-black/[0.06] p-6 lg:border-l lg:border-t-0">
          <div key={role} className="science-swap">
            <p className="font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#121212]">{roleNames[role]}</p>
            <span className="type-caption mt-1 block text-[#707070]">{t('profile')}</span>
          </div>
          <ul className="flex flex-col gap-[14px]">
            {model.map(([k, measured, needed], i) => (
              <li key={i} className="flex flex-col gap-1.5">
                <span key={`${role}.${k}`} className="science-swap flex justify-between gap-2" style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="type-body-sm text-[#121212]">{skills[k]}</span>
                  <span className="type-caption whitespace-nowrap text-[#4B4B4B]">{measured}/5</span>
                </span>
                <span className="relative flex gap-1 py-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i
                      key={n}
                      className="h-1.5 flex-1 rounded-[2px] transition-[background-color] duration-500 ease-out motion-reduce:transition-none"
                      style={{
                        background: n <= measured ? SHADES[n - 1] : n <= needed ? GAP : '#ebebeb',
                        transitionDelay: `${n * 70}ms`,
                      }}
                    />
                  ))}
                  <i
                    aria-hidden="true"
                    className="absolute bottom-0 top-0 w-[2px] rounded-[1px] bg-[#121212] transition-[left] duration-[600ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
                    style={{ left: tick(needed) }}
                  />
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-start gap-2">
            <span key={role} className="science-swap type-body-sm font-medium text-[#121212]">{t('fit', { count: fit })}</span>
            <span className="type-caption flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[#707070]">
              <span className="flex items-center gap-1.5"><i className="h-1.5 w-3.5 rounded-full bg-[#4B4DF7]" />{t('measured')}</span>
              <span className="flex items-center gap-1.5"><i className="h-3 w-[2px] rounded-[1px] bg-[#121212]" />{t('needed')}</span>
              <span className="flex items-center gap-1.5"><i className="h-1.5 w-3.5 rounded-full" style={{ background: GAP }} />{t('gap')}</span>
            </span>
          </div>
        </div>
      </div>
      <WindowFoot>
        <span className="type-caption font-medium text-[#121212]">{t('footer')}</span>
      </WindowFoot>
    </Window>
    </div>
  );
}
