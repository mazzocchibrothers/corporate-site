// check-insights-filter — the /resources/insights filters count what the
// content team expects, and no reachable state is an empty list.
//
// Run: npm run check:insights-filter

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { whitepapers } from '../data/whitepapers.ts';
import { onepagers } from '../data/onepagers.ts';
import {
  DIMENSIONS, NO_SELECTION, OPTIONS, filterInsights, fromQuery, newestFirst, optionCounts, shownOptions, toQuery,
} from '../components/resources/insights-filter.ts';

// The English list: every insight. The Italian one leaves out the research
// papers that exist only in English (one-pagers are listed in both).
const entries = newestFirst([
  ...whitepapers.filter(w => w.published),
  ...onepagers.filter(o => o.published),
]);
const EN_ONLY = ['how-reliable-is-your-skills-data'];
assert.deepEqual(
  whitepapers.filter(w => !w.languageAvailability.includes('it')).map(w => w.slug), EN_ONLY,
  'the English-only research papers are the ones the Italian counts leave out',
);
assert.ok(whitepapers.every(w => w.languageAvailability.includes('en')), 'every research paper is in English');

assert.equal(entries.length, 16, 'sixteen insights in English');
assert.equal(entries.filter(e => !EN_ONLY.includes(e.slug)).length, 15, 'fifteen in Italian');

// Every tag is a known id.
for (const e of entries) {
  assert.ok(OPTIONS.type.includes(e.contentType), `${e.slug}: content type ${e.contentType}`);
  for (const i of e.industries) assert.ok(OPTIONS.industry.includes(i), `${e.slug}: industry ${i}`);
  for (const u of e.useCases) assert.ok(OPTIONS.usecase.includes(u), `${e.slug}: use case ${u}`);
  assert.ok(e.industries.length > 0 && e.useCases.length > 0, `${e.slug}: untagged`);
}

// The counts with no other filter active, in English.
const EXPECTED = {
  type: { caseStudy: 1, onePager: 3, research: 12 },
  industry: {
    cosmeticsBeauty: 2, fashionLuxury: 4, financialServices: 1, pharmaceuticals: 2,
    professionalServices: 1, retail: 2, telecommunications: 2, crossIndustry: 3,
  },
  usecase: {
    hiring: 7, internalMobility: 3, learningDevelopment: 6, succession: 4,
    retention: 1, workforcePlanning: 2, compliance: 5,
  },
};
for (const d of DIMENSIONS) {
  assert.deepEqual(optionCounts(entries, NO_SELECTION, d), EXPECTED[d], `${d} counts`);
  for (const [id, n] of Object.entries(EXPECTED[d])) {
    assert.equal(filterInsights(entries, { ...NO_SELECTION, [d]: id }).length, n, `${d}=${id} shows ${n}`);
  }
}

// Every combination: the count an option advertises is the list it shows, the
// options offered are exactly those with results (in the usual order, the
// current choice included), and so every offered option leads to a non-empty
// list.
const values = d => [null, ...OPTIONS[d]];
let reachable = 0;
for (const type of values('type')) for (const industry of values('industry')) for (const usecase of values('usecase')) {
  const sel = { type, industry, usecase };
  const shown = filterInsights(entries, sel);
  if (shown.length === 0) continue;
  reachable++;
  for (const d of DIMENSIONS) {
    const counts = optionCounts(entries, sel, d);
    for (const o of OPTIONS[d]) {
      assert.equal(counts[o], filterInsights(entries, { ...sel, [d]: o }).length, `${JSON.stringify(sel)} → ${d}=${o}`);
    }
    const shown = shownOptions(entries, sel, d);
    assert.deepEqual(shown.map(o => o.id), OPTIONS[d].filter(o => counts[o] > 0), `${JSON.stringify(sel)}: ${d} options shown`);
    if (sel[d]) assert.ok(shown.some(o => o.id === sel[d]), `${JSON.stringify(sel)}: the current ${d} stays listed`);
    for (const o of shown) assert.ok(o.count > 0 && filterInsights(entries, { ...sel, [d]: o.id }).length === o.count);
  }
}
assert.ok(reachable > 1);

// With no filter set, every option is offered.
for (const d of DIMENSIONS) assert.equal(shownOptions(entries, NO_SELECTION, d).length, OPTIONS[d].length, `${d}: all offered unfiltered`);
// The screenshot case: Fashion & Luxury hides the use cases it has none of.
assert.deepEqual(
  shownOptions(entries, { ...NO_SELECTION, industry: 'fashionLuxury' }, 'usecase').map(o => `${o.id} ${o.count}`),
  ['hiring 2', 'succession 1', 'workforcePlanning 1', 'compliance 2'],
);

// The newest is first.
assert.equal(entries[0].slug, 'how-reliable-is-your-skills-data');
for (let i = 1; i < entries.length; i++) {
  assert.ok(entries[i - 1].publishDate >= entries[i].publishDate, 'newest first');
}

// The query string round-trips, ignores what it does not know, and never
// restores an empty view.
const sel = { type: 'research', industry: 'fashionLuxury', usecase: 'workforcePlanning' };
assert.equal(toQuery(sel), '?type=research&industry=fashion-luxury&usecase=workforce-planning');
assert.deepEqual(fromQuery(toQuery(sel), entries), sel);
assert.equal(toQuery(NO_SELECTION), '');
assert.deepEqual(fromQuery('?type=nonsense&usecase=hiring', entries), { ...NO_SELECTION, usecase: 'hiring' });
const empty = fromQuery('?type=case-study&industry=retail', entries);
assert.ok(filterInsights(entries, empty).length > 0, 'an empty combination in a URL is relaxed');
assert.deepEqual(empty, { ...NO_SELECTION, type: 'caseStudy' });

// The page reads its labels from these catalogue keys, in both locales.
for (const l of ['en', 'it']) {
  const f = JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url))).resources.insights.filters;
  for (const [d, key] of [['type', 'types'], ['industry', 'industries'], ['usecase', 'useCases']]) {
    assert.deepEqual(Object.keys(f[key]).sort(), [...OPTIONS[d]].sort(), `${l}: filters.${key}`);
  }
}

console.log(`[OK] Insights filters: 16 insights (15 in Italian), every expected count, ${reachable} non-empty combinations consistent`);
