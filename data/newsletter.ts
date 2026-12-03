// The Skills Signal, the monthly newsletter: its signup form on the insights
// listing. A form GUID identifies a HubSpot form, not a translation of one, so
// it stays data; one per language, like the insight download forms.
//
// null until the back-end developer creates the two forms: the section then
// shows its heading and sentence with no form under them. Fill both before
// this ships.
export const SKILLS_SIGNAL_FORM: Record<'en' | 'it', string | null> = {
  en: null,
  it: null,
};
