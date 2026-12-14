// Published figures used on the site. Each was checked against the linked page
// on 14 Dec 2026. They describe the Lagos commercial property market, not
// Leasecrest's results.

export const URLS = {
  businessday: 'https://businessday.ng/real-estate/article/prime-office-tenants-in-dilemma-as-dollar-rents-surge-200-in-naira-value/',
  nairametrics: 'https://nairametrics.com/2026/12/03/lagos-grade-a-offices-rent-for-up-to-800-per-sqm-in-2026-report/',
  leadership: 'https://leadership.ng/2025-rent-hikes-defaults-evictions-forex-costs-worsen-real-estate-crisis/',
  templars: 'https://www.legal500.com/intelligence/nigeria/real-estate-and-construction/the-lagos-state-tenancy-bill-2025-essential-insights-for-commercial-landlords',
  vanguard: 'https://www.vanguardngr.com/2026/12/rental-crisis-mixed-reactions-as-sanwo-olu-prepares-to-sign-tenancy-bill/'
};

export const STATS = [
  { figure: '~201.5%', text: 'rise in naira terms faced by tenants of dollar-priced prime offices in Lagos, where most prime rents are set in dollars, according to the chairman of a Lagos real estate firm quoted by BusinessDay.', source: 'BusinessDay, Jun 2024', url: URLS.businessday },
  { figure: '$600–800', text: 'per square metre a year: the 2026 range for Grade A+ office rents in Lagos, with institutional office tenants typically asked for two years\' rent or more upfront (Fortren & Company report).', source: 'Nairametrics, Dec 2026', url: URLS.nairametrics },
  { figure: '15–30%', text: 'increase in rent-related disputes reported by property managers across major Nigerian cities in 2025.', source: 'Leadership, Dec 2025', url: URLS.leadership }
];

// Lagos tenancy reform. Status checked on 14 Dec 2026.
export const BILL = {
  status: 'The Lagos State House of Assembly passed a new tenancy bill on 4 December 2026 and sent it to the governor for assent. Until it is signed, the Tenancy Law 2011 stays in force.',
  statusSource: 'Vanguard, 7 Dec 2026',
  draft: 'As analysed by the law firm Templars, the bill covers business as well as residential premises across all of Lagos, including areas the 2011 law left out such as Ikoyi and Victoria Island. It would require landlords to give written service-charge accounts every six months and would limit advance rent to one year for yearly and new tenants.',
  draftSource: 'Templars via Legal 500, Dec 2025',
  caveat: 'The final text may differ from the draft Templars analysed.'
};

export const SOURCE_NOTE = 'These figures describe the Lagos commercial property market. They are not results achieved by Leasecrest, which has no customers yet.';
