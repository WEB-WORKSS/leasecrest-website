// Leasecrest in-browser demo. SAMPLE DATA ONLY. No document is read, no AI runs,
// no alert is sent, and there are no network calls.
import { AS_AT, PORTFOLIO, BUILDINGS, LEASES, RATES, BASELINE, EMPTY, SEV, leaseById, buildingOf, needsReview, unresolved, termValue, leaseState, allDeadlines, urgency, portfolio, fmtDate, fmtMoney, fmtBig, days, rentOn } from './model.js';

const KEY = 'leasecrest-demo-v1';
const REVIEWER = 'Lease manager (sample)';
const app = document.getElementById('demo-app');

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const P = {
  check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;
const sev = (k) => `<span class="verdict ${SEV[k][0]}">${icon(k === 'high' ? 'alert' : k === 'unusual' ? 'flag' : 'search')}${SEV[k][1]}</span>`;
const STATUS = { review: ['v-flag', 'Needs review', 'search'], ready: ['v-wait', 'Ready to approve', 'clock'], approved: ['v-pass', 'Approved', 'check'] };
const status = (k) => `<span class="verdict ${STATUS[k][0]}">${icon(STATUS[k][2])}${STATUS[k][1]}</span>`;
const DUE = { urgent: 'Under 45 days', soon: 'Within 6 months', later: 'Later', past: 'Passed', pending: 'Needs review' };
const cl = (src) => `<span class="cl${/^Not in|^Searched/.test(src) ? ' none' : ''}">${esc(src)}</span>`;
const BASE = { esc: BASELINE.escalation, fx: BASELINE.fx, service: BASELINE.service, renewal: BASELINE.renewal, advance: BASELINE.advance };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const when = (d) => { const [y, m, day] = d.split('-').map(Number); return `<span class="when"><b>${day}</b>${MON[m - 1]} ${String(y).slice(2)}</span>`; };

/* ---------------- State ---------------- */
const fresh = () => ({ ...JSON.parse(JSON.stringify(EMPTY)), sel: 'L1', askLease: 'L1', asked: [], flash: null });
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && Array.isArray(s.approved) ? { ...fresh(), ...s } : fresh(); } catch { return fresh(); } }
let st = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage unavailable: demo still works for this visit */ } };
function act(fn, flash) { fn(); st.flash = flash || null; save(); render(); }
const kpi = (k, v, sub, cls = '') => `<div class="kpi ${cls}"><span class="k">${k}</span><b>${v}</b><span>${sub}</span></div>`;

/* ---------------- Leases ---------------- */
function reviewBlock(l, t) {
  const key = `${l.id}.${t.k}`, r = st.resolved[key], locked = st.approved.includes(l.id);
  if (r) {
    const txt = t.conf === 'missing' ? 'Confirmed: the lease has no renewal option.' : r === 'alt' ? 'Confirmed: the handwritten amendment applies (3 months).' : 'Confirmed: the typed clause applies (6 months).';
    return `<p class="why">${icon('user')} ${txt} <span class="small">${REVIEWER}, ${fmtDate(AS_AT)}</span>${locked ? '' : `<button class="btn btn-line btn-sm" data-act="undo" data-id="${key}">Change</button>`}</p>`;
  }
  const btns = t.conf === 'missing'
    ? `<button class="btn btn-primary btn-sm" data-act="resolve" data-id="${key}" data-v="confirmed">${icon('check')}Confirm: no renewal option</button>`
    : `<button class="btn btn-primary btn-sm" data-act="resolve" data-id="${key}" data-v="alt">${icon('check')}Amendment applies: 3 months</button><button class="btn btn-line btn-sm" data-act="resolve" data-id="${key}" data-v="orig">Typed clause applies: 6 months</button>`;
  return `<div class="review"><p class="small mb-0">${icon('search')} <b>A person needs to check this.</b> ${esc(t.why)}</p>${t.alt ? `<p class="small mb-0 mt-1"><b>Amendment:</b> ${esc(t.alt.value)} ${cl(t.alt.src)}</p>` : ''}<div class="btn-row mt-1">${btns}</div></div>`;
}

