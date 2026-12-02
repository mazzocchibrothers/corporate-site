'use client';

import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { href } from '@/i18n/routes';
import { HeroCopy } from '@/components/ui/hero-copy';

export default function ScienceHero() {
  const lang = useLocale();
  const t = useTranslations('science');
  return (
    <section id="science-hero" data-testid="science-hero" className="section-light relative min-h-screen flex flex-col justify-center pt-[80px] tablet:min-h-0 tablet:pt-[168px] tablet:pb-[88px] overflow-hidden">
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8 w-full py-10 md:py-16 lg:py-0 tablet:py-0">
        <div className="lg:grid lg:grid-cols-12 tablet:grid-cols-1 lg:gap-8 items-center">
          <div className="lg:col-span-7 tablet:col-span-full flex flex-col gap-6 md:gap-8">
            <HeroCopy stackOnTablet className="flex flex-col gap-6 md:gap-8">
              <Reveal hero
                as="h1"
                y={40}
                duration={0.8}
                delay={0.3}
                className="text-[48px] md:text-[58px] font-semibold tracking-[-0.02em] text-[#121212]"
                style={{ lineHeight: 1.1 }}
              >{t.rich('hero.heading', {
                br: () => <>{' '}<br className="tablet:hidden" /></>, // stacked on tablet, the heading runs on (DESIGN.md §3.1)
                span: (chunks) => <span className="font-semibold">{chunks}</span>,
              })}</Reveal>
              <Reveal hero
                y={20}
                duration={0.8}
                delay={0.5}
                className="flex flex-col gap-8 md:gap-10"
              >
                <p className="type-body-lg hero-subtitle text-[#4B4B4B]">
                  {t('hero.body')}
                </p>
                <Button asChild variant="primary" mode="light" className="self-start">
                  <a href={href('book-meeting', lang)}>
                    <span>{t('hero.cta')}</span>
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </Reveal>
            </HeroCopy>
          </div>
        </div>
      </div>
    </section>
  );
}
