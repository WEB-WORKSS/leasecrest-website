// Leasecrest demo model. SAMPLE DATA ONLY.
// The landlord, buildings, tenants, leases, clause text, exchange rates and the
// portfolio baseline below are fictional. No lease is read and no AI runs: the
// extracted terms, answers and flags are pre-set so the demo can show how the
// product is meant to work. Shared by the site build and the in-browser demo.

export const AS_AT = '2026-12-01';
export const PORTFOLIO = { name: 'Ridgeline Estates', note: 'a fictional Lagos landlord' };
export const BUILDINGS = [
  { id: 'B1', name: 'Bayside Tower', area: 'Victoria Island' },
  { id: 'B2', name: 'Palmview Plaza', area: 'Ikoyi' },
  { id: 'B3', name: 'Kola Court', area: 'Ikeja' }
];
export const RATES = [1400, 1550, 1700]; // sample naira-per-dollar rates for the exposure view, not market data
export const DEFAULT_RATE = 1550;

// The sample "portfolio baseline" each lease is compared against.
export const BASELINE = {
  escalation: 'Fixed rises of up to 5% a year',
  fx: 'Naira at the CBN official rate on the payment date',
  renewal: 'Renewal notice of 3 to 6 months',
  service: 'Service charge capped, with accounts at least every six months',
  advance: 'Up to two years\' rent in advance'
};

/* Leases. Money: USD leases in dollars, NGN leases in naira. Each term carries
   the clause it came from; conf 'low' or 'missing' means a person must check it. */
