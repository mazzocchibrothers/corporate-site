import React from 'react';
import { ArrowLeft, Clock } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';

// The opening of every blog article and every insight, on white: one column,
// the width of the article's text (780px less the gutters), with the cover its
// card shows on the listing page under the title.
//
// The cover is visible from the first frame; only its movement is animated
// (`hero` on <Reveal>). The photo settles inside a frame that does not resize,
// so nothing shifts.
//
// Below md the heading scales so that the longest word in any title
// ("Representative:", 7.2em) fits the column; from a 415px screen up it is
// 48px, the size an article's title has everywhere.
const PILL = 'inline-flex rounded-full border border-[#e5e7eb] bg-[#f1f5f9] px-3 py-0.5 type-caption text-[#4B4B4B]';
const EASE = 'cubic-bezier(0.22,1,0.36,1)';

type Props = {
  back: { href: string; label: string };
  tags: string[];
  date?: string;
  readTime?: string;
  title: string;
  subtitle?: string;
  /** Path of the cover in public/. Decorative: the title above it names the page. */
  cover?: string;
  /** A button under the copy (the insights' download). */
  action?: React.ReactNode;
};

export function ArticleHero({ back, tags, date, readTime, title, subtitle, cover, action }: Props) {
  return (
    <section className="section-light pt-[128px] pb-12 md:pt-[164px] md:pb-16">
      <div className="max-w-[780px] mx-auto px-8 lg:px-12 tablet:px-8">
        <Button asChild variant="tertiary" mode="light" className="group mb-10">
          <a href={back.href}>
            <ArrowLeft aria-hidden className="transition-transform duration-300 group-hover:-translate-x-0.5 group-focus-visible:-translate-x-0.5" />
            {back.label}
          </a>
        </Button>
        <Reveal hero y={20} duration={0.7} ease={EASE}>
          <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            {tags.map((tag) => <span key={tag} className={PILL}>{tag}</span>)}
            {date && <span className="type-body-sm text-[#707070]">{date}</span>}
            {readTime && (
              <span className="type-body-sm flex items-center gap-1.5 text-[#707070]">
                <Clock aria-hidden className="h-3.5 w-3.5" /> {readTime}
              </span>
            )}
          </div>
          <h1 className="font-semibold text-[#121212] text-[clamp(32px,calc((100vw-64px)/7.3),48px)] md:text-[48px]" style={{ lineHeight: 1, letterSpacing: '-0.04em' }}>
            {title}
          </h1>
          {subtitle && <p className="type-body-lg mt-6 text-[#4B4B4B]">{subtitle}</p>}
          {action && <div className="mt-8">{action}</div>}
        </Reveal>
        {cover && (
          <Reveal hero y={32} duration={0.9} delay={0.1} ease={EASE} className="mt-10">
            <div className="aspect-video overflow-hidden rounded-xl bg-[#f7f7f7]">
              <Reveal hero y={0} scale={1.04} duration={1.4} delay={0.1} ease={EASE} className="h-full w-full">
                <img src={cover} alt="" width={1646} height={924} fetchPriority="high" decoding="async" className="h-full w-full object-cover" />
              </Reveal>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
