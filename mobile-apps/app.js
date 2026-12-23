/* Clickable prototype: My CRM and My Pricing on a phone. All names, rates and prices are invented. */
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const usd = n => '$' + Math.round(n).toLocaleString('en-US');
const q = new URLSearchParams(location.search);
const ICON = {
  home: 'M4 10.5L12 4l8 6.5V20h-5.5v-5.5h-5V20H4z', list: 'M4 8h16v11.5H4zM9 8V4.5h6V8M4 13h16', lead: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c.4-3.6 3.4-5.5 7.5-5.5s7.100 1.900 7.500 5.500',
  plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', back: 'M15 5l-7 7 7 7', chev: 'M9 6l6 6-6 6', check: 'M5 12.500l4.500 4.500L19 7.500', x: 'M6 6l12 12M18 6L6 18', find: 'M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l4.500 4.500', next: 'M5 12h14M13 6l6 6-6 6',
  call: 'M6 3.500h3l1.500 4.500-2 1.500a11 11 0 006 6l1.500-2 4.500 1.500v3a2 2 0 01-2 2A16 16 0 014 5.500a2 2 0 012-2z', meet: 'M9 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2.500 20c.3-3.500 2.800-5.500 6.500-5.500s6.200 2 6.500 5.500M16 4.500a3.500 3.500 0 010 6M18 14.800c2 .8 3.200 2.600 3.500 5.200', note: 'M5 4h14v11l-5 5H5zM14 20v-5h5M8.500 8.500h7M8.500 12h4',
  won: 'M8 4h8v5a4 4 0 01-8 0zM8 6H4.500c0 3 1.400 4.600 3.700 4.800M16 6h3.500c0 3-1.400 4.600-3.700 4.800M12 13v4M8.500 20h7M10 20v-3h4v3',
  redo: 'M4.500 12a7.500 7.500 0 102.300-5.400L4 9.200M4 4v5.200h5.200',
  tag: 'M4 4h8l8 8-8 8-8-8zM8.500 8.500h.01', cal: 'M4 6h16v14H4zM4 10.500h16M8.500 3.500V7M15.500 3.500V7', edit: 'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3', copy: 'M9 9h11v11H9zM5 15H4V4h11v1'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;

/* ---------- data ---------- */
const inDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const day = (d, year = true) => new Date(d + 'T12:00').toLocaleDateString('en-US', { day: 'numeric', month: 'short', ...(year && { year: 'numeric' }) });
const STAGES = ['Idea/Discovery', 'Evaluation/Demo', 'Proposal In Progress', 'Proposal Submitted', 'Closure'];
const LEAD = ['New', 'Contacted', 'Qualified'];
/* What each stage is for, shown when someone taps the stages. */
const ABOUT = {
  opp: ['Collect the required details.', 'Check the fit. Needs a demo choice and the win probability.', 'Prepare the proposal. Needs the start date, project length and win probability.', 'The client has the proposal and is deciding.', 'Reached only when you mark it as won or lost.'],
  lead: ['Nobody has spoken to the contact yet.', 'You have had a first call or meeting. Starts when you log it.', 'There is a real project. Starts when you tap Qualify, which creates an opportunity.']
};
/* Same rules as the web version: a stage moves only with Next Stage, once its own fields are filled. Pricing never moves it. */
const MOVE = {
  1: [['demo', 'Initiate Demo?', ['Yes', 'No']], ['prob', 'Win Probability (%)', 'number']],
  2: [['start', 'Expected Start Date', 'date'], ['months', 'Project Length in Months', 'number'], ['sendby', 'Expected Proposal Date', 'date', 1], ['prob', 'Win Probability (%)', 'number']],
  3: [['start', 'Expected Start Date', 'date'], ['months', 'Project Length in Months', 'number'], ['prob', 'Win Probability (%)', 'number']]
};
const PROB = [0, 30, 40, 60, 100];
const LIMIT = { prob: [0, 100, 'Enter a number from 0 to 100.'], months: [1, 60, 'Enter a number from 1 to 60.'] };
const wrong = (k, v) => { v = String(v ?? '').trim(); return !v || (LIMIT[k] && !(/^\d+$/.test(v) && +v >= LIMIT[k][0] && +v <= LIMIT[k][1])); };
const PNAV = ['Details', 'Team', 'SOW', 'Review'];
const PEOPLE = {
  'Alex Morgan': ['Consultant', 100, 52], 'Riley Chen': ['Consultant', 100, 41], 'Ananya Sharma': ['Associate', 62, 28],
  'Kim Park': ['Associate', 62, 31], 'Sam Rivera': ['Manager', 150, 78], 'Casey Brooks': ['Senior Consultant', 125, 60]
};
const MAXH = 60, WEEKS = 26, FEE = 110000;
/* Lists behind every dropdown. Accounts and contacts can also be added from the search. */
const OPTS = {
  acc: ['Northfield Air', 'Corvale Labs', 'Bluepeak Health', 'Brindle Pharma', 'Osmere Logistics', 'Quillon Energy', 'Tarnwick Retail', 'Velmora Foods'],
  who: ['Jamie Ortiz', 'Taylor Reed', 'Morgan Blake', 'Avery Lin', 'Chris Fenton', 'Dana Wells', 'Jordan Cole', 'Robin Hale'],
  pr: ['Sam Rivera', 'Alex Morgan', 'Kim Park', 'Casey Brooks', 'Riley Chen'],
  ind: ['Airlines', 'Pharmaceuticals', 'Healthcare', 'Energy', 'Food and Drink', 'Logistics', 'Retail'],
  serv: ['Planning and Forecasting', 'Reporting', 'Process Design', 'Data Management', 'Change Support'],
  reason: ['Price', 'Timing', 'Chose a Competitor', 'No Decision', 'Project Cancelled']
};
const LABEL = { acc: 'Account', who: 'Contact', pr: 'Principal', ind: 'Industry', serv: 'Service Area', reason: 'Reason', leadacc: 'Account' };
const FORM = [
  ['Project', [['name', 'Project Name', 'text'], ['type', 'Project Type', ['Services Only', 'Software', 'Both']], ['date', 'Expected Closure Date', 'date']]],
  ['People', [['acc', 'Account', 'select'], ['who', 'Contact', 'select'], ['pr', 'Principal', 'select']]],
  ['Solution', [['area', 'Solution Area', ['Commercial', 'Analytics', 'Operations']], ['serv', 'Service Area', 'select'], ['ind', 'Industry', 'select']]]
];
const LEADFORM = [['name', 'Lead Name', 'text'], ['who', 'Contact', 'select'], ['acc', 'Account', 'select', 1], ['val', 'Estimated Value in $', 'number', 1]];
/* Service Area is mandatory only when the project includes services, as on the web. */
const fieldsAt = (i, d) => FORM[i][1].filter(f => f[0] !== 'serv' || (d.type && d.type !== 'Software'));
const required = d => FORM.flatMap((_, i) => fieldsAt(i, d));
const full = o => ({ prob: PROB[o.stage || 0], demo: o.stage > 1 ? 'Yes' : '', start: o.stage > 2 ? inDays(45) : '', months: o.stage > 2 ? '6' : '', sendby: '', type: 'Services Only', date: inDays(60), who: 'Jamie Ortiz', pr: 'Sam Rivera', area: 'Analytics', serv: 'Planning and Forecasting', ind: 'Airlines', status: 'open', val: 0, stage: 0, log: [], ...o });
const lead = l => ({ acc: '', val: 0, wait: 0, score: 50, status: 'open', stage: 0, log: [], src: 'Added by You', ...l });
const db = {
  opps: [
    full({ id: 1, name: 'Route Planning Study', acc: 'Northfield Air', stage: 1, log: [['meet', inDays(-3), 'Agreed the scope: 12 routes, one phase'], ['call', inDays(-8), 'Jamie asked for a price before the new year']] }),
    full({ id: 2, name: 'Demand Forecasting', acc: 'Northfield Air', stage: 3, date: inDays(2), note: 'Closes in 2 days', log: [['call', inDays(-1), 'Decision expected this week'], ['note', inDays(-6), 'Proposal sent to Jamie and the finance team']] }),
    full({ id: 3, name: 'Field Team Sizing', acc: 'Corvale Labs', pr: '', area: '', ind: 'Pharmaceuticals' }),
    full({ id: 4, name: 'Launch Readiness', acc: 'Bluepeak Health', who: 'Taylor Reed', stage: 3, ind: 'Healthcare' })
  ],
  leads: [
    lead({ id: 1, name: 'Launch Analytics', who: 'Taylor Reed', acc: 'Bluepeak Health', val: 50000, wait: 4, score: 85, stage: 1, src: 'Referral', log: [['call', inDays(-4), 'Taylor wants a launch dashboard by spring']] }),
    lead({ id: 2, name: 'Network Review', who: 'Avery Lin', acc: 'Osmere Logistics', val: 90000, wait: 1, score: 88, src: 'Event' }),
    lead({ id: 3, name: 'Incentive Plan Review', who: 'Morgan Blake', score: 20, src: 'Website' }),
    lead({ id: 4, name: 'Store Traffic Study', who: 'Dana Wells', acc: 'Tarnwick Retail', val: 40000, wait: 21, score: 46, src: 'Website', status: 'disq', reason: 'No Budget', stage: 1, log: [['check', inDays(-9), 'Disqualified: No Budget'], ['call', inDays(-15), 'Budget is on hold until next quarter']] })
  ],
  props: [
    { id: 1, opp: 1, stage: 1, ent: 'US Entity', plan: 'One Phase', sel: 0, sow: '', opts: [[['Alex Morgan', 20], ['Ananya Sharma', 40]], [['Riley Chen', 20], ['Ananya Sharma', 40]]] },
    { id: 2, opp: 4, stage: 4, ent: 'US Entity', plan: 'Two Phases', sel: 0, sow: 'Standard Template', opts: [[['Sam Rivera', 5], ['Casey Brooks', 20], ['Kim Park', 40]]] },
    { id: 3, opp: 2, stage: 4, ent: 'US Entity', plan: 'Parallel Workstreams', sel: 0, sow: 'Copy a Past SOW', opts: [[['Sam Rivera', 10], ['Casey Brooks', 40], ['Riley Chen', 30]]] }
  ]
};
const by = (t, id) => db[t].find(x => x.id === +id);
const cur = () => by(S.view === 'lead' ? 'leads' : 'opps', S.id);
const nid = t => Math.max(0, ...db[t].map(x => x.id)) + 1;
const missing = o => required(o).filter(f => !String(o[f[0]] || '').trim());
const tally = d => { const n = required(d).length; return `${n - missing(d).length} of ${n} required filled`; };
const propOf = o => db.props.find(p => p.opp === o.id);
const firstName = o => (o.who || '').split(' ')[0] || 'the client';
const total = (team, fixed) => {
  let price = 0, cost = 0, hrs = 0;
  for (const [n, h] of team) { price += PEOPLE[n][1] * h * WEEKS; cost += PEOPLE[n][2] * h * WEEKS; hrs += h; }
  if (fixed) price = FEE;
  return { price, cost, hrs, margin: price ? (price - cost) / price * 100 : 0 };
};
/* An opportunity's value always comes from the price that was sent. */
for (const p of db.props) if (p.stage === 4) by('opps', p.opp).val = total(p.opts[p.sel]).price;
const say = (o, kind, text) => o.log.unshift([kind, inDays(0), text]);

/* ---------- state ---------- */
let S = { app: q.get('app') === 'pricing' ? 'pricing' : 'crm', view: '', id: 0 }, back = [], sheet = null, opener = null;
S.view = S.app === 'crm' ? 'today' : 'props';
const ui = { find: '', stage: 'All', leads: 'open', draft: {}, base: '{}', trail: [], then: '', step: 0, tried: false, opt: 0, fixed: false, sent: '', tab: 'details' };

/* ---------- parts ---------- */
const trio = o => `<dl class="money">${Object.entries(o).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const money = t => trio({ Price: usd(t.price), Cost: usd(t.cost), Margin: t.margin.toFixed(1) + '%' });
const bar = (n, on) => `<div class="segs" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i${i < on ? ' class="on"' : ''}></i>`).join('')}</div>`;
const btn = (a, label, cls = '', v = '') => `<button class="btn ${cls}" data-a="${a}" data-v="${esc(v)}">${label}</button>`;
const tag = (t, cls = '') => `<span class="tag ${cls}">${esc(t)}</span>`;
const facts = o => `<dl class="group rows">${Object.entries(o).map(([k, v]) => `<div><dt>${k}</dt><dd${v ? '' : ' class="gap"'}>${v ? esc(v) : 'Missing'}</dd></div>`).join('')}</dl>`;
const ava = n => `<span class="ava h${[...n].reduce((a, c) => a + c.charCodeAt(), 0) % 4}" aria-hidden="true">${esc(n.split(' ').map(w => w[0]).slice(0, 2).join(''))}</span>`;
const seg = (label, a, items) => `<div class="seg" role="group" aria-label="${label}">${items.map(([v, t, on]) => `<button data-a="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`).join('')}</div>`;
const chips = (label, a, items) => `<div class="chips" role="group" aria-label="${label}">${items.map(([v, t, n, on]) => `<button data-a="${a}" data-v="${v}" aria-pressed="${on}">${t} <b>${n}</b></button>`).join('')}</div>`;
const none = (h, p = '', icon = '') => `<div class="none">${icon ? ic(icon) : ''}<h3>${h}</h3>${p ? `<p class="hint">${p}</p>` : ''}</div>`;
const line = (a, v, start, name, chip, why, cls = '') => `<li><button class="row" data-a="${a}" data-v="${v}">${start}<span class="grow"><h3>${esc(name)}</h3><span class="sub">${tag(chip, cls)}<span class="hint">${esc(why)}</span></span></span>${ic('chev')}</button></li>`;
const choice = (a, v, icon, h, p) => `<button class="row" data-a="${a}" data-v="${esc(v)}"><span class="tile">${ic(icon)}</span><span class="grow"><h3>${h}</h3><p class="hint">${esc(p)}</p></span>${ic('chev')}</button>`;
const who = (n, sub, end = '') => `<li class="row">${ava(n)}<span class="grow"><h3>${esc(n)}</h3><p class="hint">${esc(sub)}</p></span>${end}</li>`;
const notice = (label, h, p, cls = '') => `<section class="nextstep ${cls}"><p>${label}</p><h2>${esc(h)}</h2><p>${esc(p)}</p></section>`;
/* Name and account, shown at the top of the details card. */
const titled = (o, end) => `<div class="row titled"><div class="grow"><h1 tabindex="-1">${esc(o.name)}</h1><p class="hint">${esc(o.acc || 'No account yet')}</p></div>${end}</div>`;
/* Labelled stepper shared by both apps. Steps that `can` allows are buttons. */
const steps = (labels, now, done, a, can = i => done(i) && i !== now) => `<ol class="steps${labels.length > 4 ? ' many' : ''}">${labels.map((l, i) => {
  const d = done(i) && i !== now, inner = `<span class="dot">${d ? ic('check') : i + 1}</span><span class="name">${l.replace('/', '/<wbr>')}</span>`;
  return `<li class="${i === now ? 'now' : d ? 'done' : ''}"${i === now ? ' aria-current="step"' : ''}>${a && can(i) ? `<button data-a="${a}" data-v="${i}">${inner}</button>` : `<span>${inner}</span>`}</li>`;
}).join('')}</ol>`;
const pstep = (p, now) => steps(PNAV, now, i => i < p.stage, 'pjump', i => i !== now && i <= p.stage);
const pfoot = p => { const t = total(p.opts[p.sel]); return t.price ? money(t) : ''; };
const withCrm = (p, main) => `<div class="pair duo">${btn('toopp', ic('list') + 'My CRM', 'alt', p.opp)}${main}</div>`;
const outcome = o => btn('won', ic('won') + 'Mark as Won', 'win', o.id) + btn('lost', ic('x') + 'Mark as Lost', 'loss', o.id);
/* The current stage with the mandatory fields it still needs. */
const stageCard = o => {
  const base = required(o), gap = missing(o), show = o.stage ? MOVE[o.stage].filter(f => !f[3]) : gap;
  const val = ([k]) => k === 'start' ? o.start && day(o.start) : k === 'prob' ? o.prob + '%' : k === 'months' ? o.months && `${o.months} months` : o[k];
  const all = o.stage ? show : base, left = o.stage ? show.filter(f => wrong(f[0], o[f[0]])).length + gap.length : gap.length, n = all.length + (o.stage ? gap.length : 0);
  const rows = [...(o.stage ? gap : []), ...show];
  return `<section class="nextstep"><div class="row"><div class="grow"><p>Current Stage</p><h2>${STAGES[o.stage]}</h2></div>${tag(`${n - left} of ${n} filled`, left ? 'warn' : 'good')}</div>
    ${rows.length ? `<dl>${rows.map(f => `<div><dt>${f[1].replace(' (%)', '').replace(' in Months', '')}<i class="req" aria-hidden="true">*</i></dt><dd${val(f) ? '' : ' class="gap"'}>${esc(val(f) || 'Missing')}</dd></div>`).join('')}</dl>` : '<p>All required details are filled.</p>'}
    ${o.last ? `<p>Last price: ${usd(o.last)}. Send a new one from My Pricing.</p>` : o.stage === 3 && !o.val ? '<p>Closure also needs a price from My Pricing.</p>' : ''}</section>`;
};
/* A dropdown opens a searchable list in a sheet. */
const picker = (k, value, bad) => `<button class="select${bad ? ' bad-in' : ''}${value ? '' : ' empty'}" id="f-${k}" data-a="choose" data-v="${k}" aria-haspopup="dialog" aria-labelledby="l-${k} f-${k}"${bad ? ` aria-describedby="e-${k}"` : ''}>${esc(value || 'Choose')}</button>`;
const field = ([k, l, t, optional], d) => {
  const bad = ui.tried && !optional && wrong(k, d[k]), name = l + (optional ? ' (Optional)' : '<i class="req" aria-hidden="true">*</i><span class="sr"> required</span>');
  const box = Array.isArray(t) ? `<div class="chips" role="group" aria-labelledby="l-${k}">${t.map(x => `<button data-a="chip" data-v="${k}|${x}" aria-pressed="${d[k] === x}">${x}</button>`).join('')}</div>`
    : t === 'select' ? picker(k, d[k], bad)
    : `<input type="${t === 'number' ? 'text' : t}"${t === 'number' ? ' inputmode="numeric"' : ''} id="f-${k}" data-f="${k}" value="${esc(d[k] ?? '')}"${bad ? ` class="bad-in" aria-invalid="true" aria-describedby="e-${k}"` : ''}>`;
  return `<div class="field">${Array.isArray(t) || t === 'select' ? `<p class="label" id="l-${k}">${name}</p>` : `<label for="f-${k}">${name}</label>`}${box}${bad ? `<p class="err" id="e-${k}">${LIMIT[k]?.[2] || (k === 'demo' ? 'Choose yes or no.' : `${t === 'text' ? 'Enter' : 'Choose'} the ${l.toLowerCase()}.`)}</p>` : ''}</div>`;
};
/* When finishing an existing opportunity, steps that are already filled are skipped. */
const nextStep = () => FORM.findIndex((s, i) => i > ui.step && (!ui.draft.id || fieldsAt(i, ui.draft).some(f => !ui.draft[f[0]])));
const activity = o => `<h1 class="sr" tabindex="-1">${esc(o.name)}, activity</h1><div class="quick">${[['call', 'Log Call'], ['meet', 'Log Meeting'], ['note', 'Add Note']].map(([k, l]) => `<button data-a="log" data-v="${k}"><span class="tile">${ic(k)}</span>${l}</button>`).join('')}</div>
  <h2>History</h2>${o.log.length ? `<ol class="card feed">${o.log.map(([k, d, x]) => `<li><span class="tile">${ic(k)}</span><p>${esc(x)}</p><p class="hint">${{ call: 'Call', meet: 'Meeting', note: 'Note', tag: 'Pricing', check: 'Update', redo: 'Update' }[k]}, ${day(d)}</p></li>`).join('')}</ol>` : none('No Activity Yet', 'Log a call, meeting or note to start the history.')}`;
const tabs = () => seg('Show', 'otab', [['details', 'Details', ui.tab === 'details'], ['activity', 'Activity', ui.tab === 'activity']]);

/* ---------- screens: each returns { bar or root, title, sub, extra, body, foot, tabs } ---------- */
const tasks = () => {
  const t = [];
  for (const o of db.opps.filter(o => o.status === 'open')) {
    const m = missing(o).length, add = (why, icon) => t.push([o.name, why, 'opp', STAGES[o.stage], o.id, icon]);
    if (m) add(`${m} ${m > 1 ? 'fields' : 'field'} missing`, 'edit');
    else if (!o.val) add(o.last ? 'Price to revise' : propOf(o) ? 'Price in progress' : 'Ready to price', 'tag');
    else if (o.stage === 2) add('Proposal to submit', 'edit');
    else if (o.note) add(o.note, 'cal');
  }
  for (const l of db.leads.filter(l => l.status === 'open' && (l.wait > 2 || l.back))) t.push([l.name, l.back || `Waiting ${l.wait} days`, 'lead', 'Lead', l.id, 'lead']);
  return t;
};
const nextLine = o => o.status === 'lost' ? 'Reopen' : o.status === 'won' ? 'View' : missing(o).length ? `Fill ${missing(o).length} Required` : 'Next Stage';
const statusTag = o => o.status === 'won' ? tag('Won', 'good') : o.status === 'lost' ? tag('Lost', 'bad') : tag(STAGES[o.stage]);
const inStage = (o, s) => s === 'Closed' ? o.status !== 'open' : o.status === 'open' && (s === 'All' || STAGES[o.stage] === s);
const oppCards = () => {
  const r = db.opps.filter(o => (o.name + ' ' + o.acc).toLowerCase().includes(ui.find.trim().toLowerCase()) && inStage(o, ui.stage));
  return r.map(o => `<button class="card" data-a="opp" data-v="${o.id}"><span class="row">${ava(o.acc)}<span class="grow"><h3>${esc(o.name)}</h3><p class="hint">${esc(o.acc)}</p></span>${o.val ? `<strong>${usd(o.val)}</strong>` : ''}</span><span class="row meta">${statusTag(o)}<span class="nextup">${nextLine(o)}${ic('chev')}</span></span></button>`).join('') || none('No Matches', 'Clear the search or choose another stage.');
};
/* Single choice row: only the chosen one carries a check mark. */
const option = (a, v, t, on) => `<button class="option" data-a="${a}" data-v="${esc(v)}"${on === undefined ? '' : ` aria-pressed="${on}"`}>${esc(t)}${on ? ic('check') : ''}</button>`;
const options = (p, k, l, a, msg) => `<div class="field" role="group" aria-label="${l}"><p class="label">${l}</p><div class="group">${a.map(x => option('pick', `${k}|${x}`, x, p[k] === x)).join('')}</div>${ui.tried && !p[k] ? `<p class="err">${msg || `Choose the ${l.toLowerCase()} to continue.`}</p>` : ''}</div>`;
const V = {
  today() {
    const t = tasks(), live = db.opps.filter(o => o.status === 'open'), count = ['Idea', 'Evaluation', 'In Progress', 'Submitted'].map((n, s) => [n, live.filter(o => o.stage === s).length]);
    return { root: 'My CRM', title: 'Good Morning, Ananya', sub: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }), tabs: 'Add',
      body: `<h2>Needs Action${t.length ? `<span class="count">${t.length}</span>` : ''}</h2>` + (t.length ? `<ul class="group">${t.map(([n, w, a, l, v, i]) => line(a, v, `<span class="tile">${ic(i)}</span>`, n, l, w, 'stage')).join('')}</ul>` : none('You’re All Caught Up', 'New work will appear here.', 'check'))
        + `<h2>Pipeline</h2><button class="card" data-a="tab" data-v="opps"><span class="row"><span class="grow"><p class="big">${usd(live.reduce((a, o) => a + o.val, 0))}</p><p class="hint">Priced so far, ${live.length} open</p></span>${ic('chev')}</span><span class="mix" aria-hidden="true">${count.map(([, c]) => c ? `<i style="flex:${c}"></i>` : '<i hidden></i>').join('')}</span><span class="key">${count.map(([n, c]) => `<span>${n} <b>${c}</b></span>`).join('')}</span></button>` };
  },
  opps: () => ({ root: 'My CRM', title: 'Opportunities', tabs: 'New Opportunity',
    body: `<div class="search">${ic('find')}<input id="find" type="search" placeholder="Search project or account" aria-label="Search opportunities" value="${esc(ui.find)}"></div>${chips('Stage', 'stage', ['All', ...STAGES.slice(0, 4), 'Closed'].map(s => [s, s, db.opps.filter(o => inStage(o, s)).length, ui.stage === s]))}<div id="cards">${oppCards()}</div>` }),
  leads() {
    const list = db.leads.filter(l => l.status === ui.leads);
    return { root: 'My CRM', title: 'Leads', tabs: 'New Lead',
      body: chips('Lead status', 'leadtab', [['open', 'Open'], ['qualified', 'Qualified'], ['disq', 'Disqualified']].map(([v, t]) => [v, t, db.leads.filter(l => l.status === v).length, ui.leads === v]))
        + (list.length ? `<ul class="group">${list.map(l => l.status === 'open' ? line('lead', l.id, ava(l.who), l.name, LEAD[l.stage], !l.acc ? 'Needs an account' : l.stage ? 'Ready to qualify' : 'Not contacted yet', l.acc ? 'stage' : 'warn') : l.status === 'disq' ? line('lead', l.id, ava(l.who), l.name, 'Disqualified', l.reason, 'bad') : line('lead', l.id, ava(l.who), l.name, 'Qualified', 'Now an opportunity', 'good')).join('')}</ul>`
          : none(...{ open: ['No Open Leads', 'Add a lead with the + button.'], qualified: ['No Qualified Leads Yet', 'Leads you qualify will appear here.'], disq: ['No Disqualified Leads', 'You can reactivate leads from here.'] }[ui.leads])) };
  },
  lead() {
    const l = by('leads', S.id), open = l.status === 'open', act = ui.tab === 'activity', name = firstName(l);
    const top = l.status === 'qualified' ? notice('Outcome', 'Qualified', 'This lead is now an opportunity.', 'good')
      : l.status === 'disq' ? notice('Outcome', `Disqualified: ${l.reason}`, `If ${name} comes back, reactivate the lead and carry on.`, 'bad')
      : !l.acc ? notice('Next Step', 'Add the Account', 'A lead needs an account before it can be qualified.')
      : !l.stage ? notice('Next Step', `Contact ${name}`, 'Call to check the need and budget, then log the call here.')
      : notice('Next Step', 'Decide on This Lead', 'Qualify it if there is a real project. If not, disqualify it with a reason.');
    return { bar: act ? esc(l.name) : 'Lead', extra: steps(LEAD, open ? l.stage : -1, i => i < l.stage || (!open && i === l.stage), 'stages', () => true),
      body: top + tabs() + (act ? activity(l) : `<section class="card part">${titled(l, open ? '' : l.status === 'disq' ? tag('Disqualified', 'bad') : tag('Qualified', 'good'))}${facts({ Source: l.src, Score: `${l.score} of 100` })}</section><h2>People</h2><ul class="group">${who(l.who, 'Contact')}</ul>`),
      foot: trio({ Estimate: l.val ? usd(l.val) : 'Not set', Received: l.wait ? `${l.wait}d ago` : 'Today', Activity: l.log.length })
        + (l.status === 'qualified' ? btn('opp', 'Open Opportunity' + ic('next'), '', l.opp) : l.status === 'disq' ? btn('reactivate', ic('redo') + 'Reactivate Lead', '', l.id)
          : `<div class="pair">${btn('disq', 'Disqualify', 'alt', l.id)}${!l.acc ? btn('choose', 'Add Account', '', 'leadacc') : l.stage ? btn('qualify', 'Qualify', '', l.id) : btn('log', ic('call') + 'Log Call', '', 'call')}</div>`) };
  },
  leadform: () => ({ bar: 'New Lead', title: 'New Lead', sub: 'Name and contact are enough to start',
    body: LEADFORM.map(f => field(f, ui.draft)).join(''), foot: btn('savelead', 'Create Lead') }),
  opp() {
    const o = by('opps', S.id), m = missing(o).length, open = o.status === 'open', p = propOf(o), act = ui.tab === 'activity';
    const top = o.status === 'won' ? notice('Outcome', 'Won', `Closed on ${day(o.closed)}${o.val ? ' at ' + usd(o.val) : ''}.`, 'good')
      : o.status === 'lost' ? notice('Outcome', `Lost: ${o.reason}`, `Pricing is closed. Reopen the opportunity ${o.reason === 'Price' ? 'to send a new price' : 'if the client comes back'}.`, 'bad')
      : stageCard(o);
    const cta = o.status === 'lost' ? btn('reopen', ic('redo') + 'Reopen Opportunity', '', o.id)
      : o.status === 'won' ? btn('price', 'View in My Pricing' + ic('next'), '', o.id)
      : `<div class="pair">${btn('price', ic('tag') + 'My Pricing', 'alt' + (m ? ' off' : ''), o.id)}${btn('move', 'Next Stage' + ic('next'), '', o.id)}</div>`;
    const person = (n, role) => n ? who(n, role) : `<li class="row"><span class="ava none-yet" aria-hidden="true">?</span><span class="grow"><h3>${role}</h3><p class="hint gap">Missing</p></span></li>`;
    const src = o.lead && by('leads', o.lead);
    const details = () => `<section class="card part">${titled(o, open ? `<button class="link" data-a="finish" data-v="${o.id}" aria-label="Edit details">Edit</button>` : statusTag(o))}${facts({ Type: o.type, 'Solution Area': o.area, ...(o.type !== 'Software' && { 'Service Area': o.serv }), Industry: o.ind })}</section>
      <h2>People</h2><ul class="group">${person(o.who, 'Contact')}${person(o.pr, 'Principal')}</ul>
      ${src ? `<h2>Came From</h2><div class="group">${choice('lead', src.id, 'lead', esc(src.name), `Lead, ${src.src.toLowerCase()}`)}</div>` : ''}
      ${open && o.val ? `<h2>Close This Opportunity</h2><div class="pair">${outcome(o)}</div>` : ''}`;
    return { bar: act ? esc(o.name) : 'Opportunity', extra: steps(STAGES, open ? o.stage : -1, i => i < o.stage || !open, 'stages', () => true),
      body: top + tabs() + (act ? activity(o) : details()),
      foot: trio({ Value: o.val ? usd(o.val) : 'Not priced', [open ? 'Closes' : 'Closed']: !open ? day(o.closed, false) : o.date ? day(o.date, false) : 'Not set', Probability: o.prob + '%' }) + cta };
  },
  form() {
    const name = FORM[ui.step][0], d = ui.draft, defs = fieldsAt(ui.step, d), n = nextStep();
    return { bar: d.id ? 'Finish Opportunity' : 'New Opportunity', extra: steps(FORM.map(f => f[0]), ui.step, i => fieldsAt(i, d).every(f => String(d[f[0]] || '').trim()), 'gostep'), title: name, sub: `<span id="count">${tally(d)}</span>`,
      body: defs.map(f => field(f, d)).join('') + '<p class="hint">Only required details are here. Add the optional ones later from a computer.</p>',
      foot: btn('step', n > 0 ? `Next: ${FORM[n][0]}` + ic('next') : ui.then ? (d.stage ? 'Save and Continue' : `Move to ${STAGES[1]}`) : d.id ? 'Save Details' : 'Create Opportunity') };
  },
  props() {
    const isLost = p => by('opps', p.opp).status === 'lost', list = db.props.filter(p => !ui.sent || (ui.sent === 'sent' ? p.stage > 3 : p.stage < 4 && !isLost(p)));
    return { root: 'My Pricing', title: 'Proposals',
      body: seg('Show proposals', 'sent', [['', 'All'], ['open', 'In Progress'], ['sent', 'Sent']].map(([v, t]) => [v, t, ui.sent === v])) + (list.map(p => { const o = by('opps', p.opp), t = total(p.opts[p.sel]); return `<button class="card" data-a="prop" data-v="${p.id}"><span class="row">${ava(o.acc)}<span class="grow"><h3>${esc(o.name)}</h3><p class="hint">${esc(o.acc)}</p></span>${ic('chev')}</span>${t.price ? money(t) : ''}${bar(4, p.stage + 1)}<span class="row meta"><span class="sub">${isLost(p) ? '' : p.stage > 3 ? tag('Sent to My CRM', 'good') : tag(PNAV[p.stage], 'stage')}${o.status === 'open' ? '' : statusTag(o)}</span><span class="stack">${p.opts[p.sel].map(([n]) => ava(n)).join('')}</span></span></button>`; }).join('') || (ui.sent === 'sent' ? none('Nothing Sent Yet', 'Prices you send will appear here.') : none('Nothing in Progress', 'Start from an opportunity in My CRM.'))) };
  },
  prop() {
    const p = by('props', S.id), o = by('opps', p.opp), team = p.opts[p.sel], lost = o.status === 'lost', sent = p.stage > 3, locked = sent || lost;
    if (!p.stage && !lost) return V.p0();
    const inside = [
      p.stage ? facts({ 'Billing Entity': p.ent, 'Project Plan': p.plan, Duration: WEEKS + ' weeks' }) : '<p class="hint">No pricing details were added.</p>',
      team.length ? `<ul class="lines">${team.map(([n, h]) => who(n, PEOPLE[n][0], `<span class="hrs"><b>${h}</b> h/week</span>`)).join('')}</ul>` : '<p class="hint">Choose people and their weekly hours.</p>',
      p.sow ? facts({ 'Starts From': p.sow }) : '<p class="hint">Choose how the statement of work starts.</p>',
      `<p class="hint">${sent ? 'The price was sent to My CRM.' : 'Check everything, then send the price to My CRM.'}</p>`
    ];
    const names = ['Details', p.opts.length > 1 ? `Team Option ${p.sel + 1} of ${p.opts.length}` : 'Delivery Team', 'Statement of Work', 'Review'];
    const card = i => {
      const state = i < p.stage ? tag('Done', 'good') : lost ? tag('Not Finished') : tag('Current', 'act');
      if (!i) return `<section class="card part">${titled(o, locked ? statusTag(o) : `<button class="row edit" data-a="pstage" data-v="0" aria-label="Edit details">${state}${ic('chev')}</button>`)}${inside[0]}</section>`;
      const head = `<h3 class="grow">${names[i]}</h3>${state}`;
      return `<section class="card part">${locked ? `<div class="row head">${head}</div>` : `<button class="row head" data-a="pstage" data-v="${i}">${head}${ic('chev')}</button>`}${inside[i]}</section>`;
    };
    const later = lost ? [] : [1, 2, 3].filter(i => i > p.stage);
    return { bar: 'Proposal', extra: steps(PNAV, locked ? -1 : p.stage, i => i < p.stage, locked ? '' : 'pstage', i => i <= p.stage),
      body: (lost ? notice('Pricing Closed', 'This Opportunity Was Lost', 'You can view this proposal but not change it. Reopen the opportunity in My CRM to price it again.', 'bad') : '') + PNAV.map((n, i) => i <= p.stage ? card(i) : '').join('')
        + (later.length ? `<h2>Up Next</h2><ul class="group">${later.map(i => `<li class="row"><span class="dot" aria-hidden="true">${i + 1}</span><span class="grow"><h3>${['', 'Delivery Team', 'Statement of Work', 'Review and Send'][i]}</h3><p class="hint">${['', 'People, hours and price', 'Choose how it starts', 'Check, then send the price'][i]}</p></span></li>`).join('')}</ul>` : '')
        + (sent && o.status === 'open' ? btn('revise', ic('edit') + 'Revise Price', 'soft wide', o.id) : ''),
      foot: pfoot(p) + (locked ? btn('toopp', 'Open in My CRM' + ic('next'), '', p.opp) : withCrm(p, btn('pstage', `Next: ${PNAV[p.stage]}` + ic('next'), '', p.stage))) };
  },
  p0() {
    const p = by('props', S.id);
    return { bar: 'Proposal', extra: pstep(p, 0),
      body: `<section class="card">${titled(by('opps', p.opp), '')}</section>` + options(p, 'ent', 'Billing Entity', ['US Entity', 'UK Entity', 'India Entity']) + options(p, 'plan', 'Project Plan', ['One Phase', 'Two Phases', 'Parallel Workstreams']),
      foot: pfoot(p) + withCrm(p, btn('pnext', 'Next: Team' + ic('next'), '', 0)) };
  },
  p1() {
    const p = by('props', S.id), team = p.opts[ui.opt], t = total(team);
    return { bar: esc(by('opps', p.opp).name), extra: pstep(p, 1), title: 'Delivery Team', sub: `Hours a week, ${WEEKS} weeks`,
      body: `<div class="chips" role="group" aria-label="Team options">${p.opts.map((_, i) => `<button data-a="opt" data-v="${i}" aria-pressed="${i === ui.opt}">Option ${i + 1}</button>`).join('')}<button class="ghost" data-a="newopt">${ic('plus')}Add Option</button></div>
        <ul class="group">${team.map(([n, h], i) => `<li class="row person">${ava(n)}<button class="grow" data-a="member" data-v="${i}" aria-label="Details for ${n}"><h3>${n}</h3><p class="hint">${PEOPLE[n][0]}</p></button><div class="step"><button data-a="hrs" data-v="${i}|-5" data-k="m${i}" aria-label="Fewer hours for ${n}"${h <= 5 ? ' disabled' : ''}>${ic('minus')}</button><input data-h="${i}" type="text" inputmode="numeric" maxlength="2" autocomplete="off" value="${h}" aria-label="Hours a week for ${n}"><button data-a="hrs" data-v="${i}|5" data-k="p${i}" aria-label="More hours for ${n}"${h >= MAXH ? ' disabled' : ''}>${ic('plus')}</button></div></li>`).join('')}<li><button class="row add" data-a="people"><span class="tile">${ic('plus')}</span>Add Team Members</button></li></ul>
        ${p.opts.length > 1 ? btn('compare', `Compare ${p.opts.length} Options`, 'soft wide') : ''}${ui.tried && !t.price ? '<p class="err">Add at least one person to continue.</p>' : ''}`,
      foot: money(t) + withCrm(p, btn('pnext', (p.opts.length > 1 ? `Use Option ${ui.opt + 1}` : 'Next: SOW') + ic('next'), '', 1)) };
  },
  compare() {
    const p = by('props', S.id), T = p.opts.map(t => total(t, ui.fixed)), live = T.map((t, i) => [t, i]).filter(([t]) => t.hrs), [a, b] = [...live].sort((a, b) => b[0].margin - a[0].margin), tie = !b || a[0].margin - b[0].margin < .05;
    const text = !b ? 'Add people to a second option to compare.' : tie ? 'These options keep the same margin.' : `Option ${a[1] + 1} keeps the most margin. It costs ${usd(Math.abs(a[0].cost - b[0].cost))} ${a[0].cost <= b[0].cost ? 'less' : 'more'} than option ${b[1] + 1}.`;
    return { bar: esc(by('opps', p.opp).name), extra: pstep(p, 1), title: 'Compare Teams',
      body: seg('Compare at', 'fixed', [['', 'As Configured', !ui.fixed], ['1', `Fixed ${usd(FEE)}`, ui.fixed]]) + `<p class="find">${text}</p>
        ${T.map((t, i) => { const c = t.price ? Math.min(100, t.cost / t.price * 100) : 0; return `<section class="card opt${i === p.sel ? ' picked' : ''}"><div class="row"><div class="grow"><h3>Option ${i + 1}</h3><p class="hint">${p.opts[i].map(([n, h]) => `${n.split(' ')[0]} ${h}h`).join(', ') || 'No one yet'}</p></div>${!tie && i === a[1] ? tag('Best Margin', 'good') : ''}</div>${money(t)}<div class="split" aria-hidden="true"><i style="width:${c}%"></i></div>${i === p.sel ? `<p class="inuse">${ic('check')}In the Proposal</p>` : btn('use', `Use Option ${i + 1}`, 'soft wide', i)}</section>`; }).join('')}`,
      foot: btn('back', 'Back to Team', 'alt') };
  },
  p2() {
    const p = by('props', S.id);
    return { bar: esc(by('opps', p.opp).name), extra: pstep(p, 2), title: 'Statement of Work', body: options(p, 'sow', 'How should the SOW start?', ['Standard Template', 'Copy a Past SOW', 'Attach a File Later'], 'Choose how the SOW starts to continue.'), foot: pfoot(p) + withCrm(p, btn('pnext', 'Next: Review' + ic('next'), '', 2)) };
  },
  p3() {
    const p = by('props', S.id), t = total(p.opts[p.sel]);
    return { bar: esc(by('opps', p.opp).name), extra: pstep(p, 3), title: 'Price by Person', sub: `${WEEKS} weeks`,
      body: `<ul class="group">${p.opts[p.sel].map(([n, h]) => who(n, `${PEOPLE[n][0]}, ${h} h/week`, `<strong>${usd(PEOPLE[n][1] * h * WEEKS)}</strong>`)).join('')}</ul><h2>Proposal</h2>${facts({ Billing: p.ent, 'Project Plan': p.plan, 'Team Option': `${p.sel + 1} of ${p.opts.length}`, SOW: p.sow })}<p class="hint">The opportunity in My CRM will show ${usd(t.price)} as its value.</p>`, foot: money(t) + withCrm(p, btn('confirm', 'Send Price')) };
  },
  sent() {
    const p = by('props', S.id), o = by('opps', p.opp);
    return { bar: 'My Pricing', title: 'Price Sent', body: `<div class="none sent">${ic('check')}<h3>${usd(o.val)} Is Now in My CRM</h3><p class="hint">${o.status === 'open' ? `${esc(o.name)} is still in ${STAGES[o.stage]}. Move the stage from the opportunity when you are ready.` : `The value of ${esc(o.name)} is updated.`}</p></div>`, foot: btn('toopp', 'Open in My CRM' + ic('next'), '', o.id) };
  }
};

