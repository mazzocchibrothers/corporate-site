// The /resources/insights filters, as plain logic a gate can run
// (scripts/check-insights-filter.mjs). No imports: the page and the gate both
// hand it the entries from data/whitepapers.ts and data/onepagers.ts.
//
// Three single-select filters, combined with AND. An option that would leave
// no results, given the other active filters, is not offered at all — so no
// sequence of clicks reaches an empty list. A shared URL can still name an
// empty combination; `fromQuery` drops filters until something is left.

// The order the options are listed in. Ids are catalogue keys under
// resources.insights.filters.{types,industries,useCases}.
export const CONTENT_TYPES = ['caseStudy', 'onePager', 'research'] as const;
export const INDUSTRIES = [
  'cosmeticsBeauty', 'fashionLuxury', 'financialServices', 'pharmaceuticals',
  'professionalServices', 'retail', 'telecommunications', 'crossIndustry',
] as const;
export const USE_CASES = [
  'hiring', 'internalMobility', 'learningDevelopment', 'succession',
  'retention', 'workforcePlanning', 'compliance',
] as const;

export type Dimension = 'type' | 'industry' | 'usecase';
export const DIMENSIONS: Dimension[] = ['type', 'industry', 'usecase'];
export const OPTIONS: Record<Dimension, readonly string[]> = {
  type: CONTENT_TYPES,
  industry: INDUSTRIES,
  usecase: USE_CASES,
};

export type Selection = Record<Dimension, string | null>;
export const NO_SELECTION: Selection = { type: null, industry: null, usecase: null };

export type Tagged = {
  slug: string;
  publishDate: string;
  contentType: string;
  industries: string[];
  useCases: string[];
};

const matches = (e: Tagged, dim: Dimension, value: string | null) => {
  if (value === null) return true;
  if (dim === 'type') return e.contentType === value;
  if (dim === 'industry') return e.industries.includes(value);
  return e.useCases.includes(value);
};

/** Newest first; a tie keeps the order the entries came in. */
export const newestFirst = <T extends Tagged>(entries: T[]): T[] =>
  [...entries].sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

export const filterInsights = <T extends Tagged>(entries: T[], sel: Selection): T[] =>
  entries.filter(e => DIMENSIONS.every(d => matches(e, d, sel[d])));

/**
 * For each option of `dim`: how many entries it would show, with the other
 * two filters as they are. Zero means the option is not shown.
 */
export const optionCounts = (entries: Tagged[], sel: Selection, dim: Dimension): Record<string, number> => {
  const others = filterInsights(entries, { ...sel, [dim]: null });
  return Object.fromEntries(OPTIONS[dim].map(o => [o, others.filter(e => matches(e, dim, o)).length]));
};

/**
 * The options of `dim` a visitor is offered: those with results under the
 * other two filters, in the usual order. The current choice always stays,
 * though in any reachable state it has results anyway.
 */
export const shownOptions = (entries: Tagged[], sel: Selection, dim: Dimension): { id: string; count: number }[] => {
  const counts = optionCounts(entries, sel, dim);
  return OPTIONS[dim].filter(o => counts[o] > 0 || sel[dim] === o).map(o => ({ id: o, count: counts[o] }));
};

export const isActive = (sel: Selection) => DIMENSIONS.some(d => sel[d] !== null);

// URL values are kebab-case: ?type=case-study&industry=fashion-luxury&usecase=hiring
const kebab = (id: string) => id.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);

export const toQuery = (sel: Selection): string => {
  const params = new URLSearchParams();
  for (const d of DIMENSIONS) if (sel[d]) params.set(d, kebab(sel[d]));
  const s = params.toString();
  return s ? `?${s}` : '';
};

/**
 * The selection a query string asks for. Unknown values are ignored, and a
 * combination with no results loses its filters from the last one back until
 * it has some.
 */
export const fromQuery = (search: string, entries: Tagged[]): Selection => {
  const params = new URLSearchParams(search);
  const sel: Selection = { ...NO_SELECTION };
  for (const d of DIMENSIONS) {
    const raw = params.get(d);
    sel[d] = OPTIONS[d].find(o => kebab(o) === raw) ?? null;
  }
  for (const d of [...DIMENSIONS].reverse()) {
    if (filterInsights(entries, sel).length > 0) break;
    sel[d] = null;
  }
  return sel;
};