export const LEASES = [
  {
    id: 'L1', tenant: 'Northgate Advisory Ltd', building: 'B1', unit: '7th floor', use: 'Office', sqm: 620,
    file: 'Northgate_Bayside_7F_lease.pdf', kind: 'Digital PDF, 34 pages',
    start: '2024-07-01', end: '2027-06-30', ccy: 'USD', base: 434000, perSqm: 700, advance: 1,
    esc: { kind: 'fixed', pct: 5, from: '2025-07-01' },
    renewal: { months: 6, years: 3 }, brk: null,
    terms: [
      { k: 'term', label: 'Term', value: '3 years, 1 Jul 2024 to 30 Jun 2027', src: 'cl. 2.1 · p. 4' },
      { k: 'rent', label: 'Rent', value: 'US$700 per m² a year: US$434,000 for 620 m²', src: 'cl. 4.1 · p. 6' },
      { k: 'advance', label: 'Paid in advance', value: '1 year at a time, each 1 July', src: 'cl. 4.3 · p. 6' },
      { k: 'esc', label: 'Escalation', value: '5% a year, fixed, each 1 July from 2025', src: 'cl. 4.5 · p. 7' },
      { k: 'fx', label: 'Currency', value: 'Payable in naira at the CBN official rate on the payment date', src: 'cl. 4.6 · p. 7' },
      { k: 'renewal', label: 'Renewal option', value: 'Tenant may renew for 3 years by notice at least 6 months before expiry', src: 'cl. 3.1 · p. 5' },
      { k: 'brk', label: 'Break clause', value: 'None', src: 'Not in the lease' },
      { k: 'service', label: 'Service charge', value: '15% of rent, accounts every quarter', src: 'cl. 6.2 · p. 11' }
    ],
    flags: [],
    qa: [
      { q: 'When must we give notice to renew?', a: 'By 30 December 2026: at least 6 months before the lease ends on 30 June 2027. The renewal would be for 3 years.', src: 'cl. 3.1 · p. 5', quote: 'The Tenant may by written notice served not less than six (6) months before the expiry of the Term renew this Lease for a further term of three (3) years.' },
      { q: 'What rate converts the dollar rent?', a: 'The CBN official rate on the day of payment.', src: 'cl. 4.6 · p. 7', quote: 'Rent is denominated in United States Dollars and payable in Naira at the official rate published by the Central Bank of Nigeria on the date of payment.' },
      { q: 'Can the tenant leave early?', a: 'The abstract found no break clause in this lease.', src: null, quote: null }
    ]
  },
  {
    id: 'L2', tenant: 'Copperleaf Studios Ltd', building: 'B1', unit: '3rd floor', use: 'Office', sqm: 410,
    file: 'Copperleaf_Bayside_3F_lease.pdf', kind: 'Digital PDF, 41 pages',
    start: '2025-01-01', end: '2029-12-31', ccy: 'USD', base: 266500, perSqm: 650, advance: 2,
    esc: { kind: 'fixed', pct: 10, from: '2026-01-01' },
    renewal: { months: 12, years: 5 }, brk: { date: '2027-12-31', months: 6, who: 'Tenant' },
    terms: [
      { k: 'term', label: 'Term', value: '5 years, 1 Jan 2025 to 31 Dec 2029', src: 'cl. 2.1 · p. 3' },
      { k: 'rent', label: 'Rent', value: 'US$650 per m² a year: US$266,500 for 410 m²', src: 'cl. 5.1 · p. 8' },
      { k: 'advance', label: 'Paid in advance', value: '2 years at a time, each 1 January', src: 'cl. 5.2 · p. 8' },
      { k: 'esc', label: 'Escalation', value: '10% a year, compounding, each 1 January from 2026', src: 'cl. 5.4 · p. 9' },
      { k: 'fx', label: 'Currency', value: 'Payable in naira at the landlord\'s bank selling rate on the invoice date', src: 'cl. 5.5 · p. 9' },
      { k: 'renewal', label: 'Renewal option', value: 'Tenant may renew for 5 years by notice at least 12 months before expiry', src: 'cl. 3.2 · p. 5' },
      { k: 'brk', label: 'Break clause', value: 'Tenant may end the lease on 31 Dec 2027 on 6 months\' notice', src: 'cl. 3.4 · p. 6' },
      { k: 'service', label: 'Service charge', value: 'As the landlord determines; no cap; accounts on request', src: 'cl. 7.1 · p. 14' }
    ],
    flags: [
      { sev: 'high', term: 'esc', text: '10% a year, compounding, is double the portfolio\'s usual fixed rise of up to 5%.' },
      { sev: 'unusual', term: 'fx', text: 'Converts at the landlord\'s bank selling rate, not the CBN official rate used in the other dollar leases.' },
      { sev: 'unusual', term: 'service', text: 'No cap and no regular accounts. The Lagos tenancy bill would require written service-charge accounts every six months if it is signed.' },
      { sev: 'check', term: 'renewal', text: 'A 12-month renewal notice is longer than the portfolio\'s usual 3 to 6 months.' }
    ],
    qa: [
      { q: 'How much rent is due in January 2027?', a: 'Two years in advance: US$322,465 for 2027 and US$354,712 for 2028, a total of US$677,177 (10% compounding from US$266,500).', src: 'cl. 5.2 and 5.4 · pp. 8-9', quote: 'Rent shall be paid two (2) years in advance on the first day of January… and shall increase by ten per cent (10%) per annum, compounded, on each anniversary.' },
      { q: 'Can the tenant leave early?', a: 'Yes, once: the tenant can end the lease on 31 December 2027 by giving notice by 30 June 2027.', src: 'cl. 3.4 · p. 6', quote: 'The Tenant may determine this Lease on 31 December 2027 by giving not less than six (6) months\' prior written notice.' },
      { q: 'Is the service charge capped?', a: 'No. The lease lets the landlord set the service charge and gives accounts only on request.', src: 'cl. 7.1 · p. 14', quote: 'The Tenant shall pay such service charge as the Landlord shall determine, and the Landlord shall furnish accounts upon request.' }
    ]
  },
  {
    id: 'L3', tenant: 'Orchid Health Pharmacies Ltd', building: 'B2', unit: 'Suite 12, ground floor', use: 'Retail', sqm: 180,
    file: 'Orchid_Palmview_S12_lease_scan.pdf', kind: 'Scanned, 22 pages, handwritten amendment',
    start: '2024-09-01', end: '2027-08-31', ccy: 'NGN', base: 48000000, advance: 3,
    esc: null,
    renewal: { months: 6, alt: 3, years: 3 }, brk: null,
    terms: [
      { k: 'term', label: 'Term', value: '3 years, 1 Sep 2024 to 31 Aug 2027', src: 'cl. 2 · p. 2' },
      { k: 'rent', label: 'Rent', value: '₦48,000,000 a year', src: 'cl. 3(a) · p. 3' },
      { k: 'advance', label: 'Paid in advance', value: 'All 3 years paid on signing', src: 'cl. 3(b) · p. 3' },
      { k: 'esc', label: 'Escalation', value: 'None during the term; open-market review on renewal', src: 'cl. 3(d) · p. 4' },
      { k: 'fx', label: 'Currency', value: 'Naira', src: 'cl. 3(a) · p. 3' },
      { k: 'renewal', label: 'Renewal option', value: 'Renew for 3 years by notice at least 6 months before expiry', src: 'cl. 9 · p. 9 (typed)', conf: 'low',
        alt: { value: 'Renew for 3 years by notice at least 3 months before expiry', src: 'handwritten amendment beside cl. 9 · p. 9, initialled by both parties' },
        why: 'The typed clause says 6 months; a handwritten note beside it appears to change this to 3 months. The scan is unclear.' },
      { k: 'brk', label: 'Break clause', value: 'None', src: 'Not in the lease' },
      { k: 'service', label: 'Service charge', value: '₦6,000,000 a year, fixed', src: 'cl. 5 · p. 6' }
    ],
    flags: [
      { sev: 'check', term: 'advance', text: 'Three years paid in advance. The Lagos tenancy bill passed by the Assembly in December 2026 would limit advance rent for new and yearly tenants to one year if signed. Check the final law before renewing.' }
    ],
    qa: [
      { q: 'When must we give notice to renew?', a: 'It depends on the handwritten amendment, which a person must confirm. Typed clause: by 28 February 2027 (6 months). Amendment: by 31 May 2027 (3 months).', src: 'cl. 9 · p. 9', quote: 'The Tenant may renew this tenancy for a further three (3) years upon giving not less than six (6) [amended by hand: "3"] months\' notice.' },
      { q: 'Is rent paid up for the whole term?', a: 'Yes. All three years, ₦144,000,000, were paid on signing.', src: 'cl. 3(b) · p. 3', quote: 'The rent for the entire term of three (3) years shall be paid upon execution of this tenancy agreement.' }
    ]
  },
  {
    id: 'L4', tenant: 'Tidewater Energy Services Ltd', building: 'B2', unit: 'Floors 4 and 5', use: 'Office', sqm: 1150,
    file: 'Tidewater_Palmview_F4-5_lease.pdf', kind: 'Digital PDF, 58 pages',
    start: '2022-10-01', end: '2032-09-30', ccy: 'USD', base: 897000, perSqm: 780, advance: 1,
    esc: { kind: 'review', every: 3, next: '2028-10-01', floor: 15 },
    renewal: { months: 9, years: 5 }, brk: { date: '2028-09-30', months: 12, who: 'Tenant' },
    terms: [
      { k: 'term', label: 'Term', value: '10 years, 1 Oct 2022 to 30 Sep 2032', src: 'cl. 2.1 · p. 5' },
      { k: 'rent', label: 'Rent', value: 'US$780 per m² a year: US$897,000 for 1,150 m² (after the 2025 review)', src: 'cl. 6.1 and Memorandum of Review 2025' },
      { k: 'advance', label: 'Paid in advance', value: '1 year at a time, each 1 October', src: 'cl. 6.2 · p. 12' },
      { k: 'esc', label: 'Escalation', value: 'Review every 3 years to the higher of open-market rent or +15%; next 1 Oct 2028', src: 'cl. 6.4 · p. 13' },
      { k: 'fx', label: 'Currency', value: 'Payable in naira at the CBN official rate on the payment date', src: 'cl. 6.5 · p. 13' },
      { k: 'renewal', label: 'Renewal option', value: 'Renew for 5 years by notice at least 9 months before expiry', src: 'cl. 4.1 · p. 8' },
      { k: 'brk', label: 'Break clause', value: 'Tenant may end the lease on 30 Sep 2028 on 12 months\' notice', src: 'cl. 4.3 · p. 9' },
      { k: 'service', label: 'Service charge', value: 'Capped at 12% of rent, accounts every six months', src: 'cl. 8.2 · p. 19' }
    ],
    flags: [
      { sev: 'unusual', term: 'esc', text: 'Upward-only review with a 15% minimum rise. The portfolio usually uses fixed rises of up to 5% a year.' }
    ],
    qa: [
      { q: 'When is the next rent review?', a: '1 October 2028. The new rent will be the higher of the open-market rent and a 15% rise.', src: 'cl. 6.4 · p. 13', quote: 'On each Review Date the Rent shall be revised to the greater of the open market rent and the Rent payable immediately before the Review Date increased by fifteen per cent (15%).' },
      { q: 'Can the tenant leave early?', a: 'Yes: the tenant can end the lease on 30 September 2028 by giving notice by 30 September 2027.', src: 'cl. 4.3 · p. 9', quote: 'The Tenant may terminate this Lease on 30 September 2028 by giving the Landlord not less than twelve (12) months\' written notice.' },
      { q: 'Can the landlord raise the service charge above the cap?', a: 'No. It is capped at 12% of the rent.', src: 'cl. 8.2 · p. 19', quote: 'The Service Charge shall not in any Service Charge Year exceed twelve per cent (12%) of the Rent.' }
    ]
  },
  {
    id: 'L5', tenant: 'Brightwell Foods Ltd', building: 'B3', unit: 'Unit G2, warehouse and offices', use: 'Warehouse', sqm: 900,
    file: 'Brightwell_KolaCourt_G2_lease.pdf', kind: 'Digital PDF, 19 pages',
    start: '2026-01-01', end: '2028-12-31', ccy: 'NGN', base: 72000000, advance: 1,
    esc: { kind: 'fixed', pct: 7.5, from: '2027-01-01' },
    renewal: null, brk: null,
    terms: [
      { k: 'term', label: 'Term', value: '3 years, 1 Jan 2026 to 31 Dec 2028', src: 'cl. 1.4 · p. 2' },
      { k: 'rent', label: 'Rent', value: '₦72,000,000 a year', src: 'cl. 4.1 · p. 5' },
      { k: 'advance', label: 'Paid in advance', value: '1 year at a time, each 1 January', src: 'cl. 4.2 · p. 5' },
      { k: 'esc', label: 'Escalation', value: '7.5% a year, fixed, each 1 January from 2027', src: 'cl. 4.3 · p. 5' },
      { k: 'fx', label: 'Currency', value: 'Naira', src: 'cl. 4.1 · p. 5' },
      { k: 'renewal', label: 'Renewal option', value: 'Not found', src: 'Searched all 19 pages', conf: 'missing',
        why: 'No renewal option was found. Confirm the lease has none before relying on this.' },
      { k: 'brk', label: 'Break clause', value: 'None', src: 'Not in the lease' },
      { k: 'service', label: 'Service charge', value: '10% of rent, accounts every six months', src: 'cl. 7 · p. 9' }
    ],
    flags: [
      { sev: 'check', term: 'renewal', text: 'No renewal option found. Plan for the lease to end on 31 December 2028 unless a new lease is agreed.' }
    ],
    qa: [
      { q: 'How much rent is due in January 2027?', a: '₦77,400,000: ₦72,000,000 plus the fixed 7.5% rise.', src: 'cl. 4.2 and 4.3 · p. 5', quote: 'The annual rent shall increase by seven and one-half per cent (7.5%) on 1 January 2027 and on each anniversary thereafter.' },
      { q: 'Does the tenant have a right to renew?', a: 'The abstract found no renewal option. A person should confirm this in the lease.', src: null, quote: null }
    ]
  }
];

