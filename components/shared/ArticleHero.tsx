import React from 'react';
import { ArrowLeft, Clock } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';
import { HeroCopy } from '@/components/ui/hero-copy';

// The opening of every blog article and every insight: the words on the left,
// the cover its card shows on the listing page on the right, on white. Text
// first and the photo below it on a phone and a tablet.
//
// The cover is the page's largest paint, so it loads first and is visible from
// the first frame; only its movement is animated (`hero` on <Reveal>). The
// photo settles inside a frame that does not resize, so nothing shifts.
//
// Below md the heading scales so that the longest word in any title
// ("Representative:", 7.2em) fits the column; from a 415px screen up it is the
// usual 48px.
const PILL = 'inline-flex rounded-full border border-[#e5e7eb] bg-[#f1f5f9] px-3 py-0.5 type-caption text-[#4B4B4B]';
const EASE = 'cubic-bezier(0.22,1,0.36,1)';

type Props = {
  back: { href: string; label: string };
  tags: string[];
  date?: string;
  readTime?: string;
  title: string;
  subtitle?: string;
  /** Path of the cover in public/. Decorative: the title beside it names the page. */
  cover?: string;
  /** A button under the copy (the insights' download). */
  action?: React.ReactNode;
};

export function ArticleHero({ back, tags, date, readTime, title, subtitle, cover, action }: Props) {
  return (
    <section className="section-light overflow-hidden pt-[128px] pb-16 md:pt-[144px] md:pb-[88px] tablet:pt-[144px] tablet:pb-[88px]">
      <div className="max-w-[1400px] mx-auto px-8 tablet:px-8 lg:px-12 w-full">
        <Button asChild variant="tertiary" mode="light" className="group mb-10 lg:mb-12">
          <a href={back.href}>
            <ArrowLeft aria-hidden className="transition-transform duration-300 group-hover:-translate-x-0.5 group-focus-visible:-translate-x-0.5" />
            {back.label}
          </a>
        </Button>
        <div className={`grid items-center gap-12 ${cover ? 'lg:grid-cols-[1.1fr_1fr] lg:gap-16 tablet:grid-cols-1 tablet:gap-12' : ''}`}>
          <Reveal hero y={20} duration={0.7} ease={EASE} className="min-w-0">
            <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
              {tags.map((tag) => <span key={tag} className={PILL}>{tag}</span>)}
              {date && <span className="type-body-sm text-[#707070]">{date}</span>}
              {readTime && (
                <span className="type-body-sm flex items-center gap-1.5 text-[#707070]">
                  <Clock aria-hidden className="h-3.5 w-3.5" /> {readTime}
                </span>
              )}
            </div>
            <HeroCopy stackOnTablet>
              <h1 className="font-semibold text-[#121212] text-[clamp(32px,calc((100vw-64px)/7.3),48px)] md:text-[58px]" style={{ lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                {title}
              </h1>
              {subtitle && <p className="type-body-lg hero-subtitle mt-6 text-[#4B4B4B]">{subtitle}</p>}
            </HeroCopy>
            {action && <div className="mt-8">{action}</div>}
          </Reveal>
          {cover && (
            <Reveal hero y={32} duration={0.9} delay={0.1} ease={EASE} className="min-w-0">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-[#f7f7f7] tablet:aspect-video">
                <Reveal hero y={0} scale={1.06} duration={1.4} delay={0.1} ease={EASE} className="h-full w-full">
                  <img src={cover} alt="" width={1646} height={924} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
                </Reveal>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
