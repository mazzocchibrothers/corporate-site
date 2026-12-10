import { ogFor } from '@/i18n/og-card';
import { isReleased } from '@/components/blog/series';

export { size, contentType } from '@/i18n/og-card';

// No share card before the article is released: the page 404s until then.
export const dynamicParams = false;
export function generateStaticParams() {
  return isReleased('blog/self-assessed-skills-overrate') ? [{ locale: 'en' }] : [];
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return ogFor('blog/self-assessed-skills-overrate', locale);
}