/* ---------------- Helpers ---------------- */
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const parse = (iso) => iso.split('-').map(Number);
const iso = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const dim = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
export const fmtDate = (s) => { const [y, m, d] = parse(s); return `${d} ${MON[m - 1]} ${y}`; };
export const days = (a, b) => Math.round((Date.UTC(...toUTC(b)) - Date.UTC(...toUTC(a))) / 864e5);
const toUTC = (s) => { const [y, m, d] = parse(s); return [y, m - 1, d]; };
export function addMonths(s, n) { const [y, m, d] = parse(s); const t = (y * 12 + (m - 1)) + n; const ny = Math.floor(t / 12), nm = (t % 12) + 1; return iso(ny, nm, Math.min(d, dim(ny, nm))); }
// "Not less than n months before expiry" for a lease ending on the last day of a month: the same day-of-month n months earlier.
export const noticeBy = (end, months) => addMonths(end, -months);
export const fmtMoney = (n, ccy) => (ccy === 'USD' ? 'US$' : '₦') + Math.round(n).toLocaleString('en-GB');
export const fmtBig = (n) => n >= 1e9 ? `₦${(n / 1e9).toFixed(2)}bn` : `₦${(n / 1e6).toFixed(1)}m`;
export const leaseById = (id) => LEASES.find((l) => l.id === id);
export const buildingOf = (l) => BUILDINGS.find((b) => b.id === l.building);

