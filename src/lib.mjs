// Shared layout, icons and product visuals for the Leasecrest site build.
import { AS_AT, PORTFOLIO, BUILDINGS, LEASES, RATES, BASELINE, SAMPLE_STATE, SEV, leaseById, buildingOf, termValue, allDeadlines, urgency, portfolio, fmtDate, fmtMoney, fmtBig, days } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h4"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2s1 1.7 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-3-1.5M12 6.5v11"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5M2 18l10 5 10-5" opacity=".9"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a lease page with a brass seal ---------------- */
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="8" fill="#0f2b27"/><path d="M9 6.5h10l4.5 4.5v14.5H9z" fill="#f3f4ef"/><path d="M19 6.5V11h4.5" fill="none" stroke="#b3bfb6" stroke-width="1"/><path d="M12 14h8M12 17.5h8M12 21h4.5" stroke="#0e5a48" stroke-width="1.6" stroke-linecap="round"/><circle cx="22.5" cy="23.5" r="5" fill="#c4932f"/><path d="M20.3 23.6l1.5 1.5 2.9-3.1" fill="none" stroke="#0f2b27" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
const wordmark = '<span class="wordmark">Lease<b>crest</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;
export const sev = (k) => `<span class="verdict ${SEV[k][0]}">${icon(k === 'high' ? 'alert' : k === 'unusual' ? 'flag' : 'search')}${SEV[k][1]}</span>`;
export const dueChip = (u) => `<span class="due ${u}">${{ urgent: 'Under 45 days', soon: 'Within 6 months', later: 'Later', past: 'Passed', pending: 'Needs review' }[u]}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
      ${c.companyLinkedin ? `<a class="arrow-link" href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Every lease term, found before it costs you. ${esc(c.name)} turns commercial leases into checked, searchable data with deadline alerts, starting in Lagos, ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a></p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#lease-abstraction">Lease abstraction</a></li><li><a href="/product/#deadline-alerts">Deadline alerts</a></li><li><a href="/product/#clause-qa">Clause Q&amp;A</a></li><li><a href="/product/#risk-flagging">Risk flagging</a></li><li><a href="/product/#portfolio-dashboard">Portfolio dashboard</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#landlords">Landlords &amp; property managers</a></li><li><a href="/solutions/#occupiers">Corporate real estate &amp; finance</a></li><li><a href="/solutions/#accountants">Lease accountants</a></li><li><a href="/solutions/#law-firms">Real estate law firms</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and has no customers yet. It does not give legal advice: extracted terms are checked by a person before anyone relies on them. The demo runs on a fictional landlord, fictional tenants and sample leases.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Every lease term, found before it costs you.',
    description: 'Leasecrest is building lease administration software that reads commercial leases, extracts rent, escalations, currency clauses, renewal options, break clauses and notice periods with a link to the source clause, alerts teams before deadlines, flags unusual terms and shows rent exposure across a portfolio, starting with Nigerian leases.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f2b27">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Instrument+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Pilot it on your own leases', text = 'We are looking for Lagos landlords, property managers and corporate occupiers with a handful of commercial leases, and for law firms that review them, to test lease abstraction and deadline alerts on real documents.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-seal" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const mock = (title, label, body) => `<div class="mock" role="img" aria-label="${esc(label)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const docIco = (t) => `<span class="doc-ico" aria-hidden="true">${t}</span>`;
const cl = (src) => `<span class="cl${/^Not in|^Searched/.test(src) ? ' none' : ''}">${esc(src)}</span>`;
const short = (d) => { const [, m, day] = d.split('-').map(Number); return `<b>${day}</b>${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${d.slice(2, 4)}`; };
const where = (l) => `${l.unit}, ${buildingOf(l).name}`;

export function deadlineItems(list) {
  return `<ul class="deadlines">${list.map((d) => { const l = leaseById(d.lease); const u = d.pending ? 'pending' : urgency(d.date); return `<li class="${u}${d.pending ? ' pending' : ''}"><span class="when">${short(d.date)}</span><span><b class="t">${esc(d.title)} · ${esc(l.tenant)}</b><span class="meta">${esc(d.detail)}</span></span>${dueChip(u)}</li>`; }).join('')}</ul>`;
}

