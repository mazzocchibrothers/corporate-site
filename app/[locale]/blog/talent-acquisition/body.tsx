import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { getLocale, getTranslations } from 'next-intl/server';
import Footer from '@/components/Footer';
import Navbar from '@/components/landing/Navbar';
import { BookOpen, Search, Building2, Users, BarChart3, GitBranch, Target } from 'lucide-react';
import { href } from '@/i18n/routes';
import { ArticleHero } from '@/components/shared/ArticleHero';
import { coverOf } from '@/components/blog/articles';
import { ClosingPanel } from '@/components/shared/ClosingPanel';







// Structure the catalogue cannot hold: ids and the components each row
// renders. The words that went with them are in messages/.
const DIFFERENCES = [
  { id: 'approach' },
  { id: 'timeHorizon' },
  { id: 'keyMetrics' },
  { id: 'decisionBasis' },
];

const STRATEGY_STEPS = [
  { id: 'startFromCompetencies', icon: Search },
  { id: 'alignRecruitingEmployer', icon: Building2 },
  { id: 'buildTalentPipeline', icon: Users },
  { id: 'useDataObjective', icon: BarChart3 },
  { id: 'connectTalentAcquisition', icon: GitBranch },
  { id: 'measureWhatTruly', icon: Target },
];

export default async function BlogArticle9() {
  const locale = await getLocale();
  const t = await getTranslations('blog.talent-acquisition');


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
          cover={coverOf('talent-acquisition')}
        />

        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">{t('heading2')}</h2>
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
            </Reveal>
          </div>
        </section>

        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">{t('heading3')}</h2>
              <div className="overflow-x-auto my-8">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-[#121212]/[0.08]">
                      <th className="type-eyebrow py-3 pr-4 text-[#121212]/40">{t('columnHeader')}</th>
                      <th className="type-eyebrow py-3 pr-4 text-[#121212]/40">{t('colRecruiting')}</th>
                      <th className="type-eyebrow py-3 text-[#4B4DF7]/60">{t('colTalentAcquisition')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DIFFERENCES.map((d, i) => (
                      <tr key={i} className="border-b border-[#121212]/[0.04]">
                        <td className="type-body-sm py-4 pr-4 font-semibold text-[#121212]/70">{t(`differences.${d.id}.dimension`)}</td>
                        <td className="type-body-sm py-4 pr-4 text-[#121212]/[0.45]">{t(`differences.${d.id}.recruiting`)}</td>
                        <td className="type-body-sm py-4 text-[#121212]/[0.65] font-medium">{t(`differences.${d.id}.ta`)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-breathe">
          <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8 py-16 lg:py-20">
            <Reveal y={20} duration={0.6}>
              <h2 className="max-w-[880px] text-[26px] font-semibold text-[#121212] mb-5 tracking-[-0.02em]">{t('heading4')}</h2>
              <div className="space-y-0">
                {STRATEGY_STEPS.map((s, i) => {
                  return (
                    <Reveal
                      as="details"
                      y={0}
                      duration={0.3}
                      delay={i * 0.04}
                      key={t(`strategySteps.${s.id}.title`)}
                      className="group border-b border-[#121212]/[0.06] last:border-b-0"
                    >
                      <summary className="flex items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none">
                        <span className="font-display text-[24px] font-bold text-[#4B4DF7]/25 leading-none w-8 shrink-0">0{i + 1}</span>
                        <span className="type-body-bold text-[#121212]/80 flex-1">{t(`strategySteps.${s.id}.title`)}</span>
                        <span className="font-display text-[#4B4DF7]/40 text-[20px] transition-transform duration-300 group-open:rotate-45 shrink-0">+</span>
                      </summary>
                      <div className="pl-12 pb-6">
                        <p className="type-body text-[#121212]/[0.55]">{t(`strategySteps.${s.id}.desc`)}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#4B4DF7]/[0.12] bg-white p-8 my-10">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-5 w-5 text-[#4B4DF7]" />
                  <h3 className="text-[16px] font-semibold text-[#121212]">{t('takeaway')}</h3>
                </div>
                <p className="type-body text-[#121212]/[0.65]">
                  {t('body5')}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA: the shared light closing */}
        <ClosingPanel
          heading={t.rich('heading5', { s: (chunks) => <span>{chunks}</span> })}
          body={t('body6')}
          cta={t('cta2')}
          href={href('book-meeting', locale)}
        />
      <Footer />
      </main>
    </>
  );
}