/* Annual rent in force on a date (fixed escalation compounds on each anniversary). */
export function rentOn(l, date) {
  if (!l.esc || l.esc.kind !== 'fixed' || date < l.esc.from) return l.base;
  const [fy] = parse(l.esc.from), [y, m, d] = parse(date), [, fm, fd] = parse(l.esc.from);
  const steps = (y - fy) + ((m > fm || (m === fm && d >= fd)) ? 1 : 0);
  return l.base * Math.pow(1 + l.esc.pct / 100, steps);
}
/* Advance payments: due on the lease start and every `advance` years, each covering up to `advance` years of rent. */
export function payments(l) {
  const out = [];
  for (let k = 0; ; k++) {
    const due = addMonths(l.start, 12 * l.advance * k);
    if (due > l.end) break;
    let amount = 0;
    for (let y = 0; y < l.advance; y++) { const yr = addMonths(due, 12 * y); if (yr <= l.end) amount += rentOn(l, yr); }
    out.push({ due, amount, years: Math.min(l.advance, Math.round(days(due, addMonths(l.end, 0)) / 365.25)) });
  }
  return out;
}

/* ---------------- Review and deadlines ---------------- */
export const EMPTY = { approved: [], resolved: {}, alerts: {}, served: {}, rate: DEFAULT_RATE };
export const needsReview = (l) => l.terms.filter((t) => t.conf === 'low' || t.conf === 'missing');
export const unresolved = (l, st) => needsReview(l).filter((t) => !st.resolved[`${l.id}.${t.k}`]);
export function termValue(l, t, st) {
  const r = st.resolved[`${l.id}.${t.k}`];
  if (r === 'alt' && t.alt) return { value: t.alt.value, src: t.alt.src, resolved: true };
  return { value: t.value, src: t.src, resolved: !!r };
}
export const leaseState = (l, st) => st.approved.includes(l.id) ? 'approved' : unresolved(l, st).length ? 'review' : 'ready';

