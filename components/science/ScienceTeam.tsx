import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { EASE } from '@/components/science/reveal-ease';
import { CONTAINER, H2, SECTION } from '@/components/science/parts';

/**
 * The two columns beside the lead, each with its reveal step: the AI engineers
 * and the organisational psychologist on the left, the people scientists on
 * the right, leads first.
 */
const COLUMNS: [id: string, photo: string, step: number][][] = [
  [
    ['jatinBabbar', '/team/jatin-babbar-2026.avif', 1],
    ['wamiqRaza', '/team/wamiq-raza-2026.avif', 2],
    ['ismailTatlici', '/team/ismail-tatlici.avif', 3],
    ['simoneTavolucci', '/team/simone-tavolucci.avif', 4],
  ],
  [
    ['lucaSbrollini', '/team/luca-sbrollini-2026.avif', 2],
    ['serenaDolfi', '/team/serena-dolfi-2026.avif', 3],
    ['graziaPiaPalmiotti', '/team/grazia-pia-palmiotti.avif', 4],
    ['adrianoRusso', '/team/adriano-russo.avif', 5],
  ],
];

// The team behind our science: the lead, then everyone else in two columns.
// The photos are alt="": each sits beside its name, which is read already.
// Three columns from 1200px; between 768 and 1199 the lead's card runs across
// the top, photo beside the text, and the two lists sit side by side under it.
export default async function ScienceTeam() {
  const t = await getTranslations('science.team');

  return (
    <section id="scientists" className={SECTION}>
      <div className={CONTAINER}>
        <Reveal y={24} duration={0.8} ease={EASE} className="mx-auto flex max-w-[880px] flex-col items-center gap-5 text-center">
          <p className="type-eyebrow text-[#707070]">{t('eyebrow')}</p>
          <h2 className={H2}>{t('title')}</h2>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-[1144px] grid-cols-1 items-start gap-12 md:grid-cols-2 min-[1200px]:grid-cols-3">
          <Reveal
            as="article"
            y={24}
            duration={0.8}
            ease={EASE}
            className="md:col-span-2 md:grid md:grid-cols-[240px_minmax(0,1fr)] md:items-start md:gap-x-10 min-[1200px]:col-span-1 min-[1200px]:block"
          >
            <img
              src="/team/tony-lee.avif"
              alt=""
              loading="lazy"
              decoding="async"
              className="block aspect-square w-[240px] max-w-full rounded-xl object-cover md:col-start-1 md:row-span-3 md:row-start-1 md:w-full min-[1200px]:w-[240px]"
            />
            <h3 className="mt-6 font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#121212] md:col-start-2 md:mt-3 min-[1200px]:mt-6">
              {t('lead.name')}
            </h3>
            <p className="type-body mt-1 font-medium text-[#121212] md:col-start-2">{t('lead.role')}</p>
            <p className="type-body-sm mt-4 text-[#4B4B4B] md:col-start-2">{t('lead.bio')}</p>
          </Reveal>

          {COLUMNS.map((column, c) => (
            <ul key={c}>
              {column.map(([id, photo, step]) => (
                <Reveal
                  as="li"
                  key={id}
                  y={24}
                  duration={0.8}
                  ease={EASE}
                  delay={step * 0.08}
                  className="flex items-center gap-5 border-b border-[#e5e7eb] py-2"
                >
                  <img src={photo} alt="" loading="lazy" decoding="async" className="block h-20 w-20 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <h4 className="type-body-bold text-[#121212]">{t(`members.${id}.name`)}</h4>
                    <p className="type-body-sm text-[#707070]">{t(`members.${id}.role`)}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