function leaseDetail(l) {
  const state = leaseState(l, st), b = buildingOf(l);
  const flagged = new Map(l.flags.map((f) => [f.term, f]));
  const open = unresolved(l, st).length;
  return `<div class="card">
    <div class="lease-head"><div class="doc-row"><span class="doc-ico" aria-hidden="true">${/scan/i.test(l.kind) ? 'SCAN' : 'PDF'}</span><div><b>${esc(l.tenant)}</b><span class="reg">${esc(l.unit)}, ${esc(b.name)}, ${esc(b.area)} · ${esc(l.use)} · ${l.sqm.toLocaleString('en-GB')} m²</span><span class="reg mono">${esc(l.file)} · ${esc(l.kind)}</span></div></div>${status(state)}</div>
    <div class="scroll"><table class="terms"><caption class="sr-only">Extracted terms for ${esc(l.tenant)}, with source clauses</caption><thead><tr><th scope="col">Term</th><th scope="col">What the lease says</th></tr></thead><tbody>
    ${l.terms.map((t) => { const v = termValue(l, t, st); const low = (t.conf === 'low' || t.conf === 'missing'); return `<tr class="${low && !v.resolved ? 'low' : ''}${flagged.has(t.k) ? ' flagged' : ''}"><th scope="row">${esc(t.label)}</th><td>${esc(v.value)}<br>${cl(v.src)}${low ? reviewBlock(l, t) : ''}${flagged.has(t.k) ? `<div class="flag-note">${sev(flagged.get(t.k).sev)} <span>${esc(flagged.get(t.k).text)}</span><span class="baseline">Portfolio baseline: ${esc(BASE[t.k])}</span></div>` : ''}</td></tr>`; }).join('')}
    </tbody></table></div>
    <div class="approve">${state === 'approved'
      ? `<p class="why mb-0">${icon('check')} Abstract approved by ${REVIEWER} on ${fmtDate(AS_AT)}. Its deadlines are live on the Deadlines tab. <a class="btn btn-line btn-sm" href="#/deadlines">See deadlines</a></p>`
      : `<div class="btn-row"><button class="btn btn-primary btn-sm" data-act="approve" data-id="${l.id}"${open ? ' disabled aria-disabled="true"' : ''}>${icon('check')}Approve abstract</button><span class="small muted">${open ? `${open} term${open > 1 ? 's' : ''} above need${open > 1 ? '' : 's'} a person's check first.` : 'Approving makes this lease\'s deadlines live.'}</span></div>`}</div>
  </div>`;
}

function viewLeases() {
  const sel = leaseById(st.sel) || LEASES[0];
  const states = LEASES.map((l) => leaseState(l, st));
  const flags = LEASES.reduce((s, l) => s + l.flags.length, 0);
  return `<div class="demo-head"><div><h2 class="demo-h">Leases · ${esc(PORTFOLIO.name)}</h2><p class="muted small">${LEASES.length} commercial leases in ${BUILDINGS.length} Lagos buildings · ${esc(PORTFOLIO.note)}; all tenants and leases are fictional · as at ${fmtDate(AS_AT)}</p></div>
      ${states.filter((s) => s === 'ready').length ? `<button class="btn btn-primary btn-sm" data-act="approveall">${icon('check')}Approve all ${states.filter((s) => s === 'ready').length} ready</button>` : ''}</div>
    <div class="kpis">${kpi('Approved', `${states.filter((s) => s === 'approved').length} of ${LEASES.length}`, 'abstracts confirmed', 'good')}${kpi('Needs review', states.filter((s) => s === 'review').length, 'unclear or missing terms', 'warn')}${kpi('Terms extracted', LEASES.reduce((s, l) => s + l.terms.length, 0), 'each with its clause')}${kpi('Flagged', flags, 'differ from the baseline', 'alert')}</div>
    <div class="demo-grid">
      <div class="card flush"><div class="card-h"><h3>${icon('doc')} Abstracted leases</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">Leases in the sample portfolio</caption>
        <thead><tr><th scope="col">Lease</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead><tbody>
        ${LEASES.map((l, i) => `<tr${l.id === sel.id ? ' class="on"' : ''}><th scope="row">${esc(l.tenant)}<span class="reg">${esc(buildingOf(l).name)} · ${esc(l.use)} · ${l.ccy === 'USD' ? 'Dollar-priced' : 'Naira'}${l.flags.length ? ` · ${l.flags.length} flag${l.flags.length > 1 ? 's' : ''}` : ''}</span></th><td>${status(states[i])}</td><td><button class="btn btn-line btn-sm" data-act="sel" data-id="${l.id}" aria-pressed="${l.id === sel.id}">${l.id === sel.id ? 'Open' : 'View'}</button></td></tr>`).join('')}
        </tbody></table></div></div>
      <div>${leaseDetail(sel)}</div>
    </div>`;
}

