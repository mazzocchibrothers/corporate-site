// Structure only. Every string a visitor reads lives in the catalogue under
// resources.insights, keyed on the slug — including the number of takeaways,
// which the page counts from the catalogue rather than from here.
//
// contentType, industries and useCases are ids from
// components/resources/insights-filter.ts; their labels are in the catalogue
// under resources.insights.filters.
//
// The HubSpot form GUIDs stay: they identify a form, not a translation of one.
// `languageAvailability` decides which locales the page exists in;
// in any other it 404s and is left out of the sitemap and the hreflang set.
type Whitepaper = {
  slug: string;
  published: boolean;
  publishDate: string;
  languageAvailability: ('en' | 'it')[];
  contentType: string;
  industries: string[];
  useCases: string[];
  coverImage: string;
  coverBg?: string;
  hubspotFormEN?: string;
  hubspotFormIT?: string;
  takeawayCount: number;
  relatedSlugs: string[];
};

export const whitepapers: Whitepaper[] = [
  {
    slug: 'how-reliable-is-your-skills-data',
    published: true,
    publishDate: '2026-12-09',
    languageAvailability: ['en'],
    contentType: 'research',
    industries: ['crossIndustry'],
    useCases: ['hiring', 'succession', 'learningDevelopment'],
    coverImage: '/covers/insight-how-reliable-is-your-skills-data.avif',
    hubspotFormEN: '5462aaef-b621-4e89-b762-091f0e1aba6e',
    takeawayCount: 4,
    relatedSlugs: ['beyond-skills', 'future-leaders'],
  },
  {
    slug: 'beyond-skills',
    published: true,
    publishDate: '2026-01-15',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['crossIndustry'],
    useCases: ['internalMobility', 'learningDevelopment'],
    coverImage: '/logos/wp-beyond-skills-en.avif',
    coverBg: '/covers/insight-beyond-skills.avif',
    hubspotFormEN: '9df1d718-fd1d-4ad3-8b27-7e3065400e57',
    hubspotFormIT: '6b9dc8cf-8b5a-484d-9071-eb8f8ac8464c',
    takeawayCount: 4,
    relatedSlugs: ['future-leaders', 'sales-network-turnover'],
  },
  {
    slug: 'future-leaders',
    published: true,
    publishDate: '2025-11-20',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['crossIndustry'],
    useCases: ['succession'],
    coverImage: '/logos/wp-future-leaders-en.avif',
    coverBg: '/covers/insight-future-leaders.avif',
    hubspotFormEN: '94ebdca6-8524-4761-9049-538eecd03ed9',
    hubspotFormIT: '18a67f76-6c6c-496e-8df5-2c258b175d31',
    takeawayCount: 4,
    relatedSlugs: ['beyond-skills', 'sales-network-turnover'],
  },
  {
    slug: 'sales-network-turnover',
    published: true,
    publishDate: '2025-09-10',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['retail', 'professionalServices'],
    useCases: ['retention'],
    coverImage: '/logos/wp-turnover-en.avif',
    coverBg: '/covers/insight-sales-network-turnover.avif',
    hubspotFormEN: '83ec81c0-c980-41b3-8207-bbe73f6a38b4',
    hubspotFormIT: '4d13b5dc-65b4-464d-bea6-4537f9130d27',
    takeawayCount: 4,
    relatedSlugs: ['beyond-skills', 'future-leaders'],
  },
  {
    slug: 'predictive-workforce-planning-fashion-retail',
    published: true,
    publishDate: '2026-06-08',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['fashionLuxury'],
    useCases: ['workforcePlanning', 'hiring', 'compliance'],
    coverImage: '/covers/insight-predictive-workforce-planning-fashion-retail.avif',
    coverBg: '/covers/insight-predictive-workforce-planning-fashion-retail.avif',
    hubspotFormEN: 'b5169690-b459-45e2-9271-d0551d2cba07',
    hubspotFormIT: '784e97dc-27cb-4cb3-9feb-ae4a6f47892c',
    takeawayCount: 4,
    relatedSlugs: ['pay-transparency-compensation-architecture-fashion-retail', 'seasonal-hiring-beauty-retail-conversion-rate'],
  },
  {
    slug: 'pay-transparency-compensation-architecture-fashion-retail',
    published: true,
    publishDate: '2026-06-09',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['fashionLuxury'],
    useCases: ['compliance'],
    coverImage: '/covers/insight-pay-transparency-compensation-architecture-fashion-retail.avif',
    coverBg: '/covers/insight-pay-transparency-compensation-architecture-fashion-retail.avif',
    hubspotFormEN: '54342b80-5a12-40bb-a8e7-ddc52ac74c79',
    hubspotFormIT: '33f9af5d-0ddb-4cbb-bccf-a0d8ffe47c0e',
    takeawayCount: 4,
    relatedSlugs: ['predictive-workforce-planning-fashion-retail', 'beyond-skills'],
  },
  {
    slug: 'top-performing-medical-sales-representative',
    published: true,
    publishDate: '2026-06-04',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['pharmaceuticals'],
    useCases: ['hiring'],
    coverImage: '/covers/insight-top-performing-medical-sales-representative.avif',
    coverBg: '/covers/insight-top-performing-medical-sales-representative.avif',
    hubspotFormEN: '3dd4fdae-8fbb-43cb-b30a-bc6a70a5de0d',
    hubspotFormIT: 'd948e7bd-8faf-4732-9dd2-9920e926d19a',
    takeawayCount: 4,
    relatedSlugs: ['medrep-lifecycle-skill-based-assessment', 'sales-network-turnover'],
  },
  {
    slug: 'medrep-lifecycle-skill-based-assessment',
    published: true,
    publishDate: '2026-06-04',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['pharmaceuticals'],
    useCases: ['learningDevelopment'],
    coverImage: '/covers/insight-medrep-lifecycle-skill-based-assessment.avif',
    coverBg: '/covers/insight-medrep-lifecycle-skill-based-assessment.avif',
    hubspotFormEN: 'a9f752e3-0f37-46d5-b6a1-9130cb959b1e',
    hubspotFormIT: 'a4fe0bd6-529b-4e3b-b331-f47cf0fa099d',
    takeawayCount: 4,
    relatedSlugs: ['top-performing-medical-sales-representative', 'future-leaders'],
  },
  {
    slug: 'seasonal-hiring-beauty-retail-conversion-rate',
    published: true,
    publishDate: '2026-06-05',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['cosmeticsBeauty'],
    useCases: ['hiring', 'compliance'],
    coverImage: '/covers/insight-seasonal-hiring-beauty-retail-conversion-rate.avif',
    coverBg: '/covers/insight-seasonal-hiring-beauty-retail-conversion-rate.avif',
    hubspotFormEN: '036c67d6-8a31-4bb0-bb3e-a563f015b496',
    hubspotFormIT: 'ddf78dd1-5c67-4a01-8e96-f284192f424b',
    takeawayCount: 4,
    relatedSlugs: ['beauty-advice-international-customer', 'predictive-workforce-planning-fashion-retail'],
  },
  {
    slug: 'beauty-advice-international-customer',
    published: true,
    publishDate: '2026-06-05',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['cosmeticsBeauty'],
    useCases: ['hiring', 'learningDevelopment'],
    coverImage: '/covers/insight-beauty-advice-international-customer.avif',
    coverBg: '/covers/insight-beauty-advice-international-customer.avif',
    hubspotFormEN: '712275bb-4f24-4038-bd8b-63c3d76c3a55',
    hubspotFormIT: '8eb53dee-4b29-4f5a-a466-0c6d7afe82c8',
    takeawayCount: 4,
    relatedSlugs: ['seasonal-hiring-beauty-retail-conversion-rate', 'sales-network-turnover'],
  },
  {
    slug: 'nis2-ai-act-telco-hr-compliance',
    published: true,
    publishDate: '2026-06-04',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['telecommunications'],
    useCases: ['compliance'],
    coverImage: '/covers/insight-nis2-ai-act-telco-hr-compliance.avif',
    coverBg: '/covers/insight-nis2-ai-act-telco-hr-compliance.avif',
    hubspotFormEN: '0a9eb6bd-7c24-4122-817c-af604793b8a8',
    hubspotFormIT: 'eb449c48-108c-4ffd-bd3e-b7809835ff8b',
    takeawayCount: 4,
    relatedSlugs: ['telco-cybersecurity-nis2-talent-strategy', 'future-leaders'],
  },
  {
    slug: 'telco-cybersecurity-nis2-talent-strategy',
    published: true,
    publishDate: '2026-06-05',
    languageAvailability: ['en', 'it'],
    contentType: 'research',
    industries: ['telecommunications'],
    useCases: ['workforcePlanning', 'compliance'],
    coverImage: '/covers/insight-telco-cybersecurity-nis2-talent-strategy.avif',
    coverBg: '/covers/insight-telco-cybersecurity-nis2-talent-strategy.avif',
    hubspotFormEN: 'b7874a70-876a-4c5b-8fa2-7c1e2687d9ba',
    hubspotFormIT: '7d9e58f4-d45d-44e3-8f74-49542573a66e',
    takeawayCount: 4,
    relatedSlugs: ['nis2-ai-act-telco-hr-compliance', 'beyond-skills'],
  },
];

