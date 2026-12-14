import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: per lease, plus a one-off onboarding fee',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: a subscription per lease under management, a one-off fee to abstract an existing portfolio, and per-review pricing for law firms. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced per lease, <em>not per seat.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">First pilots</span>
        <h3>Per lease</h3>
        <p class="for">Landlords, property managers and corporate occupiers with several leases.</p>
        <p><b>A subscription for each lease under management</b>, with as many users as you need.</p>
        <ul>${li('Every key term extracted, with its source clause')}${li('Deadline alerts for renewals, breaks, reviews and rent')}${li('Clause Q&amp;A and risk flags')}${li('The portfolio dashboard, with dollar exposure')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=portfolio">Pilot it on your leases</a>
      </article>
      <article class="plan">
        <h3>Portfolio onboarding</h3>
        <p class="for">Anyone bringing an existing set of leases.</p>
        <p><b>A one-off fee</b> to abstract the leases you already have.</p>
        <ul>${li('Existing leases, amendments and side letters abstracted')}${li('Unclear terms listed for your team to confirm')}${li('A portfolio baseline set from your own leases')}</ul>
        <a class="btn btn-line" href="/contact/?plan=onboarding">Talk to us</a>
      </article>
      <article class="plan">
        <h3>Lease review</h3>
        <p class="for">Real estate law firms.</p>
        <p><b>A fee per review</b>, for abstracts and flags on a client's leases.</p>
        <ul>${li('A sourced abstract for each lease before detailed review')}${li('Risk flags against the client\'s other leases')}${li('Questions answered across the documents, clauses quoted')}</ul>
        <a class="btn btn-line" href="/contact/?plan=review">Ask about reviews</a>
      </article>
      <article class="plan">
        <h3>Integrations ${badge('roadmap')}</h3>
        <p class="for">Finance teams and lease accountants.</p>
        <p><b>Terms to be agreed</b> for exports and system connections.</p>
        <ul>${li('Lease data exported for accounting schedules')}${li('Connections to accounting and property-management systems')}${li('Planned after the first pilots')}</ul>
        <a class="btn btn-line" href="/contact/?plan=integration">Register interest</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Lease subscription</th><td>Landlords, property managers, corporate occupiers</td><td>Per lease under management</td><td>Not set</td></tr>
          <tr><th scope="row">Portfolio onboarding</th><td>The same customers, once</td><td>One-off, by number and length of leases</td><td>Not set</td></tr>
          <tr><th scope="row">Lease reviews</th><td>Real estate law firms</td><td>Per review</td><td>Not set</td></tr>
          <tr><th scope="row">Integrations</th><td>Finance teams</td><td>To be agreed</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>One missed date <em>can cost years of subscription.</em></h2>
    </div>
    <p class="lede">This is our assumption, which pilots will test: on a dollar-priced lease, a single missed renewal window, an unnoticed escalation or a conversion at the wrong rate can cost more than years of good lease administration. We expect our first customers to be Lagos landlords and occupiers with a handful to a few hundred commercial leases, and the law firms that review them.</p>
  </div>
</section>

${ctaBand()}
`
});
