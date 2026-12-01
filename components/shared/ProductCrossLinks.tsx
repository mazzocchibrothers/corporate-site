'use client';

import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';

const solutions = [
  {
    id: 'talentAcquisition',
    path: '/solutions/talent-acquisition',
  },
  {
    id: 'performanceManagement',
    path: '/solutions/performance-management',
  },
  {
    id: 'learningDevelopment',
    path: '/solutions/learning-development',
  },
  {
    id: 'internalMobility',
    path: '/solutions/internal-mobility',
  },
  {
    id: 'projectResourcing',
    path: '/solutions/project-resourcing',
  },
];

export default function ProductCrossLinks() {
  const t = useTranslations('shared');
  const router = useRouter();

  const handleNav = (path) => { router.push(path); window.scrollTo(0, 0); };

  return (
    <section className="section-light relative pt-8 pb-2 lg:pt-10 lg:pb-2">
      <div className="relative max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8">
        <Reveal y={20} duration={0.6}>
          <h3 className="text-[16px] md:text-[20px] font-semibold text-[#121212] mb-5 md:mb-8">{t('productCrossLinks.heading')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
            {solutions.map((s, i) => (
              <Reveal
                as="button"
                y={15}
                duration={0.4}
                delay={0.05 + i * 0.05}
                key={s.path}
                onClick={() => handleNav(s.path)}
                className="group text-left rounded-lg md:rounded-xl border border-[#e5e7eb] bg-[#f7f7f7] hover:shadow-[0_24px_48px_-24px_rgba(18,18,18,0.18)] focus-visible:shadow-[0_24px_48px_-24px_rgba(18,18,18,0.18)] p-4 md:p-6 transition-all duration-500"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="type-body-bold text-[#121212] block mb-0.5 md:mb-1">{t(`productCrossLinks.solutions.${s.id}.name`)}</span>
                    <span className="type-body-sm text-[#707070]">{t(`productCrossLinks.solutions.${s.id}.desc`)}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#121212]/30 group-hover:text-[#4B4DF7] group-focus-visible:text-[#4B4DF7] group-hover:translate-x-1 group-focus-visible:translate-x-1 transition-all duration-300 shrink-0 hidden md:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
