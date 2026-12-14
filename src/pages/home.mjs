import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, abstractVisual, deadlineVisual, qaVisual, riskVisual, portfolioVisual } from '../lib.mjs';
import { STATS, SOURCE_NOTE, BILL, URLS } from './shared.mjs';

export default (c) => ({
  path: '/',
  title: `${c.name}: every lease term, found before it costs you`,
  description: `${c.name} is building software that reads commercial leases, pulls out rent, escalations, currency clauses, renewal and break dates with a link to each clause, and alerts your team before deadlines pass. Built for Nigerian leases. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot partners wanted</span>
      <h1>Every lease term, <em>found before it costs you.</em></h1>
      <p class="lede">${c.name} reads commercial leases, scanned or digital, and turns them into checked, searchable data: rent, escalations, dollar-to-naira clauses, advance-rent periods, renewal options, break clauses and notice periods, each linked to the clause it came from. It warns your team before a deadline closes and flags terms that differ from the rest of your portfolio.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${c.name} has no customers yet. The card shows the demo: a fictional landlord, fictional tenants and sample leases.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('building')}Landlords &amp; property managers</li>
      <li>${icon('briefcase')}Corporate real estate &amp; finance</li>
      <li>${icon('calc')}Lease accountants</li>
      <li>${icon('scale')}Real estate law firms</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Every term sourced</b><p>Each value links to its clause and page, so anyone can check it. ${badge('dev')}</p></div>
      <div class="hl"><b>Deadlines that warn you</b><p>Renewal, break, review and rent dates, with alerts at 90, 60 and 30 days. ${badge('dev')}</p></div>
      <div class="hl"><b>Built for Nigerian leases</b><p>Dollar rent paid in naira, advance rent and service charges. ${badge('dev')}</p></div>
      <div class="hl"><b>A person confirms</b><p>Unclear scans and missing terms go to a reviewer, not straight to a report. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The problem</span><h2>The terms that cost money are <em>buried in PDFs.</em></h2>
      <p class="lede">A Lagos office lease can set rent in dollars, convert it at a rate chosen in a single clause, take two or three years' rent in advance and give a renewal window that closes months before anyone looks at the file. When those terms live in scanned PDFs and handwritten amendments, a missed notice date or a wrong conversion can cost more than years of good administration.</p></div>
    <div class="facts-grid">
      ${STATS.map((s) => `<article class="fact reveal"><b>${s.figure}</b><p>${esc(s.text)}</p><span class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a></span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
    <div class="grid g-2 mt-3">
      <div><h3>The rules are changing</h3><p class="muted">${esc(BILL.status)} (<a class="text-link" href="${URLS.vanguard}" rel="noopener" target="_blank">${esc(BILL.statusSource)}</a>). ${esc(BILL.draft)} (<a class="text-link" href="${URLS.templars}" rel="noopener" target="_blank">${esc(BILL.draftSource)}</a>). ${esc(BILL.caveat)}</p></div>
      <div><h3>The tools weren't built for this</h3><p class="muted">Established lease software is built mostly around US and European leases and their accounting rules. Nigerian portfolios need dollar-indexed rent with naira conversion, advance-rent periods, service-charge terms and the new Lagos rules tracked as first-class fields, at a price local landlords and occupiers will pay.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From a drawer of leases to a register you can trust.</h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Key dates sit in a spreadsheet someone typed up once, if at all.</span></li>
        <li>${icon('x')}<span>Renewal and break windows are noticed after they close.</span></li>
        <li>${icon('x')}<span>The conversion rate for dollar rent is argued over each year.</span></li>
        <li>${icon('x')}<span>Handwritten amendments are missed when terms are copied.</span></li>
        <li>${icon('x')}<span>Nobody can say quickly how much rent is due in the next 12 months.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Every term is extracted with a link to its clause and page.</span></li>
        <li>${icon('check')}<span>Deadlines are calculated from the notice clause, with alerts.</span></li>
        <li>${icon('check')}<span>The currency clause is a field, not a memory.</span></li>
        <li>${icon('check')}<span>Unclear scans and amendments go to a person to confirm.</span></li>
        <li>${icon('check')}<span>Rent due and dollar exposure across the portfolio, at any rate.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five parts, one lease register.</h2><p class="lede">All five are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#lease-abstraction"><div class="ico">${icon('doc')}</div><h3>Lease abstraction</h3><p class="muted">Extracts rent, escalations, currency, advance rent, renewal options, break clauses, notice periods and service charges from scanned or digital leases.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#deadline-alerts"><div class="ico c">${icon('bell')}</div><h3>Deadline alerts</h3><p class="muted">Works out each notice date from the clause and warns the person responsible before the window closes.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#clause-qa"><div class="ico">${icon('chat')}</div><h3>Clause Q&amp;A</h3><p class="muted">Answers plain-language questions about a lease with the clause quoted, and says so when the lease doesn't answer.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#risk-flagging"><div class="ico c">${icon('flag')}</div><h3>Risk flagging</h3><p class="muted">Highlights terms that differ from your portfolio's usual terms: steep escalations, unusual conversion rates, uncapped charges.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#portfolio-dashboard"><div class="ico">${icon('chart')}</div><h3>Portfolio dashboard</h3><p class="muted">Upcoming obligations, rent due and dollar exposure across every lease, at the exchange rate you choose.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it on sample data</h3><p class="muted">Review five sample leases, confirm a handwritten amendment, ask questions and see the deadlines.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>Five steps from a PDF <em>to a deadline you won't miss.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Upload</h3><p>Add leases, amendments and side letters: scans, photos or PDFs.</p></li>
      <li><h3>Extract</h3><p>Each key term is pulled out with the clause and page it came from.</p></li>
      <li><h3>Review</h3><p>A person confirms unclear or missing terms before they are used.</p></li>
      <li><h3>Track</h3><p>Notice dates, reviews and rent payments become alerts for named people.</p></li>
      <li><h3>Ask &amp; report</h3><p>Ask questions of any lease and see the whole portfolio at a glance.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Lease abstraction</span>
      <h2>Every term, <em>with its clause beside it.</em></h2>
      <p class="lede">An abstract is only useful if you can check it. ${esc(c.name)} shows each extracted term next to the clause and page it came from, so a property manager, accountant or lawyer can confirm it in seconds instead of re-reading the lease.</p>
      <a class="arrow-link" href="/demo/">Review a lease in the demo</a>
    </div>
    <div class="reveal">${abstractVisual('L2')}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${deadlineVisual()}</div>
    <div>
      <span class="label">Deadline alerts</span>
      <h2>Know the date <em>before the window closes.</em></h2>
      <p class="lede">"Not less than six months before expiry" is a date, and ${esc(c.name)} works it out. Renewal and break notices, rent reviews and advance-rent payments become a single list, with alerts to the person responsible at 90, 60 and 30 days.</p>
      <a class="arrow-link" href="/product/#deadline-alerts">How deadline alerts will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Who it's for</span>
      <h2>For everyone who has to answer for a lease.</h2>
      <ul class="list-check mt-2">
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#landlords">Landlords and property managers</a> with office, retail and warehouse leases.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#occupiers">Corporate real estate and finance teams</a> renting several sites.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#accountants">Lease accountants</a> who need clean, sourced data on rent and terms.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#law-firms">Real estate law firms</a> reviewing leases for clients.</span></li>
      </ul>
    </div>
    <div class="reveal">${qaVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How commercial leases are tracked today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of tracking commercial leases</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Spreadsheets and PDF folders</th><th scope="col">General document AI tools</th><th scope="col">Global lease-management platforms</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Each term linked to its source clause</th><td>${no()}</td><td>${part('Varies by tool')}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Notice deadlines worked out from the clause, with alerts</th><td>${part('Typed by hand')}</td><td>${no()}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Dollar rent, naira conversion clause and advance rent as standard fields</th><td>${part('If someone adds a column')}</td><td>${no()}</td><td>${part('Often custom fields')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Lagos tenancy rules tracked as they change</th><td>${no()}</td><td>${no()}</td><td>${no('Not their focus')}</td><td class="col-us">${yes('Planned')}</td></tr>
          <tr><th scope="row">A person confirms unclear scans before use</th><td>${yes('Everything is manual')}</td><td>${part('Varies by tool')}</td><td>${part('Often a paid service')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Priced for portfolios of a few to a few hundred leases</th><td>${yes('Free, but manual')}</td><td>${yes()}</td><td>${part('Usually enterprise pricing')}</td><td class="col-us">${part('Prices not set')}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies; individual products differ. ${esc(c.name)}'s column describes the product being built.</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI reads and finds. <em>A person confirms.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads scanned and digital leases, including tables and schedules.</li><li>Pulls out each key term with the clause and page it came from.</li><li>Answers questions about a lease, quoting the clause it relied on.</li><li>Compares terms with the rest of your portfolio and flags the outliers.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Give legal advice: ${esc(c.name)} reports what a lease says, and a lawyer interprets it.</li><li>Guess a missing term: if the lease doesn't say, the answer says so.</li><li>Use an unclear term unconfirmed: low-confidence extractions wait for a person.</li><li>Change the lease: the original document is kept as uploaded.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${riskVisual()}<p class="mock-caption">Sample data: fictional leases and a sample baseline.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Security &amp; confidentiality</span><h2>Leases hold your most sensitive commercial terms.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Private by default</h3><p class="muted">Each organisation's leases are kept separate, encrypted, and visible only to the people it invites.</p></div>
      <div class="card reveal"><div class="ico c">${icon('user')}</div><h3>A person signs off</h3><p class="muted">Terms that matter are confirmed by a reviewer, and the record shows who confirmed what and when.</p></div>
      <div class="card reveal"><div class="ico">${icon('ban')}</div><h3>Not used to train models</h3><p class="muted">Your leases are not used to train AI models, ours or anyone else's.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and confidentiality</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${portfolioVisual()}</div>
    <div>
      <span class="label">Pricing</span>
      <h2>Priced per lease, <em>not per seat.</em></h2>
      <p class="lede">${esc(c.name)} plans to charge a subscription per lease under management, plus a one-off fee to abstract an existing portfolio, with a per-review option for law firms. Prices aren't set yet and will be tested in pilots.</p>
      <a class="arrow-link" href="/pricing/">See the pricing model</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>Lagos, ${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Product in development</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
