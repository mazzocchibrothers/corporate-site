import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { getLocale, getTranslations } from 'next-intl/server';
import Footer from '@/components/Footer';
import Navbar from '@/components/landing/Navbar';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check } from 'lucide-react';
import { href, localizePath } from '@/i18n/routes';
import { HeroCopy } from '@/components/ui/hero-copy';
import { ClosingPanel } from '@/components/shared/ClosingPanel';
import { BlockDiagram, type FigureData } from '@/components/blog/BlockDiagram';
import { SeriesNav } from '@/components/blog/SeriesNav';
import { isReleased } from '@/components/blog/series';

// A blog article whose body is an ordered list of blocks in the catalogue
// (blog.<id>.blocks) rather than one key per paragraph. The layout is the
// blog/social-skills page's: dark hero, section-breathe content, the light
// closing panel.
//
// The blocks are read with t.raw, not t() or t.rich: they are plain strings,
// and running them through ICU would treat any brace or bracket in the copy
// as syntax. React renders them as text, verbatim.

type OlItem = string | { lead: string; text: string };
type Block =
  | { type: 'p' | 'h2' | 'h3' | 'more'; text: string }
  | { type: 'ul' | 'checks'; items: string[] }
  | { type: 'ol'; items: OlItem[] }
  | { type: 'table'; header: string[]; rows: string[][] }
  | ({ type: 'figure' } & FigureData)
  | { type: 'image'; file: string; alt: string; width: number; height: number };

type FaqItem = { q: string; a: string };

// One column, one rhythm. Paragraphs are a line apart; a heading has more
// room above it than below, so it belongs to what follows; a figure or a table
// stands apart from the text on both sides. Adjacent margins collapse, so the
// larger one wins and nothing adds up. Each block rises in on its own as it
// scrolls into view; a figure builds itself instead (DiagramReveal).
const H2 = 'max-w-[880px] text-[26px] font-semibold text-[#121212] mt-14 lg:mt-16 mb-5 first:mt-0 tracking-[-0.02em]';
const H3 = 'text-[17px] font-semibold text-[#121212]/80 mt-10 mb-3';
const P = 'type-body text-[#121212]/[0.65] mb-6';
const LIST = 'type-list text-[#121212]/[0.65] pl-6 mb-6 space-y-2';
const FIGURE = 'my-10 lg:my-12 first:mt-0 [h2+&]:mt-8 [h3+&]:mt-6';

const R = { y: 16, duration: 0.6 };

// Two marks in the copy, and only two. A link is `[words](route-id)`: the
// route id from i18n/routes.json, resolved here to the URL in the reader's
// language, so the copy never holds a path; one insight is
// `resources/insights/<slug>`, the dynamic route with its slug filled in. A
// key phrase is `**words**`, set in semibold ink. Anything else in brackets or
// asterisks is left as text.
const MARK = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([a-z0-9/[\]-]+)\)/g;
const A = 'text-[#4B4DF7] underline decoration-[#4B4DF7]/30 underline-offset-[3px] transition-colors hover:text-[#3133E7] hover:decoration-[#3133E7] focus-visible:text-[#3133E7] focus-visible:decoration-[#3133E7]';
const B = 'font-semibold text-[#121212]/90';

function inline(text: string, locale: string): React.ReactNode {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(MARK)) {
    out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<strong key={m.index} className={B}>{m[1]}</strong>);
    } else {
      const insight = m[3].match(/^resources\/insights\/([a-z0-9-]+)$/);
      if (!isReleased(m[3])) {
        out.push(m[2]);
        last = m.index! + m[0].length;
        continue;
      }
      const url = insight ? localizePath(`/resources/insights/${insight[1]}`, locale) : href(m[3], locale);
      out.push(<a key={m.index} href={url} className={A}>{m[2]}</a>);
    }
    last = m.index! + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