/* ---------- bottom sheets: [title, content, class] ---------- */
const SH = {
  add: () => ['What Do You Want to Add?', `<div class="group">${choice('new', 'opps', 'list', 'New Opportunity', 'A project you can already describe')}${choice('new', 'leads', 'lead', 'New Lead', 'Early interest that needs a first call')}</div>`],
  choose() { return [`Choose ${LABEL[sheet.key]}`, `<div class="search">${ic('find')}<input id="ofind" type="search" autocomplete="off" placeholder="Search ${LABEL[sheet.key].toLowerCase()}" aria-label="Search ${LABEL[sheet.key].toLowerCase()}" value="${esc(sheet.find)}"></div><div class="scroll" id="olist">${optionRows()}</div>`, 'tall short']; },
  log() { const k = sheet.kind; return [{ call: 'Log a Call', meet: 'Log a Meeting', note: 'Add a Note' }[k], `<div><label for="cnote">${k === 'note' ? 'Note' : 'What Was Agreed?'}</label><textarea id="cnote"${sheet.bad ? ' class="bad-in" aria-invalid="true" aria-describedby="e-n"' : ''}></textarea>${sheet.bad ? '<p class="err" id="e-n">Write a few words before saving.</p>' : ''}</div>${btn('dolog', 'Save', 'wide')}`]; },
  close(o) {
    const lost = sheet.kind === 'lost';
    return ['Move to Closure', `${seg('Outcome', 'kind', [['won', ic('won') + 'Won', !lost], ['lost', ic('x') + 'Lost', lost]])}
      ${lost ? `<div><p class="label" id="l-reason">Reason</p>${picker('reason', sheet.reason, sheet.bad)}${sheet.bad ? '<p class="err" id="e-reason">Choose a reason to mark this as lost.</p>' : ''}</div>` : ''}
      <div><label for="cdate">Close Date</label><input type="date" id="cdate" max="${inDays(0)}" value="${esc(sheet.date || inDays(0))}"></div>
      <div><label for="cnote">Note (Optional)</label><textarea id="cnote">${esc(sheet.note || '')}</textarea></div>${btn('doclose', lost ? 'Mark as Lost' : 'Mark as Won', 'wide', o)}`];
  },
  reopen(id) {
    const o = by('opps', id);
    return ['Reopen Opportunity', `<p>It was lost on ${day(o.closed)}. Reason: ${o.reason}. How do you want to continue?</p><div class="group">${choice('doreopen', id + '|revise', 'tag', 'Revise the Price', 'Change the team or hours, then send a new price') + choice('doreopen', id + '|keep', 'redo', 'Keep the Same Price', `Go back to ${STAGES[o.was]} at ${usd(o.val)}`)}${choice('doreopen', id + '|lead', 'lead', 'Move Back to Leads', 'Not ready yet. Stay in touch and qualify it later')}</div>`];
  },
  stages() {
    const o = cur(), k = S.view, names = k === 'opp' ? STAGES : LEAD, open = o.status === 'open';
    return [k === 'opp' ? 'Opportunity Stages' : 'Lead Stages', `<ol class="group">${names.map((n, i) => `<li class="row about${open && i === o.stage ? ' now' : ''}"><span class="dot" aria-hidden="true">${i + 1}</span><span class="grow"><h3>${n}</h3><p class="hint">${ABOUT[k][i]}</p></span>${open && i === o.stage ? tag('Current', 'act') : ''}</li>`).join('')}</ol>${k === 'opp' && open && o.stage ? btn('prev', `Go Back to ${STAGES[o.stage - 1]}`, 'alt wide', o.id) : ''}`];
  },
  move(id) { const o = by('opps', id); return [`Move to ${STAGES[o.stage + 1]}`, `${MOVE[o.stage].map(f => field(f, ui.draft)).join('')}${btn('domove', `Move to ${STAGES[o.stage + 1]}`, 'wide', id)}`]; },
  needprice: id => ['Price Needed First', `<p>An opportunity moves to Closure when it is marked as won or lost. That needs a price from My Pricing.</p>${btn('price', 'Go to My Pricing' + ic('next'), 'wide', id)}`],
  leave: () => ['Leave Without Saving?', `<p>What you entered here will be lost.</p><div class="pair">${btn('leave', 'Discard', 'alt')}${btn('shut', 'Keep Editing')}</div>`],
  qualify(id) { const l = by('leads', id); return ['This Lead Will Become', `${facts({ Opportunity: l.name, Account: l.acc, Contact: l.who, 'Estimated Value': l.val ? usd(l.val) : 'Not set' })}<p class="hint">You’ll fill in the remaining required details next.</p>${btn('doqualify', 'Create Opportunity', 'wide', id)}`]; },
  disq(id) { return ['Disqualify This Lead?', `<p>Choose why. You can reactivate it later from the Disqualified list.</p><div class="group">${['Not a Fit', 'No Budget', 'No Reply', 'Wrong Time'].map(r => option('dodisq', `${id}|${r}`, r)).join('')}</div>`]; },
  newopt: () => ['Add a Team Option', `<p>Set up another team for this project, then compare the price, cost and margin of each.</p><div class="group">${choice('addopt', 'copy', 'copy', `Start From Option ${ui.opt + 1}`, 'Same people and hours, ready to change')}${choice('addopt', '', 'plus', 'Start With an Empty Team', 'Choose the people yourself')}</div>`],
  people: () => ['Add Team Members', `<div class="search">${ic('find')}<input id="pfind" type="search" placeholder="Search name or role" aria-label="Search people"></div><div class="scroll" id="plist">${peopleRows()}</div><div id="padd">${peopleAdd()}</div>`, 'tall'],
  member(i) { const [n, h] = by('props', S.id).opts[ui.opt][i], d = PEOPLE[n]; return [n, `${facts({ Role: d[0], 'Hours a Week': h, 'Hourly Rate': usd(d[1]), 'Price a Week': usd(d[1] * h), 'Cost a Week': usd(d[2] * h) })}${btn('drop', 'Remove From Team', 'danger wide', i)}`]; }
};
/* Keeps focus and scroll in place while a list inside a sheet is redrawn. */
const redraw = (id, html) => { const a = document.activeElement, k = a?.dataset?.a && a.dataset.a + '|' + a.dataset.v; $(id).innerHTML = html; if (k) [...document.querySelectorAll(id + ' [data-a]')].find(b => b.dataset.a + '|' + b.dataset.v === k)?.focus({ preventScroll: true }); };
const optionRows = () => {
  const k = sheet.key, key = k === 'leadacc' ? 'acc' : k, now = k === 'reason' ? sheet.parent.reason : k === 'leadacc' ? '' : ui.draft[k], f = sheet.find.trim(), list = OPTS[key].filter(x => x.toLowerCase().includes(f.toLowerCase()));
  const add = f && ['acc', 'who'].includes(key) && !OPTS[key].some(x => x.toLowerCase() === f.toLowerCase());
  return list.length || add ? `<div class="group">${list.map(x => option('chosen', `${k}|${x}`, x, x === now)).join('')}${add ? `<button class="row add" data-a="chosen" data-v="${esc(k + '|' + f)}"><span class="tile">${ic('plus')}</span>Add “${esc(f)}”</button>` : ''}</div>` : none('No Matches', 'Try another word.');
};
/* People picker: search, tick several, add together */
const peopleFound = () => { const t = by('props', S.id).opts[ui.opt].map(m => m[0]), f = sheet.find.trim().toLowerCase(); return Object.keys(PEOPLE).filter(n => !t.includes(n) && (n + ' ' + PEOPLE[n][0]).toLowerCase().includes(f)); };
const tickRow = (a, v, on, inner) => `<button class="row" role="checkbox" aria-checked="${on}" data-a="${a}" data-v="${v}"><span class="box">${ic('check')}</span>${inner}</button>`;
const peopleRows = () => { const f = peopleFound(); return f.length ? `<div class="group">${tickRow('tickall', '', f.every(n => sheet.sel.includes(n)), `<b class="grow">Select All</b><span class="hint">${f.length} ${f.length > 1 ? 'people' : 'person'}</span>`)}${f.map(n => tickRow('tick', n, sheet.sel.includes(n), `${ava(n)}<span class="grow"><h3>${n}</h3><p class="hint">${PEOPLE[n][0]}</p></span><strong>$${PEOPLE[n][1]}/hr</strong>`)).join('')}</div>` : sheet.find ? none('No One Matches', 'Try another name or role.') : none('Everyone Is on This Team'); };
const peopleAdd = () => { const n = sheet.sel.length; return `<button class="btn wide" data-a="dojoin" data-v=""${n ? '' : ' disabled'}>${n ? `Add ${n} ${n > 1 ? 'People' : 'Person'}` : 'Select People to Add'}</button>`; };
const drawPeople = () => { redraw('#plist', peopleRows()); $('#padd').innerHTML = peopleAdd(); };
/* Typed hours: totals follow while typing; the value is checked when leaving the field */
const hours = (el, done) => {
  const m = by('props', S.id).opts[ui.opt][el.dataset.h], n = /^\d+$/.test(el.value.trim()) ? +el.value : NaN;
  if (n >= 1 && n <= MAXH) m[1] = n;
  else if (done) { if (n > MAXH) m[1] = MAXH; toast(`Enter 1 to ${MAXH} hours a week`); }
  if (done) el.value = m[1];
  const [less, more] = el.parentNode.querySelectorAll('button'); less.disabled = m[1] <= 5; more.disabled = m[1] >= MAXH;
  $('.foot .money').outerHTML = money(total(by('props', S.id).opts[ui.opt]));
};

