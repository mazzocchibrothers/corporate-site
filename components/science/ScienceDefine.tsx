import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { Window } from '@/components/assess/visuals/frame';
import { EASE } from '@/components/science/reveal-ease';
import { FrameworkExplorer } from '@/components/science/FrameworkExplorer';
import { CARD_BG, CONTAINER, H2, Points, SECTION, SPLIT, WindowFoot } from '@/components/science/parts';

// Research: the soft skills framework, with the explorer. The first of the
// methodology steps, and the one section of them with no rule above it.
export default async function ScienceDefine() {
  const t = await getTranslations('science.define');

  return (
    <section id="define" className={SECTION.replace('border-t ', '')}>
      <div className={CONTAINER}>
        <div className={`${SPLIT} items-end gap-x-16 gap-y-10`}>
          <Reveal y={24} duration={0.8} ease={EASE} className="max-w-[560px]">
            <p className="type-eyebrow text-[#707070]">{t('eyebrow')}</p>
            <h2 className={`${H2} mt-5`}>{t('title')}</h2>
            <Points items={(t.raw('points') as string[])} />
          </Reveal>
          <Reveal as="figure" y={24} duration={0.8} ease={EASE} delay={0.08} className={`${CARD_BG} m-0 rounded-xl border border-[#e5e7eb] p-8`}>
            <blockquote className="type-blockquote-lg font-display m-0 text-[#121212]">{t('quote')}</blockquote>
          </Reveal>
        </div>
        <Reveal y={24} duration={0.8} ease={EASE} className="mx-auto mt-16 max-w-[1144px]">
          <Window title={t('explorer.windowTitle')} fade={90}>
            <FrameworkExplorer />
            <WindowFoot>
              <span className="type-caption font-medium text-[#121212]">{t('explorer.footer')}</span>
            </WindowFoot>
          </Window>
        </Reveal>
      </div>
    </section>
  );
}