function renderBlock(block: Block, i: number, locale: string) {
  switch (block.type) {
    case 'h2':
      return <Reveal key={i} as="h2" {...R} className={H2}>{block.text}</Reveal>;
    case 'h3':
      return <Reveal key={i} as="h3" {...R} className={H3}>{block.text}</Reveal>;
    case 'p':
      return <Reveal key={i} as="p" {...R} className={P}>{inline(block.text, locale)}</Reveal>;
    // A "Read more" line belongs to the paragraph above it: its own line, a
    // smaller gap than between two paragraphs (the negative margin collapses
    // with the paragraph's mb-6 to 12px).
    case 'more':
      return <Reveal key={i} as="p" {...R} className={`${P} -mt-3`}>{inline(block.text, locale)}</Reveal>;
    case 'ul':
      return (
        <Reveal key={i} as="ul" {...R} className={`${LIST} list-disc`}>
          {block.items.map((item, j) => <li key={j}>{inline(item, locale)}</li>)}
        </Reveal>
      );
    // A short list of outcomes, each behind a thin ink tick instead of a bullet.
    case 'checks':
      return (
        <Reveal key={i} as="ul" {...R} className="type-list text-[#121212]/[0.65] mb-6 space-y-2">
          {block.items.map((item, j) => (
            <li key={j} className="flex items-start gap-3">
              <Check aria-hidden className="mt-[5px] h-4 w-4 shrink-0 text-[#121212]" strokeWidth={1.75} />
              <span>{inline(item, locale)}</span>
            </li>
          ))}
        </Reveal>
      );
    case 'ol':
      return (
        <Reveal key={i} as="ol" {...R} className={`${LIST} list-decimal`}>
          {block.items.map((item, j) => (
            <li key={j}>
              {typeof item === 'string' ? inline(item, locale) : (
                <>
                  <strong className="text-[#121212]/80">{item.lead}</strong> {inline(item.text, locale)}
                </>
              )}
            </li>
          ))}
        </Reveal>
      );
    case 'table':
      return (
        <Reveal key={i} {...R} className={`${FIGURE} overflow-x-auto rounded-2xl border border-[#e5e7eb] bg-white`}>
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr>
                {block.header.map((cell, j) => (
                  <th key={j} scope="col" className="type-body-bold text-[#121212] px-5 py-4 border-b border-[#e5e7eb] align-top">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-[#e5e7eb] last:border-b-0">
                  {row.map((cell, j) => (
                    <td key={j} className="type-body text-[#4B4B4B] px-5 py-4 align-top">{inline(cell, locale)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      );
    // A picture from public/research (the research brief's own exhibits),
    // at its own proportions, loaded when it nears the viewport.
    case 'image':
      return (
        <Reveal key={i} as="figure" {...R} className={FIGURE}>
          <img src={`/research/${block.file}`} alt={block.alt} width={block.width} height={block.height} loading="lazy" decoding="async" className="h-auto w-full rounded-xl" />
        </Reveal>
      );
    case 'figure':
      return <BlockDiagram key={i} uid={i} figure={block} className={FIGURE} />;
    default:
      return null;
  }
}

export default async function BlockArticle({ id }: { id: string }) {
  const locale = await getLocale();
  const t = await getTranslations(`blog.${id}`);
  const blocks = t.raw('blocks') as Block[];
  // A FAQ is optional: the series overview has none.
  const blog = await getTranslations('blog');
  const article = blog.raw(id) as { faq?: { heading: string; items: FaqItem[] } };
  // One date per article, the card's: the hero, the listing and the
  // BlogPosting data all read blog.articles.<id>.date.
  const date = blog(`articles.${id}.date`);
  const faq = article.faq ?? null;

  return (
    <>
      <Navbar />
      <main>
        <section className="relative pt-[80px]">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/30" />
          <div className="relative z-10 max-w-[1400px] mx-auto px-8 tablet:px-8 lg:px-12 w-full py-20 lg:py-28">
            <Button asChild variant="tertiary" mode="dark" className="mb-10">
              <a href={href('blog', locale)}><ArrowLeft aria-hidden />{t('cta')}</a>
            </Button>
            <Reveal hero duration={0.7} className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex rounded-full border border-[#e5e7eb] bg-[#f1f5f9] px-3 py-0.5 type-caption text-[#4B4B4B]">{t('tag')}</span>
                <span className="type-body-sm text-white/70">{date}</span>
              </div>
              <HeroCopy>
                <h1 className="font-semibold text-white/95 mb-6 text-[48px] md:text-[58px]" style={{ lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                  {t('heading')}
                </h1>
              </HeroCopy>
            </Reveal>
          </div>
        </section>

        <section className="section-breathe">
          <article className="max-w-[780px] mx-auto px-8 tablet:px-8 lg:px-12 py-16 lg:py-24">
            {blocks.map((block, i) => renderBlock(block, i, locale))}

            <SeriesNav id={id} locale={locale} />

            {faq && (
              <>
                <Reveal as="h2" {...R} className={H2}>{faq.heading}</Reveal>
                <Reveal {...R}>
                  {faq.items.map((item, i) => (
                    <details key={i} className="group border-b border-[#121212]/[0.06] last:border-b-0">
                      <summary className="flex items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none">
                        <h3 className="type-body-bold text-[#121212]/80 flex-1">{item.q}</h3>
                        <span aria-hidden="true" className="font-display text-[#4B4DF7]/40 text-[20px] transition-transform duration-300 group-open:rotate-45 shrink-0">+</span>
                      </summary>
                      <div className="pb-6">
                        <p className="type-body text-[#121212]/[0.55]">{item.a}</p>
                      </div>
                    </details>
                  ))}
                </Reveal>
              </>
            )}
          </article>
        </section>

        <ClosingPanel
          heading={t.rich('heading7', { s: (chunks) => <span>{chunks}</span> })}
          body={t('body9')}
          cta={t('cta2')}
          href={href('book-meeting', locale)}
        />
        <Footer />
      </main>
    </>
  );
}
