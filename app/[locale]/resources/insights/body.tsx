'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Reveal } from '@/components/ui/reveal';
import { InsightFilter } from '@/components/resources/InsightFilter';
import { useLocale, useTranslations } from 'next-intl';
import Footer from '@/components/Footer';
import Navbar from '@/components/landing/Navbar';
import { ArrowRight } from 'lucide-react';
import { whitepapers } from '@/data/whitepapers';
import { onepagers } from '@/data/onepagers';
import { href, localizePath } from '@/i18n/routes';
import Link from 'next/link';
import { HeroCopy } from '@/components/ui/hero-copy';
import ClosingBanner from '@/components/shared/ClosingBanner';
import { NewsletterSignup } from '@/components/resources/NewsletterSignup';
import { SKILLS_SIGNAL_FORM } from '@/data/newsletter';
import {
  DIMENSIONS, NO_SELECTION, filterInsights, fromQuery, isActive, newestFirst, shownOptions, toQuery,
  type Dimension, type Selection,
} from '@/components/resources/insights-filter';

// Every insight on one list, newest first: the research papers (a page of
// their own each) and the one-pagers and case study (a PDF each).
type Entry = {
  slug: string;
  publishDate: string;
  contentType: string;
  industries: string[];
  useCases: string[];
  coverImage: string;
  coverBg?: string;
  /** Catalogue path of the title and short description. */
  copy: string;
  /** A PDF to open in a new tab; absent for a research paper, which has a page. */
  file?: { en: string; it?: string };
  /** Route id of a landing page the card opens instead of a PDF. */
  page?: string;
};

const entriesFor = (lang: string): Entry[] => newestFirst([
  ...whitepapers
    .filter(w => w.published && w.languageAvailability.includes(lang as 'en' | 'it'))
    .map(w => ({ ...w, copy: `items.${w.slug}` })),
  ...onepagers
    .filter(o => o.published)
    .map(o => ({ ...o, copy: `onePagers.${o.slug}`, file: o.page || !o.fileUrlEN ? undefined : { en: o.fileUrlEN, it: o.fileUrlIT } })),
]);

const LABEL_KEYS: Record<Dimension, { label: string; all: string; option: string }> = {
  type: { label: 'contentType', all: 'allTypes', option: 'types' },
  industry: { label: 'industry', all: 'allIndustries', option: 'industries' },
  usecase: { label: 'useCase', all: 'allUseCases', option: 'useCases' },
};

