import { icon, esc, ctaBand, abstractVisual, reviewVisual, deadlineVisual, qaVisual, riskVisual, portfolioVisual } from '../lib.mjs';
import { BILL, URLS } from './shared.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from a lease PDF to deadline alerts',
  crumb: 'How it works',
  description: `How ${c.name} works, step by step: upload leases, extract each term with its source clause, have a person confirm unclear terms, track deadlines with alerts, ask questions of any lease and see the whole portfolio.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Six steps from a PDF <em>to a deadline you won't miss.</em></h1>
    <p class="lede">This is how a lease runs through ${esc(c.name)}, from upload to alerts. Everything shown is in development; the visuals come from the demo, on a fictional landlord with fictional tenants and sample leases.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Upload leases', 'Add each lease with its amendments, side letters and schedules.', ['Digital PDFs, scans or phone photos.', 'Documents are grouped by property and tenant.', 'The originals are stored as uploaded and never edited.'], abstractVisual('L1'))}
    ${step(2, 'Extract the terms', 'The key terms are pulled out, each with the clause and page it came from.', ['Rent, escalations, currency and conversion rate, advance-rent period.', 'Renewal options, break clauses, notice periods, service charges.', 'A confidence level for every term.'], abstractVisual('L4'))}
    ${step(3, 'A person confirms', 'Anything uncertain goes to a reviewer before it is used.', ['Unclear scans and handwritten amendments.', 'Terms the lease doesn\'t seem to contain.', 'The reviewer\'s choice and the time are recorded.'], reviewVisual())}
    ${step(4, 'Track deadlines', 'Confirmed notice clauses become dates, with owners and alerts.', ['Renewal and break notice deadlines, rent reviews, escalations, advance-rent payments.', 'Alerts at 90, 60 and 30 days to the person responsible.', 'Served notices are recorded against the lease.'], deadlineVisual())}
    ${step(5, 'Ask and compare', 'Ask questions of any lease, and see where it differs from the rest.', ['Answers quote the clause they rely on.', 'If the lease doesn\'t say, the answer says so.', 'Terms outside your portfolio baseline are flagged.'], qaVisual())}
    ${step(6, 'See the portfolio', 'Rent, obligations and currency exposure across every lease.', ['Yearly rent by building and rent due in the next 12 months.', 'Dollar-priced rent shown in naira at the rate you choose.', 'Open flags and upcoming deadlines in one place.'], portfolioVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">Built for Nigerian leases</span>
      <h2>Designed for dollar rents, advance payments and scanned amendments.</h2>
      <p class="lede">Commercial leases in Lagos look different from the US and European leases most lease software is built around. ${esc(c.name)} treats their particular terms as standard fields.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>Dollar rent, naira payment.</b> The currency, the conversion basis (an official rate, a bank's rate or a fixed rate) and the date it applies are extracted as separate fields.</span></li>
      <li>${icon('check')}<span><b>Advance rent.</b> How many years are paid upfront, when the next payment falls and how much it will be after escalations.</span></li>
      <li>${icon('check')}<span><b>Service charges.</b> The basis, any cap and how often accounts must be given.</span></li>
      <li>${icon('check')}<span><b>Scans and handwriting.</b> Unclear text is always shown to a person to confirm, because extraction accuracy on Nigerian documents has to be proven in pilots.</span></li>
      <li>${icon('check')}<span><b>Changing rules.</b> ${esc(BILL.status)} (<a class="text-link" href="${URLS.vanguard}" rel="noopener" target="_blank">${esc(BILL.statusSource)}</a>). ${esc(c.name)} will update its checks once the final law is published.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${riskVisual()}</div>
    <div>
      <span class="label">What it isn't</span>
      <h2>Lease data, <em>not legal advice.</em></h2>
      <p class="lede">${esc(c.name)} reports what a lease says and where it says it. It doesn't tell you what a clause means in law, whether it can be enforced, or what to do about it. Those questions belong with your lawyer, who can use ${esc(c.name)}'s abstract and clause links as a starting point.</p>
      <div class="notice neutral mt-2">${icon('info')}<p class="mb-0">Flags compare a lease with your other leases, and point to terms worth checking against the law. They are prompts for a person, not conclusions.</p></div>
    </div>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo lets you review five sample leases, confirm a handwritten amendment, set deadline alerts, ask questions and see the portfolio at different exchange rates.')}
`
});
