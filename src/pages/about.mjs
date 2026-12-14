import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, BILL, URLS } from './shared.mjs';

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian proptech startup building lease administration software that turns commercial leases into checked, searchable data with deadline alerts.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>A lease is a promise <em>with a date on it.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian proptech company building software that reads commercial leases, keeps every term linked to its clause, and makes sure nobody misses a date that matters.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Prime office rents in Lagos are mostly set in dollars, and tenants in dollar-priced buildings have faced rises of around ${STATS[0].figure.replace('~', '')} in naira terms (<a class="text-link" href="${STATS[0].url}" rel="noopener" target="_blank">${esc(STATS[0].source)}</a>). Grade A+ offices now rent for US$600 to US$800 per square metre a year, and institutional tenants are typically asked for two years' rent or more upfront (<a class="text-link" href="${STATS[1].url}" rel="noopener" target="_blank">${esc(STATS[1].source)}</a>). Property managers reported a ${STATS[2].figure} rise in rent-related disputes in 2025 (<a class="text-link" href="${STATS[2].url}" rel="noopener" target="_blank">${esc(STATS[2].source)}</a>).</p>
      <p>The rules are changing too. ${esc(BILL.status)} (<a class="text-link" href="${URLS.vanguard}" rel="noopener" target="_blank">${esc(BILL.statusSource)}</a>)</p>
      <p class="mb-0">With that much money riding on a few clauses, the terms can't live in a drawer of PDFs. Lease software exists, but it is built mostly around US and European leases and accounting rules, and priced for large enterprises. ${c.name} is built for Nigerian leases first: dollar rent paid in naira, advance rent, service charges and Lagos's rules, at a price local landlords and occupiers can justify.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Make every commercial lease in Africa as easy to check as a bank statement, so nobody pays for a term they didn't know about.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>Lagos, ${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Product in development</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot partners teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>Lease abstraction, deadline alerts, clause Q&amp;A, risk flagging and the portfolio dashboard, the architecture on AWS, and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Measure extraction accuracy on real Lagos leases, including scans and amendments; complete a data-protection review; update checks for the final tenancy law.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Exports for lease accounting, connections to accounting and property-management systems, and leases from other West African markets.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('link')}</div><h3>Show the source</h3><p>Every term and every answer points to its clause and page, so anyone can check our work.</p></div>
      <div class="card reveal"><div class="ico">${icon('ban')}</div><h3>Never guess</h3><p>If a lease doesn't say, we say so. A blank is safer than a confident wrong answer.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>People confirm</h3><p>Unclear terms go to a person, and legal questions go to a lawyer. We make both faster, not unnecessary.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for Lagos landlords, property managers, corporate occupiers and law firms to pilot with.')}
`
});