export default function InsightsPage() {
  const lang = useLocale();
  const t = useTranslations('resources.insights');
  const labels = (key: string) => t(`filters.${key}`);

  const entries = useMemo(() => entriesFor(lang), [lang]);
  const [sel, setSel] = useState<Selection>(NO_SELECTION);

  // The filters live in the query string, so a filtered view can be shared.
  // Read once on load (the server renders the unfiltered list), written on
  // every change without a navigation.
  useEffect(() => {
    setSel(fromQuery(window.location.search, entries));
  }, [entries]);

  const update = (next: Selection) => {
    setSel(next);
    const url = `${window.location.pathname}${toQuery(next)}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', url);
  };

  const shown = filterInsights(entries, sel);

  const renderTags = (e: Entry) => (
    <div className="flex flex-wrap gap-1.5">
      {e.industries.map(id => (
        <span key={id} className="type-caption inline-flex rounded-full border border-[#e5e7eb] bg-[#f1f5f9] px-3 py-0.5 text-[#4B4B4B]">{labels(`industries.${id}`)}</span>
      ))}
      {e.useCases.map(id => (
        <span key={id} className="type-caption inline-flex rounded-full border border-[#e5e7eb] bg-[#f1f5f9] px-3 py-0.5 text-[#4B4B4B]">{labels(`useCases.${id}`)}</span>
      ))}
    </div>
  );

  const renderCard = (e: Entry, i: number) => {
    // A landing page opens in the same tab, in the visitor's language when it
    // has one (href() falls back to English).
    const link = e.page
      ? { as: 'a' as const, href: href(e.page, lang) }
      : e.file
        ? { as: 'a' as const, href: lang === 'it' && e.file.it ? e.file.it : e.file.en, target: '_blank', rel: 'noopener noreferrer' }
        : { as: Link, href: localizePath(`/resources/insights/${e.slug}`, lang), prefetch: false };
    return (
      <Reveal
        y={20}
        delay={(i % 3) * 0.1}
        key={e.slug}
        {...link}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B4DF7]"
      >
        <div className="aspect-[16/9] overflow-hidden shrink-0">
          <img src={e.coverBg ?? e.coverImage} alt="" loading="lazy" decoding="async" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105" />
        </div>
        <div className="flex flex-col gap-4 p-6 flex-1">
          <div className="flex flex-col gap-2">
            <h2 className="text-[18px] font-semibold text-[#121212] leading-snug">{t(`${e.copy}.title`)}</h2>
            <p className="type-body-sm text-[#121212]/60 line-clamp-3">{t(`${e.copy}.shortDesc`)}</p>
          </div>
          {renderTags(e)}
          <span className="type-button font-medium text-[#4B4DF7] flex items-center gap-2 transition-all duration-300 group-hover:gap-3 group-focus-visible:gap-3 mt-auto">
            {labels(e.file ? 'download' : 'read')} <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Reveal>
    );
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Hero: the title, the subtitle and the filters. It sits above the
            list (relative z-10) so an open dropdown covers the cards rather
            than slipping under them: each card is its own layer while it
            fades in. */}
        <section className="section-light relative z-10 pt-[80px]">
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8 w-full pt-16 pb-12 lg:pt-24 lg:pb-16">
            <Reveal hero duration={0.7}>
              <HeroCopy>
                <h1 className={`font-semibold text-[#121212] mb-6 ${lang === 'it' ? 'text-[clamp(32px,calc((100vw-64px)/8),48px)]' : 'text-[48px]'} md:text-[58px]`} style={{ lineHeight: 1.1, letterSpacing: '-0.02em' }}>{t('heading')}</h1>
                <p className="type-body-lg hero-subtitle text-[#4B4B4B]">{t('body')}</p>
              </HeroCopy>
            </Reveal>
            <div className="mt-10 flex flex-col gap-4 lg:mt-12 lg:flex-row lg:items-center">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {DIMENSIONS.map(d => {
                  const keys = LABEL_KEYS[d];
                  return (
                    <InsightFilter
                      key={d}
                      label={labels(keys.label)}
                      allLabel={labels(keys.all)}
                      value={sel[d]}
                      onChange={v => update({ ...sel, [d]: v })}
                      options={shownOptions(entries, sel, d).map(o => ({ ...o, label: labels(`${keys.option}.${o.id}`) }))}
                    />
                  );
                })}
              </div>
              <div className="flex items-center gap-4 lg:ml-auto">
                <span className="type-body-sm text-[#707070]" aria-live="polite">{t('filters.count', { count: shown.length })}</span>
                {isActive(sel) && (
                  <button
                    type="button"
                    onClick={() => update(NO_SELECTION)}
                    className="type-link text-[#4B4DF7] underline-offset-4 hover:text-[#3133E7] hover:underline focus-visible:text-[#3133E7] focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B4DF7] rounded-sm"
                  >
                    {labels('clear')}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* The list, newest first, directly under the filters. */}
        <section className="section-breathe">
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8 py-12 lg:py-16">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {shown.map((e, i) => renderCard(e, i))}
            </div>
          </div>
        </section>

        {/* Closing: a signup for The Skills Signal, the monthly newsletter,
            in a language that has its form; elsewhere the demo closing. */}
        {SKILLS_SIGNAL_FORM[lang === 'it' ? 'it' : 'en'] ? (
          <NewsletterSignup />
        ) : (
          <ClosingBanner heading={t('heading2')} body={t('body2')} cta={t('cta2')} tone="light" />
        )}
      <Footer />
      </main>
    </>
  );
}
