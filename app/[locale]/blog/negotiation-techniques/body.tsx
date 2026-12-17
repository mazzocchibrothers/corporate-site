import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { getLocale, getTranslations } from 'next-intl/server';
import Footer from '@/components/Footer';
import Navbar from '@/components/landing/Navbar';
import { BookOpen, Users, Target, MessageCircle, Lock, Handshake, FileCheck, HelpCircle } from 'lucide-react';
import { href } from '@/i18n/routes';
import { ArticleHero } from '@/components/shared/ArticleHero';
import { coverOf } from '@/components/blog/articles';
import { ClosingPanel } from '@/components/shared/ClosingPanel';





// Structure the catalogue cannot hold: ids and the components each row
// renders. The words that went with them are in messages/.
const TECHNIQUES = [
  { id: 'n01', icon: Users },
  { id: 'n02', icon: Target },
  { id: 'n03', icon: HelpCircle },
  { id: 'n04', icon: MessageCircle },
  { id: 'n05', icon: Lock },
  { id: 'n06', icon: Handshake },
  { id: 'n07', icon: FileCheck },
];

export default async function BlogArticle3() {
  const locale = await getLocale();
  const t = await getTranslations('blog.negotiation-techniques');


  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <ArticleHero
          back={{ href: href('blog', locale), label: t('cta') }}
          tags={[t('tag')]}
          date={t('text')}
          readTime={t('text2')}
          title={t('heading')}
          subtitle={t('body')}
          cover={coverOf('negotiation-techniques')}
        />

        {/* Intro */}
        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <p className="type-body text-[#121212]/[0.65] mb-6">
                {t('body2')}
              </p>
              <p className="type-body text-[#121212]/[0.75] mb-6 font-medium">
                {t('body3')}
              </p>

              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 mt-14 tracking-[-0.02em] leading-[1.15]">
                {t('heading2')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-6">
                {t('body4')}
              </p>

              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 mt-14 tracking-[-0.02em] leading-[1.15]">
                {t('heading3')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-6">
                {t.rich('body5', {
    b: (chunks) => <strong className="text-[#121212]/80">{chunks}</strong>,
  })}
              </p>
              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="rounded-xl border border-[#4B4DF7]/[0.08] bg-white p-6">
                  <h3 className="text-[15px] font-semibold text-[#121212] mb-2">{t('heading4')}</h3>
                  <p className="type-body-sm text-[#121212]/[0.55]">{t('body6')}</p>
                </div>
                <div className="rounded-xl border border-[#4B4DF7]/[0.08] bg-white p-6">
                  <h3 className="text-[15px] font-semibold text-[#121212] mb-2">{t('heading5')}</h3>
                  <p className="type-body-sm text-[#121212]/[0.55]">{t('body7')}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* The 7 Techniques — Accordion */}
        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal as="h2" y={20} duration={0.6} className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-4 tracking-[-0.02em] leading-[1.15]">
              {t('heading6')}
            </Reveal>
            <p className="max-w-[880px] type-body text-[#121212]/[0.5] mb-10">
              {t('body8')}
            </p>

            <div className="space-y-0">
              {TECHNIQUES.map((technique, i) => {
                const Icon = technique.icon;
                return (
                  <Reveal
                    as="details"
                    y={0}
                    duration={0.3}
                    delay={i * 0.04}
                    key={t(`techniques.${technique.id}.num`)}
                    className="group border-b border-[#121212]/[0.06] last:border-b-0"
                  >
                    <summary className="flex items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none">
                      <span className="font-display text-[24px] font-bold text-[#4B4DF7]/25 leading-none w-8 shrink-0">{t(`techniques.${technique.id}.num`)}</span>
                      <span className="type-body-bold text-[#121212]/80 flex-1">{t(`techniques.${technique.id}.title`)}</span>
                      <span className="font-display text-[#4B4DF7]/40 text-[20px] transition-transform duration-300 group-open:rotate-45 shrink-0">+</span>
                    </summary>
                    <div className="pl-12 pb-6">
                      <p className="type-body text-[#121212]/[0.55] mb-4">{t(`techniques.${technique.id}.summary`)}</p>
                      <div className="rounded-xl bg-[#121212]/[0.03] p-5 mt-3">
                        <span className="type-eyebrow text-[#4B4DF7]/50 mb-2 block">{t('text3')}</span>
                        <p className="type-body-sm text-[#121212]/[0.55] italic">{t(`techniques.${technique.id}.example`)}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* How to Evaluate */}
        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em] leading-[1.15]">
                {t('heading7')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-6">
                {t('body9')}
              </p>
              <p className="type-body text-[#121212]/[0.65] mb-6">
                {t('body10')}
              </p>

              <div className="rounded-2xl border border-[#4B4DF7]/[0.12] bg-white p-8 my-10">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-5 w-5 text-[#4B4DF7]" />
                  <h3 className="text-[16px] font-semibold text-[#121212]">{t('heading8')}</h3>
                </div>
                <p className="type-body text-[#121212]/[0.65]">
                  {t('body11')}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA: the shared light closing */}
        <ClosingPanel
          heading={t.rich('heading9', { s: (chunks) => <span>{chunks}</span> })}
          body={t('body12')}
          cta={t('cta2')}
          href={href('book-meeting', locale)}
        />
      <Footer />
      </main>
    </>
  );
}
