// The blog's articles and their covers: the cards on /blog, and the photo each
// article opens with (components/shared/ArticleHero.tsx). One list, so a card and
// the page it opens cannot show two different pictures.

// `enOnly`: the route has no Italian page (no `it` path in the registry), and
// no Italian card copy, so the card is left out of the Italian index.
type ArticleCard = { id: string; image?: string; enOnly?: boolean };

// Newest first, by the card's date: a new article goes at the top.
export const ALL_ARTICLES: ArticleCard[] = [
  { id: 'match-skills-data-to-decision', image: '/covers/skills-data-series.avif', enOnly: true },
  { id: 'structured-skills-assessment', image: '/covers/skills-data-series.avif', enOnly: true },
  { id: 'ai-skills-inference-limits', image: '/covers/blog-ai-skills-inference-limits.avif', enOnly: true },
  { id: 'manager-ratings-rater-bias', image: '/covers/blog-manager-ratings-rater-bias.avif', enOnly: true },
  { id: 'self-assessed-skills-overrate', image: '/covers/blog-self-assessed-skills-overrate.avif', enOnly: true },
  { id: 'types-of-skills-data', image: '/covers/blog-types-of-skills-data.avif', enOnly: true },
  { id: 'skills-data-decision-grade', image: '/covers/blog-skills-data-decision-grade.avif', enOnly: true },
  { id: 'attitude-vs-competence', image: '/covers/blog-attitude-vs-competence.avif' },
  { id: 'recruitment-biases', image: '/covers/blog-recruitment-biases.avif' },
  { id: 'negotiation-techniques', image: '/covers/blog-negotiation-techniques.avif' },
  { id: 'accountability', image: '/covers/blog-accountability.avif' },
  { id: 'critical-thinking', image: '/covers/blog-critical-thinking.avif' },
  { id: 'corporate-onboarding', image: '/covers/blog-corporate-onboarding.avif' },
  { id: 'managerial-skills', image: '/covers/blog-managerial-skills.avif' },
  { id: 'social-skills', image: '/covers/blog-social-skills.avif' },
  { id: 'talent-acquisition', image: '/covers/blog-talent-acquisition.avif' },
];

/** The cover of one article, for the hero of its page. */
export function coverOf(id: string): string | undefined {
  return ALL_ARTICLES.find((a) => a.id === id)?.image;
}
