// The Skills Signal, the monthly newsletter: its signup form on the insights
// listing. A form GUID identifies a HubSpot form, not a translation of one, so
// it stays data; one per language, like the insight download forms.
//
// it: "Iscrizione newsletter" (first name, last name, email; consent to
// Marketing Information). en: null until the English clone of it exists; the
// English section then shows its heading and sentence with no form under them.
export const SKILLS_SIGNAL_FORM: Record<'en' | 'it', string | null> = {
  en: null,
  it: 'f1a10efc-9e76-4d00-b21d-d9a75bf8dcff',
};
