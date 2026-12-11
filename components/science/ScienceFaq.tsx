import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { TrustFaq } from '@/components/trust/TrustFaq';
import { EASE } from '@/components/science/reveal-ease';
import { CONTAINER, H2, SECTION } from '@/components/science/parts';

/**
 * Where each answer is told at length, in the catalogue's order of
 * `faq.items`: the section's id. An item that links carries its label as
 * `more`; `null` where the design links nothing.
 */
const MORE = [
  'score', 'score', 'score', 'proofs', null, null, 'contextualise', 'proofs',
  'contextualise', null, 'explain', 'train', 'train', 'proofs',
] as const;

// The FAQ, on the house accordion (/trust and /product/skillvue-assess use it too).
export default async function ScienceFaq() {
  const t = await getTranslations('science');
  const items = (t.raw('faq.items') as { q: string; a: string; more?: string }[]).map(({ q, a, more }, i) => {
    const id = MORE[i];
    return id && more ? { q, a, link: { href: `#${id}`, label: more } } : { q, a };
  });

  return (
    <section id="faq" className={SECTION}>
      <div className={CONTAINER}>
        <div className="science-faq mx-auto max-w-[880px]">
          <Reveal as="h2" y={24} duration={0.8} ease={EASE} className={`${H2} text-center`}>
            {t('faq.title')}
          </Reveal>
          <div className="mt-12">
            <TrustFaq items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
