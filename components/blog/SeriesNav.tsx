import React from 'react';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { Button, SECONDARY_ON_LIGHT } from '@/components/ui/button';
import { href, localizePath } from '@/i18n/routes';
import { isReleased, seriesOf } from '@/components/blog/series';

// The series an article belongs to, at the end of its body. Four things, and
// nothing else: the six articles in order, which one this is (a brand rule
// and ink, plus aria-current), the way back and forward, and a button to the
// research the series rests on. Every other article is a link, with a hover
// and its focus-visible twin; the current one is not.
export async function SeriesNav({ id, locale }: { id: string; locale: string }) {
  const series = seriesOf(id);
  if (!series) return null;
  const t = await getTranslations('blog');

  const articles = series.articles;
  // Only the articles released so far are listed. While some are still to
  // come, the overview invites the reader on ("Want to go deeper?") rather
  // than announcing a series of six that cannot be read yet.
  const released = articles.filter((a) => isReleased(a));
  const complete = released.length === articles.length;
  const isHub = id === series.hub;
  const at = articles.indexOf(id as (typeof articles)[number]);
  // Back and forward run through the overview: overview, 1, 2, … 6.
  const sequence: string[] = [series.hub, ...articles];
  const pos = sequence.indexOf(id);
  // An article not released yet is neither listed nor stepped to.
  const prev = sequence[pos - 1];
  const next = isReleased(sequence[pos + 1] ?? '') ? sequence[pos + 1] : undefined;

  const step = 'group flex flex-col gap-1';
  const caption = 'type-caption inline-flex items-center gap-1.5 text-[#707070]';
  const stepTitle = 'type-body-bold text-[#121212] transition-colors group-hover:text-[#4B4DF7] group-focus-visible:text-[#4B4DF7]';

  return (
    <Reveal y={16} duration={0.6} as="nav" aria-labelledby="series-heading" className="my-14 lg:my-16 border-y border-[#e5e7eb] py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="type-eyebrow text-[#4B4DF7] mb-1.5">
            {isHub
              ? complete ? t('series.inSeries', { total: articles.length }) : t('series.deeper')
              : t('series.part', { n: at + 1, total: articles.length })}
          </p>
          <h2 id="series-heading" className="text-[20px] font-semibold text-[#121212] tracking-[-0.02em]">{t('series.heading')}</h2>
        </div>
        <Button asChild variant="secondary" mode="light" className={`${SECONDARY_ON_LIGHT} shrink-0 self-start sm:self-auto`}>
          <a href={localizePath(`/resources/insights/${series.research}`, locale)}>{t('series.research')}</a>
        </Button>
      </div>

      {/* Each article points back to the overview the series hangs from. */}
      {!isHub && (
        <a
          href={href(`blog/${series.hub}`, locale)}
          className="group mb-1 flex gap-3 border-l-2 border-[#e5e7eb] py-2 pl-4 transition-colors hover:border-[#121212]/40 focus-visible:border-[#121212]/40"
        >
          <span className="type-body text-[#4B4B4B] transition-colors group-hover:text-[#121212] group-focus-visible:text-[#121212]">
            <span className="type-eyebrow mr-2 text-[#707070]">{t('series.overview')}</span>
            {t(`articles.${series.hub}.title`)}
          </span>
        </a>
      )}

      <ol>
        {released.map((other) => { const i = articles.indexOf(other); return (
          <li key={other}>
            {other === id ? (
              <div aria-current="page" className="flex gap-3 border-l-2 border-[#4B4DF7] py-2 pl-4">
                <span className="type-body w-4 shrink-0 font-semibold tabular-nums text-[#4B4DF7]">{i + 1}</span>
                <span className="type-body-bold text-[#121212]">{t(`articles.${other}.title`)}</span>
              </div>
            ) : (
              <a
                href={href(`blog/${other}`, locale)}
                className="group flex gap-3 border-l-2 border-[#e5e7eb] py-2 pl-4 transition-colors hover:border-[#121212]/40 focus-visible:border-[#121212]/40"
              >
                <span className="type-body w-4 shrink-0 tabular-nums text-[#707070]">{i + 1}</span>
                <span className="type-body text-[#4B4B4B] transition-colors group-hover:text-[#121212] group-focus-visible:text-[#121212]">
                  {t(`articles.${other}.title`)}
                </span>
              </a>
            )}
          </li>
        ); })}
      </ol>

      {(prev || next) && (
        <div className="mt-6 grid grid-cols-2 gap-6 border-t border-[#e5e7eb] pt-6">
          <div>
            {prev && (
              <a href={href(`blog/${prev}`, locale)} aria-describedby={`series-prev-${id}`} className={step}>
                <span id={`series-prev-${id}`} hidden>{t(`articles.${prev}.title`)}</span>
                <span className={caption}><ArrowLeft aria-hidden className="h-3.5 w-3.5" />{t('series.previous')}</span>
                <span className={stepTitle}>{t(`series.short.${prev}`)}</span>
              </a>
            )}
          </div>
          <div className="text-right">
            {next && (
              <a href={href(`blog/${next}`, locale)} aria-describedby={`series-next-${id}`} className={`${step} items-end`}>
                <span id={`series-next-${id}`} hidden>{t(`articles.${next}.title`)}</span>
                <span className={caption}>{t('series.next')}<ArrowRight aria-hidden className="h-3.5 w-3.5" /></span>
                <span className={stepTitle}>{t(`series.short.${next}`)}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </Reveal>
  );
}
