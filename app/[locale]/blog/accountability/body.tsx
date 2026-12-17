import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { getLocale, getTranslations } from 'next-intl/server';
import Footer from '@/components/Footer';
import Navbar from '@/components/landing/Navbar';
import { BookOpen, Settings, MessageSquare, Users, Layers } from 'lucide-react';
import { href } from '@/i18n/routes';
import { ArticleHero } from '@/components/shared/ArticleHero';
import { coverOf } from '@/components/blog/articles';
import { ClosingPanel } from '@/components/shared/ClosingPanel';







// Structure the catalogue cannot hold: ids and the components each row
// renders. The words that went with them are in messages/.
const SCENARIOS = [
  { id: 'deliverableLate' },
  { id: 'twoUrgentRequests' },
  { id: 'newProjectNo' },
  { id: 'teamDeliverableDepends' },
];

const LEVERS = [
  { id: 'n01', icon: Settings },
  { id: 'n02', icon: MessageSquare },
  { id: 'n03', icon: Layers },
  { id: 'n04', icon: Users },
];

export default async function BlogArticle4() {
  const locale = await getLocale();
  const t = await getTranslations('blog.accountability');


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
          cover={coverOf('accountability')}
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

              <div className="grid md:grid-cols-3 gap-3 my-8">
                <div className="rounded-xl border border-[#4B4DF7]/[0.06] bg-white p-5 text-center">
                  <h3 className="text-[14px] font-semibold text-[#121212] mb-2">{t('heading3')}</h3>
                  <p className="type-body-sm text-[#121212]/[0.45]">{t('body3')}</p>
                </div>
                <div className="rounded-xl border border-[#4B4DF7]/[0.06] bg-white p-5 text-center">
                  <h3 className="text-[14px] font-semibold text-[#121212] mb-2">{t('ownership')}</h3>
                  <p className="type-body-sm text-[#121212]/[0.45]">{t('body4')}</p>
                </div>
                <div className="rounded-xl border border-[#4B4DF7]/[0.12] bg-[#4B4DF7]/[0.03] p-5 text-center">
                  <h3 className="text-[14px] font-semibold text-[#4B4DF7]">{t('accountability')}</h3>
                  <p className="type-body-sm text-[#121212]/[0.55]">{t('body5')}</p>
                </div>
              </div>

              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 mt-14 tracking-[-0.02em]">
                {t('heading4')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-6">
                {t.rich('body6', {
    b: (chunks) => <strong className="text-[#121212]/80">{chunks}</strong>,
  })}
              </p>
              <div className="border-l-[3px] border-[#4B4DF7]/30 pl-6 my-10">
                <p className="type-blockquote text-[#121212]/60 italic">
                  {t('body7')}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Low vs High — Clean editorial format */}
        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-4 tracking-[-0.02em]">
                {t('heading5')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.5] mb-10">
                {t('body8')}
              </p>

              <div className="space-y-0">
                {SCENARIOS.map((s, i) => (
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
                      <span className="type-body-bold text-[#121212]/80 flex-1">{t(`scenarios.${s.id}.context`)}</span>
                      <span className="font-display text-[#4B4DF7]/40 text-[20px] transition-transform duration-300 group-open:rotate-45 shrink-0">+</span>
                    </summary>
                    <div className="pl-12 pb-6 space-y-3">
                      <div className="rounded-xl border border-[#121212]/[0.04] bg-[#121212]/[0.02] p-4">
                        <span className="type-eyebrow text-[#121212]/30 mb-1.5 block">
                          {t('text3')}
                        </span>
                        <p className="type-body-sm text-[#121212]/[0.45] italic">{t(`scenarios.${s.id}.low`)}</p>
                      </div>
                      <div className="rounded-xl border border-[#4B4DF7]/[0.08] bg-[#4B4DF7]/[0.03] p-4">
                        <span className="type-eyebrow text-[#4B4DF7]/50 mb-1.5 block">
                          {t('text4')}
                        </span>
                        <p className="type-body-sm text-[#121212]/[0.55] italic">{t(`scenarios.${s.id}.high`)}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* How to Develop */}
        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">
                {t('heading6')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-8">
                {t('body9')}
              </p>
              <div className="space-y-3">
                {LEVERS.map((l) => {
                  const Icon = l.icon;
                  return (
                    <div key={t(`levers.${l.id}.num`)} className="rounded-xl border border-[#4B4DF7]/[0.06] bg-white p-5 flex gap-4">
                      <div className="w-9 h-9 rounded-lg bg-[#4B4DF7]/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="h-4 w-4 text-[#4B4DF7]/60" />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-semibold text-[#121212] mb-1.5">{t(`levers.${l.id}.title`)}</h3>
                        <p className="type-body-sm text-[#121212]/[0.55]">{t(`levers.${l.id}.desc`)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#4B4DF7]/[0.12] bg-white p-8 my-12">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-5 w-5 text-[#4B4DF7]" />
                  <h3 className="text-[16px] font-semibold text-[#121212]">{t('takeaway')}</h3>
                </div>
                <p className="type-body text-[#121212]/[0.65]">
                  {t('body10')}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA: the shared light closing */}
        <ClosingPanel
          heading={t.rich('heading7', { s: (chunks) => <span>{chunks}</span> })}
          body={t('body11')}
          cta={t('cta2')}
          href={href('book-meeting', locale)}
        />
      <Footer />
      </main>
    </>
  );
}
