// Locale routing, applied. This is what replaced the `i18n` block in
// next.config.ts: it resolves the locale from the URL prefix, the cookie and
// Accept-Language, and rewrites the localized pathname onto the internal one
// (`/it/clienti/adr` -> `/it/customers/adr`).
//
// The file is `proxy.ts`, not `middleware.ts`. Next 16 deprecated the
// middleware convention in favour of this one and warns on every build; keeping
// both is a hard error, so there is nothing to hedge. next-intl's
// createMiddleware is unchanged — only the file name and the export are.

import type { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { NextResponse } from 'next/server';
import { routing } from './i18n/routing';
import { isReleased } from './components/blog/series';
import { whitepapers } from './data/whitepapers';
import { routes } from './i18n/routes';

// The Italian URLs of the research papers that exist in English only.
const INSIGHT_IT = routes.find((r) => r.id === 'resources/insights/[slug]')?.paths.it;
const MISSING_INSIGHTS = new Set(
  INSIGHT_IT === undefined ? [] : whitepapers
    .filter((w) => !w.languageAvailability.includes('it'))
    .map((w) => `/it${INSIGHT_IT.replace('[slug]', w.slug)}`),
);

// Language detection on the homepage only, which is what the site has always
// done and what `nextConfig.i18n` did for free: Next's built-in detection
// redirected `/` by Accept-Language and left every other path alone.
//
// next-intl detects on *every* path by default, and that is a different site.
// An Italian colleague opening an English link to a customer story would be
// bounced to the Italian version of it — measured against production, where
// that URL answers 200 in English. Sharing a link would stop meaning what it
// says.
//
// So: two middlewares, and the homepage is the only one that guesses.
const detectLocale = createMiddleware(routing);
const respectTheUrl = createMiddleware({ ...routing, localeDetection: false });

export default function proxy(request: NextRequest) {
  // A series article not released yet (components/blog/series.ts) answers as
  // any unknown URL does: a bare 404, with no title or share card of its own.
  // The rewrite target is simply a URL that matches no page.
  const article = request.nextUrl.pathname.match(/^(?:\/it)?\/blog\/([a-z0-9-]+)(?:\/|$)/);
  if (article && !isReleased(article[1])) {
    return NextResponse.rewrite(new URL('/en/blog/not-released', request.url));
  }
  // Likewise a research paper's URL in a language it does not exist in.
  const path = request.nextUrl.pathname.replace(/\/(opengraph-image[^/]*)?$/, '');
  if (MISSING_INSIGHTS.has(path)) {
    return NextResponse.rewrite(new URL('/en/blog/not-released', request.url));
  }

  const isHomepage = request.nextUrl.pathname === '/';
  return (isHomepage ? detectLocale : respectTheUrl)(request);
}

export const config = {
  // Everything except Next internals, the API routes and anything with a file
  // extension. Without the extension guard the middleware would run for every
  // font, image and PDF in public/ — 80+ font files alone.
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
