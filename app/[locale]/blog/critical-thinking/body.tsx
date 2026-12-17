import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { getLocale, getTranslations } from 'next-intl/server';
import Footer from '@/components/Footer';
import Navbar from '@/components/landing/Navbar';
import { BookOpen } from 'lucide-react';
import { href } from '@/i18n/routes';
import { ArticleHero } from '@/components/shared/ArticleHero';
import { coverOf } from '@/components/blog/articles';
import { ClosingPanel } from '@/components/shared/ClosingPanel';







// Structure the catalogue cannot hold: ids and the components each row
// renders. The words that went with them are in messages/.
const INDICATORS = [
  { id: 'meetings' },
  { id: 'projects' },
  { id: 'conflict' },
  { id: 'decisions' },
];

const FAQS = [
  { id: 'whatCriticalThinking' },
  { id: 'whatSDifference' },
  { id: 'howDoYou' },
];

export default async function BlogArticle5() {
  const locale = await getLocale();
  const t = await getTranslations('blog.critical-thinking');


  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <ArticleHero
          back={{ href: href('blog', locale), label: t('cta') }}
          tags={[t('text')]}
          date={t('text2')}
          readTime={t('text3')}
          title={t('heading')}
          subtitle={t('body')}
          cover={coverOf('critical-thinking')}
        />

        {/* Definition */}
        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">
                {t('heading2')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-6">
                {t.rich('body2', {
    b: (chunks) => <strong className="text-[#121212]/80">{chunks}</strong>,
  })}
              </p>
              <p className="type-body text-[#121212]/[0.65] mb-6">
                {t('body3')}
              </p>

              <div className="border-l-[3px] border-[#4B4DF7]/30 pl-6 my-10">
                <p className="type-blockquote text-[#121212]/60 italic">
                  {t('body4')}
                </p>
              </div>

              <p className="type-body text-[#121212]/[0.65] mb-6">
                {t('body5')}
              </p>
            </Reveal>
          </div>
        </section>

        {/* How to identify */}
        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">
                {t('heading3')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-8">
                {t('body6')}
              </p>

              <div className="space-y-4">
                {INDICATORS.map((item, i) => (
                  <Reveal
                    as="details"
                    y={0}
                    duration={0.3}
                    delay={i * 0.05}
                    key={i}
                    className="group border-b border-[#121212]/[0.06] last:border-b-0"
                  >
                    <summary className="flex items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none">
                      <span className="font-display text-[24px] font-bold text-[#4B4DF7]/25 leading-none w-8 shrink-0">0{i + 1}</span>
                      <span className="type-body-bold text-[#121212]/80 flex-1">{t(`indicators.${item.id}.context`)}</span>
                      <span className="font-display text-[#4B4DF7]/40 text-[20px] transition-transform duration-300 group-open:rotate-45 shrink-0">+</span>
                    </summary>
                    <div className="pl-12 pb-6">
                      <p className="type-body text-[#121212]/[0.55]">{t(`indicators.${item.id}.behavior`)}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* How to evaluate */}
        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">
                {t('heading4')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-6">
                {t('body7')}
              </p>
              <p className="type-body text-[#121212]/[0.65] mb-6">
                {t.rich('body8', {
    b: (chunks) => <strong className="text-[#121212]/80">{chunks}</strong>,
  })}
              </p>

              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="rounded-xl border border-[#4B4DF7]/[0.08] bg-white p-6">
                  <h3 className="text-[15px] font-semibold text-[#121212] mb-2">{t('heading5')}</h3>
                  <p className="type-body-sm text-[#121212]/[0.55]">{t('body9')}</p>
                </div>
                <div className="rounded-xl border border-[#4B4DF7]/[0.08] bg-white p-6">
                  <h3 className="text-[15px] font-semibold text-[#121212] mb-2">{t('heading6')}</h3>
                  <p className="type-body-sm text-[#121212]/[0.55]">{t('body10')}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#4B4DF7]/[0.12] bg-white p-8 my-10">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-5 w-5 text-[#4B4DF7]" />
                  <h3 className="text-[16px] font-semibold text-[#121212]">{t('heading7')}</h3>
                </div>
                <p className="type-body text-[#121212]/[0.65]">
                  {t('body11')}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-light relative py-20 lg:py-28">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8">
            <Reveal
              as="h2"
              y={20}
              duration={0.6}
              className="max-w-[880px] text-[clamp(1.5rem,4vw,3rem)] font-semibold text-[#121212] mb-10 tracking-[-0.02em]"
            >
              {t('heading8')}
            </Reveal>
            <div className="space-y-0">
              {FAQS.map((faq, i) => (
                <details key={i} className="group border-b border-[#e5e7eb]">
                  <summary className="flex items-center justify-between py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none">
                    <span className="type-body-bold text-[#121212] pr-8">{t(`faqs.${faq.id}.q`)}</span>
                    <span className="font-display text-[#707070] text-[20px] transition-transform duration-300 group-open:rotate-45 shrink-0">+</span>
                  </summary>
                  <div className="pb-6">
                    <p className="type-body text-[#4B4B4B]">{t(`faqs.${faq.id}.a`)}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA: the shared light closing, ruled off the white FAQ above */}
        <ClosingPanel
          rule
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
