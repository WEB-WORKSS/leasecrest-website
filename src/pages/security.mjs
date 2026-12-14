import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, confidentiality and data',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep leases confidential and unaltered, keep a person in charge of every term that matters, never present lease data as legal advice and protect personal data, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; confidentiality</span>
    <h1>Your leases <em>stay yours.</em></h1>
    <p class="lede">Leases hold rents, incentives and terms that tenants and landlords rarely want anyone else to see. These are the rules ${esc(c.name)} is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Private by default</h3><p>Each organisation's leases and lease data are kept separate and encrypted, and are visible only to the people it invites. ${esc(c.name)} staff access them only to support you, when you ask.</p></div>
      <div class="card"><div class="ico c">${icon('ban')}</div><h3>Not used to train models</h3><p>Your leases and questions are not used to train AI models, ours or anyone else's.</p></div>
      <div class="card"><div class="ico">${icon('doc')}</div><h3>Originals are never changed</h3><p>Leases, amendments and side letters are kept exactly as uploaded, with version history. Extracted data always points back to the original.</p></div>
      <div class="card"><div class="ico c">${icon('user')}</div><h3>A person confirms what matters</h3><p>Uncertain terms wait for a reviewer, and deadlines become live alerts only after the terms behind them are confirmed. The record shows who confirmed what and when.</p></div>
      <div class="card"><div class="ico">${icon('scale')}</div><h3>Lease data, not legal advice</h3><p>${esc(c.name)} reports what a lease says and where. It doesn't interpret the law or advise on what to do; that stays with your lawyer.</p></div>
      <div class="card"><div class="ico c">${icon('users')}</div><h3>Roles, not one shared login</h3><p>Viewers read, reviewers confirm terms, administrators manage users. Each person signs in as themselves, so every change has a name on it.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to digitise scanned leases and Amazon Bedrock to extract clauses and answer questions. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read text and tables from leases, including scans.</li><li>Find each key term and say which clause and page it came from.</li><li>Answer questions about a lease, quoting the clause it relied on.</li><li>Compare a lease's terms with your portfolio baseline.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Fill in a term the lease doesn't contain.</li><li>Calculate deadlines or amounts: those are fixed calculations.</li><li>Give legal advice or say whether a clause is enforceable.</li><li>Edit a lease or a confirmed term.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Leases, amendments and side letters</th><td>Extracting terms and answering questions</td><td>Encrypted, private to your organisation, kept as uploaded with version history</td></tr>
          <tr><th scope="row">Extracted lease data</th><td>Deadlines, flags and the portfolio view</td><td>Each value linked to its source clause; reviewer decisions recorded</td></tr>
          <tr><th scope="row">Personal data inside leases</th><td>Leases name people, signatories and guarantors</td><td>Processed only to provide the service; reviewed under the Nigeria Data Protection Act 2023 before any pilot</td></tr>
          <tr><th scope="row">User names and emails</th><td>Sign-in, roles and deadline alerts</td><td>Used only to run the service</td></tr>
          <tr><th scope="row">Questions asked of a lease</th><td>Answering them</td><td>Kept with the lease for your team's reference; not used to train models</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not read a real lease; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Extraction accuracy.</b> Accuracy on Nigerian leases, including scans and handwritten amendments, hasn't been measured. Pilots will measure it, and a person confirms uncertain terms until then.</span></li>
      <li>${icon('clock')}<span><b>Personal data obligations.</b> What the Nigeria Data Protection Act 2023 requires for leases, user details and alerts still has to be reviewed with legal advice.</span></li>
      <li>${icon('clock')}<span><b>The Lagos tenancy law.</b> The new bill isn't signed yet. Any check based on it will follow the final published law.</span></li>
      <li>${icon('clock')}<span><b>Data location.</b> The AWS Region where lease data will be stored isn't chosen yet.</span></li>
      <li>${icon('clock')}<span><b>Certifications.</b> ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about security?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