/* Read aloud on the back button, so screen reader users know where it goes. */
const NAME = { today: 'Today', opps: 'Opportunities', leads: 'Leads', props: 'Proposals', opp: 'Opportunity', lead: 'Lead', prop: 'Proposal', p0: 'Details', p1: 'Delivery Team', p2: 'Statement of Work', p3: 'Review', compare: 'Compare Teams' };
const backTo = () => {
  if (S.view === 'form' && ui.trail.length) return FORM[ui.trail.at(-1)][0];
  const b = back.at(-1);
  return !b ? (S.app === 'crm' ? 'Today' : 'Proposals') : b.app !== S.app ? (b.app === 'crm' ? 'My CRM' : 'My Pricing') : NAME[b.view];
};
/* ---------- render ---------- */
const wide = matchMedia('(min-width: 640px) and (min-height: 560px)');
wide.addEventListener('change', () => render());
const idOf = el => el?.dataset?.k || (el?.dataset?.a && el.dataset.a + '|' + el.dataset.v);
const render = moved => {
  const v = V[S.view](), key = idOf(document.activeElement), y = $('main')?.scrollTop || 0, root = !!v.root;
  document.body.className = S.app + (q.has('framed') || wide.matches ? ' framed' : '') + (q.has('do') ? ' still' : '');
  const heading = `<h1 tabindex="-1">${v.title}</h1>${v.sub ? `<p>${v.sub}</p>` : ''}`;
  $('#app').innerHTML = `<header><div class="sys" aria-hidden="true"><span>9:41</span><svg viewBox="0 0 66 13" fill="currentColor"><rect y="8" width="3" height="5" rx="1"/><rect x="4.500" y="5.500" width="3" height="7.500" rx="1"/><rect x="9" y="3" width="3" height="10" rx="1"/><rect x="13.500" width="3" height="13" rx="1"/><path d="M29 13l-2.800-3.200a4.200 4.200 0 015.600 0zM24.300 7.600a7 7 0 019.400 0l1.300-1.500a9 9 0 00-12 0zM21.700 4.600a11 11 0 0114.600 0L37.600 3a13 13 0 00-17.200 0z"/><rect x="42.500" y=".5" width="20" height="12" rx="3.500" fill="none" stroke="currentColor" opacity=".45"/><rect x="44" y="2" width="15" height="9" rx="2.200"/><path d="M64 4.500v4c1-.4 1.500-1.100 1.500-2s-.5-1.600-1.500-2z" opacity=".5"/></svg></div>
    <div class="bar${root ? ' root' : ''}">${root ? `<b><span class="logo">${ic(S.app === 'crm' ? 'list' : 'tag')}</span>${v.root}</b>` : `<button class="icon" data-a="back" aria-label="Back to ${backTo()}">${ic('back')}</button><b>${v.bar}</b>`}${v.tabs ? `<button class="icon new" data-a="new" data-v="${S.view}" aria-label="${v.tabs}">${ic('plus')}</button>` : '<span></span>'}</div>${v.extra || `<div class="lead">${heading}</div>`}</header><main>${v.extra && v.title ? `<div class="headline">${heading}</div>` : ''}${v.body}</main>${v.foot ? `<div class="foot">${v.foot}</div>` : ''}${root ? `<nav aria-label="Main">${[['today', 'home', 'Today'], ['opps', 'list', 'Opportunities'], ['leads', 'lead', 'Leads'], ['props', 'tag', 'Pricing']].map(([a, i, l]) => `<button data-a="tab" data-v="${a}"${S.view === a ? ' aria-current="page"' : ''}>${ic(i)}${l}</button>`).join('')}</nav>` : ''}`;
  if (moved) { if (moved !== 'boot') $('h1').focus({ preventScroll: true }); }
  else { $('main').scrollTop = y; if (key && !sheet) [...document.querySelectorAll('[data-a]')].find(b => idOf(b) === key)?.focus({ preventScroll: true }); }
  if (sheet) {
    const fresh = !$('.sheet'), [t, b, cls = ''] = SH[sheet.n](sheet.v);
    $('#layer').innerHTML = `<div class="veil"><div class="sheet ${cls}" role="dialog" aria-modal="true" aria-label="${esc(t)}"${fresh ? '' : ' style="animation:none"'}><div class="top"><h2 tabindex="-1">${t}</h2><button class="icon" data-a="shut" aria-label="Close">${ic('x')}</button></div>${b}</div></div>`;
    $('#olist [aria-pressed=true]')?.scrollIntoView({ block: 'nearest' });
    if (moved !== 'boot') (fresh ? $('.sheet h2') : [...document.querySelectorAll('.sheet [data-a]')].find(b => idOf(b) === key) || $('#f-reason') || $('.sheet h2')).focus();
  } else $('#layer').innerHTML = '';
  $('#app').inert = !!sheet;
  $('#toast').style.bottom = (($('.foot') || $('nav'))?.offsetHeight || 16) + 12 + 'px';
};
const hush = () => $('#toast').classList.remove('show');
const show = (view, id, app) => { hush(); ui.tab = 'details'; ui.tried = false; sheet = null; S = { app, view, id: +id }; render(true); };
/* Back always follows the route the person took. Opening a screen that is already on the route returns to it, so nobody goes round in circles. */
const same = (b, view, id, app) => b.view === view && b.id === +id && b.app === app;
const go = (view, id = 0, app = S.app) => {
  const i = back.findIndex(b => same(b, view, id, app));
  if (i >= 0) back.length = i; else if (S.view !== 'sent') back.push({ ...S, y: $('main').scrollTop, tab: ui.tab });
  show(view, id, app);
};
const swap = (view, id = 0, app = S.app) => { back = back.filter(b => !same(b, view, id, app)); show(view, id, app); };
const leave = () => { S = back.pop() || { app: S.app, view: S.app === 'crm' ? 'today' : 'props', id: 0 }; sheet = null; ui.tried = false; ui.tab = S.tab || 'details'; render(true); $('main').scrollTop = S.y || 0; };
const open = (n, v, more) => { hush(); if (!sheet) opener = idOf(document.activeElement); sheet = { n, v: +v, ...more }; render(); };
const shut = () => { sheet = sheet.parent || null; render(); if (!sheet) [...document.querySelectorAll('#app [data-a]')].find(b => idOf(b) === opener)?.focus(); };
const done = msg => { sheet = null; render(true); $('main').scrollTop = 0; toast(msg); };
let tid; const toast = t => { $('#toast').textContent = t; $('#toast').classList.add('show'); clearTimeout(tid); tid = setTimeout(hush, 2600); };
const cutAt = v => { const i = v.indexOf('|'); return [v.slice(0, i), v.slice(i + 1)]; };
/* Opens the team step again, keeping the old price for reference. The stage stays where it is. */
const reprice = o => { const p = propOf(o); p.stage = 1; o.last = o.val; o.val = 0; o.note = ''; return p; };

