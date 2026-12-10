import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { Illustration, Window } from '@/components/assess/visuals/frame';
import { EASE } from '@/components/science/reveal-ease';
import { CARD_BG, CONTAINER, Check, Cross, H2, Points, SECTION, SPLIT, bold } from '@/components/science/parts';

// Train: Skill-LLM, our own model, and what the AI does and never does.
export default async function ScienceTrain() {
  const t = await getTranslations('science');
  const pipeline = t.raw('train.pipeline') as string[];

  return (
    <section id="train" className={SECTION}>
      <div className={CONTAINER}>
        <div className={`${SPLIT} items-center gap-x-16 gap-y-12`}>
          <Reveal y={24} duration={0.8} ease={EASE} className="max-w-[560px]">
            <p className="type-eyebrow text-[#707070]">{t('train.eyebrow')}</p>
            <h2 className={`${H2} mt-5`}>{t('train.title')}</h2>
            <Points items={[0, 1, 2].map((i) => t.rich(`train.points.${i}`, { b: bold }))} />
          </Reveal>
          <div>
            <Reveal y={24} duration={0.8} ease={EASE} delay={0.08}>
              <Illustration label={t('aria.pipeline')}>
                <Window title={t('train.windowTitle')} fade={90}>
                  <div className="px-6 py-5">
                    <div className="relative pl-8">
                      <i className="absolute bottom-[22px] left-1 top-[22px] w-5 rounded-l-lg border-[1.5px] border-r-0 border-dashed border-[#D9DAFF]" />
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#8385FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="absolute left-[18px] top-[17px]">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                      <ol className="flex flex-col gap-2">
                        {pipeline.map((step, i) => (
                          <li key={step} className={`${CARD_BG} type-body-sm flex min-h-[44px] items-center gap-[10px] rounded-lg border border-transparent px-3 py-2 text-[#121212]`}>
                            <span className="type-caption flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-white font-medium text-[#4B4B4B]">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </Window>
              </Illustration>
            </Reveal>
            <Reveal y={24} duration={0.8} ease={EASE} delay={0.16} className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-3">
              {(['does', 'never'] as const).map((side) => (
                <div key={side} className={`${CARD_BG} flex flex-col gap-3 rounded-xl border border-[#e5e7eb] p-5`}>
                  <p className="type-body-bold text-[#121212]">{t(`train.${side}.title`)}</p>
                  {(t.raw(`train.${side}.items`) as string[]).map((item) => (
                    <p key={item} className="type-body-sm flex items-center gap-2 text-[#4B4B4B]">
                      {side === 'does' ? <Check size={14} stroke={2} /> : <Cross />}
                      {item}
                    </p>
                  ))}
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
