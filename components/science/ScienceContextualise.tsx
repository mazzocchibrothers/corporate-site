import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { Illustration, StatusPill, Window } from '@/components/assess/visuals/frame';
import { EASE } from '@/components/science/reveal-ease';
import { CARD_BG, CONTAINER, H2, Points, SECTION, SPLIT, WindowFoot, bold } from '@/components/science/parts';

const CLIENT_DOTS = ['#ebebeb', '#9a9a9a', '#ebebeb'];
const SKILL_DOTS = ['#8385FF', '#D9DAFF', '#D9DAFF'];
const ITEM = `${CARD_BG} type-body-sm flex min-h-[44px] items-center gap-[10px] rounded-lg border border-transparent px-3 py-2 text-[#121212]`;

// Personalise: a client's competency model, in its own words, mapped onto the framework.
export default async function ScienceContextualise() {
  const t = await getTranslations('science');
  const client = t.raw('contextualise.client') as string[];
  const skills = t.raw('contextualise.skills') as string[];

  return (
    <section id="contextualise" className={SECTION}>
      <div className={CONTAINER}>
        <div className={`${SPLIT} items-center gap-x-16 gap-y-12`}>
          <Reveal y={24} duration={0.8} ease={EASE} className="max-w-[560px]">
            <p className="type-eyebrow text-[#707070]">{t('contextualise.eyebrow')}</p>
            <h2 className={`${H2} mt-5`}>{t('contextualise.title')}</h2>
            <Points items={[0, 1, 2, 3].map((i) => t.rich(`contextualise.points.${i}`, { b: bold }))} />
          </Reveal>
          <Reveal y={24} duration={0.8} ease={EASE} delay={0.08}>
            <Illustration label={t('aria.mapping')}>
              <Window title={t('contextualise.windowTitle')} fade={90}>
                <div className="grid grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] gap-y-3 px-6 py-5">
                  <span className="type-caption block text-[#4B4B4B]">{t('contextualise.clientLabel')}</span>
                  <span />
                  <span className="type-caption block text-[#4B4B4B]">{t('contextualise.frameworkLabel')}</span>
                  <div className="flex flex-col gap-3">
                    {client.map((item, i) => (
                      <span key={item} className={ITEM}>
                        <i className="h-2 w-2 shrink-0 rounded-full" style={{ background: CLIENT_DOTS[i] }} />
                        {item}
                      </span>
                    ))}
                  </div>
                  <svg className="h-full min-h-[156px] w-full" viewBox="0 0 56 156" preserveAspectRatio="none" fill="none">
                    <path d="M0 22 C 28 22, 28 78, 56 78" stroke="#D9DAFF" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                    <path d="M0 134 C 28 134, 28 134, 56 134" stroke="#D9DAFF" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                    <path d="M0 78 C 28 78, 28 22, 56 22" stroke="#8385FF" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <div className="flex flex-col gap-3">
                    {skills.map((item, i) => (
                      <span key={item} className={ITEM}>
                        <i className="h-2 w-2 shrink-0 rounded-full" style={{ background: SKILL_DOTS[i] }} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <WindowFoot>
                  <span className="type-caption font-medium text-[#121212]">{t('contextualise.footer')}</span>
                  <StatusPill tone="ok">{t('contextualise.chosen')}</StatusPill>
                </WindowFoot>
              </Window>
            </Illustration>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
