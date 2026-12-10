import { getLocale, getTranslations } from 'next-intl/server';
import Footer from '@/components/Footer';
import Navbar from '@/components/landing/Navbar';
import ScienceHero from '@/components/science/ScienceHero';
import ScienceMeasure from '@/components/science/ScienceMeasure';
import { MethodologyNav } from '@/components/science/MethodologyNav';
import ScienceDefine from '@/components/science/ScienceDefine';
import ScienceTrain from '@/components/science/ScienceTrain';
import ScienceContextualise from '@/components/science/ScienceContextualise';
import ScienceGenerate from '@/components/science/ScienceGenerate';
import ScienceScore from '@/components/science/ScienceScore';
import ScienceExplain from '@/components/science/ScienceExplain';
import ScienceProofs from '@/components/science/ScienceProofs';
import ScienceTeam from '@/components/science/ScienceTeam';
import ScienceFaq from '@/components/science/ScienceFaq';
import { ClosingPanel } from '@/components/shared/ClosingPanel';
import { href } from '@/i18n/routes';

// "What we measure" (the five lenses) is hidden for now, in both locales.
// Its component and copy stay in place: set this to true to bring it back.
const SHOW_MEASURE = false;

export default async function SciencePage() {
  const locale = await getLocale();
  const t = await getTranslations('science.closing');
  const tc = await getTranslations('common.nav');

  return (
    <>
      <Navbar />
      <main>
        <ScienceHero />
        {SHOW_MEASURE && <ScienceMeasure />}
        <ScienceTeam />
        {/* The six steps, with the pill that says which one you are reading. */}
        <div className="relative">
          <MethodologyNav />
          <ScienceDefine />
          <ScienceTrain />
          <ScienceContextualise />
          <ScienceGenerate />
          <ScienceScore />
          <ScienceExplain />
        </div>
        <ScienceProofs />
        <ScienceFaq />
        <ClosingPanel
          rule
          heading={t('title')}
          body={t('body')}
          cta={tc('bookDemo')}
          href={href('book-meeting', locale)}
        />
      </main>
      <Footer />
    </>
  );
}
