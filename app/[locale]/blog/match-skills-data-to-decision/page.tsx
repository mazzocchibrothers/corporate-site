// The server half of this route. The page itself is body.tsx.
//
// English only: the route has no `it` path in the registry, so the Italian
// URL 404s rather than serving the English page under an Italian address.
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { hasLocale } from '@/i18n/routes';
import { isReleased } from '@/components/blog/series';
import { buildMetadata } from '@/i18n/metadata';
import { messagesForRoute } from '@/i18n/messages';
import JsonLd from '@/i18n/json-ld';
import Body from './body';

const ROUTE = 'blog/match-skills-data-to-decision';

type Props = { params: Promise<{ locale: string }> };

// Built only once the article is released (components/blog/series.ts); until
// then the URL is not a page at all, so the 404 carries no share card either.
export const dynamicParams = false;
export function generateStaticParams() {
  return isReleased(ROUTE) ? [{ locale: 'en' }] : [];
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(ROUTE, locale) || !isReleased(ROUTE)) return {};
  setRequestLocale(locale);
  return buildMetadata(ROUTE, locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(ROUTE, locale) || !isReleased(ROUTE)) notFound();
  setRequestLocale(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={await messagesForRoute(ROUTE, locale)}>
      <JsonLd routeId={ROUTE} locale={locale} />
      <Body />
    </NextIntlClientProvider>
  );
}
