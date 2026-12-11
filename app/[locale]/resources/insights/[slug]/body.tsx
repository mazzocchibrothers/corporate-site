'use client';

import React, { useEffect, useRef } from 'react';
import { Reveal } from '@/components/ui/reveal';
import { useLocale, useTranslations } from 'next-intl';
import Footer from '@/components/Footer';
import { useRouter } from '@/i18n/navigation';
import Navbar from '@/components/landing/Navbar';
import { ArrowRight, ArrowLeft, FileText, Download, BookOpen, Users, Brain, Zap, TrendingUp } from 'lucide-react';
import { whitepapers } from '@/data/whitepapers';
import { Button } from '@/components/ui/button';
import { href, localizePath } from '@/i18n/routes';
import Link from 'next/link';
import { trackLead } from '@/components/shared/track-lead';
import { PHONE_COUNTRY, setPhoneCountry, styleHubspotForm } from '@/components/shared/hubspot-form-theme';
import { HeroCopy } from '@/components/ui/hero-copy';
import { ClosingPanel } from '@/components/shared/ClosingPanel';

// The one dynamic route on the site. Its paths come from the same array the
// sitemap expands, so a whitepaper cannot exist in one and not the other.
const CHAPTERS: Record<string, { num: string; icon: any }[]> = {
  'how-reliable-is-your-skills-data': [
    { num: '01', icon: Zap },
    { num: '02', icon: Users },
    { num: '03', icon: Brain },
    { num: '04', icon: BookOpen },
    { num: '05', icon: TrendingUp },
  ],
  'beyond-skills': [
    { num: '01', icon: Zap },
    { num: '02', icon: Brain },
    { num: '03', icon: Users },
    { num: '04', icon: TrendingUp },
    { num: '05', icon: BookOpen },
  ],
  'future-leaders': [
    { num: '01', icon: Zap },
    { num: '02', icon: Brain },
    { num: '03', icon: Users },
    { num: '04', icon: TrendingUp },
    { num: '05', icon: BookOpen },
  ],
  'sales-network-turnover': [
    { num: '01', icon: Zap },
    { num: '02', icon: Brain },
    { num: '03', icon: Users },
    { num: '04', icon: TrendingUp },
  ],
  'predictive-workforce-planning-fashion-retail': [
    { num: '01', icon: Zap },
    { num: '02', icon: TrendingUp },
    { num: '03', icon: BookOpen },
    { num: '04', icon: Brain },
    { num: '05', icon: Users },
  ],
  'pay-transparency-compensation-architecture-fashion-retail': [
    { num: '01', icon: Zap },
    { num: '02', icon: Brain },
    { num: '03', icon: Users },
    { num: '04', icon: TrendingUp },
  ],
  'top-performing-medical-sales-representative': [
    { num: '01', icon: Zap },
    { num: '02', icon: Brain },
    { num: '03', icon: Users },
    { num: '04', icon: TrendingUp },
  ],
  'medrep-lifecycle-skill-based-assessment': [
    { num: '01', icon: BookOpen },
    { num: '02', icon: TrendingUp },
    { num: '03', icon: Brain },
    { num: '04', icon: Users },
    { num: '05', icon: Zap },
  ],
  'seasonal-hiring-beauty-retail-conversion-rate': [
    { num: '01', icon: Zap },
    { num: '02', icon: Users },
    { num: '03', icon: Brain },
    { num: '04', icon: TrendingUp },
    { num: '05', icon: BookOpen },
  ],
  'beauty-advice-international-customer': [
    { num: '01', icon: Zap },
    { num: '02', icon: Brain },
    { num: '03', icon: Users },
    { num: '04', icon: BookOpen },
    { num: '05', icon: TrendingUp },
  ],
  'nis2-ai-act-telco-hr-compliance': [
    { num: '01', icon: Zap },
    { num: '02', icon: Brain },
    { num: '03', icon: TrendingUp },
    { num: '04', icon: Users },
  ],
  'telco-cybersecurity-nis2-talent-strategy': [
    { num: '01', icon: Zap },
    { num: '02', icon: BookOpen },
    { num: '03', icon: TrendingUp },
    { num: '04', icon: Users },
    { num: '05', icon: Brain },
  ],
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

  // Chapter data — English
  // Chapter numbering and icons are structure; the titles and the stats are
  // copy and live in the catalogue, keyed on the slug.
  const chapters = CHAPTERS[slug] ?? [];
  const stats = STAT_COUNT[slug] ?? 0;

  return (
    <>
      <Navbar />
      <main>
        {/* 1. Hero */}
        <section className="relative pt-[80px] tablet:min-h-0 tablet:pt-[168px] tablet:pb-[88px] min-h-screen flex items-end">
          {wp.coverBg && (
            <>
              <img src={wp.coverBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
            </>
          )}
          <div className="relative z-10 max-w-[1400px] mx-auto px-8 lg:px-12 tablet:px-8 w-full pb-20 lg:pb-28 pt-32 tablet:py-0">
            <Button
              onClick={() => { router.push('/resources/insights'); window.scrollTo(0, 0); }}
              variant="tertiary"
              mode="dark"
              icon={<ArrowLeft aria-hidden />}
              iconPosition="left"
              className="mb-12"
            >{t('detail.cta')}</Button>
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
              <div className="lg:col-span-8">
                <Reveal hero duration={0.7}>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {[
                      ...wp.industries.map(id => t(`filters.industries.${id}`)),
                      ...wp.useCases.map(id => t(`filters.useCases.${id}`)),
                    ].map(tag => (
                      <span key={tag} className="type-caption inline-flex px-4 py-1.5 rounded-full font-semibold text-[#4B4DF7] border border-[#4B4DF7]/[0.2] bg-[#4B4DF7]/[0.08]">{tag}</span>
                    ))}
                    <span className="type-caption inline-flex px-4 py-1.5 rounded-full font-semibold text-white/40 border border-white/[0.08]">{t('badge')}</span>
                  </div>
                  <HeroCopy>
                    <h1 className="font-semibold text-white/95 mb-6 text-[48px] md:text-[58px]" style={{ lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                      {t(`items.${slug}.title`)}
                    </h1>
                    <p className="type-body-lg hero-subtitle text-white/[0.5]">
                      {t(`items.${slug}.heroDesc`)}
                    </p>
                  </HeroCopy>
                </Reveal>
              </div>
              <Reveal hero y={20} duration={0.7} delay={0.3} className="lg:col-span-4">
                <Button
                  asChild
                  variant="secondary"
                  mode="dark"
                  icon={null}
                  className="justify-start gap-4 px-7 py-5 rounded-2xl border-[#4B4DF7]/[0.2] bg-[#4B4DF7]/[0.08] hover:bg-[#4B4DF7]/[0.15]"
                >
                  <a
                    href="#download-form"
                    onClick={(e) => { e.preventDefault(); document.getElementById('download-form')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="group"
                  >
                    <Download className="h-6 w-6 text-[#4B4DF7] shrink-0" />
                    <div>
                      <span className="type-body-bold text-white/90 block">{t('detail.cta2')}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-white/20 group-hover:text-[#4B4DF7] group-hover:translate-x-1 transition-all duration-300 ml-auto" />
                  </a>
                </Button>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 2. Key Stats */}
        <section className="section-light relative py-20 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-12 tablet:px-8">
            <div className="grid grid-cols-3 gap-8">
              {Array.from({ length: stats }, (_, i) => i + 1).map((n, i) => (
                <Reveal y={15} delay={i * 0.12} key={i} className="text-center">
                  <span className="font-display block text-[#4B4DF7] font-semibold md:font-bold mb-3 text-[32px] md:text-[clamp(2.5rem,5vw,3.5rem)]" style={{ letterSpacing: '-0.03em', lineHeight: 1 }}>
                    {t(`items.${slug}.stats.s${n}.value`)}<span className="text-[0.6em] text-[#707070] ml-1">{t.has(`items.${slug}.stats.s${n}.unit`) ? t(`items.${slug}.stats.s${n}.unit`) : ''}</span>
                  </span>
                  <p className="type-body-sm text-[#707070] max-w-[280px] mx-auto">{t(`items.${slug}.stats.s${n}.label`)}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. What's Inside */}
        <section className="section-breathe">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-12 tablet:px-8 py-20 lg:py-28">
            <Reveal y={20} duration={0.6} className="mb-14 grid lg:grid-cols-2 gap-6 lg:gap-16 items-start">
              <h2 className="max-w-[880px] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#121212] tracking-[-0.02em]">
                {t.rich('detail.insideHeading', { span: (chunks) => <span>{chunks}</span> })}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.45] lg:pt-3">{t(`items.${slug}.fullDesc`)}</p>
            </Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {chapters.map((ch, i) => {
                const Icon = ch.icon;
                return (
                  <Reveal
                    y={20}
                    delay={i * 0.08}
                    key={ch.num}
                    className="group rounded-2xl border border-[#4B4DF7]/[0.06] bg-white p-8 transition-all duration-500"
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#4B4DF7]/[0.06] border border-[#4B4DF7]/[0.1] flex items-center justify-center transition-all duration-500">
                        <Icon className="h-5 w-5 text-[#4B4DF7]/60" />
                      </div>
                      <span className="type-caption font-bold text-[#4B4DF7]/40">{ch.num}</span>
                    </div>
                    <h3 className="text-[17px] font-semibold text-[#121212] mb-3 leading-tight">{t(`items.${slug}.chapters.c${i + 1}.title`)}</h3>
                    <p className="type-body-sm text-[#121212]/[0.5]">{t(`items.${slug}.chapters.c${i + 1}.desc`)}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Download Form */}
        <section id="download-form" className="section-light relative py-16 lg:py-20">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-12 tablet:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <Reveal duration={0.7}>
                <div className="w-14 h-14 rounded-2xl bg-[#4B4DF7]/[0.12] border border-[#4B4DF7]/[0.15] flex items-center justify-center mb-8">
                  <FileText className="h-6 w-6 text-[#4B4DF7]" />
                </div>
                <h2 className="max-w-[880px] text-[clamp(1.8rem,4vw,3rem)] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">{t.rich('detail.heading', {
                  span: (chunks) => <span>{chunks}</span>,
                })}</h2>
                <p className="max-w-[880px] type-body text-[#4B4B4B]">{t('detail.body2')}</p>
              </Reveal>
              <Reveal y={20} duration={0.7} delay={0.15} className="rounded-2xl border border-[#e5e7eb] bg-[#f7f7f7] p-8 lg:p-10">
                <div id="wp-hubspot-form" ref={formRef} style={{ minHeight: '300px' }} />
              </Reveal>
            </div>
          </div>
        </section>

        {/* 6. Related */}
        {related.length > 0 && (
          <section className="section-light border-t border-[#e5e7eb] relative pt-8 pb-2 lg:pt-10 lg:pb-2">
            <div className="max-w-[1400px] mx-auto px-8 lg:px-12 tablet:px-8">
              <h2 className="max-w-[880px] text-[clamp(1.5rem,4vw,3rem)] font-semibold text-[#121212] mb-10 tracking-[-0.02em]">{t('detail.heading2')}</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {related.map((rw, i) => {
                  return (
                    <Reveal
                      y={15}
                      delay={i * 0.1}
                      key={rw.slug}
                      className="group flex gap-6 items-center p-5 rounded-2xl border border-[#e5e7eb] bg-[#f7f7f7] hover:border-[#121212]/20 focus-visible:border-[#121212]/20 hover:bg-[#f1f5f9] focus-visible:bg-[#f1f5f9] transition-all duration-500 cursor-pointer"
                      as={Link}
                      href={localizePath(`/resources/insights/${rw.slug}`, lang)}
                      prefetch={false}
                    >
                      {rw.coverBg && (
                        <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 relative">
                          <img loading="lazy" decoding="async" src={rw.coverBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
                        </div>
                      )}
                      <div className="flex-1">
                        <h3 className="text-[16px] font-semibold text-[#121212] mb-1">{t(`items.${rw.slug}.title`)}</h3>
                        <p className="type-body-sm text-[#707070] line-clamp-1">{t(`items.${rw.slug}.shortDesc`)}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#121212]/30 group-hover:text-[#4B4DF7] group-focus-visible:text-[#4B4DF7] group-hover:translate-x-1 group-focus-visible:translate-x-1 transition-all duration-300 shrink-0" />
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 7. Bottom CTA: the shared light closing, ruled off the white section
            above it (the related insights, or the download form when there are
            none). The button keeps its client-side navigation, hence `action`. */}
        <ClosingPanel
          heading={t('detail.heading3')}
          body={t('detail.body3')}
          rule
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
