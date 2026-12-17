'use client';

import React, { useEffect, useRef } from 'react';
import { Reveal } from '@/components/ui/reveal';
import { useLocale, useTranslations } from 'next-intl';
import Footer from '@/components/Footer';
import { useRouter } from '@/i18n/navigation';
import Navbar from '@/components/landing/Navbar';
import { ArrowRight, Download, BookOpen, Users, Brain, Zap, TrendingUp, type LucideIcon } from 'lucide-react';
import { whitepapers } from '@/data/whitepapers';
import { Button } from '@/components/ui/button';
import { href, localizePath } from '@/i18n/routes';
import Link from 'next/link';
import { trackLead } from '@/components/shared/track-lead';
import { PHONE_COUNTRY, setPhoneCountry, styleHubspotForm } from '@/components/shared/hubspot-form-theme';
import { ArticleHero } from '@/components/shared/ArticleHero';
import { ClosingPanel } from '@/components/shared/ClosingPanel';

// The one dynamic route on the site. Its paths come from the same array the
// sitemap expands, so a whitepaper cannot exist in one and not the other.

// The icon of each chapter, in order.
const CHAPTERS: Record<string, LucideIcon[]> = {
  'how-reliable-is-your-skills-data': [Zap, Users, Brain, BookOpen, TrendingUp],
  'beyond-skills': [Zap, Brain, Users, TrendingUp, BookOpen],
  'future-leaders': [Zap, Brain, Users, TrendingUp, BookOpen],
  'sales-network-turnover': [Zap, Brain, Users, TrendingUp],
  'predictive-workforce-planning-fashion-retail': [Zap, TrendingUp, BookOpen, Brain, Users],
  'pay-transparency-compensation-architecture-fashion-retail': [Zap, Brain, Users, TrendingUp],
  'top-performing-medical-sales-representative': [Zap, Brain, Users, TrendingUp],
  'medrep-lifecycle-skill-based-assessment': [BookOpen, TrendingUp, Brain, Users, Zap],
  'seasonal-hiring-beauty-retail-conversion-rate': [Zap, Users, Brain, TrendingUp, BookOpen],
  'beauty-advice-international-customer': [Zap, Brain, Users, BookOpen, TrendingUp],
  'nis2-ai-act-telco-hr-compliance': [Zap, Brain, TrendingUp, Users],
  'telco-cybersecurity-nis2-talent-strategy': [Zap, BookOpen, TrendingUp, Users, Brain],
};

const STAT_COUNT: Record<string, number> = {
  'how-reliable-is-your-skills-data': 3,
  'beyond-skills': 3,
  'future-leaders': 3,
  'sales-network-turnover': 3,
  'predictive-workforce-planning-fashion-retail': 3,
  'pay-transparency-compensation-architecture-fashion-retail': 3,
  'top-performing-medical-sales-representative': 3,
  'medrep-lifecycle-skill-based-assessment': 3,
  'seasonal-hiring-beauty-retail-conversion-rate': 3,
  'beauty-advice-international-customer': 3,
  'nis2-ai-act-telco-hr-compliance': 3,
  'telco-cybersecurity-nis2-talent-strategy': 3,
};

// The page is one white column, the width of the hero's
// (components/shared/ArticleHero.tsx), and its headings take the hero's setting.
const COLUMN = 'max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8';
const H2 = 'font-semibold text-[#121212] text-[clamp(1.8rem,4vw,3rem)]';
const TIGHT = { lineHeight: 1, letterSpacing: '-0.04em' };

