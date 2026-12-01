'use client';

import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { href } from '@/i18n/routes';

const testimonials = [
  { id: 'unicomm', name: 'Unicomm', routeId: 'customers/unicomm', bgImage: '/logos/customer-story-cover-unicomm.avif' },
  { id: 'mediaset', name: 'Mediaset', routeId: 'customers/mediaset', bgImage: '/logos/customer-story-cover-mediaset.avif' },
  { id: 'europAssistance', name: 'Europ Assistance', routeId: 'customers/europ-assistance', bgImage: '/logos/customer-story-cover-europ-assistance.avif' },
];

export default function CustomerTestimonials() {
  const lang = useLocale();
  const t = useTranslations('customers');

  return (
    <section id="customers-testimonials" data-testid="customers-testimonials" className="section-breathe relative py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8">
        <Reveal duration={0.7} className="mb-14">
          <span className="type-eyebrow block font-medium text-[#4B4DF7] mb-4">{t('testimonials.eyebrow')}</span>
          <h2 className="max-w-[880px] text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#1E1E1E] mb-4">{t.rich('testimonials.heading', {
            span: (chunks) => <span className="font-semibold">{chunks}</span>,
          })}</h2>
          <p className="max-w-[880px] type-body-lg text-[#4B4B4B]">{t('testimonials.body')}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 mb-14">
          {testimonials.map((c, i) => (
            <Reveal
              y={20}
              duration={0.5}
              delay={i * 0.1}
              key={c.id}
            >
              {/* `group` is on the link, not the wrapper, so the card's hover
                  effects also show when the link has keyboard focus. */}
              <a href={href(c.routeId, lang)} className="group block">
                <div className="relative rounded-lg overflow-hidden" style={{ aspectRatio: '416/233' }}>
                  <img src={c.bgImage} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full border border-white/25 bg-white/10 backdrop-blur-md group-hover:bg-white/20 group-focus-visible:bg-white/20 transition-colors duration-300">
                      <Play className="h-6 w-6 text-white translate-x-0.5" fill="currentColor" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="absolute left-5 right-5 bottom-5 flex items-end justify-between">
                    <p className="font-display text-[24px] font-bold text-white tracking-[-0.01em]">{c.name}</p>
                    <span className="type-caption inline-flex items-center gap-1.5 font-medium text-white/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5656]" />
                      {t('testimonials.interview')}
                    </span>
                  </div>
                </div>
                <div className="pt-4">
                  <h3 className="text-[24px] font-semibold leading-[1.4] text-[#1E1E1E] tracking-[-0.01em] mb-4">{t(`testimonials.cards.${c.id}.title`)}</h3>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(t.raw(`testimonials.cards.${c.id}.tags`) as string[]).map((tag) => (
                      <span key={tag} className="type-caption inline-flex rounded-full border border-[#e5e7eb] bg-[#f1f5f9] px-3 py-0.5 text-[#4B4B4B]">{tag}</span>
                    ))}
                  </div>
                  <div className="type-body-sm flex items-center gap-2 font-semibold text-[#4B4DF7]">
                    {t('testimonials.watchVideo')}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal y={0} delay={0.3} className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <p className="type-body text-[#4B4B4B]">{t('testimonials.footerText')}</p>
          <Button asChild variant="primary" mode="light">
            <a href={href('book-meeting', lang)}>
              {t('testimonials.cta')}
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
