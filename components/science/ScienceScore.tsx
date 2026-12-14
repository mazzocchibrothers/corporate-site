import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { Illustration, Window } from '@/components/assess/visuals/frame';
import { EASE } from '@/components/science/reveal-ease';
import { CARD_BG, CONTAINER, Check, H2, SECTION, SHADES } from '@/components/science/parts';

/**
 * The two voice answers' waveforms (bar heights in px) and durations, from the
 * design. The long one keeps every other bar of the design's, spaced wider, so
 * the wave reads lighter.
 */
const SHORT = { bars: [8, 10, 14, 11], duration: '0:09' };
const LONG = {
  bars: [8, 9, 13, 8, 7, 12, 16, 13, 8, 10, 9, 8, 10, 9, 11, 12, 14, 10, 10, 10, 13, 11, 13],
  duration: '1:42',
};

/** 4 of 5: four shades, then the empty segment. */
const SCORE = [...SHADES.slice(0, 4), '#ebebeb'];

function Bubble({ children }: { children: string }) {
  return <p className={`${CARD_BG} type-body-sm max-w-[86%] rounded-lg px-3 py-2 text-[#121212]`}>{children}</p>;
}

function Voice({ bars, duration }: { bars: number[]; duration: string }) {
  return (
    <span className={`${CARD_BG} inline-flex max-w-full items-center gap-2 self-end rounded-full px-3 py-1.5`}>
      <svg width="10" height="10" viewBox="0 0 24 24" fill="#121212" className="shrink-0"><path d="M6 4l14 8-14 8z" /></svg>
      <span className="flex min-w-0 items-center gap-[3px] overflow-hidden">
        {bars.map((h, i) => (
          <i key={i} className="w-[2px] shrink-0 rounded-full bg-[#121212]" style={{ height: `${h}px` }} />
        ))}
      </span>
      <span className="type-caption shrink-0 text-[#121212]">{duration}</span>
    </span>
  );
}

// Score: the rules, and a worked example from question to score.
export default async function ScienceScore() {
  const t = await getTranslations('science');
  const behaviours = t.raw('score.behaviours') as { name: string; desc: string }[];

  return (
    <section id="score" className={SECTION}>
      <div className={CONTAINER}>
        <Reveal y={24} duration={0.8} ease={EASE} className="mx-auto flex max-w-[880px] flex-col items-center gap-5 text-center">
          <p className="type-eyebrow text-[#707070]">{t('score.eyebrow')}</p>
          <h2 className={H2}>{t('score.title')}</h2>
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-[1144px] items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <ul className="flex flex-col gap-5">
            {(t.raw('score.points') as string[]).map((point, i) => (
              <Reveal as="li" key={i} y={24} duration={0.8} ease={EASE} delay={(i + 1) * 0.08} className="flex gap-[14px]">
                <Check className="mt-1" />
                <span className="type-body text-[#4B4B4B]">{point}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal y={24} duration={0.8} ease={EASE} className="min-w-0">
            <Illustration label={t('aria.example')}>
              <Window title={t('score.windowTitle')} fade={90}>
                <div className="grid grid-cols-1 sm:grid-cols-2 min-[1200px]:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
                  <div className="flex min-w-0 flex-col justify-between gap-3 border-b border-black/[0.06] px-5 py-4 sm:border-b-0 sm:border-r sm:pb-14">
                    <Bubble>{t('score.question')}</Bubble>
                    <Voice {...SHORT} />
                    <div className="flex flex-col gap-1.5">
                      <span className="type-caption block text-left text-[#707070]">{t('score.followNote')}</span>
                      <Bubble>{t('score.followUp')}</Bubble>
                    </div>
                    <Voice {...LONG} />
                  </div>
                  <div className="flex min-w-0 flex-col gap-4 px-5 pb-14 pt-4">
                    <div className="flex flex-col gap-2.5">
                      <span className="type-caption block text-[#707070]">{t('score.behavioursLabel')}</span>
                      {behaviours.map((b) => (
                        <span key={b.name} className="flex items-start gap-2">
                          <Check size={14} stroke={2} className="mt-[3px]" />
                          <span className="flex min-w-0 flex-col gap-px">
                            <span className="type-body-sm font-medium text-[#121212]">{b.name}</span>
                            <span className="type-caption text-[#4B4B4B]">{b.desc}</span>
                          </span>
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-col gap-2.5">
                      <span className="type-caption flex items-baseline gap-2 text-[#707070]">
                        {t('score.scoreLabel')}
                        <span className="font-medium text-[#4B4DF7]">{t('score.level')}</span>
                      </span>
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2">
                        <span className="relative flex min-w-0 flex-1 gap-[2px]">
                          {SCORE.map((c, i) => (
                            <i key={i} className="h-2.5 flex-1 rounded-[2px]" style={{ background: c }} />
                          ))}
                          <i className="absolute -bottom-1 -top-1 left-[80%] w-[2px] -translate-x-1/2 rounded-full bg-[#121212]" />
                        </span>
                        <span className="font-display text-[20px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#121212]">{t('score.value')}</span>
                        <div className="type-caption flex justify-between gap-2 text-[#707070]">
                          <span>{t('score.low')}</span>
                          <span>{t('score.high')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Window>
            </Illustration>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
