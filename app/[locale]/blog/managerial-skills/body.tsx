import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { getLocale, getTranslations } from 'next-intl/server';
import Footer from '@/components/Footer';
import Navbar from '@/components/landing/Navbar';
import { BookOpen, Compass, Target, Heart, Handshake, Wrench } from 'lucide-react';
import { href } from '@/i18n/routes';
import { ArticleHero } from '@/components/shared/ArticleHero';
import { coverOf } from '@/components/blog/articles';
import { ClosingPanel } from '@/components/shared/ClosingPanel';







// Structure the catalogue cannot hold: ids and the components each row
// renders. The words that went with them are in messages/.
const SKILLS = [
  { id: 'leadership', icon: Compass },
  { id: 'goalOrientation', icon: Target },
  { id: 'emotionalIntelligence', icon: Heart },
  { id: 'negotiation', icon: Handshake },
  { id: 'problemSolving', icon: Wrench },
];

const OBSERVABLES = [
  { id: 'meetings' },
  { id: 'conflictMoments' },
  { id: 'priorityManagement' },
];

export default async function BlogArticle7() {
  const locale = await getLocale();
  const t = await getTranslations('blog.managerial-skills');


  return (
    <>
      <Navbar />
      <main>
        <ArticleHero
          back={{ href: href('blog', locale), label: t('cta') }}
          tags={[t('tag')]}
          date={t('text')}
          readTime={t('text2')}
          title={t('heading')}
          subtitle={t('body')}
          cover={coverOf('managerial-skills')}
        />

        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">
                {t('heading2')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-6">
                {t('body2')}
              </p>
              <p className="type-body text-[#121212]/[0.65] mb-6">
                {t.rich('body3', {
    b: (chunks) => <strong className="text-[#121212]/80">{chunks}</strong>,
  })}
              </p>
              <div className="border-l-[3px] border-[#4B4DF7]/30 pl-6 my-10">
                <p className="type-blockquote text-[#121212]/60 italic">
                  {t('body4')}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">
                {t('heading3')}
              </h2>
              <div className="space-y-0">
                {SKILLS.map((s, i) => {
                  return (
                    <Reveal
                      as="details"
                      y={0}
                      duration={0.3}
                      delay={i * 0.04}
                      key={t(`skills.${s.id}.title`)}
                      className="group border-b border-[#121212]/[0.06] last:border-b-0"
                    >
                      <summary className="flex items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none">
                        <span className="font-display text-[24px] font-bold text-[#4B4DF7]/25 leading-none w-8 shrink-0">0{i + 1}</span>
                        <span className="type-body-bold text-[#121212]/80 flex-1">{t(`skills.${s.id}.title`)}</span>
                        <span className="font-display text-[#4B4DF7]/40 text-[20px] transition-transform duration-300 group-open:rotate-45 shrink-0">+</span>
                      </summary>
                      <div className="pl-12 pb-6">
                        <p className="type-body text-[#121212]/[0.55]">{t(`skills.${s.id}.desc`)}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">
                {t('heading4')}
              </h2>
              <p className="max-w-[880px] type-body text-[#121212]/[0.65] mb-8">
                {t('body5')}
              </p>
              {OBSERVABLES.map((obs, i) => (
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
                    <span className="type-body-bold text-[#121212]/80 flex-1">{t(`observables.${obs.id}.context`)}</span>
                    <span className="font-display text-[#4B4DF7]/40 text-[20px] transition-transform duration-300 group-open:rotate-45 shrink-0">+</span>
                  </summary>
                  <div className="pl-12 pb-6">
                    <ul className="space-y-2">
                      {t.raw(`observables.${obs.id}.signs`).map((sign, j) => (
                        <li key={j} className="type-list text-[#121212]/[0.55] flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4B4DF7]/40 mt-2.5 shrink-0" />{sign}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}

              <div className="rounded-2xl border border-[#4B4DF7]/[0.12] bg-white p-8 my-10">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-5 w-5 text-[#4B4DF7]" />
                  <h3 className="text-[16px] font-semibold text-[#121212]">{t('heading5')}</h3>
                </div>
                <p className="type-body text-[#121212]/[0.65]">
                  {t('body6')}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA: the shared light closing */}
        <ClosingPanel
          heading={t.rich('heading6', { s: (chunks) => <span>{chunks}</span> })}
          body={t('body7')}
          cta={t('cta2')}
          href={href('book-meeting', locale)}
        />
      <Footer />
      </main>
    </>
  );
}
