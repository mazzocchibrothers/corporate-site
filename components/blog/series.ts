// The six articles built on the research brief "How reliable is your skills
// data?", in reading order: the four sources (the hub), the three that do not
// hold up, the one that does, and which to use for which decision. Every one
// of them ends with the series, so each links to the other five and to the
// brief. The titles are the cards' own, blog.articles.<id>.title.
export const SKILLS_DATA_SERIES = {
  // The overview the six articles hang from: it links to each of them, and
  // each of them links back to it.
  hub: 'skills-data-decision-grade',
  articles: [
    'types-of-skills-data',
    'self-assessed-skills-overrate',
    'manager-ratings-rater-bias',
    'ai-skills-inference-limits',
    'structured-skills-assessment',
    'match-skills-data-to-decision',
  ],
  research: 'how-reliable-is-your-skills-data',
} as const;

export function seriesOf(id: string) {
  const s = SKILLS_DATA_SERIES;
  return id === s.hub || (s.articles as readonly string[]).includes(id) ? s : null;
}