const A = {
  back() {
    hush();
    if (S.view === 'form' && ui.trail.length) { ui.step = ui.trail.pop(); ui.tried = false; render(true); return; }
    if (['form', 'leadform'].includes(S.view) && JSON.stringify(ui.draft) !== ui.base) return open('leave', 0);
    leave();
  },
  leave, stages() { open('stages', 0); },
  tab(v) { back = []; ui.stage = 'All'; ui.find = ''; ui.leads = 'open'; ui.sent = ''; swap(v, 0, v === 'props' ? 'pricing' : 'crm'); }, opp(v) { go('opp', v); }, lead(v) { go('lead', v); }, stage(v) { ui.stage = v; render(); }, leadtab(v) { ui.leads = v; render(); }, otab(v) { ui.tab = v; render(); }, shut,
  new(v) { if (v === 'today') return open('add', 0); ui.draft = {}; ui.base = '{}'; ui.trail = []; ui.then = ''; ui.step = 0; go(v === 'leads' ? 'leadform' : 'form'); },
  /* dropdowns */
  choose(v) { if (sheet) { sheet.note = $('#cnote')?.value; sheet.date = $('#cdate')?.value; } open('choose', 0, { key: v, find: '', parent: sheet }); },
  chosen(v) {
    const [k, x] = cutAt(v), key = k === 'leadacc' ? 'acc' : k;
    if (!OPTS[key].includes(x)) OPTS[key].push(x);
    if (k === 'leadacc') { const l = by('leads', S.id); l.acc = x; return done('Account added'); }
    if (k === 'reason') { sheet.parent.reason = x; sheet.parent.bad = false; } else ui.draft[k] = x;
    shut();
  },
  /* leads */
  savelead() {
    const d = ui.draft;
    if (!d.name?.trim() || !d.who) { ui.tried = true; render(); $('.bad-in')?.focus(); return; }
    const l = lead({ id: nid('leads'), name: d.name.trim(), who: d.who, acc: d.acc || '', val: +String(d.val || '').replace(/\D/g, '') });
    db.leads.unshift(l); ui.leads = 'open'; swap('lead', l.id); toast('Lead created');
  },
  qualify(v) { open('qualify', v); }, disq(v) { open('disq', v); },
  dodisq(v) { const [id, r] = cutAt(v), l = by('leads', id); l.status = 'disq'; l.reason = r; l.back = ''; say(l, 'check', `Disqualified: ${r}`); done('Lead disqualified'); },
  reactivate(v) { const l = by('leads', v); l.status = 'open'; l.wait = 0; l.back = 'Reactivated today'; ui.leads = 'open'; say(l, 'redo', 'Lead reactivated'); done('Lead reactivated'); },
  doqualify(v) {
    const l = by('leads', v), id = nid('opps'), o = full({ id, name: l.name, acc: l.acc, who: l.who, pr: '', area: '', ind: '', lead: l.id });
    l.status = 'qualified'; l.stage = 2; l.opp = id; l.back = ''; say(l, 'check', 'Qualified into an opportunity'); say(o, 'check', 'Created from a lead');
    db.opps.unshift(o); swap('opp', id); toast('Lead qualified. Opportunity created.');
  },
  /* activity, for leads and opportunities */
  log(v) { open('log', S.id, { kind: v }); },
  dolog() {
    const x = $('#cnote').value.trim(), o = cur(), first = S.view === 'lead' && o.status === 'open' && !o.stage && sheet.kind !== 'note';
    if (!x) { sheet.bad = true; render(); $('#cnote').focus(); return; }
    say(o, sheet.kind, x);
    if (first) { o.stage = 1; done('Saved. Lead marked as contacted.'); } else { shut(); toast('Saved to activity'); }
  },
  /* opportunities */
  finish(v) { ui.then = ''; ui.draft = { ...by('opps', v) }; ui.base = JSON.stringify(ui.draft); ui.trail = []; ui.step = Math.max(0, FORM.findIndex((_, i) => fieldsAt(i, ui.draft).some(f => !ui.draft[f[0]]))); go('form'); },
  gostep(v) { const i = ui.trail.indexOf(+v); if (i >= 0) ui.trail.length = i; else ui.trail.push(ui.step); ui.step = +v; ui.tried = false; render(true); },
  chip(v) { const [k, x] = cutAt(v); ui.draft[k] = x; render(); },
  step() {
    if (fieldsAt(ui.step, ui.draft).some(f => !String(ui.draft[f[0]] || '').trim())) { ui.tried = true; render(); ($('.bad-in') || $('.err')?.parentNode.querySelector('button'))?.focus(); return; }
    ui.tried = false;
    const n = nextStep();
    if (n > 0) { ui.trail.push(ui.step); ui.step = n; render(true); $('main').scrollTop = 0; return; }
    const d = ui.draft, had = d.id;
    if (had) Object.assign(by('opps', had), d); else db.opps.unshift(full({ ...d, id: d.id = nid('opps') }));
    swap('opp', d.id); toast(had ? 'Details saved' : 'Opportunity created');
    if (ui.then) { ui.then = ''; A.move(d.id); }
  },
  price(v) {
    const o = by('opps', v); if (o.status === 'lost') return;
    if (o.status === 'open' && missing(o).length) return toast('Fill the required details first');
    let p = db.props.find(p => p.opp === +v); if (!p) db.props.unshift(p = { id: nid('props'), opp: +v, stage: 0, ent: '', plan: '', sel: 0, sow: '', opts: [[]] }); go('prop', p.id, 'pricing'); },
  move(v) {
    const o = by('opps', v);
    if (missing(o).length) { A.finish(v); ui.then = 'move'; return render(); }
    if (!o.stage) return A.domove(v);
    if (o.stage === 3) return o.val ? open('close', v, { kind: 'won' }) : open('needprice', v);
    ui.draft = { ...o }; ui.tried = false; open('move', v);
  },
  domove(v) {
    const o = by('opps', v), f = MOVE[o.stage] || [];
    if (f.some(([k, , , optional]) => !optional && wrong(k, ui.draft[k]))) { ui.tried = true; render(); ($('.sheet .bad-in') || $('.sheet .err')?.parentNode.querySelector('button'))?.focus(); return; }
    for (const [k] of f) o[k] = ui.draft[k];
    ui.tried = false; o.stage++; o.note = ''; o.prob = Math.max(+o.prob, PROB[o.stage]);
    say(o, 'check', `Moved to ${STAGES[o.stage]}`); done(`Moved to ${STAGES[o.stage]}`);
  },
  prev(v) { const o = by('opps', v); o.stage--; say(o, 'redo', `Moved back to ${STAGES[o.stage]}`); done(`Moved back to ${STAGES[o.stage]}`); },
  won(v) { open('close', v, { kind: 'won' }); }, lost(v) { open('close', v, { kind: 'lost' }); },
  kind(v) { sheet.note = $('#cnote').value; sheet.date = $('#cdate').value; sheet.kind = v; sheet.bad = false; render(); },
  doclose(v) {
    const o = by('opps', v), lost = sheet.kind === 'lost', note = $('#cnote').value.trim(), typed = $('#cdate').value, date = typed && typed <= inDays(0) ? typed : inDays(0);
    if (lost && !sheet.reason) { sheet.note = note; sheet.date = date; sheet.bad = true; render(); $('#f-reason').focus(); return; }
    o.was = o.stage; o.status = sheet.kind; o.reason = lost ? sheet.reason : ''; o.closed = date; o.wasProb = o.prob; o.prob = lost ? 0 : 100; o.stage = 4; o.note = '';
    if (note) say(o, 'note', note);
    say(o, 'check', lost ? `Marked as lost: ${o.reason}` : 'Marked as won'); done(`${o.name} marked as ${o.status}`);
  },
  reopen(v) { open('reopen', v); },
  doreopen(v) {
    const [id, how] = cutAt(v), o = by('opps', id);
    if (how === 'lead') {
      let l = o.lead && by('leads', o.lead);
      if (!l) { db.leads.unshift(l = lead({ id: nid('leads'), name: o.name, who: o.who, acc: o.acc, src: 'Lost Opportunity' })); o.lead = l.id; }
      Object.assign(l, { status: 'open', stage: 1, wait: 0, val: o.val || l.val, back: 'Back from lost' }); ui.leads = 'open';
      say(l, 'redo', `Back in leads. Last lost on: ${o.reason}`); say(o, 'redo', 'Moved back to leads'); swap('lead', l.id); toast('Moved back to leads'); return;
    }
    o.status = 'open'; o.stage = o.was; o.prob = o.wasProb;
    if (how === 'revise') reprice(o); else o.note = 'Reopened today';
    say(o, 'redo', how === 'revise' ? 'Reopened to revise the price' : 'Opportunity reopened'); done('Opportunity reopened');
  },
  toopp(v) { go('opp', v, 'crm'); },
  /* pricing */
  prop(v) { go('prop', v); }, sent(v) { ui.sent = v; render(); },
  revise(v) { const o = by('opps', v), p = reprice(o); say(o, 'redo', 'Price being revised'); ui.opt = p.sel; go('p1', p.id); toast('Change the team, then send the new price'); },
  pstage(v) { if (by('opps', by('props', S.id).opp).status === 'lost') return; ui.opt = by('props', S.id).sel; go('p' + v, S.id); },
  pjump(v) { ui.opt = by('props', S.id).sel; (v < S.view[1] && !back.some(b => b.view === 'p' + v) ? swap : go)('p' + v, S.id); },
  pick(v) { const [k, x] = cutAt(v); by('props', S.id)[k] = x; render(); },
  pnext(v) {
    const p = by('props', S.id), ok = [p.ent && p.plan, total(p.opts[ui.opt]).price, p.sow][v];
    if (!ok) { ui.tried = true; render(); $('.err')?.scrollIntoView({ block: 'center' }); toast($('.err')?.textContent || ''); return; }
    if (+v === 1) p.sel = ui.opt;
    p.stage = Math.max(p.stage, +v + 1); ui.opt = p.sel; go('p' + (+v + 1), p.id);
  },
  opt(v) { ui.opt = +v; render(); }, newopt() { open('newopt', 0); },
  addopt(v) { const p = by('props', S.id), from = ui.opt + 1; p.opts.push(v ? p.opts[ui.opt].map(m => [...m]) : []); ui.opt = p.opts.length - 1; done(v ? `Option ${ui.opt + 1} starts with the team from option ${from}` : `Option ${ui.opt + 1} added. Choose its people.`); },
  hrs(v) { const [i, d] = v.split('|'), m = by('props', S.id).opts[ui.opt][i]; m[1] = d > 0 ? Math.min(MAXH, (Math.floor(m[1] / 5) + 1) * 5) : Math.max(5, (Math.ceil(m[1] / 5) - 1) * 5); render(); },
  member(v) { open('member', v); }, drop(v) { const [m] = by('props', S.id).opts[ui.opt].splice(+v, 1); done(m[0] + ' removed'); },
  people() { open('people', 0, { sel: [], find: '' }); },
  tick(v) { sheet.sel = sheet.sel.includes(v) ? sheet.sel.filter(n => n !== v) : [...sheet.sel, v]; drawPeople(); },
  tickall() { const f = peopleFound(), all = f.every(n => sheet.sel.includes(n)); sheet.sel = all ? sheet.sel.filter(n => !f.includes(n)) : [...new Set([...sheet.sel, ...f])]; drawPeople(); },
  dojoin() { const n = sheet.sel; by('props', S.id).opts[ui.opt].push(...n.map(x => [x, 20])); done(`${n.length > 1 ? n.length + ' people' : n[0]} added at 20 hours a week`); },
  compare() { go('compare', S.id); }, fixed(v) { ui.fixed = !!v; render(); },
  use(v) { by('props', S.id).sel = ui.opt = +v; render(); toast(`Option ${+v + 1} is now in the proposal`); },
  confirm() { const p = by('props', S.id), o = by('opps', p.opp); p.stage = 4; o.val = total(p.opts[p.sel]).price; o.last = 0; say(o, 'tag', `Price of ${usd(o.val)} received`); back = back.filter(b => !/^p\d|compare/.test(b.view)); swap('sent', p.id); }
};
document.addEventListener('click', e => { if (e.target.classList.contains('veil')) return shut(); const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b.dataset.v); });
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.dataset?.h) return e.target.blur();
  if (!sheet) return;
  if (e.key === 'Escape') { e.preventDefault(); shut(); }
  if (e.key === 'Tab') { const f = [...document.querySelectorAll('.sheet button:not(:disabled),.sheet input,.sheet textarea')], a = document.activeElement; if (e.shiftKey && (a === f[0] || !f.includes(a))) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && a === f.at(-1)) { e.preventDefault(); f[0].focus(); } }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'find') { ui.find = t.value; $('#cards').innerHTML = oppCards(); }
  if (t.id === 'pfind') { sheet.find = t.value; drawPeople(); }
  if (t.id === 'ofind') { sheet.find = t.value; redraw('#olist', optionRows()); }
  if (t.dataset.h) hours(t);
  if (t.dataset.f) { ui.draft[t.dataset.f] = t.value; if ($('#count')) $('#count').textContent = tally(ui.draft); }
});
document.addEventListener('change', e => { if (e.target.dataset.h) hours(e.target, true); });
document.addEventListener('focusin', e => { if (e.target.dataset?.h) e.target.select(); });
/* Deep links used for the case study screenshots, e.g. ?app=crm&do=opp:2,won:2 */
render('boot');
for (const s of (q.get('do') || '').split(',').filter(Boolean)) { const i = s.indexOf(':'), a = i < 0 ? s : s.slice(0, i); if (Object.hasOwn(A, a)) A[a](i < 0 ? '' : s.slice(i + 1)); }
if (q.has('do')) { document.activeElement?.blur(); hush(); }
}