// The slug arrives as a prop, not from the router: in the App Router the
// dynamic segment belongs to the server component that owns the route, and
// reading it here would mean a second source of truth for the same value.
export default function WhitepaperDetailPage({ slug }: { slug: string }) {
  const router = useRouter();
  const lang = useLocale();
  const t = useTranslations('resources.insights');
  const formRef = useRef<HTMLDivElement>(null);

  const wp = whitepapers.find(w => w.slug === slug);
  // A form GUID identifies a HubSpot form, not a translation of one, so it
  // stays data. It is per-language because the two forms ask different
  // questions, not because the words differ.
  const formId = wp ? (lang === 'it' ? wp.hubspotFormIT : wp.hubspotFormEN) : null;
  const related = wp ? wp.relatedSlugs
    .map(s => whitepapers.find(w => w.slug === s))
    .filter((paper): paper is (typeof whitepapers)[number] => paper !== undefined)
    .slice(0, 3) : [];

  useEffect(() => {
    if (!formId) return;
    const script = document.createElement('script');
    script.src = '//js.hsforms.net/forms/embed/v2.js';
    script.charset = 'utf-8';
    script.async = true;
    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({ portalId: '48438018', formId, region: 'na1', target: '#wp-hubspot-form', onFormReady: () => { styleHubspotForm(formRef.current, 'light'); setPhoneCountry(formRef.current, PHONE_COUNTRY[lang]); }, onFormSubmitted: () => trackLead(`resources/insights/${slug}`) });
      }
    };
    document.body.appendChild(script);
    return () => { if (script.parentNode) script.parentNode.removeChild(script); };
  }, [formId]);

  if (!wp) {
    return (<><Navbar /><div className="min-h-screen flex items-center justify-center"><p className="type-body-lg text-white/50">{t('detail.body')}</p></div></>);
  }

  // The chapters' icons are structure; the titles and the stats are
  // copy and live in the catalogue, keyed on the slug.
  const chapters = CHAPTERS[slug] ?? [];
  const stats = STAT_COUNT[slug] ?? 0;

  return (
    <>
      <Navbar />
      <main>
        {/* 1. Hero */}
        <ArticleHero
          back={{ href: href('resources/insights', lang), label: t('detail.cta') }}
          tags={[
            t('badge'),
            ...wp.industries.map(id => t(`filters.industries.${id}`)),
            ...wp.useCases.map(id => t(`filters.useCases.${id}`)),
          ]}
          title={t(`items.${slug}.title`)}
          subtitle={t(`items.${slug}.heroDesc`)}
          cover={wp.coverBg ?? wp.coverImage}
          action={
            <Button asChild variant="primary" mode="light">
              <a
                href="#download-form"
                onClick={(e) => { e.preventDefault(); document.getElementById('download-form')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                <Download aria-hidden />
                {t('detail.cta2')}
              </a>
            </Button>
          }
        />

        {/* 2. Key stats */}
        <section className="section-light pt-5 pb-14">
          <div className={COLUMN}>
            {/* 1fr, not grid-cols-3: a column may grow to fit "12-18 months", so
                the gap stays 40px. */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[repeat(3,1fr)] md:gap-10">
              {Array.from({ length: stats }, (_, i) => i + 1).map((n, i) => {
                const unit = t.has(`items.${slug}.stats.s${n}.unit`) ? t(`items.${slug}.stats.s${n}.unit`) : '';
                return (
                  <Reveal y={15} delay={i * 0.12} key={n}>
                    <span className="font-display block whitespace-nowrap text-[40px] font-medium text-[#121212]" style={TIGHT}>
                      {t(`items.${slug}.stats.s${n}.value`)}{/^[\p{L}$€]/u.test(unit) ? '\u00a0' : ''}{unit}
                    </span>
                    <p className="type-body-sm mt-1 text-[#707070]">{t(`items.${slug}.stats.s${n}.label`)}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. What's inside */}
        <section className="section-light pt-14 pb-12 lg:pb-24">
          <div className={COLUMN}>
            <Reveal y={20} duration={0.6}>
              <h2 className="font-semibold text-[#121212] text-[clamp(1.6rem,4vw,2rem)]" style={TIGHT}>
                {t.rich('detail.insideHeading', { span: (chunks) => <span>{chunks}</span> })}
              </h2>
              <p className="type-body mt-6 text-[#4B4B4B]">{t(`items.${slug}.fullDesc`)}</p>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {chapters.map((Icon, i) => (
                <Reveal y={20} delay={i * 0.08} key={i} className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#121212]/10">
                    <Icon aria-hidden className="h-5 w-5 text-[#4B4B4B]" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="type-body-bold text-[#121212]">{t(`items.${slug}.chapters.c${i + 1}.title`)}</h3>
                    <p className="type-body-sm mt-1 text-[#707070]">{t(`items.${slug}.chapters.c${i + 1}.desc`)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Download form. The scroll margin keeps the heading clear of the
            fixed navbar when the hero's button scrolls here. */}
        <section id="download-form" className="section-light scroll-mt-16 lg:scroll-mt-4 py-12 lg:pt-24 lg:pb-[60px]">
          <div className={COLUMN}>
            <Reveal duration={0.7}>
              <h2 className={H2} style={TIGHT}>{t.rich('detail.heading', {
                span: (chunks) => <span>{chunks}</span>,
              })}</h2>
              <p className="type-body mt-4 text-[#4B4B4B]">{t('detail.body2')}</p>
            </Reveal>
            <Reveal y={20} duration={0.7} delay={0.15} className="mt-10 rounded-2xl border border-[#e5e7eb] bg-[#f7f7f7] p-6 sm:p-8 lg:p-10">
              <div id="wp-hubspot-form" ref={formRef} style={{ minHeight: '300px' }} />
            </Reveal>
          </div>
        </section>

        {/* 5. Related. At rest a row sits on the column's edges; its grey hover
            reaches 20px past them. The link is inside <Reveal>, whose inline
            transition would replace the hover's own. */}
        {related.length > 0 && (
          <section className="section-light pt-12 pb-2 lg:pt-[60px]">
            <div className={COLUMN}>
              <h2 className={`${H2} mb-10`} style={TIGHT}>{t('detail.heading2')}</h2>
              {related.map((rw, i) => (
                <Reveal y={15} delay={i * 0.1} key={rw.slug}>
                  <Link
                    href={localizePath(`/resources/insights/${rw.slug}`, lang)}
                    prefetch={false}
                    className="group -mx-5 flex items-center gap-4 rounded-2xl p-5 transition-colors duration-300 hover:bg-[#f7f7f7] focus-visible:bg-[#f7f7f7] sm:gap-6"
                  >
                    <img loading="lazy" decoding="async" src={rw.coverBg ?? rw.coverImage} alt="" className="h-[68px] w-24 shrink-0 rounded-lg object-cover sm:h-24 sm:w-[136px]" />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[16px] font-semibold leading-6 text-[#121212]">{t(`items.${rw.slug}.title`)}</h3>
                      <p className="type-body-sm text-[#707070]">{t(`items.${rw.slug}.shortDesc`)}</p>
                    </div>
                    <ArrowRight aria-hidden className="h-4 w-4 shrink-0 -translate-x-1 text-[#4B4DF7] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* 6. Bottom CTA: the shared light closing. The button keeps its client-side navigation, hence `action`. */}
        <ClosingPanel
          heading={t('detail.heading3')}
          body={t('detail.body3')}
          action={
            <Button
              onClick={() => { router.push(href('book-meeting', lang)); window.scrollTo(0, 0); }}
              variant="primary"
              mode="light"
            >{t('detail.cta3')}</Button>
          }
        />
      <Footer />
      </main>
    </>
  );
}
