// The gated download on /lp/insurance-customer-story: the HubSpot form that
// collects the lead and the PDF it unlocks. The copy is in the catalogue under
// lp.insurance-customer-story.
//
// The PDF is the anonymized customer story approved by marketing: the client's
// name is in none of its text or metadata. Keep it that way when replacing it.
export const insuranceCustomerStory = {
  // "LP – Insurance Customer Story – PDF download (EN)" in portal 48438018.
  // The portal is on HubSpot's EU data centre, so the form is served from eu1.
  hubspotFormId: '3b5e4534-4e66-48f0-b613-b85eb26f79c0',
  hubspotRegion: 'eu1',
  hubspotScript: '//js-eu1.hsforms.net/forms/embed/v2.js',
  pdfUrl: '/skillvue-customer-story-insurance.pdf',
  pdfFileName: 'Skillvue-Customer-Story-Insurance.pdf',
};