export function heroCard() {
  const p = portfolio(SAMPLE_STATE);
  const next = allDeadlines(SAMPLE_STATE).filter((d) => d.date > AS_AT).slice(0, 4);
  return mock(`${PORTFOLIO.name} · ${LEASES.length} commercial leases`, `Sample portfolio: ${LEASES.length} leases, ${fmtBig(p.total)} a year at a sample rate, ${Math.round(p.usdShare * 100)}% priced in dollars, ${p.flags.length} terms flagged, and the next four deadlines.`,
    `<div class="counts"><div class="c-p"><b>${fmtBig(p.total)}</b><span>rent a year at a sample ₦${p.rate.toLocaleString('en-GB')}/$</span></div><div class="c-g"><b>${Math.round(p.usdShare * 100)}%</b><span>priced in dollars</span></div><div class="c-f"><b>${p.flags.length}</b><span>terms flagged</span></div></div>
    ${deadlineItems(next)}
    <p class="small muted" style="margin:10px 0 0">${icon('bell')} As at ${fmtDate(AS_AT)}. Every date links back to its clause.</p>`);
}

export function abstractVisual(id = 'L2') {
  const l = leaseById(id);
  const flagged = new Set(l.flags.map((f) => f.term));
  const rows = l.terms.filter((t) => ['rent', 'advance', 'esc', 'fx', 'renewal', 'brk', 'service'].includes(t.k));
  return mock(`Lease abstract · ${esc(l.file)}`, `Sample lease abstract for ${l.tenant}: each term with the clause it came from; ${l.flags.length} terms flagged.`,
    `<div class="lease-head"><div class="doc-row">${docIco('PDF')}<div><b>${esc(l.tenant)}</b><span class="reg">${esc(where(l))} · ${l.sqm.toLocaleString('en-GB')} m² · ${esc(l.kind)}</span></div></div>${l.flags.length ? sev(l.flags.some((f) => f.sev === 'high') ? 'high' : 'unusual') : ''}</div>
    <table class="terms"><thead><tr><th scope="col">Term</th><th scope="col">What the lease says</th></tr></thead><tbody>${rows.map((t) => `<tr class="${flagged.has(t.k) ? 'flagged' : ''}"><th scope="row">${esc(t.label)}</th><td>${esc(t.value)}<br>${cl(t.src)}</td></tr>`).join('')}</tbody></table>`);
}

export function reviewVisual() {
  const l = leaseById('L3'); const t = l.terms.find((x) => x.k === 'renewal');
  return mock(`Needs review · ${esc(l.file)}`, 'Sample review task: a scanned lease where a handwritten amendment appears to change the renewal notice period from 6 to 3 months; a person chooses which applies.',
    `<div class="lease-head"><div class="doc-row">${docIco('SCAN')}<div><b>${esc(l.tenant)}</b><span class="reg">${esc(where(l))} · ${esc(l.kind)}</span></div></div><span class="verdict v-flag">${icon('search')}Needs review</span></div>
    <p class="small" style="margin:10px 0">${esc(t.why)}</p>
    <div class="risk-row"><span><b>Typed clause</b></span><span class="due later">Notice by 28 Feb 27</span><em>${esc(t.value)}</em><span class="baseline">${esc(t.src)}</span></div>
    <div class="risk-row"><span><b>Handwritten amendment</b></span><span class="due later">Notice by 31 May 27</span><em>${esc(t.alt.value)}</em><span class="baseline">${esc(t.alt.src)}</span></div>
    <p class="small muted" style="margin:10px 0 0">${icon('user')} The deadline stays unconfirmed until a reviewer chooses, and the record shows who chose.</p>`);
}

