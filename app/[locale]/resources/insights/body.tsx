'use client';

import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { InsightsDeck } from '@/components/resources/InsightsDeck';
import { useLocale, useTranslations } from 'next-intl';
import Footer from '@/components/Footer';
import Navbar from '@/components/landing/Navbar';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { whitepapers } from '@/data/whitepapers';
import { onepagers } from '@/data/onepagers';
import { Button, SECONDARY_ON_LIGHT } from '@/components/ui/button';
import { href, localizePath } from '@/i18n/routes';
import Link from 'next/link';
import { HeroCopy } from '@/components/ui/hero-copy';
import ClosingBanner from '@/components/shared/ClosingBanner';



export default function InsightsPage() {
  const lang = useLocale();
  const t = useTranslations('resources.insights');
  const labels = (key: string) => t(`filters.${key}`);

  const published = whitepapers
    .filter(w => w.published && w.languageAvailability.includes(lang as 'en' | 'it'))
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

  const publishedOnePagers = onepagers
    .filter(w => w.published && w.languageAvailability.includes(lang as 'en' | 'it'))
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

  const renderTags = (w: { industry: string[]; topic: string[] }) => (
    <div className="flex flex-wrap gap-1.5">
      {[...w.industry, ...w.topic].map(tag => (
        <span key={tag} className="type-caption inline-flex rounded-full border border-[#e5e7eb] bg-[#f1f5f9] px-3 py-0.5 text-[#4B4B4B] whitespace-nowrap">{tag}</span>
      ))}
    </div>
  );

  const renderCard = (w: (typeof published)[number], i: number) => (
    <Reveal
      y={20}
      delay={i * 0.1}
      key={w.slug}
      as={Link}
      href={localizePath(`/resources/insights/${w.slug}`, lang)}
      prefetch={false}
      className="group cursor-pointer flex flex-col h-full bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden"
    >
      <div className="aspect-[16/9] overflow-hidden shrink-0">
        <img src={w.coverBg ?? w.coverImage} alt="" loading="lazy" decoding="async" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="flex flex-col gap-4 p-6 flex-1">
        <div className="flex flex-col gap-2">
          <h3 className="text-[18px] font-semibold text-[#121212] leading-snug">{t(`items.${w.slug}.title`)}</h3>
          <p className="type-body-sm text-[#121212]/60 line-clamp-3">{t(`items.${w.slug}.shortDesc`)}</p>
        </div>
        {renderTags(w)}
        <span className="type-button font-medium text-[#4B4DF7] flex items-center gap-2 group-hover:gap-3 transition-all duration-300 mt-auto">
          {labels('read')} <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Reveal>
  );

  const renderOnePagerCard = (w: (typeof publishedOnePagers)[number], i: number) => {
    const fileUrl = lang === 'it' && w.fileUrlIT ? w.fileUrlIT : w.fileUrlEN;
    return (
      <Reveal
        y={20}
        delay={i * 0.1}
        key={w.slug}
        className="group cursor-pointer flex flex-col h-full bg-white border border-[#e5e7eb] rounded-2xl overflow-hidden"
      >
        <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col h-full">
          <div className="aspect-[16/9] overflow-hidden shrink-0">
            <img src={w.coverBg ?? w.coverImage} alt="" loading="lazy" decoding="async" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="flex flex-col gap-4 p-6 flex-1">
            <div className="flex flex-col gap-2">
              <h3 className="text-[18px] font-semibold text-[#121212] leading-snug">{t(`onePagers.${w.slug}.title`)}</h3>
              <p className="type-body-sm text-[#121212]/60 line-clamp-3">{t(`onePagers.${w.slug}.shortDesc`)}</p>
            </div>
            {renderTags(w)}
            <span className="type-button font-medium text-[#4B4DF7] flex items-center gap-2 group-hover:gap-3 transition-all duration-300 mt-auto">
              {labels('download')} <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </a>
      </Reveal>
    );
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="section-light relative pt-[80px] min-h-screen flex items-center overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-12 w-full py-16 lg:py-0">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              <Reveal hero duration={0.7} className="lg:col-span-6">
                <span className="type-eyebrow text-[#4B4DF7] mb-8 block">{t('text')}</span>
                <HeroCopy>
                  <h1
                    // Italian only: "approfondimenti" is wider than a phone's
                    // column at 48px, so the Italian heading scales with the
                    // viewport below md (CLAUDE.md, H1 hero). English keeps 48px.
                    className={`font-semibold text-[#121212] mb-8 ${lang === 'it' ? 'text-[clamp(32px,calc((100vw-64px)/8),48px)]' : 'text-[48px]'} md:text-[58px]`} style={{ lineHeight: 1.1, letterSpacing: '-0.02em' }}>{t.rich('heading', {
                    br: () => <br />,
                  })}</h1>
                  <p className="type-body-lg hero-subtitle text-[#4B4B4B] mb-12">{t('body')}</p>
                </HeroCopy>
                <Button asChild variant="secondary" mode="light" className={`group ${SECONDARY_ON_LIGHT}`}>
                  <a
                    href="#wp-grid"
                    onClick={(e) => { e.preventDefault(); document.getElementById('wp-grid')?.scrollIntoView({ behavior: 'smooth' }); }}
                  >
                    <span>{t('cta')}</span>
                    <ArrowDown aria-hidden="true" className="transition-transform duration-500 group-hover:translate-y-0.5" />
                  </a>
                </Button>
              </Reveal>
              {/* Drawn in code on a transparent background: the video it replaces
                  (/videos/insights-hero.*) has a black backdrop baked in. */}
              <div className="flex justify-center lg:col-span-6">
                <InsightsDeck
                  cards={[
                    { src: '/covers/onepager-luxury.avif', title: t('onePagers.luxury.title') },
                    { src: '/covers/insight-beyond-skills.avif', title: t('items.beyond-skills.title') },
                    { src: '/covers/insight-pay-transparency-compensation-architecture-fashion-retail.avif', title: t('items.pay-transparency-compensation-architecture-fashion-retail.title') },
                    { src: '/covers/onepager-financial-institutions.avif', title: t('onePagers.financial-institutions.title') },
                    { src: '/covers/insight-future-leaders.avif', title: t('items.future-leaders.title') },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section id="wp-grid" className="section-breathe">
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 py-20 lg:py-24">
            {publishedOnePagers.length > 0 && (
              <>
                <h2 className="max-w-[880px] text-[clamp(1.5rem,3vw,2rem)] font-semibold text-[#121212] mb-4">{t('onePagersHeading')}</h2>
                <p className="max-w-[880px] type-body text-[#121212]/45 mb-10">{t('onePagersBody')}</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {publishedOnePagers.map((w, i) => renderOnePagerCard(w, i))}
                </div>
              </>
            )}

            <h2 className={`max-w-[880px] text-[clamp(1.5rem,3vw,2rem)] font-semibold text-[#121212] mb-10 ${publishedOnePagers.length > 0 ? 'mt-20 lg:mt-24' : ''}`}>{t('insightsHeading')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {published.map((w, i) => renderCard(w, i))}
            </div>
          </div>
        </section>

        {/* Closing banner — the homepage's, with this page's copy. */}
        <ClosingBanner heading={t('heading2')} body={t('body2')} cta={t('cta2')} tone="light" />
      <Footer />
      </main>
    </>
  );
}
