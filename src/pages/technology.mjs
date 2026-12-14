import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose, from the concept plan?]
const SERVICES = [
  ['Amazon Textract', 'Digitises scanned and photographed leases, including tables, schedules and rent reviews laid out as tables.', true],
  ['Amazon Bedrock', 'Extracts clauses and key terms with their source location, writes plain-language summaries and answers questions with the clause quoted.', true],
  ['AWS Lambda', 'Runs the processing pipeline for each upload, and the fixed calculations for notice deadlines, escalations and rent due.', true],
  ['Amazon S3', 'Stores leases, amendments and side letters as uploaded, with version history, so originals are never overwritten.', true],
  ['Amazon DynamoDB', 'Holds structured lease data, review decisions, deadlines, alert settings and the portfolio baseline.', true],
  ['Amazon API Gateway', 'Serves the web app, and later connects accounting and property-management systems.', true],
  ['Amazon Cognito', 'Sign-in for each organisation\'s users, with separate roles for viewers, reviewers and administrators.', false],
  ['AWS KMS', 'Manages the keys that encrypt stored leases and lease data.', false],
  ['Amazon EventBridge Scheduler', 'Schedules deadline alerts at 90, 60 and 30 days before each confirmed date.', false],
  ['Amazon SES', 'Sends deadline alerts and review requests by email.', false],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alerts for the pipeline, and a record of administrative actions.', false]
];

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Textract to digitise scanned leases, Amazon Bedrock for clause extraction and Q&A, Lambda for the processing pipeline, S3 and DynamoDB for storage, and API Gateway for the app and integrations. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for reading leases.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no document is read, no AI runs, nothing is uploaded and no alert is sent.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a lease would flow.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 470" role="img" aria-labelledby="arch-t arch-d" font-family="Instrument Sans, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Property managers, finance teams and lawyers use the web app, and later accounting and property-management systems connect, through Amazon API Gateway, with sign-in through Amazon Cognito. Each upload triggers AWS Lambda, which uses Amazon Textract to digitise scans and Amazon Bedrock to extract clauses, summarise and answer questions. Leases are stored in Amazon S3 with version history, encrypted with AWS KMS, and structured lease data, decisions and deadlines are kept in Amazon DynamoDB. Amazon EventBridge Scheduler triggers deadline alerts, sent by Amazon SES. CloudWatch and CloudTrail provide monitoring and audit.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5c6a64"/></marker></defs>
        <g fill="#fff" stroke="#b3bfb6" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="80" rx="10"/><rect x="20" y="180" width="160" height="66" rx="10" stroke-dasharray="5 4"/><rect x="20" y="300" width="160" height="66" rx="10"/>
          <rect x="220" y="140" width="170" height="66" rx="10"/>
          <rect x="425" y="136" width="170" height="70" rx="10"/>
          <rect x="640" y="20" width="320" height="62" rx="10"/><rect x="640" y="100" width="320" height="62" rx="10"/><rect x="640" y="180" width="320" height="62" rx="10"/><rect x="640" y="260" width="320" height="62" rx="10"/>
          <rect x="220" y="340" width="375" height="62" rx="10"/><rect x="640" y="340" width="320" height="62" rx="10"/>
        </g>
        <g font-size="14" font-weight="700" fill="#15201d">
          <text x="100" y="72" text-anchor="middle">Web app</text><text x="100" y="210" text-anchor="middle">Integrations</text><text x="100" y="330" text-anchor="middle">Alert recipients</text>
          <text x="305" y="170" text-anchor="middle">API Gateway</text>
          <text x="510" y="168" text-anchor="middle">AWS Lambda</text>
          <text x="800" y="48" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="128" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="208" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="288" text-anchor="middle">Amazon DynamoDB</text>
          <text x="407" y="368" text-anchor="middle">EventBridge Scheduler + Amazon SES</text>
          <text x="800" y="368" text-anchor="middle">Cognito · CloudWatch · CloudTrail</text>
        </g>
        <g font-size="12" fill="#5c6a64">
          <text x="100" y="92" text-anchor="middle">managers, finance,</text><text x="100" y="108" text-anchor="middle">reviewers, lawyers</text>
          <text x="100" y="230" text-anchor="middle">accounting systems (later)</text><text x="100" y="350" text-anchor="middle">deadline owners</text>
          <text x="305" y="190" text-anchor="middle">app and integration access</text>
          <text x="510" y="188" text-anchor="middle">extract · calculate · alert</text>
          <text x="800" y="68" text-anchor="middle">text and tables from scanned leases</text><text x="800" y="148" text-anchor="middle">clauses, summaries, answers with sources</text>
          <text x="800" y="228" text-anchor="middle">leases as uploaded, versioned, encrypted</text><text x="800" y="308" text-anchor="middle">lease data, reviews, deadlines, baseline</text>
          <text x="407" y="388" text-anchor="middle">alerts at 90, 60 and 30 days, by email</text>
          <text x="800" y="388" text-anchor="middle">sign-in and roles, monitoring, audit</text>
        </g>
        <g stroke="#5c6a64" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 80 C200 80 200 160 218 162"/>
          <path d="M180 213 C200 213 200 186 218 184" stroke-dasharray="5 4"/>
          <path d="M390 172 C405 172 405 171 423 171"/>
          <path d="M595 158 C618 158 618 51 638 51"/><path d="M595 165 C620 165 620 131 638 131"/><path d="M595 178 C620 178 620 211 638 211"/><path d="M595 190 C618 190 618 291 638 291"/>
          <path d="M510 206 L510 338"/>
          <path d="M220 371 C200 371 200 333 182 333"/>
        </g>
        <g fill="#0e5a48" font-size="11" font-weight="700"><text x="20" y="450">All services: Proposed · Dashed: future connection · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Extract with AI, calculate with rules</h3><p>Textract and Bedrock read the lease. Deadlines, escalations and rent due are fixed calculations in Lambda, so the same terms always give the same dates and amounts.</p></div>
      <div class="card reveal"><div class="ico">${icon('link')}</div><h3>Every answer has a source</h3><p>Each extracted term and each answer carries the clause and page it came from. An answer without a source is reported as "not found", never filled in.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>A person confirms</h3><p>Low-confidence terms wait for a reviewer, and deadlines only become live alerts once the terms behind them are confirmed.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Accuracy on Nigerian documents</h3><p class="muted mb-0">Many leases are scanned, some with handwritten amendments. We haven't measured extraction accuracy on them yet; the pilots will, and a person confirms every uncertain term in the meantime.</p></div>
      <div class="card"><h3>The final Lagos tenancy law</h3><p class="muted mb-0">The new tenancy bill has passed the Assembly but isn't signed. Checks that depend on it will be written against the final published text, not the draft.</p></div>
      <div class="card"><h3>Data protection</h3><p class="muted mb-0">Leases contain personal and commercial data. We will complete a review under the Nigeria Data Protection Act 2023 before any pilot uses real leases.</p></div>
      <div class="card"><h3>Where the data lives</h3><p class="muted mb-0">The AWS Region for storage and processing isn't chosen yet. Some clients may have requirements on where their lease data is kept; pilots will tell us.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for landlords, occupiers and law firms in Lagos willing to test extraction on real leases, so we can measure accuracy honestly.')}
`
});
