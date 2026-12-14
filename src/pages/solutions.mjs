import { icon, esc, badge, ctaBand, heroCard, abstractVisual, deadlineVisual, qaVisual, portfolioVisual } from '../lib.mjs';
import { STATS, URLS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta, tag = '') => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name} ${tag}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const disputes = STATS[2], dollar = STATS[0];

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: landlords, corporate occupiers, lease accountants and law firms',
  crumb: 'Who it\'s for',
  description: `${c.name} is for commercial landlords and property managers, corporate real estate and finance teams, lease accountants and real estate law firms, starting in Lagos.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>One register, <em>both sides of the lease.</em></h1>
    <p class="lede">Landlords, the companies that rent from them, the accountants who report on leases and the lawyers who review them all need to know exactly what each lease says. Jump to: <a class="text-link" href="#landlords">landlords</a>, <a class="text-link" href="#occupiers">corporate occupiers</a>, <a class="text-link" href="#accountants">lease accountants</a>, <a class="text-link" href="#law-firms">law firms</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'landlords', 'building', 'Landlords &amp; property managers',
      'Owners and managers of office, retail and warehouse space in Lagos, from a single building to a portfolio across several areas.',
      `Rent reviews, renewal windows and advance-rent dates sit across dozens of leases, many of them scanned. Disputes are rising: property managers reported a ${esc(disputes.figure)} increase in rent-related disputes in 2025 (<a class="text-link" href="${disputes.url}" rel="noopener" target="_blank">${esc(disputes.source)}</a>).`,
      'Abstract every lease once, confirm the unclear terms, and get alerts before reviews, renewals and rent dates. Answer tenant questions with the clause in hand.',
      'No missed reviews or escalations, fewer arguments over what the lease says, and a clear view of income by building.',
      heroCard(), `<a class="arrow-link" href="/contact/?plan=portfolio">Pilot it on your portfolio</a>`)}
    ${seg(c, 'occupiers', 'briefcase', 'Corporate real estate &amp; finance teams',
      'Companies renting offices, branches, shops or warehouses at several sites, where leases are managed by facilities, finance or legal.',
      `Break and renewal windows close unnoticed, and dollar-priced rent swings with the exchange rate: tenants of dollar-priced prime offices have faced rises of ${esc(dollar.figure)} in naira terms (<a class="text-link" href="${dollar.url}" rel="noopener" target="_blank">${esc(dollar.source)}</a>).`,
      'See every lease, deadline and payment in one place, assign each deadline to an owner, and model rent costs at different exchange rates.',
      'Options used on purpose rather than lost by default, and a budget that reflects the real currency exposure.',
      deadlineVisual(), `<a class="arrow-link" href="/contact/?plan=portfolio">Talk to us about your sites</a>`)}
    ${seg(c, 'accountants', 'calc', 'Lease accountants',
      'Accountants and finance teams who report on leases and need complete, accurate lease data.',
      'Lease terms are re-keyed from PDFs into spreadsheets, and errors in dates, escalations or currency are found late, if at all.',
      'Use confirmed, sourced lease data as the starting point for their own schedules and calculations, with each figure traceable to its clause.',
      'Less re-keying, fewer errors, and an audit trail from every number back to the lease.',
      portfolioVisual(), `<a class="arrow-link" href="/contact/?plan=portfolio">Talk to us about lease data</a>`, badge('roadmap', 'Accounting exports: roadmap'))}
    ${seg(c, 'law-firms', 'scale', 'Real estate law firms',
      'Lawyers who review, negotiate and advise on commercial leases for landlords and tenants.',
      `Reviewing a portfolio means reading every lease for the same handful of terms, while the rules shift: Lagos's new tenancy bill is awaiting the governor's assent (<a class="text-link" href="${URLS.vanguard}" rel="noopener" target="_blank">Vanguard, Dec 2026</a>).`,
      'Get a sourced abstract and risk flags for each lease before the detailed review, and ask questions across the documents with the clause quoted.',
      'Review time spent on judgement, not on finding clauses. The legal advice stays with the lawyer.',
      qaVisual(), `<a class="arrow-link" href="/contact/?plan=review">Ask about lease reviews</a>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0">The figures on this page describe the Lagos commercial property market, not results from ${esc(c.name)}, which has no customers yet. The visuals use a fictional landlord, fictional tenants and sample leases.</p></div>
  </div>
</section>

${ctaBand()}
`
});
