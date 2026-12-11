'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

type Skill = { name: string; def: string; beh: string[] };
type Group = { label: string; skills: Skill[] };

/**
 * One dot colour per group, in the catalogue's order. The design's orange and
 * yellow are drawn in the nearest colours of the site's palette.
 */
const GROUP_COLORS = ['#4B4DF7', '#FF8C42', '#22C55E', '#8385FF', '#F6B24A'];

const ITEM =
  'type-body-sm flex min-h-[44px] w-full items-center gap-[10px] rounded-lg border-0 px-3 py-2 text-left ' +
  'transition-[background-color,transform] duration-200 hover:!bg-[#F7F7F7] focus-visible:!bg-[#F7F7F7] active:scale-[0.98]';

/** Re-runs the design's small rise on the element whose content just changed. */
function useSwap<T>(value: T) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = ref.current;
    if (!el?.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    el.animate(
      [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
      { duration: 320, easing: 'cubic-bezier(0.22,1,0.36,1)' },
    );
  }, [value]);
  return ref;
}

/**
 * The soft skills framework, three columns: the five groups, the skills of the
 * chosen group, and the chosen skill's definition and behaviours. Opens on
 * Problem Solving, as the design does.
 */
export function FrameworkExplorer() {
  const t = useTranslations('science.define.explorer');
  const tf = useTranslations('science.framework');
  const groups = tf.raw('groups') as Group[];

  const [group, setGroup] = useState(2);
  const [skill, setSkill] = useState(2);
  const skillsRef = useSwap(group);
  const detailRef = useSwap(`${group}.${skill}`);

  const g = groups[group];
  const sel = g.skills[skill];

  return (
    <div className="flex min-h-[456px] flex-wrap">
      <div
        role="group"
        aria-label={t('groupsAria')}
        className="flex min-w-0 flex-[1_1_296px] flex-col gap-1 border-r border-black/[0.06] p-4"
      >
        <span className="type-caption px-3 pb-2 pt-1 text-[#707070]">{t('groups')}</span>
        {groups.map((item, i) => {
          const on = i === group;
          return (
            <button
              key={item.label}
              type="button"
              aria-pressed={on}
              onClick={() => { setGroup(i); setSkill(0); }}
              className={`${ITEM} ${on ? 'bg-[#F7F7F7] text-[#121212]' : 'bg-transparent text-[#4B4B4B]'}`}
            >
              <i aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ background: GROUP_COLORS[i] }} />
              <span className="min-w-0 flex-1">{item.label}</span>
              <span className="type-caption text-[#707070]">{item.skills.length}</span>
            </button>
          );
        })}
      </div>

      <div ref={skillsRef} className="flex min-w-0 flex-[1_1_264px] flex-col gap-1 border-r border-black/[0.06] p-4">
        <span className="type-caption px-3 pb-2 pt-1 text-[#707070]">{t('skills')}</span>
        {g.skills.map((item, i) => {
          const on = i === skill;
          return (
            <button
              key={item.name}
              type="button"
              aria-pressed={on}
              onClick={() => setSkill(i)}
              className={`${ITEM} text-[#121212] ${on ? 'bg-[#F7F7F7] font-medium' : 'bg-transparent'}`}
            >
              {item.name}
              <svg
                width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="1.75"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                className="ml-auto shrink-0" style={{ opacity: on ? 1 : 0 }}
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          );
        })}
      </div>

      <div ref={detailRef} aria-live="polite" className="flex min-w-0 flex-[999_1_340px] flex-col gap-5 p-6">
        <div>
          <p className="font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#121212]">{sel.name}</p>
          <span className="type-caption mt-1 flex items-center gap-[6px] text-[#707070]">
            <i aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: GROUP_COLORS[group] }} />
            {g.label}
          </span>
        </div>
        <div>
          <span className="type-caption block font-medium text-[#121212]">{t('definition')}</span>
          <p className="type-body-sm mt-2 text-[#4B4B4B]">{sel.def}</p>
        </div>
        <div>
          <span className="type-caption block font-medium text-[#121212]">{t('behaviours')}</span>
          <ul className="mt-2 flex flex-col">
            {sel.beh.map((b) => (
              <li key={b} className="type-body-sm flex items-center gap-[10px] py-[6px] text-[#121212]">
                <svg
                  width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