/* Every dated obligation in a lease. Renewal for L3 depends on which clause a person confirms. */
export function deadlinesFor(l, st = EMPTY) {
  const out = [];
  const add = (type, date, title, detail) => out.push({ id: `${l.id}-${type}`, lease: l.id, type, date, title, detail });
  if (l.renewal) {
    const r = st.resolved[`${l.id}.renewal`];
    const months = r === 'alt' ? l.renewal.alt : l.renewal.months;
    const pending = l.renewal.alt && !r;
    add('renewal', noticeBy(l.end, months), 'Renewal notice deadline', pending ? `${l.renewal.months} or ${l.renewal.alt} months before expiry: confirm the amendment` : `Notice at least ${months} months before expiry to renew for ${l.renewal.years} years`);
    if (pending) out[out.length - 1].pending = true;
  }
  if (l.brk) add('break', noticeBy(l.brk.date, l.brk.months), 'Break notice deadline', `${l.brk.who} can end the lease on ${fmtDate(l.brk.date)} with ${l.brk.months} months' notice`);
  if (l.esc && l.esc.kind === 'review') add('review', l.esc.next, 'Rent review', `Higher of open-market rent or +${l.esc.floor}%`);
  const next = payments(l).find((p) => p.due > AS_AT);
  if (next) add('rent', next.due, 'Rent due in advance', `${fmtMoney(next.amount, l.ccy)} for ${l.advance === 1 ? '1 year' : `${l.advance} years`}${l.esc && l.esc.kind === 'fixed' && next.due >= l.esc.from ? `, after the ${l.esc.pct}% rise` : ''}`);
  add('expiry', l.end, 'Lease expiry', l.renewal ? 'Ends unless renewed' : 'Ends; no renewal option found');
  return out;
}
export const urgency = (date) => { const d = days(AS_AT, date); return d < 0 ? 'past' : d <= 45 ? 'urgent' : d <= 180 ? 'soon' : 'later'; };
export function allDeadlines(st = EMPTY) {
  return LEASES.flatMap((l) => deadlinesFor(l, st).map((d) => ({ ...d, live: st.approved.includes(l.id) }))).sort((a, b) => a.date.localeCompare(b.date));
}

