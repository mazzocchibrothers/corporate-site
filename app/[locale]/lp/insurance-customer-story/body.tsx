'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Check, Download, Lock } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';
import { HeroCopy } from '@/components/ui/hero-copy';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/Footer';
import { ClosingPanel } from '@/components/shared/ClosingPanel';
import { bookingHref } from '@/components/landing/booking-link';
import { trackLead } from '@/components/shared/track-lead';
import { PHONE_COUNTRY, setPhoneCountry, styleHubspotForm } from '@/components/shared/hubspot-form-theme';
import { href } from '@/i18n/routes';
import { insuranceCustomerStory } from '@/data/insurance-customer-story';

// The anonymized insurance customer story, told as a page that follows the
// one-page PDF section by section: the dark header with its fact card and three
// numbers, then problem and stake, what changed beside why not the usual fixes,
// the two outcomes and the result. The PDF itself sits behind a HubSpot form;
// once the form is accepted the download button takes its place.
const ROUTE = 'lp/insurance-customer-story';
const FADE = { y: 24, duration: 0.65, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' };
const WRAP = 'max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8';
const H2 = 'max-w-[880px] text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-[-0.02em] leading-[1.1] text-[#121212]';
// The PDF sets its problem eyebrows in red and its solution eyebrows in blue.
// #C2410C is the red that keeps AA on white; #4B4DF7 is the house brand.
const EYEBROW_RED = 'type-eyebrow text-[#C2410C] mb-3';
const EYEBROW_BLUE = 'type-eyebrow text-[#4B4DF7] mb-3';

type Stat = { value: string; label: string };
type Row = { label: string; why: string };
type Outcome = { eyebrow: string; title: string; body: string };

const bold = (chunks: React.ReactNode) => <strong className="font-semibold">{chunks}</strong>;

export default function InsuranceCustomerStory() {
  const t = useTranslations('lp.insurance-customer-story');
  const locale = useLocale();
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const bookingUrl = href('book-meeting', locale);
  const [booking, setBooking] = useState(bookingUrl);
  // A string, not `t`, in the effect's dependencies: the submit re-renders the
  // page, and that must not tear the form down and build it again.
  const inlineMessage = t('download.thanksTitle');
  const { hubspotFormId, hubspotRegion, hubspotScript, pdfUrl, pdfFileName } = insuranceCustomerStory;

  useEffect(() => {
    setBooking(bookingHref(bookingUrl, window.location.search));
  }, [bookingUrl]);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = hubspotScript;
    script.charset = 'utf-8';
    script.async = true;
    script.onload = () => {
      if (window.hbspt && formRef.current) {
        window.hbspt.forms.create({
          portalId: '48438018',
          formId: hubspotFormId,
          region: hubspotRegion,
          target: '#ics-hubspot-form',
          onFormReady: () => {
            styleHubspotForm(formRef.current, 'light');
            setPhoneCountry(formRef.current, PHONE_COUNTRY[locale]);
          },
          onFormSubmitted: () => {
            trackLead(ROUTE);
            setSubmitted(true);
          },
          // Any non-empty message stops HubSpot following a redirect set on the
          // form; the visitor gets the download panel below instead.
          inlineMessage,
        });
      }
    };
    document.head.appendChild(script);
    return () => { script.remove(); };
  }, [hubspotFormId, hubspotRegion, hubspotScript, inlineMessage, locale]);

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const stats = t.raw('stats') as Stat[];
  const steps = t.raw('changed.steps') as string[];
  const rows = t.raw('fixes.rows') as Row[];
  const outcomes = t.raw('outcomes') as Outcome[];
  const useCases = t.raw('facts.useCases') as string[];
  const items = t.raw('download.items') as string[];

  return (
    <>
      <Navbar />

      <main>
        {/* ── HERO: the PDF's dark header, copy left and the fact card right ── */}
        <section className="relative pt-[80px]">
          <div className={`${WRAP} pt-14 pb-10 lg:pt-20 lg:pb-12`}>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-8">
                <Reveal {...FADE} delay={0.05} as="p" className="type-eyebrow text-[#6B7DFF] mb-5">
                  {t('hero.eyebrow')}
                </Reveal>
                <HeroCopy stackOnTablet>
                  <Reveal
                    {...FADE}
                    delay={0.1}
                    as="h1"
                    className="font-semibold text-[48px] md:text-[58px] text-white/95 mb-6"
                    style={{ lineHeight: 1.1, letterSpacing: '-0.02em' }}
                  >
                    {t.rich('hero.title', { s: (chunks) => <span className="text-[#8385FF]">{chunks}</span> })}
                  </Reveal>
                  <Reveal {...FADE} delay={0.18} as="p" className="type-body-lg hero-subtitle text-white/[0.65] mb-9">
                    {t('hero.sub')}
                  </Reveal>
                </HeroCopy>
                <Reveal {...FADE} delay={0.24}>
                  <Button variant="primary" mode="dark" onClick={scrollToForm}>
                    {t('hero.cta')}
                  </Button>
                </Reveal>
              </div>

              <Reveal
                {...FADE}
                delay={0.2}
                className="lg:col-span-4 rounded-2xl border border-white/[0.1] bg-white/[0.04] p-6 md:p-7"
              >
                <div className="flex items-center gap-4 pb-5 mb-5 border-b border-white/[0.1]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rotate-45 bg-[#121212]" />
                  </span>
                  <div>
                    <p className="type-eyebrow text-white/50">{t('facts.caseStudyLabel')}</p>
                    <p className="type-body-bold text-white">{t('facts.caseStudy')}</p>
                  </div>
                </div>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
                  <div>
                    <dt className="type-eyebrow text-white/50 mb-1">{t('facts.industryLabel')}</dt>
                    <dd className="type-body-bold text-white">{t('facts.industry')}</dd>
                  </div>
                  <div>
                    <dt className="type-eyebrow text-white/50 mb-1">{t('facts.scopeLabel')}</dt>
                    <dd className="type-body-bold text-white">{t('facts.scope')}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="type-eyebrow text-white/50 mb-1">{t('facts.useCaseLabel')}</dt>
                    {useCases.map((u) => (
                      <dd key={u} className="type-body-bold text-white">{u}</dd>
                    ))}
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>

          {/* The three numbers, one bordered strip as in the PDF */}
          <div className={`${WRAP} pb-16 lg:pb-20`}>
            <Reveal
              {...FADE}
              className="grid md:grid-cols-3 rounded-2xl border border-white/[0.1] bg-white/[0.03] divide-y md:divide-y-0 md:divide-x divide-white/[0.1]"
            >
              {stats.map((s, i) => (
                <div key={s.value} className="p-6 md:p-8">
                  <p className="stat-value text-[40px] md:text-[54px] text-[#8385FF] mb-3" style={{ lineHeight: 1 }}>{s.value}</p>
                  <p className="type-body text-white/60">{t.rich(`stats.${i}.label`, { b: (chunks) => <strong className="font-semibold text-white">{chunks}</strong> })}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ── THE PROBLEM · WHAT WAS AT STAKE ───────────────────────────── */}
        <section className="section-light py-16 lg:py-24">
          <div className={`${WRAP} grid md:grid-cols-2 gap-10 lg:gap-16`}>
            <Reveal {...FADE}>
              <p className={EYEBROW_RED}>{t('problem.eyebrow')}</p>
              <h2 className={`${H2} mb-5`}>{t('problem.title')}</h2>
              <p className="type-body text-[#4B4B4B]">{t('problem.body')}</p>
            </Reveal>
            <Reveal {...FADE} delay={0.08}>
              <p className={EYEBROW_RED}>{t('stake.eyebrow')}</p>
              <h2 className={`${H2} mb-5`}>{t('stake.title')}</h2>
              <p className="type-body text-[#4B4B4B]">{t('stake.body')}</p>
            </Reveal>
          </div>
        </section>

        {/* ── WHAT CHANGED · WHY NOT THE USUAL FIXES ─────────────────────── */}
        <section className="section-breathe py-16 lg:py-24">
          <div className={`${WRAP} grid lg:grid-cols-2 gap-12 lg:gap-16`}>
            <Reveal {...FADE}>
              <p className={EYEBROW_BLUE}>{t('changed.eyebrow')}</p>
              <h2 className={`${H2} mb-8`}>{t('changed.title')}</h2>
              <ol className="space-y-5">
                {steps.map((_, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="stat-value text-[20px] text-[#4B4DF7] w-8 shrink-0" style={{ lineHeight: 1.4 }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="type-body text-[#4B4B4B]">{t.rich(`changed.steps.${i}`, { b: (chunks) => <strong className="font-semibold text-[#121212]">{chunks}</strong> })}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal {...FADE} delay={0.1}>
              <p className={EYEBROW_RED}>{t('fixes.eyebrow')}</p>
              <h2 className={`${H2} mb-8`}>{t('fixes.title')}</h2>
              <dl className="rounded-2xl border border-[#f8ddc9] bg-[#fdf3ec] px-6 md:px-8 py-3">
                {rows.map((r) => (
                  <div key={r.label} className="grid grid-cols-2 gap-4 py-4 border-b border-[#f8ddc9] last:border-b-0">
                    <dt className="type-body-bold text-[#121212]">{r.label}</dt>
                    <dd className="type-body text-[#4B4B4B]">{r.why}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ── THE TWO OUTCOMES, THEN THE RESULT ──────────────────────────── */}
        <section className="section-light py-16 lg:py-24">
          <div className={WRAP}>
            <Reveal
              {...FADE}
              className="grid md:grid-cols-2 rounded-2xl border border-[#e5e7eb] bg-[#f6f6ff] divide-y md:divide-y-0 md:divide-x divide-[#e5e7eb]"
            >
              {outcomes.map((o) => (
                <div key={o.eyebrow} className="p-7 md:p-10">
                  <p className={EYEBROW_BLUE}>{o.eyebrow}</p>
                  <h3 className="text-[24px] md:text-[28px] font-semibold tracking-[-0.02em] leading-[1.2] text-[#121212] mb-4">{o.title}</h3>
                  <p className="type-body text-[#4B4B4B]">{o.body}</p>
                </div>
              ))}
            </Reveal>

            <Reveal {...FADE} className="mt-12 pt-10 border-t border-[#e5e7eb] max-w-[880px]">
              <p className={EYEBROW_BLUE}>{t('result.eyebrow')}</p>
              <p className="type-body-lg text-[#4B4B4B]">{t.rich('result.body', { b: (chunks) => <strong className="font-semibold text-[#121212]">{chunks}</strong> })}</p>
            </Reveal>
          </div>
        </section>

        {/* ── THE GATED DOWNLOAD: what is in the PDF, and the form ──────── */}
        <section className="relative py-20 lg:py-28">
          <div className={`${WRAP} grid lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
            <Reveal {...FADE}>
              <p className="type-eyebrow text-[#6B7DFF] mb-4">{t('download.eyebrow')}</p>
              <h2 className="max-w-[880px] text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-[-0.02em] leading-[1.1] text-white/95 mb-5">
                {t('download.title')}
              </h2>
              <p className="type-body text-white/[0.65] mb-6">{t('download.body')}</p>
              <ul className="space-y-3 mb-8">
                {items.map((item) => (
                  <li key={item} className="type-body flex items-start gap-3 text-white/75">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4B4DF7]" aria-hidden="true">
                      <Check className="h-3 w-3 text-white" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="type-caption flex items-center gap-2 text-white/40">
                <Lock width={13} height={13} strokeWidth={2} aria-hidden="true" />
                {t('download.privacy')}
              </p>
            </Reveal>

            <Reveal
              {...FADE}
              delay={0.1}
              className="rounded-2xl bg-white p-8 lg:p-10"
            >
              {/* The ref lives here, not on Reveal: Reveal keeps its own. */}
              <div ref={formRef} className="scroll-mt-28">
              {submitted ? (
                <div className="flex flex-col items-start gap-4">
                  <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[#121212]">{t('download.thanksTitle')}</h3>
                  <p className="type-body text-[#4B4B4B]">{t('download.thanksBody')}</p>
                  <Button asChild variant="primary" mode="light">
                    <a href={pdfUrl} download={pdfFileName}>
                      <Download aria-hidden="true" />
                      {t('download.thanksCta')}
                    </a>
                  </Button>
                </div>
              ) : (
                <>
                  <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-[#121212] mb-1">{t('download.formTitle')}</h3>
                  <p className="type-body-sm text-[#707070] mb-7">{t('download.formSub')}</p>
                </>
              )}
              {/* Kept mounted after submit: HubSpot owns this node. */}
              <div id="ics-hubspot-form" className={submitted ? 'hidden' : undefined} />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── CLOSING: the PDF's last line, and the demo it asks for ───── */}
        <ClosingPanel
          heading={t('closing.title')}
          action={
            <Button asChild variant="primary" mode="light">
              <a href={booking}>
                {t('closing.cta')}
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          }
        />
      </main>

      <Footer />
    </>
  );
}