/* ---------------- Deadlines ---------------- */
function alertText(left) {
  const marks = [90, 60, 30].filter((n) => n < left);
  const list = marks.length > 1 ? `${marks.slice(0, -1).join(', ')} and ${marks[marks.length - 1]}` : String(marks[0]);
  return marks.length ? `Alerts to ${REVIEWER} ${list} days before` : `Alert to ${REVIEWER} now, with a final reminder 7 days before`;
}
function deadlineRow(d) {
  const l = leaseById(d.lease), u = d.live ? urgency(d.date) : 'pending';
  const alert = st.alerts[d.id], served = st.served[d.id], notice = d.type === 'renewal' || d.type === 'break';
  const left = days(AS_AT, d.date);
  const actions = !d.live ? `<span class="small muted">Approve the ${esc(l.tenant)} abstract first.</span>` : served
    ? `<span class="small">${icon('check')} Notice recorded as served ${fmtDate(served)} (simulated)</span>`
    : `<button class="btn btn-line btn-sm" data-act="alert" data-id="${d.id}" aria-pressed="${!!alert}">${icon('bell')}${alert ? 'Alert set' : 'Set alert'}</button>${notice ? `<button class="btn btn-line btn-sm" data-act="serve" data-id="${d.id}">${icon('send')}Record notice served</button>` : ''}`;
  return `<li class="${u}${d.live ? '' : ' pending'}">${when(d.date)}<span><b class="t">${esc(d.title)} · ${esc(l.tenant)}</b><span class="meta">${esc(d.detail)}${d.live && left >= 0 ? ` · in ${left} days` : ''}</span>${alert && !served ? `<span class="meta">${icon('bell')} ${alertText(left)} (simulated)</span>` : ''}<span class="act btn-row">${actions}</span></span><span class="due ${u}">${DUE[u]}</span></li>`;
}
function viewDeadlines() {
  const all = allDeadlines(st).filter((d) => d.date > AS_AT && d.type !== 'expiry' && days(AS_AT, d.date) <= 760);
  const live = all.filter((d) => d.live), pending = all.filter((d) => !d.live);
  return `<div class="demo-head"><div><h2 class="demo-h">Deadlines · next 2 years</h2><p class="muted small">Worked out from each lease's notice, review and payment clauses. Only approved leases create live deadlines. As at ${fmtDate(AS_AT)}.</p></div></div>
    <div class="kpis">${kpi('Live deadlines', live.length, 'from approved leases', 'good')}${kpi('Under 45 days', live.filter((d) => urgency(d.date) === 'urgent').length, 'act now', 'alert')}${kpi('Alerts set', Object.keys(st.alerts).length, 'simulated')}${kpi('Awaiting review', pending.length, 'not yet live', 'warn')}</div>
    <div class="card"><h3>${icon('calendar')} Live deadlines</h3>${live.length ? `<ul class="deadlines mt-1">${live.map(deadlineRow).join('')}</ul>` : `<p class="muted small mb-0 mt-1">No live deadlines yet. Approve abstracts on the <a href="#/leases">Leases</a> tab to make their deadlines live.</p>`}</div>
    ${pending.length ? `<div class="card"><h3>${icon('search')} From leases awaiting review</h3><p class="small muted">These dates may change once a person confirms the lease. No alerts go out for them.</p><ul class="deadlines">${pending.map(deadlineRow).join('')}</ul></div>` : ''}`;
}

