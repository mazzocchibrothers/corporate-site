import { getLocale, getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { HeroCopy } from '@/components/ui/hero-copy';
import { EASE } from '@/components/science/reveal-ease';
import { CONTAINER } from '@/components/science/parts';
import { HeroVisual } from '@/components/science/HeroVisual';

// The hero: a two-line heading, the subtitle, and "From science to your people".
export default async function ScienceHero() {
  const t = await getTranslations('science.hero');
  // "Personalizzato" is wider than a phone's column at 48px, so in Italian the
  // heading scales below md, as on Insights (CLAUDE.md). English stays 48px.
  const size = (await getLocale()) === 'it' ? 'text-[clamp(32px,calc((100vw-40px)/7),48px)]' : 'text-[48px]';

  // The navbar is fixed above the page, so the top padding carries its 81px too.
  return (
    <section className="section-light bg-white pt-[calc(81px+clamp(32px,4vw,56px))] pb-16 md:pb-[88px] lg:pb-[112px]">
      <div className={`${CONTAINER} flex flex-col items-center text-center`}>
        <Reveal hero y={24} duration={0.8} ease={EASE} className="flex max-w-[min(918px,100%)] flex-col items-center">
          <HeroCopy>
            <h1 className={`font-semibold ${size} md:text-[58px] leading-[1.1] tracking-[-0.02em] text-[#121212]`}>
              {t.rich('title', { br: () => <br /> })}
            </h1>
            <p className="type-body-lg hero-subtitle mt-[26px] text-[#4B4B4B]">{t('subtitle')}</p>
          </HeroCopy>
        </Reveal>
        <Reveal hero y={24} duration={0.8} ease={EASE} delay={0.16} className="mt-14 w-full max-w-[1144px] text-left">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}