/* ---------------- Portfolio ---------------- */
export function portfolio(st = EMPTY) {
  const rate = st.rate || DEFAULT_RATE;
  const usd = LEASES.filter((l) => l.ccy === 'USD'), ngn = LEASES.filter((l) => l.ccy === 'NGN');
  const usdRent = usd.reduce((s, l) => s + rentOn(l, AS_AT), 0);
  const ngnRent = ngn.reduce((s, l) => s + rentOn(l, AS_AT), 0);
  const horizon = addMonths(AS_AT, 12);
  const due = LEASES.flatMap((l) => payments(l).filter((p) => p.due > AS_AT && p.due <= horizon).map((p) => ({ ...p, lease: l })));
  const dueUsd = due.filter((p) => p.lease.ccy === 'USD').reduce((s, p) => s + p.amount, 0);
  const dueNgn = due.filter((p) => p.lease.ccy === 'NGN').reduce((s, p) => s + p.amount, 0);
  const byBuilding = BUILDINGS.map((b) => {
    const ls = LEASES.filter((l) => l.building === b.id);
    const usdN = ls.filter((l) => l.ccy === 'USD').reduce((s, l) => s + rentOn(l, AS_AT) * rate, 0);
    const ngnN = ls.filter((l) => l.ccy === 'NGN').reduce((s, l) => s + rentOn(l, AS_AT), 0);
    return { ...b, leases: ls.length, usdN, ngnN, ngn: usdN + ngnN };
  });
  const flags = LEASES.flatMap((l) => l.flags.map((f) => ({ ...f, lease: l })));
  const total = usdRent * rate + ngnRent;
  return { rate, usdRent, ngnRent, total, usdShare: (usdRent * rate) / total, due, dueUsd, dueNgn, dueNaira: dueUsd * rate + dueNgn, byBuilding, flags,
    count: { high: flags.filter((f) => f.sev === 'high').length, unusual: flags.filter((f) => f.sev === 'unusual').length, check: flags.filter((f) => f.sev === 'check').length } };
}

// The state used for the site's static visuals: every lease reviewed, the amendment confirmed.
export const SAMPLE_STATE = { ...EMPTY, approved: ['L1', 'L2', 'L3', 'L4', 'L5'], resolved: { 'L3.renewal': 'alt', 'L5.renewal': 'confirmed' } };
export const SEV = { high: ['v-fail', 'High risk'], unusual: ['v-flag', 'Unusual'], check: ['v-wait', 'Check'] };
