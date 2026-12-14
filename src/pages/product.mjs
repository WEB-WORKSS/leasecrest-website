import { icon, esc, badge, ctaBand, abstractVisual, deadlineVisual, qaVisual, riskVisual, portfolioVisual } from '../lib.mjs';

const F = (id, n, title, stage, what, benefit, where, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>In the flow:</b> ${where}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: lease abstraction, deadline alerts, clause Q&A, risk flags and portfolio view',
  crumb: 'Product',
  description: `The ${c.name} product in detail: lease abstraction with source clauses, deadline alerts, clause Q&A, risk flagging against your portfolio and a portfolio dashboard with dollar exposure. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Your leases, <em>as data you can check.</em></h1>
    <p class="lede">${c.name} is web software for the people who manage, occupy, account for and review commercial leases. All five parts below are in development and have not been used on a real portfolio yet. The visuals on this page come from the in-browser demo, on a fictional landlord with fictional tenants and sample leases.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${F('lease-abstraction', 1, 'Lease abstraction', 'dev',
      `<p>Upload a lease as a PDF, scan or photo, with its amendments and side letters. ${c.name} pulls out the terms that drive money and dates: parties and premises, term, rent, escalations, the currency and conversion clause, advance-rent period, renewal options, break clauses, notice periods and service charges.</p><p>Every value links to the clause and page it came from. Where a scan is unclear, a term is missing or a handwritten amendment changes a typed clause, the term is marked for a person to confirm before it is used.</p>`,
      'nobody has to re-read a 50-page lease to find one number, and anyone can check the number in seconds.',
      'once per lease when it is added, and again for each amendment.',
      abstractVisual('L2'))}
    ${F('deadline-alerts', 2, 'Deadline alerts', 'dev',
      `<p>${c.name} turns notice clauses into dates. "At least six months before expiry" on a lease ending on 30 June becomes a deadline of 30 December. Renewal and break notices, rent reviews, escalation dates and the next advance-rent payment all go into one list.</p><p>Each deadline has a named owner, and alerts go out at 90, 60 and 30 days. When notice is served, the date is recorded against the lease. Deadlines from terms still awaiting review are shown as unconfirmed.</p>`,
      'one missed renewal window on a dollar-priced lease can cost more than years of subscription.',
      'continuously, from the day a lease is confirmed.',
      deadlineVisual())}
    ${F('clause-qa', 3, 'Clause Q&amp;A', 'dev',
      `<p>Ask a lease a question in plain language: "Can the tenant leave early?", "Is the service charge capped?", "How much is due in January?" ${c.name} answers with the clause quoted and a link to the page.</p><p>If the lease doesn't answer the question, the answer says so rather than guessing. Answers describe what the lease says; they are not legal advice.</p>`,
      'quick answers for managers and finance teams, and a faster starting point for the lawyers who interpret them.',
      'whenever someone needs to know what a lease says.',
      qaVisual())}
    ${F('risk-flagging', 4, 'Risk flagging', 'dev',
      `<p>${c.name} compares each lease with your portfolio's usual terms and highlights the outliers: a steeper escalation, a conversion at the landlord's bank rate instead of the official rate, an uncapped service charge, an unusually long notice period.</p><p>Flags also point to terms worth checking against the Lagos tenancy reform, such as advance-rent periods and service-charge accounts. The baseline is set from your own leases and can be adjusted.</p>`,
      'unusual terms are spotted when a lease is signed or reviewed, not when they start to cost money.',
      'when a lease is added and whenever the baseline changes.',
      riskVisual())}
    ${F('portfolio-dashboard', 5, 'Portfolio dashboard', 'dev',
      `<p>See every lease at once: yearly rent by building, rent due in the next 12 months, upcoming deadlines and open flags. Dollar-priced rent is shown in naira at a rate you choose, so you can see how a change in the exchange rate moves your costs or income.</p><p>Exports for finance and accounting teams are planned. ${c.name} doesn't produce accounting entries yet.</p>`,
      'one view of obligations and currency exposure, instead of a spreadsheet rebuilt every quarter.',
      'whenever you need the big picture.',
      portfolioVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Lease abstraction</th><td>${badge('dev')}</td><td>Demo, on five sample leases; no document is read</td></tr>
          <tr><th scope="row">Deadline alerts</th><td>${badge('dev')}</td><td>Demo; alerts are simulated and nothing is sent</td></tr>
          <tr><th scope="row">Clause Q&amp;A</th><td>${badge('dev')}</td><td>Demo, with pre-set questions and answers</td></tr>
          <tr><th scope="row">Risk flagging</th><td>${badge('dev')}</td><td>Demo, against a sample baseline</td></tr>
          <tr><th scope="row">Portfolio dashboard</th><td>${badge('dev')}</td><td>Demo, at sample exchange rates</td></tr>
          <tr><th scope="row">Updates for the final Lagos tenancy law</th><td>${badge('roadmap')}</td><td>Once the law is signed and published</td></tr>
          <tr><th scope="row">Exports and schedules for lease accounting</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Connections to accounting and property-management systems</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Other West African markets</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
