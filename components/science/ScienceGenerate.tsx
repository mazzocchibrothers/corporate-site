import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { Illustration, Window } from '@/components/assess/visuals/frame';
import { EASE } from '@/components/science/reveal-ease';
import { CARD_BG, CONTAINER, H2, Points, SECTION, SHADES, SPLIT } from '@/components/science/parts';

/** The confidence score, 4 of 5: four shades, then the empty segment. */
const CONFIDENCE = [...SHADES.slice(0, 4), '#ebebeb'];

// Generate: a question generated for one role, with its model answer, the 1–5
// rubric and the confidence score.
export default async function ScienceGenerate() {
  const t = await getTranslations('science');
  const levels = t.raw('generate.levels') as { name: string; desc: string }[];
  const tags = [
    ['generate.skillLabel', 'generate.skill'],
    ['generate.indicatorLabel', 'generate.indicator'],
  ] as const;

  return (
    <section id="generate" className={SECTION}>
      <div className={CONTAINER}>
        <div className={`${SPLIT} items-center gap-x-16 gap-y-12`}>
          <Reveal y={24} duration={0.8} ease={EASE} className="max-w-[560px]">
            <p className="type-eyebrow text-[#707070]">{t('generate.eyebrow')}</p>
            <h2 className={`${H2} mt-5`}>{t('generate.title')}</h2>
            <Points items={t.raw('generate.points') as string[]} />
          </Reveal>
          <Reveal y={24} duration={0.8} ease={EASE} delay={0.08} className="self-center">
            <Illustration label={t('aria.generate')}>
              <Window title={t('generate.windowTitle')} fade={40}>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 border-b border-black/[0.06] px-5 py-2.5">
                  {tags.map(([label, value]) => (
                    <span key={label} className="inline-flex items-center gap-1.5">
                      <span className="type-caption text-[#707070]">{t(label)}</span>
                      <span className={`${CARD_BG} type-caption rounded-full px-2.5 py-[3px] font-medium text-[#121212]`}>{t(value)}</span>
                    </span>
                  ))}
                </div>
                <div className="flex flex-col gap-[14px] px-5 py-4">
                  <div className="flex flex-col gap-1">
                    <span className="type-caption block text-[#707070]">{t('generate.questionLabel')}</span>
                    <p className="type-body-sm font-medium text-[#121212]">{t('generate.question')}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="type-caption block text-[#707070]">{t('generate.answerLabel')}</span>
                    <p className="type-body-sm text-[#4B4B4B]">{t('generate.answer')}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="type-caption block text-[#707070]">{t('generate.levelsLabel')}</span>
                    <ul className="flex flex-col gap-2">
                      {levels.map((level, i) => (
                        <li key={level.name} className="flex items-start gap-[10px]">
                          <span className={`${CARD_BG} type-caption h-5 w-5 shrink-0 rounded-full flex items-center justify-center font-medium text-[#121212]`}>
                            {i + 1}
                          </span>
                          <p className="type-caption min-w-0 text-[#4B4B4B]">
                            <span className="font-medium text-[#121212]">{level.name}</span> · {level.desc}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] bg-white px-5 py-2.5">
                  <span className="type-caption font-medium text-[#121212]">{t('generate.confidenceLabel')}</span>
                  <span className="flex min-w-[150px] flex-[0_1_220px] items-center gap-[10px]">
                    <span className="flex flex-1 gap-[3px]">
                      {CONFIDENCE.map((c, i) => (
                        <i key={i} className="h-1.5 flex-1 rounded-[2px]" style={{ background: c }} />
                      ))}
                    </span>
                    <span className="type-body-sm font-medium text-[#121212]">{t('generate.confidence')}</span>
                  </span>
                </div>
              </Window>
            </Illustration>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
