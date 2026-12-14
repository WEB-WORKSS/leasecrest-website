import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample leases',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: review five abstracted commercial leases with their source clauses, confirm a handwritten amendment, set deadline alerts, ask questions of a lease and see rent exposure at different exchange rates.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Review a lease portfolio. <em>On sample leases.</em></h1>
    <p class="lede">Review five abstracted leases for a fictional Lagos landlord, check each term against its clause, confirm a handwritten amendment, set alerts on the deadlines that follow, ask the leases questions and see how the exchange rate moves the rent.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The landlord, buildings, tenants, leases, clause text, portfolio baseline and exchange rates are fictional. No document is read and no AI runs: the extracted terms, answers and flags are pre-set. Alerts and served notices are simulated and nothing is sent. Nothing here is legal advice. ${c.name} itself is in development. Your actions are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on your own leases?</h2><p>We're looking for Lagos landlords, occupiers and law firms for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-seal" href="/contact/?plan=portfolio">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=review">Ask about lease reviews</a></div>
    </div>
  </div>
</section>
`
});