export function deadlineVisual() {
  const list = allDeadlines(SAMPLE_STATE).filter((d) => d.date > AS_AT && days(AS_AT, d.date) <= 366 && d.type !== 'expiry');
  return mock('Deadlines in the next 12 months', `Sample deadline list: ${list.length} renewal, break, review and rent dates in the next 12 months, with the most urgent first.`,
    `${deadlineItems(list)}<p class="small muted" style="margin:10px 0 0">${icon('bell')} Alerts go to the person responsible at 90, 60 and 30 days.</p>`);
}

export function qaVisual() {
  const l = leaseById('L2'); const a = l.qa[1]; const b = leaseById('L1').qa[2];
  return mock(`Ask the lease · ${esc(l.tenant)}`, 'Sample clause questions: one answered with the source clause quoted; one the lease does not answer, which says so.',
    `<div class="qa"><div class="ask">${esc(a.q)}</div><div class="ans"><p>${esc(a.a)}</p><blockquote>${esc(a.quote)}</blockquote><span class="cl">${esc(a.src)}</span></div>
    <div class="ask">${esc(b.q)} <span style="opacity:.75;font-weight:500">(${esc(leaseById('L1').tenant)})</span></div><div class="ans"><p>${esc(b.a)}</p><span class="none">No clause to quote: the answer says so instead of guessing.</span></div></div>`);
}

export function riskVisual() {
  const L2 = leaseById('L2'), L4 = leaseById('L4');
  const rows = [...L2.flags.slice(0, 3).map((f) => ({ ...f, l: L2 })), ...L4.flags.map((f) => ({ ...f, l: L4 }))];
  const base = { esc: BASELINE.escalation, fx: BASELINE.fx, service: BASELINE.service, renewal: BASELINE.renewal, advance: BASELINE.advance };
  return mock('Terms compared with your portfolio', 'Sample risk flags: terms that differ from the portfolio baseline, each with the usual term shown beside it.',
    rows.map((f) => `<div class="risk-row"><span><b>${esc(f.l.tenant)}</b> · ${esc(f.l.terms.find((t) => t.k === f.term).label)}</span>${sev(f.sev)}<em>${esc(f.text)}</em><span class="baseline">Portfolio baseline: ${esc(base[f.term])}</span></div>`).join('') +
    `<p class="small muted" style="margin:10px 0 0">${icon('info')} The baseline here is a sample. In the product, it is set from your own leases.</p>`);
}

export function expoRows(p) {
  const max = Math.max(...p.byBuilding.map((b) => b.ngn));
  return p.byBuilding.map((b) => `<div class="expo-row"><span><b>${esc(b.name)}</b><span class="reg">${esc(b.area)} · ${b.leases} lease${b.leases > 1 ? 's' : ''}</span></span><span class="track" aria-hidden="true"><i class="usd" style="width:${((b.usdN / max) * 100).toFixed(1)}%"></i><i class="ngn" style="width:${((b.ngnN / max) * 100).toFixed(1)}%"></i></span><span class="num">${fmtBig(b.ngn)}</span></div>`).join('');
}

export function portfolioVisual() {
  const p = portfolio(SAMPLE_STATE);
  return mock(`Portfolio · ${PORTFOLIO.name}`, `Sample portfolio dashboard: yearly rent by building in naira at a sample rate, split into dollar-priced and naira-priced rent.`,
    `<dl class="kv"><dt>Dollar-priced rent a year</dt><dd class="num">${fmtMoney(p.usdRent, 'USD')}</dd><dt>Naira-priced rent a year</dt><dd class="num">${fmtMoney(p.ngnRent, 'NGN')}</dd><dt>Due in the next 12 months</dt><dd class="num">${fmtBig(p.dueNaira)}</dd></dl>
    <div class="expo mt-1">${expoRows(p)}</div>
    <div class="key"><span><i style="background:var(--crest)"></i>Dollar-priced</span><span><i style="background:var(--seal)"></i>Naira-priced</span></div>
    <div class="rates mt-1"><span class="small muted">Sample rate</span>${RATES.map((r) => `<span class="opt${r === p.rate ? ' on' : ''}">₦${r.toLocaleString('en-GB')}/$</span>`).join('')}</div>`);
}

export { AS_AT, PORTFOLIO, BUILDINGS, LEASES, BASELINE };
