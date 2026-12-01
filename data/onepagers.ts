// Structure only, same convention as data/whitepapers.ts — every string a
// visitor reads lives in the catalogue under resources.insights.onePagers,
// keyed on the slug. One-pagers link straight to the PDF: no dedicated page,
// no HubSpot gate. Every one is listed in both locales; where there is no
// fileUrlIT, the Italian card opens the English PDF.
//
// contentType, industries and useCases are ids from
// components/resources/insights-filter.ts; their labels are in the catalogue
// under resources.insights.filters.
export const onepagers = [
  {
    slug: 'luxury-retail-customer-story',
    published: true,
    publishDate: '2026-11-04',
    contentType: 'caseStudy',
    industries: ['fashionLuxury'],
    useCases: ['hiring'],
    coverImage: '/covers/onepager-luxury-retail-customer-story.avif',
    coverBg: '/covers/onepager-luxury-retail-customer-story.avif',
    fileUrlEN: '/skillvue-one-pager-luxury-retail-customer-story.pdf',
  },
  {
    slug: 'luxury',
    published: true,
    publishDate: '2026-08-04',
    contentType: 'onePager',
    industries: ['fashionLuxury'],
    useCases: ['succession'],
    coverImage: '/covers/onepager-luxury.avif',
    coverBg: '/covers/onepager-luxury.avif',
    fileUrlEN: '/skillvue-one-pager-luxury.pdf',
  },
  {
    slug: 'supermarkets',
    published: true,
    publishDate: '2026-06-30',
    contentType: 'onePager',
    industries: ['retail'],
    useCases: ['hiring', 'internalMobility', 'learningDevelopment'],
    coverImage: '/covers/onepager-supermarkets.avif',
    coverBg: '/covers/onepager-supermarkets.avif',
    fileUrlEN: '/skillvue-one-pager-supermarkets.pdf',
    fileUrlIT: '/skillvue-one-pager-supermarkets-it.pdf',
  },
  {
    slug: 'financial-institutions',
    published: true,
    publishDate: '2026-06-11',
    contentType: 'onePager',
    industries: ['financialServices'],
    useCases: ['internalMobility', 'learningDevelopment', 'succession'],
    coverImage: '/covers/onepager-financial-institutions.avif',
    coverBg: '/covers/onepager-financial-institutions.avif',
    fileUrlEN: '/skillvue-one-pager-financial-institutions.pdf',
    fileUrlIT: '/skillvue-one-pager-financial-institutions-it.pdf',
  },
];
