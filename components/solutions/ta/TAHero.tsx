'use client';

import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { href } from '@/i18n/routes';
import { HeroCopy } from '@/components/ui/hero-copy';

export default function TAHero() {
  const lang = useLocale();
  const t = useTranslations('solutions.talent-acquisition');
  return (
    <section id="ta-hero" data-testid="ta-hero" className="section-light relative min-h-screen flex flex-col justify-center pt-[80px] tablet:min-h-0 tablet:pt-[168px] tablet:pb-[88px]">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8 w-full py-10 md:py-16 lg:py-0 tablet:py-0">
        <HeroCopy>
          <Reveal hero
            as="h1"
            y={40}
            duration={0.8}
            delay={0.3}
            className="text-[48px] md:text-[58px] font-semibold tracking-[-0.02em] text-[#121212] mb-6 md:mb-10"
            style={{ lineHeight: 1.1 }}
          >{t.rich('taHero.heading', {
            span: (chunks) => <span className="font-semibold">{chunks}</span>,
          })}</Reveal>
          <Reveal hero
            y={20}
            duration={0.8}
            delay={0.5}
            className="flex flex-col items-start gap-5 md:gap-8"
          >
            <p className="type-body-lg hero-subtitle text-[#4B4B4B]">{t('taHero.body')}</p>
            <Button asChild variant="primary" mode="light" className="shrink-0">
              <a href={href('book-meeting', lang)} data-testid="ta-hero-cta">
                <span>{t('taHero.cta')}</span>
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </Reveal>
        </HeroCopy>
      </div>
    </section>
  );
}
