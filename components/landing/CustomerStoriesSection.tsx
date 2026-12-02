'use client';

import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { href } from '@/i18n/routes';
import Link from 'next/link';

const stories = [
  {
    id: 'carrefour',
    route: 'customers/carrefour',
  },
  {
    id: 'insMercato',
    route: 'customers/ins-mercato',
  },
  {
    id: 'subdued',
    route: 'customers/subdued',
  },
];

export default function CustomerStoriesSection() {
  const lang = useLocale();
  const t = useTranslations('home');
  const router = useRouter();
  return (
    <section id="customers" data-testid="customer-stories-section" className="section-light relative py-16 md:py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8">
        {/* Header */}
        <Reveal duration={0.7} className="mb-8 md:mb-16">
          <h2 className="max-w-[880px] text-[clamp(1.6rem,3.5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-[#121212] mb-3 md:mb-4">{t.rich('customerStories.heading', {
            span: (chunks) => <span className="font-semibold">{chunks}</span>,
          })}</h2>
          <p className="max-w-[880px] type-body-lg text-[#4B4B4B]">{t('customerStories.body')}</p>
        </Reveal>

        {/* Story cards — horizontal scroll on mobile, 3-col grid on desktop */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-5 mb-8 md:mb-10">
          {stories.map((s, i) => (
            <Reveal
              y={25}
              delay={0.1 + i * 0.1}
              key={s.id}
              data-testid={`story-${s.id}`}
              className="group rounded-2xl border border-[#e5e7eb] bg-[#f7f7f7] hover:shadow-[0_24px_48px_-24px_rgba(18,18,18,0.18)] focus-visible:shadow-[0_24px_48px_-24px_rgba(18,18,18,0.18)] p-5 md:p-10 transition-all duration-500 cursor-pointer flex flex-col justify-between gap-5 md:gap-8"
              as={Link}
              href={href(s.route, lang)}
              prefetch={false}
            >
              {/* Company + industry */}
              <div>
                <h3 className="text-[17px] md:text-[22px] font-semibold text-[#121212] mb-4 md:mb-5">{t(`customerStories.stories.${s.id}.company`)}</h3>
                <span className="type-caption inline-flex px-2.5 py-1 md:px-3 md:py-1.5 rounded-full font-semibold text-[#4B4B4B] border border-[#e5e7eb] bg-[#f1f5f9]">
                  {t(`customerStories.stories.${s.id}.industry`)}
                </span>
              </div>

              {/* Quote */}
              <p className="type-blockquote text-[#4B4B4B] italic">"{t(`customerStories.stories.${s.id}.quote`)}"</p>

              {/* Author */}
              <div>
                <span className="type-body-bold text-[#121212]">{t(`customerStories.stories.${s.id}.author`)}</span>
                <span className="type-body-sm text-[#707070] ml-1.5 md:ml-2">{t(`customerStories.stories.${s.id}.role`)}</span>
              </div>
            </Reveal>
          ))}
        </div>


        {/* Join CTA */}
        <Reveal
          y={0}
          delay={0.6}
          className="mb-10 md:mb-16"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-6">
            <Button
              variant="primary"
              mode="light"
              onClick={() => { router.push(href('book-meeting', lang)); window.scrollTo(0, 0); }}
            >{t('customerStories.cta')}</Button>
            <Button
              variant="tertiary"
              mode="light"
              onClick={() => { router.push(href('book-meeting', lang)); window.scrollTo(0, 0); }}
            >{t('customerStories.cta2')}</Button>
          </div>
        </Reveal>

        {/* Enterprise readiness */}
        <Reveal
          y={20}
          duration={0.6}
          delay={0.7}
          className="rounded-2xl border border-[#e5e7eb] bg-[#f7f7f7] p-5 md:p-8 lg:p-10"
        >
          <h3 className="text-[18px] md:text-[20px] font-semibold text-[#121212] mb-3 md:mb-4">{t.rich('customerStories.heading2', {
            span: (chunks) => <span className="font-semibold">{chunks}</span>,
          })}</h3>
          <p className="type-body text-[#4B4B4B] mb-4 md:mb-6 max-w-3xl">{t('customerStories.body2')}</p>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {/* Standards names. They are the same in every language, and wrapping
                them in t() only made them look translated. SOC 2 is not held
                yet, so it says so, as it does on /trust. */}
            {([['ISO 27001'], ['SOC 2', true], ['GDPR'], ['EU AI Act']] as [string, boolean?][]).map(([b, pending]) => (
              <span
                key={b}
                className={`type-caption inline-flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-2 rounded-full font-semibold border ${
                  pending ? 'text-[#707070] border-dashed border-[#121212]/25' : 'text-[#4B4B4B] border-[#e5e7eb] bg-[#f1f5f9]'
                }`}
              >
                {b}
                {pending && <span className="font-normal text-[#707070]">· {t('customerStories.inProgress')}</span>}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
