// The sitemap, generated from the route registry.
//
// It replaces pages/sitemap.xml.tsx, which held its own hand-written list of
// URLs and had drifted badly: 20 of the 61 routes, and every one of those 20
// claimed an Italian alternate — including the pages that have no Italian
// version. Google was being pointed at URLs that do not exist.
//
// Nothing here is a list. Routes come from i18n/routes.json, URLs from
// i18n/urls.ts, and the same alternatesFor() the pages' hreflang tags use.

import type { MetadataRoute } from 'next';
import { routes } from '@/i18n/routes';
import { alternatesFor, localesOf, urlFor } from '@/i18n/urls';
import { whitepapers } from '@/data/whitepapers';
import { isoDate } from '@/i18n/dates';
import en from '@/messages/en.json';
import { isReleased } from '@/components/blog/series';

// ponytail: one route has a dynamic segment, so it gets one expansion rather
// than a generic mechanism. A second dynamic route is when that changes.
const DYNAMIC: Record<string, string[]> = {
  '/resources/insights/[slug]': whitepapers.map((w) => w.slug),
};

// lastmod is only worth sending when it is true. An insight carries a real
// publishDate and a blog post its date in the catalogue; every other route has
// no stored change date, so it sends none. It used to send the day the host
// moved to www (#202) — 86 of 108 URLs on one date, which is the pattern that
// teaches Google to ignore the field for the whole site, real dates included.
const PUBLISH_DATE: Record<string, string> = Object.fromEntries(
  whitepapers.map((w) => [w.slug, w.publishDate]),
);
// An insight exists only in the languages it is published in; its other URL
// 404s, so it is neither listed nor named as an alternate.
const INSIGHT_LANGS: Record<string, string[]> = Object.fromEntries(
  whitepapers.map((w) => [w.slug, w.languageAvailability]),
);
const BLOG_DATE: Record<string, string> = Object.fromEntries(
  Object.entries(en.blog.articles as Record<string, { date?: string }>).flatMap(([id, a]) => {
    const iso = a.date ? isoDate(a.date) : undefined;
    return iso ? [[`blog/${id}`, iso]] : [];
  }),
);

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    // An alternate cut of another story canonicalises to it, and a sitemap
    // entry for a URL that says "index the other one" is a contradiction Google
    // has to resolve on its own. Seven of these existed, three of them sharing
    // a title with the page they are a cut of.
    if (route.canonicalOf !== undefined) continue;

    // The landing pages and the demo dashboards are outbound material — ads,
    // mail, a link sent to one prospect — and the page tells Google the same
    // thing through `robots: noindex` in i18n/metadata.ts. Submitting it here
    // would be the sitemap arguing with the page.
    if (route.noindex) continue;

    // A series article not released yet 404s, so it is not submitted either.
    if (!isReleased(route.id)) continue;

    const languages = alternatesFor(route);

    // A dynamic route's registry entry stands for N real URLs. Substituting the
    // slug into both the loc and its alternates keeps each expansion a complete
    // hreflang cluster rather than N pages all pointing at the bracketed one.
    const slugs: (string | null)[] =
      DYNAMIC[route.paths.en ?? route.paths.it ?? ''] ?? [null];

    for (const slug of slugs) {
      const fill = (url: string) => (slug ? url.replace('[slug]', slug) : url);
      const lastModified = slug ? PUBLISH_DATE[slug] : BLOG_DATE[route.id];

      const langs = slug ? INSIGHT_LANGS[slug] : undefined;
      const served = (l: string) => !langs || langs.includes(l);
      const cluster = Object.entries(languages).filter(([k]) => k === 'x-default' || served(k));
      for (const locale of localesOf(route)) {
        if (!served(locale)) continue;
        entries.push({
          url: fill(urlFor(route, locale)!),
          ...(lastModified ? { lastModified } : {}),
          alternates: {
            languages: Object.fromEntries(cluster.map(([k, v]) => [k, fill(v)])),
          },
        });
      }
    }
  }

  return entries;
}
