// The Skills Signal, the monthly newsletter: its signup form on the insights
// listing. A form GUID identifies a HubSpot form, not a translation of one, so
// it stays data; one per language, like the insight download forms.
//
// it: "Iscrizione newsletter"; en: its English counterpart. Both ask for a
// name and an email, with consent to Marketing Information. A language set to
// null closes on the demo banner instead (app/[locale]/resources/insights/body.tsx).
export const SKILLS_SIGNAL_FORM: Record<'en' | 'it', string | null> = {
  en: '7ec49a9b-b61e-4346-b95e-846b4c2ac461',
  it: 'f1a10efc-9e76-4d00-b21d-d9a75bf8dcff',
};