/* ---------------- Ask ---------------- */
function viewAsk() {
  const l = leaseById(st.askLease) || LEASES[0];
  const thread = st.asked.filter(([id]) => id === l.id);
  return `<div class="demo-head"><div><h2 class="demo-h">Ask a lease</h2><p class="muted small">Every answer quotes the clause it relies on, or says the lease doesn't answer. In the product you type any question; here the questions are pre-set. Answers describe the lease and are not legal advice.</p></div></div>
    <div class="demo-grid">
      <div class="card"><h3>${icon('doc')} Choose a lease</h3><div class="share-to">${LEASES.map((x) => `<button class="opt${x.id === l.id ? ' on' : ''}" data-act="asklease" data-id="${x.id}" aria-pressed="${x.id === l.id}">${esc(x.tenant.replace(/ Ltd$/, ''))}</button>`).join('')}</div>
        <h3 class="mt-2">${icon('chat')} Questions</h3><div class="qlist">${l.qa.map((q, i) => `<button class="btn btn-line btn-sm" data-act="ask" data-id="${l.id}" data-v="${i}"${thread.some(([, n]) => n === i) ? ' aria-pressed="true"' : ''}>${esc(q.q)}</button>`).join('')}</div>
        ${leaseState(l, st) !== 'approved' ? `<p class="small muted mt-1">${icon('info')} This abstract isn't approved yet. Answers come from the lease text either way.</p>` : ''}</div>
      <div class="card"><h3>${icon('chat')} ${esc(l.tenant)}</h3>
        ${thread.length ? `<div class="qa mt-1">${thread.map(([, i]) => { const q = l.qa[i]; return `<div class="ask">${esc(q.q)}</div><div class="ans"><p>${esc(q.a)}</p>${q.quote ? `<blockquote>${esc(q.quote)}</blockquote><span class="cl">${esc(q.src)}</span>` : '<span class="none">No clause to quote: the lease doesn\'t answer this, so the answer says so instead of guessing.</span>'}</div>`; }).join('')}</div><button class="btn btn-line btn-sm mt-1" data-act="clearask" data-id="${l.id}">Clear</button>` : '<p class="muted small mt-1">Pick a question to see the answer and the clause behind it.</p>'}
      </div>
    </div>`;
}

/* ---------------- Portfolio ---------------- */
function viewPortfolio() {
  const p = portfolio(st);
  const max = Math.max(...p.byBuilding.map((b) => b.ngn));
  const live = allDeadlines(st).filter((d) => d.live && d.date > AS_AT && d.type !== 'expiry').slice(0, 5);
  return `<div class="demo-head"><div><h2 class="demo-h">Portfolio · ${esc(PORTFOLIO.name)}</h2><p class="muted small">Dollar-priced rent is shown in naira at the sample rate you choose. These rates are samples, not market data.</p></div>
      <div class="rates" role="group" aria-label="Sample exchange rate"><span class="small muted">Sample rate</span>${RATES.map((r) => `<button class="opt${r === p.rate ? ' on' : ''}" data-act="rate" data-id="${r}" aria-pressed="${r === p.rate}">₦${r.toLocaleString('en-GB')}/$</button>`).join('')}</div></div>
    <div class="kpis">${kpi('Rent a year', fmtBig(p.total), `in naira at ₦${p.rate.toLocaleString('en-GB')}/$`)}${kpi('Dollar-priced', `${Math.round(p.usdShare * 100)}%`, `${fmtMoney(p.usdRent, 'USD')} a year`, 'warn')}${kpi('Due in 12 months', fmtBig(p.dueNaira), `${fmtMoney(p.dueUsd, 'USD')} + ${fmtBig(p.dueNgn)}`)}${kpi('Flags', p.flags.length, `${p.count.high} high risk`, 'alert')}</div>
    <div class="demo-grid">
      <div class="card"><h3>${icon('chart')} Rent by building, a year</h3>
        <div class="expo mt-1">${p.byBuilding.map((b) => `<div class="expo-row"><span><b>${esc(b.name)}</b><span class="reg">${esc(b.area)} · ${b.leases} lease${b.leases > 1 ? 's' : ''}</span></span><span class="track" aria-hidden="true"><i class="usd" style="width:${((b.usdN / max) * 100).toFixed(1)}%"></i><i class="ngn" style="width:${((b.ngnN / max) * 100).toFixed(1)}%"></i></span><span class="num">${fmtBig(b.ngn)}</span></div>`).join('')}</div>
        <div class="key"><span><i style="background:var(--crest)"></i>Dollar-priced</span><span><i style="background:var(--seal)"></i>Naira-priced</span></div>
        <h3 class="mt-2">${icon('calendar')} Rent due in the next 12 months</h3>
        <div class="scroll"><table class="dtable"><caption class="sr-only">Advance rent payments due in the next 12 months</caption><thead><tr><th scope="col">Due</th><th scope="col">Tenant</th><th scope="col" class="num">Amount</th></tr></thead><tbody>
        ${p.due.sort((a, b) => a.due.localeCompare(b.due)).map((x) => `<tr><td class="num">${fmtDate(x.due)}</td><th scope="row">${esc(x.lease.tenant)}<span class="reg">${x.lease.advance} year${x.lease.advance > 1 ? 's' : ''} in advance</span></th><td class="num">${fmtMoney(x.amount, x.lease.ccy)}${x.lease.ccy === 'USD' ? `<span class="reg">${fmtBig(x.amount * p.rate)}</span>` : ''}</td></tr>`).join('')}
        </tbody></table></div></div>
      <div>
        <div class="card"><h3>${icon('flag')} Open flags</h3><div class="mt-1">${p.flags.map((f) => `<div class="risk-row"><span><b>${esc(f.lease.tenant)}</b> · ${esc(f.lease.terms.find((t) => t.k === f.term).label)}</span>${sev(f.sev)}<em>${esc(f.text)}</em><button class="btn btn-line btn-sm" data-act="goto" data-id="${f.lease.id}">Open lease</button></div>`).join('')}</div></div>
        <div class="card mt-2"><h3>${icon('bell')} Next deadlines</h3>${live.length ? `<ul class="deadlines mt-1">${live.map((d) => `<li class="${urgency(d.date)}">${when(d.date)}<span><b class="t">${esc(d.title)}</b><span class="meta">${esc(leaseById(d.lease).tenant)}</span></span><span class="due ${urgency(d.date)}">${DUE[urgency(d.date)]}</span></li>`).join('')}</ul>` : '<p class="small muted mb-0 mt-1">Approve abstracts on the <a href="#/leases">Leases</a> tab to see live deadlines here.</p>'}</div>
      </div>
    </div>`;
}

/* ---------------- Shell ---------------- */
const ROUTES = { '#/leases': ['Leases', viewLeases], '#/deadlines': ['Deadlines', viewDeadlines], '#/ask': ['Ask a lease', viewAsk], '#/portfolio': ['Portfolio', viewPortfolio] };
const route = () => (ROUTES[location.hash] ? location.hash : '#/leases');

function render() {
  const r = route();
  const todo = LEASES.filter((l) => leaseState(l, st) !== 'approved').length;
  const urgent = allDeadlines(st).filter((d) => d.live && urgency(d.date) === 'urgent' && !st.alerts[d.id] && !st.served[d.id]).length;
  const counts = { '#/leases': todo, '#/deadlines': urgent };
  app.innerHTML = `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${Object.entries(ROUTES).map(([h, [l]]) => `<a href="${h}"${h === r ? ' aria-current="page"' : ''}>${l}${counts[h] ? `<span class="count" aria-label="${counts[h]} to do">${counts[h]}</span>` : ''}</a>`).join('')}</nav>
    <button class="btn btn-line btn-sm" data-act="reset">Reset demo</button></div>
    <div class="demo-body">${st.flash ? `<p class="flash${st.flash.bad ? ' bad' : ''}" role="status">${esc(st.flash.text)}</p>` : ''}${ROUTES[r][1]()}</div>`;
}

app.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const { act: a, id, v } = b.dataset;
  if (a === 'sel') return act(() => { st.sel = id; });
  if (a === 'goto') { st.sel = id; st.flash = null; save(); if (location.hash === '#/leases') render(); else location.hash = '#/leases'; return; }
  if (a === 'resolve') return act(() => { st.resolved[id] = v; }, { text: v === 'confirmed' ? 'Recorded: no renewal option. The lease ends on 31 Dec 2028 unless a new lease is agreed.' : v === 'alt' ? 'Recorded: the handwritten amendment applies. Renewal notice is due by 31 May 2027.' : 'Recorded: the typed clause applies. Renewal notice is due by 28 Feb 2027.' });
  if (a === 'undo') return act(() => { delete st.resolved[id]; });
  if (a === 'approve') return act(() => { st.approved.push(id); }, { text: `${leaseById(id).tenant}: abstract approved. Its deadlines are now live.` });
  if (a === 'approveall') return act(() => { for (const l of LEASES) if (leaseState(l, st) === 'ready') st.approved.push(l.id); }, { text: 'All ready abstracts approved. Leases needing a person\'s check are still waiting.' });
  if (a === 'alert') return act(() => { if (st.alerts[id]) delete st.alerts[id]; else st.alerts[id] = REVIEWER; }, { text: st.alerts[id] ? 'Alert removed.' : `Alert set for ${REVIEWER}. In the demo nothing is sent.` });
  if (a === 'serve') return act(() => { st.served[id] = AS_AT; delete st.alerts[id]; }, { text: 'Notice recorded as served (simulated). Keep proof of service with the lease.' });
  if (a === 'asklease') return act(() => { st.askLease = id; });
  if (a === 'ask') return act(() => { const n = Number(v); if (!st.asked.some(([x, i]) => x === id && i === n)) st.asked.push([id, n]); });
  if (a === 'clearask') return act(() => { st.asked = st.asked.filter(([x]) => x !== id); });
  if (a === 'rate') return act(() => { st.rate = Number(id); }, { text: `Sample rate set to ₦${Number(id).toLocaleString('en-GB')}/$. Dollar-priced rent is recalculated; naira rent is unchanged.` });
  if (a === 'reset') { st = fresh(); save(); if (location.hash && location.hash !== '#/leases') location.hash = '#/leases'; else render(); }
});

window.addEventListener('hashchange', () => { st.flash = null; render(); });
render();
