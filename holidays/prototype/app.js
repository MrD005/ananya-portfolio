(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), layer = $('#layer'), toastBox = $('#toast');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const copy = o => JSON.parse(JSON.stringify(o));
const sum = a => a.reduce((x, y) => x + y, 0);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/* ---------- icons ---------- */
const I = {
  menu: 'M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z', more: 'M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  flight: 'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z',
  bed: 'M7 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9a4 4 0 0 0-4-4z',
  trip: 'M13 4.1V3h-2v1.100C8 4.500 5.900 6.500 5.500 9h13C18.100 6.500 16 4.500 13 4.100zM11 10h2v6h-2zM2 16h5l5 2h6a1.800 1.800 0 0 1 0 3.500H8L2 19.500z',
  store: 'M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z',
  money: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1.410 16.090V20h-2.670v-1.930c-1.710-.36-3.160-1.460-3.270-3.400h1.960c.1 1.050.82 1.870 2.650 1.870 1.960 0 2.400-.98 2.400-1.590 0-.83-.44-1.610-2.670-2.140-2.480-.6-4.180-1.620-4.180-3.670 0-1.720 1.390-2.840 3.110-3.210V4h2.670v1.950c1.860.45 2.790 1.860 2.850 3.390H14.300c-.05-1.110-.64-1.870-2.220-1.870-1.500 0-2.400.68-2.400 1.640 0 .84.65 1.390 2.670 1.910s4.180 1.390 4.180 3.910c-.01 1.830-1.380 2.830-3.120 3.160z',
  phone: 'M6.620 10.790a15.050 15.050 0 0 0 6.590 6.590l2.200-2.200a1 1 0 0 1 1.020-.24c1.120.37 2.330.57 3.570.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020z',
  bell: 'M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6v-5c0-3.070-1.640-5.640-4.500-6.320V4a1.500 1.500 0 0 0-3 0v.68C7.630 5.360 6 7.920 6 11v5l-2 2v1h16v-1z',
  wallet: 'M21 7.280V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2.280A2 2 0 0 0 22 15V9a2 2 0 0 0-1-1.720zM20 9v6h-7V9zM5 19V5h14v2h-6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h6v2zM16 10.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z',
  chat: 'M4 2h16a2 2 0 0 1 2 2v18l-4-4H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z',
  cal: 'M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14zM12 12h5v5h-5z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.250 7 13 7 13s7-7.750 7-13a7 7 0 0 0-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z',
  edit: 'M3 17.250V21h3.750L17.810 9.940l-3.750-3.750zM20.710 7.040a1 1 0 0 0 0-1.410l-2.340-2.340a1 1 0 0 0-1.410 0l-1.830 1.830 3.750 3.750z',
  car: 'M18.920 6.010A1.500 1.500 0 0 0 17.500 5h-11c-.66 0-1.210.42-1.420 1.010L3 12v8a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-8zM6.500 16a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zm11 0a1.500 1.500 0 1 1 0-3 1.500 1.500 0 0 1 0 3zM5 11l1.500-4.500h11L19 11z',
  food: 'M11 9H9V2H7v7H5V2H3v7c0 2.120 1.660 3.840 3.750 3.970V22h2.500v-9.030C11.340 12.840 13 11.120 13 9V2h-2zm5-3v8h2.500v8H21V2c-2.760 0-5 2.240-5 4z',
  search: 'M15.500 14h-.79l-.28-.27a6.500 6.500 0 1 0-.7.7l.27.28v.79l5 4.990L20.490 19zm-6 0a4.500 4.500 0 1 1 0-9 4.500 4.500 0 0 1 0 9z',
  grip: 'M9 4a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm6 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM9 10.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm6 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM9 17a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm6 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z',
  x: 'M19 6.410 17.590 5 12 10.590 6.410 5 5 6.410 10.590 12 5 17.590 6.410 19 12 13.410 17.590 19 19 17.590 13.410 12z',
  back: 'M20 11H7.830l5.590-5.590L12 4l-8 8 8 8 1.410-1.410L7.830 13H20z', next: 'M12 4l-1.410 1.410L16.170 11H4v2h12.170l-5.580 5.590L12 20l8-8z',
  up: 'M7.410 15.410 12 10.830l4.590 4.580L18 14l-6-6-6 6z', down: 'M7.410 8.590 12 13.170l4.590-4.580L18 10l-6 6-6-6z', right: 'M10 6 8.590 7.410 13.170 12l-4.580 4.590L10 18l6-6z',
  plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z', minus: 'M5 11h14v2H5z', tick: 'M9 16.170 4.830 12l-1.420 1.410L9 19 21 7l-1.410-1.410z',
  pdf: 'M19 9h-4V3H9v6H5l7 7zM5 18v2h14v-2z', bin: 'M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM19 4h-3.500l-1-1h-5l-1 1H5v2h14z',
  star: 'M12 17.270 18.180 21l-1.640-7.030L22 9.240l-7.190-.61L12 2 9.190 8.630 2 9.240l5.460 4.730L5.820 21z',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.250 3.150.75-1.230-4.500-2.670z',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-2.670 0-8 1.340-8 4v2h16v-2c0-2.660-5.330-4-8-4z',
  help: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 17h-2v-2h2zm2.070-7.750-.9.92C13.450 12.900 13 13.500 13 15h-2v-.5c0-1.100.45-2.100 1.170-2.830l1.240-1.260A2 2 0 1 0 10 9H8a4 4 0 1 1 7.070 2.250z',
  mail: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z',
  boat: 'M20 21c-1.390 0-2.780-.47-4-1.320-2.440 1.710-5.560 1.710-8 0C6.780 20.530 5.390 21 4 21H2v2h2c1.380 0 2.740-.35 4-.99a8.750 8.750 0 0 0 8 0c1.260.65 2.620.99 4 .99h2v-2zM3.950 19H4c1.600 0 3.020-.88 4-2 .98 1.120 2.400 2 4 2s3.020-.88 4-2c.98 1.120 2.400 2 4 2h.05l1.900-6.680a1 1 0 0 0-.66-1.280L20 10.620V6a2 2 0 0 0-2-2h-3V1H9v3H6a2 2 0 0 0-2 2v4.620l-1.290.42a1 1 0 0 0-.66 1.280zM6 6h12v3.970L12 8 6 9.970z'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const wa = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-3 .8.8-2.9A8 8 0 1 1 12 20z"/><path transform="translate(6.3 6.3) scale(.475)" d="' + I.phone + '"/></svg>';
const stars = n => `<span class="stars" role="img" aria-label="${n} star">${ic('star').repeat(n)}</span>`;
const img = (n, c = '', alt = '') => `<img class="${c}" src="img/${n}.webp" alt="${esc(alt)}">`;

/* ---------- dates and money ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const day = (s, n = 0) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d + n); };
const MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), WK = 'Sun Mon Tue Wed Thu Fri Sat'.split(' ');
const dm = d => `${d.getDate()} ${MON[d.getMonth()]}`;
const full = d => `${WK[d.getDay()]}, ${dm(d)} ${String(d.getFullYear()).slice(2)}`;
const today = iso(new Date()), ahead = n => iso(day(today, n));
const inr = n => `INR ${Math.round(n).toLocaleString('en-IN')}`;
const usd = n => `USD ${Math.round(n / RATE).toLocaleString('en-US')}`;
const clock = h => { const m = Math.round((h % 1) * 60), H = Math.floor(h); return `${H % 12 || 12}:${String(m).padStart(2, '0')} ${H % 24 < 12 ? 'AM' : 'PM'}`; };
const time12 = t => { const [h, m] = t.split(':').map(Number); return clock(h + m / 60); };
const r10 = n => Math.round(n / 10) * 10;

/* ---------- quote model ---------- */
let nextId = 2043;
const pax = q => sum(q.rooms), nights = q => sum(q.stops.map(s => s.nights));
const cityOf = (q, s) => DEST[q.dest].stops.find(x => x.city === s.city);
const hotelOf = (q, s) => cityOf(q, s).hotels[s.hotel];
const sightOf = (q, s, x) => cityOf(q, s).sights[x.id];
const starts = q => { let n = 0; return q.stops.map(s => { const a = n; n += s.nights; return a; }); };
const gate = (q, end) => { const s = q.stops[end ? q.stops.length - 1 : 0], c = cityOf(q, s); return c.air ? [c.air, c.code] : [DEST[q.dest].air, DEST[q.dest].code]; }; // airport nearest the first or last city
const lastDay = (q, i) => q.stops[i].nights - (i === q.stops.length - 1 ? 0 : 1); // last city also has the departure day
const cabsNeeded = q => Math.ceil(pax(q) / 4);
const typed = (q, t) => q.transfer.type === 'Private' ? `Private | ${plural(q.transfer.cabs, 'cab')}` : 'Shared coach';

function freeDays(n) { return n === 1 ? [0] : Array.from({ length: n - 1 }, (_, i) => i + 1); }
function newStop(dest, c, n, star) {
  const C = DEST[dest].stops[c], h = star ? C.hotels.findIndex(x => x[2] === star) : 0;
  return { city: C.city, nights: n, hotel: Math.max(0, h), room: 0, sights: freeDays(n).slice(0, C.sights.length).slice(0, 4).map((d, i) => ({ id: i, type: 'SIC', day: d })) };
}
function newQuote(f) {
  const D = DEST[f.dest], k = Math.max(1, Math.min(D.start, Math.floor(f.nights / 2))), base = Math.floor(f.nights / k), extra = f.nights % k;
  return { id: 'QT-' + nextId++, dest: f.dest, date: f.date, rooms: [...f.rooms], stops: Array.from({ length: k }, (_, i) => newStop(f.dest, i, base + (i < extra ? 1 : 0), +f.star || 0)),
    transfer: { type: 'Private', cabs: Math.ceil(sum(f.rooms) / 4), arrive: '16:50', depart: '20:30' }, flights: true, markup: 1500, status: 'Draft', chat: [] };
}
const hotelCost = (q, s, h, r = s.room) => h == null && s.off ? 0 : r10(cityOf(q, s).hotels[h ?? s.hotel][4] * ROOMS[r][2]) * s.nights * q.rooms.length;
const sightCost = (q, s, x) => r10(sightOf(q, s, x)[1] * TYPES[x.type][1]) * pax(q);
const airportCost = q => q.transfer.type === 'Private' ? q.transfer.cabs * 1900 : pax(q) * 550; // one way
const transferCost = q => airportCost(q) * 2 + sum(q.stops.slice(1).map(s => cityOf(q, s).leg[2])) * pax(q);
function price(q) {
  const p = { hotel: sum(q.stops.map(s => hotelCost(q, s))), sight: sum(q.stops.flatMap(s => s.sights.map(x => sightCost(q, s, x)))), transfer: transferCost(q), flight: q.flights ? DEST[q.dest].fly * pax(q) : 0 };
  p.net = p.hotel + p.sight + p.transfer + p.flight; p.total = p.net + q.markup; return p;
}
const title = q => q.name || `${nights(q)}N ${q.dest}`;
const span = q => `${dm(day(q.date))} - ${dm(day(q.date, nights(q)))}`;
const guests = q => `${plural(q.rooms.length, 'Room')}, ${plural(pax(q), 'Guest')}`;
function clash(q, s, x) {
  const [n, , a, l] = sightOf(q, s, x);
  const o = s.sights.find(y => y !== x && y.day === x.day && (([, , b, m]) => a < b + m && b < a + l)(sightOf(q, s, y)));
  return o ? sightOf(q, s, o)[0] : '';
}
function calmDay(s, last) { // day with the least planned
  const d = freeDays(s.nights); return d.sort((a, b) => s.sights.filter(x => x.day === a).length - s.sights.filter(x => x.day === b).length || a - b)[0] ?? Math.min(0, last);
}

/* ---------- state ---------- */
const seed = (o, more) => Object.assign(newQuote(o), more);
const S = { screen: 'home', all: false, inquiry: false, err: {}, open: '', filter: null,
  form: { mode: 'Instant Quote', dest: 'Dubai', rooms: [2], star: '', date: ahead(21), nights: 4, note: '' } };
const link = new URLSearchParams(location.search); // ?dest=Thailand&nights=6#quote opens a ready quote
if (DEST[link.get('dest')]) S.form.dest = link.get('dest');
if (+link.get('nights') > 0 && +link.get('nights') < 15) S.form.nights = Math.floor(+link.get('nights'));
nextId = 2038;
S.quotes = [
  seed({ dest: 'Maldives', rooms: [2, 2], date: ahead(48), nights: 3 }, { name: 'Adaraan Club Ranahali', status: 'Reply Now', chat: [['Expert', 'The beach villa is available on your dates. Shall I hold it for 24 hours?']] }),
  seed({ dest: 'Kerala', rooms: [2, 2], date: ahead(33), nights: 4 }, { status: 'Need Customization' }),
  seed({ dest: 'Kerala', rooms: [2, 2], date: ahead(40), nights: 3 }, { status: 'Need Customization' }),
  seed({ dest: 'Bali', rooms: [2], date: ahead(62), nights: 5 }, { status: 'Shared' }),
  seed({ dest: 'Thailand', rooms: [3, 2], date: ahead(75), nights: 6 }, { status: 'Draft' })
];
let q = null, M = null, undoTo = null;

/* ---------- shared pieces ---------- */
const btn = (a, label, cls = 'pill', more = '') => `<button type="button" class="${cls}" data-a="${a}" ${more}>${label}</button>`;
const step = (a, v, min, max, label, more = '') => `<span class="step" role="group" aria-label="${esc(label)}">
  <button type="button" data-a="${a}" data-by="-1" ${more} data-k="${a}-${label}" aria-label="Fewer: ${esc(label)}" ${v <= min ? 'disabled' : ''}>${ic('minus')}</button><b>${v}</b>
  <button type="button" data-a="${a}" data-by="1" ${more} data-k="${a}+${label}" aria-label="More: ${esc(label)}" ${v >= max ? 'disabled' : ''}>${ic('plus')}</button></span>`;
const box = (on, single) => `<span class="${single ? 'radio' : 'check'} ${on ? 'on' : ''}" aria-hidden="true">${on && !single ? ic('tick') : ''}</span>`;
const chips = (x, attrs) => `<span class="chips" role="group" aria-label="Type">${Object.entries(TYPES).map(([k, t]) => `<button type="button" class="chip ${x === k ? 'on' : ''}" title="${t[2]}" aria-pressed="${x === k}" data-type="${k}" ${attrs} data-k="${attrs}${k}">${t[0]}</button>`).join('')}</span>`;
const foot = '<p class="foot">Interactive prototype with sample prices and availability.</p>';
const right = `<button type="button" class="nav-ic" data-a="none" data-n="Notifications" aria-label="Notifications">${ic('bell')}<i></i></button>
  <span class="nav-money">${ic('wallet')}INR 20,000</span><span class="nav-user"><i></i>Ankit</span>
  <button type="button" class="nav-ic" data-a="none" data-n="More options" aria-label="More options">${ic('more')}</button>`;

/* ---------- home: same layout as the TravClan packages dashboard ---------- */
function home() {
  const f = S.form, list = S.all ? S.quotes : S.quotes.slice(0, 3), off = f.mode !== 'Instant Quote';
  const tone = { 'Reply Now': 'warn', 'Need Customization': '' };
  return `<header class="nav"><button type="button" class="nav-ic burger" data-a="none" data-n="The side menu" aria-label="Menu">${ic('menu')}</button>
    <a class="logo" href="#home" aria-label="TravClan packages dashboard">${img('logo')}</a>
    <nav aria-label="Main">${[['flight', 'Flights'], ['bed', 'Hotels'], ['trip', 'Packages'], ['store', 'My Shop'], ['money', 'Finance']].map(([i, n]) => `<button type="button" class="${n === 'Packages' ? 'on' : ''}" ${n === 'Packages' ? 'aria-current="page" data-a="top"' : `data-a="none" data-n="${n}"`}>${ic(i)}${n}</button>`).join('')}</nav>
    <div class="nav-right"><button type="button" class="nav-ic hide-s" data-a="call" aria-label="Call an expert">${ic('phone')}</button>${right}</div></header>
  <main class="dash">
    <section class="dash-left">
      <div class="row"><h1>Packages Dashboard</h1></div>
      <div class="row sub"><h2>Recent Quotes</h2>${btn('all', S.all ? 'Show Less' : 'View All', 'link', `aria-expanded="${S.all}" data-k="all"`)}</div>
      <div class="quotes">${list.map(x => { const p = price(x); return `<button type="button" class="quote" data-a="openq" data-id="${x.id}">
        ${img(DEST[x.dest].img)}<span class="quote-body"><small>${x.id} | Ankit Aggarwal</small><strong>${esc(title(x))}</strong><span class="quote-meta">${x.dest} | ${dm(day(x.date))} | ${plural(pax(x), 'Adult')}</span></span>
        <span class="quote-side"><span class="tag ${tone[x.status] ?? ''}">${ic(x.status === 'Draft' ? 'edit' : x.status in tone ? 'chat' : 'tick')}${x.status}${ic('right', 'chev')}</span><b>${inr(p.total / pax(x))} Per Person</b></span></button>`; }).join('')}</div>
      <h2 class="season">Southeast Asia Summer Special</h2>
      <div class="places">${['Vietnam', 'Thailand', 'Bali', 'Singapore'].map(n => `<button type="button" data-a="place" data-n="${n}">${img(DEST[n].img)}<span>${n}</span></button>`).join('')}</div>
      ${foot}
    </section>
    <aside class="dash-right"><h2 class="big">B2B Booking</h2>
      <form class="card book" id="book" novalidate>
        <div class="tabs3" role="group" aria-label="Product">${['Flights', 'Hotels', 'Packages'].map(n => `<button type="button" class="${n === 'Packages' ? 'on' : ''}" ${n === 'Packages' ? 'aria-current="true" data-a="top"' : `data-a="none" data-n="${n} booking"`}>${n}</button>`).join('')}</div>
        <div class="book-in">
          <div class="modes" role="radiogroup" aria-label="Quote type">${['Instant Quote', 'Offline Inquiry'].map(n => `<button type="button" role="radio" aria-checked="${f.mode === n}" data-a="mode" data-n="${n}" data-k="mode${n}">${box(f.mode === n, 1)}${n}</button>`).join('')}</div>
          <div class="field wide pop-host"><label for="dest">Enter Destination</label><input id="dest" data-k="dest" autocomplete="off" role="combobox" aria-expanded="${S.open === 'dest'}" aria-controls="destlist" value="${esc(f.dest)}" placeholder="Search a destination" ${S.err.dest ? 'aria-invalid="true" aria-describedby="e-dest"' : ''}>${S.open === 'dest' ? destList() : ''}${err('dest')}</div>
          <div class="field pop-host"><label id="l-rooms">Rooms &amp; Guests</label><button type="button" class="select" data-a="rooms" data-k="rooms" aria-labelledby="l-rooms v-rooms" aria-expanded="${S.open === 'rooms'}"><span id="v-rooms">${guests(f)}</span>${ic('down')}</button>
            ${S.open === 'rooms' ? `<div class="pop rooms">${roomRows(f.rooms, 'room')}${btn('rooms', 'DONE', 'pill small')}</div>` : ''}</div>
          <div class="field"><label for="star">Star Category</label><span class="select native"><select id="star" data-f="star"><option value="">Any rating</option>${[5, 4, 3].map(n => `<option value="${n}" ${+f.star === n ? 'selected' : ''}>${n} star</option>`).join('')}</select>${ic('down')}</span></div>
          <div class="field"><label for="date">Departure Date</label><input id="date" type="date" data-f="date" min="${today}" value="${f.date}" ${S.err.date ? 'aria-invalid="true" aria-describedby="e-date"' : ''}>${err('date')}</div>
          <div class="field"><label for="nights">No of Nights</label><input id="nights" type="number" inputmode="numeric" min="1" max="14" data-f="nights" value="${f.nights}" ${S.err.nights ? 'aria-invalid="true" aria-describedby="e-nights"' : ''}>${err('nights')}</div>
          ${off ? `<div class="field wide"><label for="note">What does the customer need?</label><textarea id="note" data-f="note" rows="3" placeholder="For example: vegetarian meals, one ground floor room" ${S.err.note ? 'aria-invalid="true" aria-describedby="e-note"' : ''}>${esc(f.note)}</textarea>${err('note')}</div>` : ''}
          <button type="submit" class="pill">${off ? 'SEND INQUIRY' : 'GET INSTANT QUOTE'}</button>
        </div></form></aside></main>`;
}
const err = k => S.err[k] ? `<small class="err" id="e-${k}">${S.err[k]}</small>` : '';
function destList() {
  const t = (S.filter ?? '').trim().toLowerCase(), hit = Object.keys(DEST).filter(n => !t || n.toLowerCase().includes(t) || DEST[n].stops.some(s => s.city.toLowerCase().includes(t)));
  return `<div class="pop list" id="destlist" role="listbox" aria-label="Destinations">${hit.map(n => `<button type="button" role="option" aria-selected="${S.form.dest === n}" data-a="dest" data-n="${n}">${ic('pin')}<span>${n}<small>${DEST[n].stops.map(s => s.city).join(', ')}</small></span></button>`).join('') || '<p>No destination matches. Try Dubai, Thailand or Bali.</p>'}</div>`;
}
const roomRows = (rooms, a) => `${rooms.map((n, i) => `<div class="roomrow"><span>Room ${i + 1}</span>${step(a, n, 1, 4, 'Guests in room ' + (i + 1), `data-i="${i}"`)}${rooms.length > 1 ? `<button type="button" class="iconbtn" data-a="${a}del" data-i="${i}" aria-label="Remove room ${i + 1}">${ic('bin')}</button>` : ''}</div>`).join('')}
  ${rooms.length < 5 ? btn(a + 'add', ic('plus') + 'Add room', 'link', `data-k="${a}add"`) : ''}`;

/* ---------- quote page: the itinerary is the workspace, every part is edited in its day ---------- */
const quoteNav = () => `<header class="nav slim"><a class="logo" href="#home" aria-label="TravClan packages dashboard">${img('logo')}</a>
  <div class="nav-right"><button type="button" class="nav-tx" data-a="call">${ic('phone')}SUPPORT</button><button type="button" class="nav-tx" data-a="chat">${ic('help')}HELP</button>${right}</div></header>`;
const status = x => `<span class="status ${x.status.replace(/ /g, '').toLowerCase()}">${x.status}</span>`;
const photo = (n, icon) => n ? img(n, 'ph') : `<span class="ph none" aria-hidden="true">${ic(icon)}</span>`;

function quote() {
  const p = price(q), at = starts(q), left = DEST[q.dest].stops.length > q.stops.length;
  return quoteNav() + `<main class="qpage">
    <div class="qbar"><a class="iconbtn" href="#home" aria-label="Back to Packages Dashboard">${ic('back')}</a><h1>Quote Details</h1><span>${q.id}</span></div>
    <section class="card head"><div class="head-t"><h2>${esc(title(q))}</h2><p>${ic('cal')}${span(q)}</p><p>${ic('person')}${guests(q)}</p>${status(q)}<div class="help"><strong>Need help? Talk to an expert</strong>${btn('call', ic('phone'), 'round', 'aria-label="Call an expert"')}${btn('chat', ic('chat'), 'round', 'aria-label="Chat with an expert"')}</div></div>
      <div class="route"><span class="route-h">Route</span><ol><li class="air">${ic('flight')}${q.flights ? 'DEL' : gate(q)[1]}</li>${q.stops.map(s => `<li>${ic('pin')}${s.city}<b>${s.nights}N</b></li>`).join('')}<li class="air">${ic('flight')}${q.flights ? 'DEL' : gate(q, 1)[1]}</li></ol>${btn('trip', ic('edit') + 'Edit Route', 'link', 'data-k="route"')}</div></section>
    <div class="qgrid"><div>${q.stops.map((s, i) => stop(s, i, at[i])).join('')}${left ? btn('trip', ic('plus') + 'Add another city', 'dash-add city', 'data-k="addcity"') : ''}</div>${panel(p)}</div>${foot}</main>
    <div class="paybar"><span><small>Total estimate</small><b>${inr(p.total)}</b></span>${btn('proceed', 'SAVE &amp; PROCEED')}</div>`;
}
function stop(s, i, a) {
  const h = hotelOf(q, s), next = q.stops[i + 1], days = Array.from({ length: lastDay(q, i) + 1 }, (_, d) => dayCard(s, i, a, d)).join('');
  const L = next && cityOf(q, next).leg;
  return `<section class="stop" aria-labelledby="st${i}"><header style="--ph:url(img/${h[3]}.webp)"><div><small>Stop ${i + 1} | ${plural(s.nights, 'night')}</small><h2 id="st${i}">${s.city}</h2></div>${btn('hotel', `${ic('bed')}<span>${s.off ? 'Add a hotel' : h[0]}</span>`, 'hchip', `data-i="${i}" data-k="chip${i}" aria-label="${s.off ? 'Add a hotel' : 'Edit hotel'} in ${s.city}"`)}</header>
    <div class="days">${days}</div></section>
    ${next ? `<div class="transit"><i>${ic(L[0] === 'Flight' ? 'flight' : L[0] === 'Speedboat' ? 'boat' : 'car')}</i><span>${L[0]} to ${next.city}<small>${L[1]}</small></span></div>` : ''}`;
}
const LEISURE = `<svg class="scene" viewBox="0 0 240 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#e3eafb" d="M0 0h240v120H0z"/><circle cx="180" cy="34" r="15" fill="#fbad23"/><path fill="#fff" d="M196 26h32a7 7 0 0 0-7-8 11 11 0 0 0-19-1 6 6 0 0 0-6 9zM82 24h26a6 6 0 0 0-6-7 9 9 0 0 0-16-1 5 5 0 0 0-4 8z"/><path fill="#9fb3e6" d="M0 66h240v34H0z"/><path stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7" d="M160 76h16M206 82h20M76 74h14"/><path fill="#384e89" d="M186 68h24l-5 7h-14z"/><path fill="#fff" d="M197 65V45l12 20z"/><path fill="#f2f5ff" d="M195 65V51l-8 14z"/><path fill="#fbdca2" d="M0 92c50-13 110-13 160-4 34 6 60 5 80 1v31H0z"/><path fill="none" stroke="#8a5a1c" stroke-width="5" stroke-linecap="round" d="M34 100c1-22 5-40 16-55"/><path fill="#2e8b57" d="M50 45c-12-9-27-7-35 4 12-5 23-6 35-4zM50 45c-5-14-19-19-30-15 12 2 22 7 30 15zM50 45c4-15 18-21 31-15-13 2-23 6-31 15zM50 45c14-8 29-3 34 9-10-7-20-10-34-9zM50 45c3 10-1 21-9 27 1-10 3-19 9-27z"/><path stroke="#384e89" stroke-width="3" stroke-linecap="round" d="M129 38l7 64"/><g transform="rotate(-7 130 58)"><path fill="#384e89" d="M94 60a36 30 0 0 1 72 0z"/><path fill="#fbad23" d="M112 60c0-16 7-27 18-30 11 3 18 14 18 30z"/></g><path fill="none" stroke="#384e89" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M88 84l14 15h36M102 99l-4 9M132 99l4 9"/></svg>`;
function dayCard(s, i, a, d) {
  const D = DEST[q.dest], h = hotelOf(q, s), r = ROOMS[s.room], first = !d && !i, leave = i === q.stops.length - 1 && d === s.nights;
  const plan = s.sights.filter(x => x.day === d).sort((x, y) => sightOf(q, s, x)[2] - sightOf(q, s, y)[2]);
  const [name, tag, mark] = first ? ['Arrival and check-in', 'Arrival', 'flight'] : leave ? ['Departure day', 'Departure', 'flight'] : !d ? [`Check in at ${s.city}`, 'Travel', 'bed'] : plan.length ? ['Sightseeing day', '', ''] : ['Leisure day', '', ''];
  const rest = d && !leave && !plan.length;
  const card = (icon, pic, t, meta, when, cost, bar, more = '', grip = '') => `<article class="ev" ${more}><div class="ev-t">${grip}${photo(pic, icon)}<div class="ev-in"><div class="g1"><div><h4>${esc(t)}</h4><p>${meta}</p></div>${cost}</div><div class="g2"><p>${ic(icon === 'bed' ? 'cal' : 'clock')}${when}</p><div class="ev-b">${bar}</div></div></div></div></article>`;
  const money = n => `<b class="ev-p">${inr(n)}</b>`;
  const move = (end) => card('car', D.img, end ? `Drop at ${gate(q, 1)[0]}` : `Pickup from ${gate(q)[0]}`, q.transfer.type === 'Private' ? 'Private cab' : 'Shared coach', `Flight at ${time12(end ? q.transfer.depart : q.transfer.arrive)}`, money(airportCost(q)), btn('transfer', ic('edit') + 'Edit', 'bar', `data-k="tr${end}" aria-label="Edit ${end ? 'drop' : 'pickup'} transfer"`));
  const fly = end => card('flight', '', end ? `${gate(q, 1)[0]} to Delhi` : `Delhi to ${gate(q)[0]}`, `Economy, ${end ? 'return leg' : 'return fare'}`, `${end ? 'Departs' : 'Lands'} at ${time12(end ? q.transfer.depart : q.transfer.arrive)}`, end ? '<span class="ev-p inc">Included</span>' : money(D.fly * pax(q)),
    btn('flight', ic('edit') + 'Edit', 'bar', `data-k="fl${end}" aria-label="Edit ${end ? 'return' : 'arrival'} flight"`));
  const nightsLine = `${dm(day(q.date, a))} - ${dm(day(q.date, a + s.nights))} | ${plural(s.nights, 'night')}`;
  const stay = () => s.off ? `<article class="ev empty"><div class="ev-t">${photo('', 'bed')}<div class="ev-in"><div class="g1"><div><h4>No hotel in ${s.city}</h4><p>The customer books their own stay.</p></div></div><div class="g2"><p>${ic('cal')}${nightsLine}</p><div class="ev-b">${btn('hotel', ic('plus') + 'Add Hotel', 'bar wide', `data-i="${i}" data-k="h${i}"`)}</div></div></div></div></article>`
    : card('bed', h[3], h[0], `${r[0]} | ${r[1]}`, nightsLine, money(hotelCost(q, s)), btn('hotel', ic('edit') + 'Edit', 'bar', `data-i="${i}" data-k="h${i}" aria-label="Edit hotel in ${s.city}"`));
  const visit = x => { const t = sightOf(q, s, x), c = clash(q, s, x), k = `data-i="${i}" data-id="${x.id}"`;
    return card('trip', PHOTO[t[0]], t[0], `${TYPES[x.type][0]} | ${t[4]}${c ? `<em>Overlaps with ${esc(c)}. Move one to another day.</em>` : ''}`, `${clock(t[2])} to ${clock(t[2] + t[3])}`, money(sightCost(q, s, x)),
      btn('swap', ic('edit') + 'Edit', 'bar', `${k} data-k="sw${i}-${x.id}" aria-label="Edit ${t[0]}"`), `draggable="true" data-drag="${i}-${x.id}"`, `<span class="grip" title="Drag to another day" aria-hidden="true">${ic('grip')}</span>`); };
  return `<section class="day ${leave ? 'end' : ''}" data-drop="${i}-${d}"><header><i class="mark">${mark ? ic(mark) : a + d + 1}</i><b>Day ${a + d + 1}</b><h3>${name}</h3><small>${full(day(q.date, a + d))}</small>${tag ? `<span class="tagd">${tag}</span>` : ''}</header>
    ${first ? (q.flights ? fly(0) : '') + move(0) : ''}${!d ? stay() : ''}${plan.map(visit).join('')}${leave ? move(1) + (q.flights ? fly(1) : '') : ''}${rest ? `<article class="ev rest">${LEISURE}<div><h4>A free day in ${s.city}</h4><p>Nothing is planned. The customer can relax or explore on their own.</p></div></article>` : ''}
    ${btn('sights', ic('plus') + 'Add sightseeing', 'add-line', `data-i="${i}" data-day="${d}" data-k="add${i}-${d}" aria-label="Add sightseeing on day ${a + d + 1}"`)}</section>`;
}
function panel(p) {
  const line = (n, s, v) => `<div class="line"><span>${n}<small>${s}</small></span><b>${v}</b></div>`, stays = q.stops.filter(s => !s.off), all = sum(q.stops.map(s => s.sights.length));
  const inc = [stays.length && 'Hotel stay', stays.length && stays.every(s => ROOMS[s.room][1] !== 'Room only') && 'Daily breakfast', 'Airport transfers', q.stops.length > 1 && 'Travel between cities', all && 'Sightseeing in the itinerary', q.flights && 'Flight, economy'].filter(Boolean);
  return `<aside class="qside"><div class="card pay"><header><h2>Cost Breakdown</h2><span class="status">Estimate</span></header>
      ${line('Hotels', stays.length ? `${plural(q.rooms.length, 'room')}, ${plural(sum(stays.map(s => s.nights)), 'night')}` : 'None added', inr(p.hotel))}${line('Sightseeing', `${all} selected`, inr(p.sight))}${line('Transfers', typed(q), inr(p.transfer))}
      <div class="line"><button type="button" class="pick" role="checkbox" aria-checked="${q.flights}" data-a="flights" data-k="flights">${box(q.flights)}<span>Flight<small>Economy, from Delhi</small></span></button><b class="${q.flights ? '' : 'mute'}">${q.flights ? '' : '+ '}${inr(DEST[q.dest].fly * pax(q))}</b></div>
      ${markup()}
      <div class="sum"><span>Total Estimate<small>${inr(p.total / pax(q))} per person | ${usd(p.total)}</small></span><b>${inr(p.total)}</b></div>
      ${btn('proceed', 'SAVE QUOTE &amp; PROCEED')}${btn('pdf', ic('pdf') + 'Download PDF', 'pill line')}</div>
    <div class="card incs"><h2>Inclusions</h2><ul>${inc.map(t => `<li>${ic('tick')}${t}</li>`).join('')}</ul></div></aside>`;
}

/* ---------- saved ---------- */
function saved() {
  const p = price(q);
  return quoteNav() + `<main class="qpage done"><section class="card donebox"><span class="tickbig">${ic('tick')}</span><h1>${q.status === 'Booking Requested' ? 'Booking request sent' : 'Quote saved'}</h1>
    <p>${q.status === 'Booking Requested' ? `The holidays team will confirm availability for ${esc(q.who.name)}.` : `${esc(title(q))} is ready to share with ${esc(q.who.name)}.`}</p>
    <dl><div><dt>Quote</dt><dd>${q.id}</dd></div><div><dt>Travel dates</dt><dd>${span(q)}</dd></div><div><dt>Guests</dt><dd>${guests(q)}</dd></div><div><dt>Total price</dt><dd>${inr(p.total)}</dd></div></dl>
    <div class="doneacts">${q.status === 'Booking Requested' ? '' : btn('share', 'SHARE QUOTE', 'pill', 'data-n="WhatsApp"') + btn('book', 'REQUEST BOOKING', 'pill line')}</div>
    <div class="donelinks"><a class="link" href="#quote">${ic('edit')}Edit quote</a>${btn('pdf', ic('pdf') + 'Download PDF', 'link')}<a class="link" href="#home">Packages Dashboard</a></div></section>${foot}</main>`;
}

/* ---------- overlays, same two-part layout as TravClan's ---------- */
const flightTimes = t => `<h3 class="lh">Flight times</h3><div class="two"><div class="field"><label for="tarr">Arrival at ${gate(q)[1]}</label><input id="tarr" type="time" data-m="arrive" value="${t.transfer.arrive}"></div><div class="field"><label for="tdep">Departure from ${gate(q, 1)[1]}</label><input id="tdep" type="time" data-m="depart" value="${t.transfer.depart}"></div></div>`;
const V = {
  hotel() {
    const s = q.stops[M.i], C = cityOf(q, s), n = s.nights, roomFor = k => M.rr[k] ?? 0, now = hotelCost(q, s), cur = k => !s.off && k === s.hotel && roomFor(k) === s.room;
    return { t: `${s.off ? 'Add' : 'Edit'} Hotel in ${s.city}`, tools: `${searchBox('Search Hotel')}<span class="select native"><select data-m="star" aria-label="Star category"><option value="">All star ratings</option>${[5, 4, 3].map(a => `<option value="${a}" ${+M.star === a ? 'selected' : ''}>${a} star</option>`).join('')}</select>${ic('down')}</span>`,
      list: C.hotels.map((x, k) => [x, k]).filter(([x]) => (!M.star || x[2] === +M.star) && hit(x[0] + x[1])).map(([x, k]) => { const on = k === M.h, r = ROOMS[roomFor(k)], c = hotelCost(q, s, k, roomFor(k)), open = M.open === k;
        return `<article class="pc ${on ? 'on' : ''}"><header><span>${ic('bed')}${x[1]} | ${plural(n, 'night')}</span>${btn('mh', on ? ic('tick') + 'SELECTED' : 'SELECT', 'link', `data-id="${k}" data-k="mh${k}" aria-pressed="${on}" aria-label="${on ? 'Selected' : 'Select'} ${x[0]}"`)}</header>
          <div class="pc-b">${img(x[3])}<div><h3>${x[0]} ${stars(x[2])}</h3><p class="meta">${ic('pin')}${x[5][0]}</p><p class="meta">${ic('cal')}${range(M.i)} | ${plural(q.rooms.length, 'Room')}, ${plural(pax(q), 'Guest')}</p>
            <div class="pc-r"><strong>${r[0]}</strong>${btn('mopen', open ? 'Hide Room Options' : 'More Room Options', 'link', `data-id="${k}" data-k="mo${k}" aria-expanded="${open}"`)}</div><small>${r[3]}</small><p class="${r[1] === 'Room only' ? 'mute' : 'good'}">${ic('food')}${r[1] === 'Room only' ? 'Breakfast not included' : r[1] + ' included'}</p>
            <div class="pc-f"><p><b>${inr(c / n / q.rooms.length)}</b> <small>per room, per night</small><small class="bl">Total ${inr(c)} | ${cur(k) ? 'In your quote' : diff(c - now)}</small></p><span class="free ${r[4] === 'Non-refundable' ? 'no' : ''}">${r[4]}</span></div></div></div>
          ${open ? `<div class="pc-o" role="radiogroup" aria-label="Rooms at ${x[0]}">${ROOMS.map((o, m) => { const sel = roomFor(k) === m; return `<button type="button" role="radio" aria-checked="${sel}" data-a="mr" data-id="${k}" data-r="${m}" data-k="mr${k}-${m}">${box(sel, 1)}<span><strong>${o[0]}</strong><small>${o[1]} | ${o[4]}</small></span><b>${inr(hotelCost(q, s, k, m))}</b></button>`; }).join('')}</div>` : ''}</article>`; }).join(''),
      side: `<div class="tot"><span>${C.hotels[M.h][0]}</span><b>${inr(hotelCost(q, s, M.h, roomFor(M.h)))}</b><small>${ROOMS[roomFor(M.h)][0]} | ${diff(hotelCost(q, s, M.h, roomFor(M.h)) - now)}</small></div>`, cta: ['mhsave', s.off ? 'ADD HOTEL' : 'UPDATE HOTEL'], cut: !s.off && ['nohotel', `data-i="${M.i}" aria-label="Delete hotel in ${s.city}"`] };
  },
  sights() {
    const s = q.stops[M.i], C = cityOf(q, s), a = starts(q)[M.i], one = M.swap != null, tot = sum(M.sel.map(x => sightCost(q, s, x)));
    return { t: one ? `Edit ${C.sights[M.swap][0]}` : M.day != null ? `Add Sightseeing on Day ${a + M.day + 1}` : `Add Sightseeing in ${s.city}`, tools: searchBox('Search Sightseeing') + (one && lastDay(q, M.i) ? `<span class="select native"><select data-m="sday" data-k="sday" aria-label="Day">${Array.from({ length: lastDay(q, M.i) + 1 }, (_, d) => `<option value="${d}" ${d === M.sel[0].day ? 'selected' : ''}>On day ${a + d + 1}</option>`).join('')}</select>${ic('down')}</span>` : ''),
      list: C.sights.map((t, id) => [t, id]).filter(([t, id]) => hit(t[0] + t[4]) && !(one && s.sights.some(x => x.id === id && id !== M.swap))).map(([t, id]) => { const x = M.sel.find(y => y.id === id), v = x || { id, type: M.ty[id] || 'SIC' };
        return `<article class="pc ${x ? 'on' : ''}"><header><span>${ic('trip')}Sightseeing | ${plural(t[3], 'hour')} | in ${s.city}</span>${x ? `<em>Day ${a + x.day + 1}</em>` : ''}</header>
          <div class="pc-b small">${photo(PHOTO[t[0]], 'trip')}<div><h3>${t[0]}</h3><p class="meta">${ic('clock')}${clock(t[2])} to ${clock(t[2] + t[3])}</p><p class="meta">${ic('tick')}${t[4]}</p>${chips(v.type, `data-a="mt" data-id="${id}"`)}
            <div class="pc-f"><p><b>${inr(sightCost(q, s, v) / pax(q))}</b> <small>per person</small><small class="bl">Total ${inr(sightCost(q, s, v))}</small></p>${btn('ms', x ? ic('tick') + (one ? 'Selected' : 'Added') : one ? 'Select' : ic('plus') + 'Add', x ? 'pill small line' : 'pill small', `data-id="${id}" data-k="ms${id}" aria-pressed="${!!x}" aria-label="${x ? 'Remove' : 'Add'} ${t[0]}"`)}</div></div></div></article>`; }).join(''),
      side: `<div class="tot"><span>${M.sel.length} selected</span><b>${inr(tot)}</b><small>${diff(tot - sum((one ? s.sights.filter(x => x.id === M.swap) : s.sights).map(x => sightCost(q, s, x))))}</small></div>`, cta: ['mssave', one ? 'UPDATE SIGHTSEEING' : 'DONE', one && !M.sel.length], cut: one && ['drop', `data-i="${M.i}" data-id="${M.swap}" aria-label="Delete ${C.sights[M.swap][0]}"`] };
  },
  trip() {
    const t = M.t, D = DEST[t.dest], left = D.stops.filter(c => !t.stops.some(s => s.city === c.city)), n = nights(t), st = starts(t);
    const many = t.stops.length > 1;
    return { t: 'Edit Route', list: `${many ? '<p class="hint">Drag a city to change its place in the trip.</p>' : ''}<div class="stops">${t.stops.map((s, i) => `<div class="stoprow ${many ? 'can-drag' : ''}" data-stop="${i}">${many ? `<span class="grip" title="Drag to reorder" aria-hidden="true">${ic('grip')}</span>` : ''}<span class="ord">${i + 1}</span><span class="nm"><strong>${s.city}</strong><small>${dm(day(t.date, st[i]))} - ${dm(day(t.date, st[i] + s.nights))}</small></span>${step('tn', s.nights, 1, 14 - n + s.nights, 'Nights in ' + s.city, `data-i="${i}"`)}<span class="nn">${s.nights === 1 ? 'night' : 'nights'}</span>
        <span class="mv">${btn('tmove', ic('up'), 'iconbtn', `data-i="${i}" data-by="-1" aria-label="Move ${s.city} earlier" ${i ? '' : 'disabled'}`)}${btn('tmove', ic('down'), 'iconbtn', `data-i="${i}" data-by="1" aria-label="Move ${s.city} later" ${i < t.stops.length - 1 ? '' : 'disabled'}`)}${btn('tdel', ic('bin'), 'iconbtn', `data-i="${i}" aria-label="Remove ${s.city}" ${many ? '' : 'disabled'}`)}</span></div>`).join('')}</div>
      ${left.length ? `<p class="why">Add a city</p><div class="addc">${left.map(c => btn('tadd', ic('plus') + c.city, 'chip big', `data-n="${c.city}" ${n > 13 ? 'disabled' : ''}`)).join('')}</div>` : ''}`,
      side: `<h3>Trip Summary</h3><div class="sel"><p><strong>${title(t)}</strong><small>${span(t)}</small></p><p><strong>${guests(t)}</strong><small>${t.stops.map(s => `${s.city} ${s.nights}N`).join(', ')}</small></p></div><div class="tot"><span>Total estimate</span><b>${inr(price(t).total)}</b><small>${diff(price(t).total - price(q).total)}</small></div>`, cta: ['tsave', 'UPDATE ROUTE'] };
  },
  transfer() {
    const t = M.t, need = cabsNeeded(q), L = [['Private', 'Own cab, waits for you', ic('car')], ['Shared', 'Coach shared with other travellers', ic('person')]];
    return { t: 'Edit Transfers', list: `<h3 class="lh">Transfer type</h3>${L.map(([n, s, i]) => `<button type="button" class="opt rm ${t.transfer.type === n ? 'on' : ''}" role="radio" aria-checked="${t.transfer.type === n}" data-a="tt" data-n="${n}" data-k="tt${n}"><span class="opt-in"><strong>${i}${n}</strong><small>${s}</small></span><span class="opt-p"><b>${inr(transferCost({ ...t, transfer: { ...t.transfer, type: n } }))}</b><small>for ${plural(pax(q), 'guest')}</small></span>${box(t.transfer.type === n, 1)}</button>`).join('')}
      ${t.transfer.type === 'Private' ? `<div class="stoprow"><span class="nm"><strong>Number of cabs</strong><small>Up to 4 guests in each cab</small></span>${step('tc', t.transfer.cabs, need, need + 3, 'Cabs')}</div>` : ''}
      ${q.flights ? '' : flightTimes(t)}`,
      side: `<h3>Selected Transfers</h3><div class="sel"><p><strong>${typed(t)}</strong><small>${plural(q.stops.length + 1, 'transfer')}</small></p><p><strong>Pickup ${time12(t.transfer.arrive)}</strong><small>${dm(day(q.date))}</small></p><p><strong>Drop for ${time12(t.transfer.depart)} flight</strong><small>${dm(day(q.date, nights(q)))}</small></p></div><div class="tot"><span>Total Net Price</span><b>${inr(transferCost(t))}</b><small>${diff(transferCost(t) - transferCost(q))}</small></div>`, cta: ['ttsave', 'UPDATE TRANSFERS'] };
  },
  flight() {
    const t = M.t;
    return { t: 'Edit Flight', list: flightTimes(t),
      side: `<div class="tot"><span>Return fare, economy</span><b>${inr(price(q).flight)}</b><small>${gate(q)[1]} and ${gate(q, 1)[1]}, from Delhi</small></div>`, cta: ['ttsave', 'UPDATE FLIGHT'], cut: ['flights', 'aria-label="Delete flight"'] };
  },
  proceed() {
    const w = M.w, F = (k, l, type, ph) => `<div class="field ${k === 'note' ? 'wide' : ''}"><label for="w-${k}">${l}</label>${k === 'note' ? `<textarea id="w-note" data-m="w-note" rows="3" placeholder="${ph}">${esc(w.note)}</textarea>` : `<input id="w-${k}" type="${type}" data-m="w-${k}" value="${esc(w[k])}" placeholder="${ph}" ${M.err[k] ? `aria-invalid="true" aria-describedby="we-${k}"` : ''}>`}${M.err[k] ? `<small class="err" id="we-${k}">${M.err[k]}</small>` : ''}</div>`, p = price(q);
    return { t: 'Traveller Details', list: `<p class="why">Who is this quote for? You can share it once it is saved.</p><div class="two">${F('name', 'Lead traveller name', 'text', 'Full name')}${F('phone', 'WhatsApp number', 'tel', '10 digit number')}${F('email', 'Email (optional)', 'email', 'name@example.com')}${F('note', 'Message to the customer (optional)', '', 'For example: prices are held until Friday')}</div>`,
      side: `<h3>Selected Package</h3><div class="sel"><p><strong>${esc(title(q))}</strong><small>${span(q)}</small></p><p><strong>${guests(q)}</strong><small>${q.stops.map(s => `${s.city} ${s.nights}N`).join(', ')}</small></p></div><div class="tot"><span>Total estimate</span><b>${inr(p.total)}</b><small>Net ${inr(p.net)} + markup ${inr(q.markup)}</small></div>`, cta: ['save', 'SAVE QUOTE'] };
  },
  share() {
    const p = price(q), msg = shareText();
    return { t: `Share Quote by ${M.ch}`, small: 1, list: `<div class="chan" role="radiogroup" aria-label="Share by">${['WhatsApp', 'Email'].map(n => `<button type="button" role="radio" aria-checked="${M.ch === n}" class="chip big ${M.ch === n ? 'on' : ''}" data-a="chan" data-n="${n}" data-k="ch${n}">${n}</button>`).join('')}</div><label class="lh" for="msg">Message</label><textarea id="msg" rows="11">${esc(msg)}</textarea>`, cta: ['copy', 'COPY MESSAGE'] };
  },
  chat() {
    return { t: 'Chat with an expert', small: 1, list: `<div class="msgs" aria-live="polite">${q.chat.length ? q.chat.map(([w, m]) => `<p class="${w === 'You' ? 'me' : ''}"><small>${w}</small>${esc(m)}</p>`).join('') : `<p><small>Expert</small>Hello, how can I help with ${q.id}?</p>`}</div><form id="chat" class="chatbox"><input id="chatin" aria-label="Your message" placeholder="Type a message" autocomplete="off"><button class="pill small">SEND</button></form>` };
  }
};
const shareText = () => `Hello${q.who ? ' ' + q.who.name : ''},\n\nHere is your ${title(q)} package.\nDates: ${span(q)}\nGuests: ${guests(q)}\nRoute: ${q.stops.map(s => `${s.city} (${plural(s.nights, 'night')})`).join(', ')}\nHotels: ${q.stops.filter(s => !s.off).map(s => hotelOf(q, s)[0]).join(', ') || 'None'}\nSightseeing: ${q.stops.flatMap(s => s.sights.map(x => sightOf(q, s, x)[0])).join(', ') || 'None'}\nFlights: ${q.flights ? 'Return economy from Delhi' : 'Not included'}\n\nTotal price: ${inr(price(q).total)}${q.who?.note ? '\n\n' + q.who.note : ''}`;
const range = i => { const a = starts(q)[i]; return `${dm(day(q.date, a))} - ${dm(day(q.date, a + q.stops[i].nights))}`; };
const hit = t => !M.find || t.toLowerCase().includes(M.find.trim().toLowerCase());
const diff = d => d ? `${d > 0 ? '+' : '-'} ${inr(Math.abs(d))}` : 'No price change';
const searchBox = l => `<label class="search">${ic('search')}<input type="search" data-m="find" data-k="find" value="${esc(M.find || '')}" placeholder="${l}" aria-label="${l}"></label>`;

/* ---------- drawing ---------- */
const keep = (root, fn) => { // keeps keyboard focus in place when the page is redrawn
  const el = root.contains(document.activeElement) ? document.activeElement : null, k = el && (el.dataset.k || el.id), by = el?.dataset.k ? 'data-k' : 'id', sel = el && 'selectionStart' in el ? el.selectionStart : null;
  fn(); if (!k) return;
  const n = $(`[${by}="${CSS.escape(k)}"]`, root); if (n) { n.focus({ preventScroll: true }); try { if (sel != null) n.setSelectionRange(sel, sel); } catch {} }
};
const markup = () => S.mk == null
  ? `<div class="line mark-up"><span>Your markup<small>${q.markup ? 'Included in total' : 'Not added yet'}</small></span><span class="mk">${q.markup ? `<b>${inr(q.markup)}</b>` : ''}${btn('mkedit', q.markup ? ic('edit') + 'Edit' : 'Add Markup', 'link', `data-k="mkedit" aria-label="${q.markup ? 'Edit' : 'Add'} markup"`)}</span></div>`
  : `<div class="line mark-up on"><label for="markup">Your markup</label>${btn('mkcancel', 'Cancel', 'link')}<span class="mk">INR <input id="markup" type="number" inputmode="numeric" min="0" step="100" value="${esc(S.mk)}" data-k="markup">${btn('mksave', 'SAVE', 'pill small')}</span></div>`;
function saveMarkup() { if (S.mk == null) return; const v = Math.max(0, Math.min(500000, Math.round(+S.mk || 0))); S.mk = null; if (v !== q.markup) change(() => { q.markup = v; }, v ? 'Markup updated.' : 'Markup removed.'); else draw(); }
function draw() {
  keep(app, () => {
    app.innerHTML = S.screen === 'home' ? home() : S.screen === 'saved' ? saved() : quote();
  });
  document.title = S.screen === 'home' ? 'Packages Dashboard | TravClan prototype' : `${q.id} | TravClan prototype`;
}
function drawM() {
  if (!M) return;
  const old = $('.m-list', layer), y = old && layer.dataset.v === M.v ? old.scrollTop : 0;
  keep(layer, () => {
    const v = V[M.v](), blank = '<p class="none">Nothing matches. Clear the search or filters.</p>';
    layer.innerHTML = `<div class="veil" data-a="close"></div><div class="modal ${v.small ? 'small' : layer.dataset.v === M.v ? '' : 'in'}" role="dialog" aria-modal="true" aria-labelledby="mt" tabindex="-1"><header><h2 id="mt">${esc(v.t)}</h2>${btn('close', ic('x'), 'iconbtn', 'aria-label="Close"')}</header>
      <div class="m-body"><div class="m-main">${v.tools ? `<div class="tools">${v.tools}</div>` : ''}<div class="m-list">${v.list || blank}</div>${!v.side && v.cta ? `<div class="m-foot">${btn(v.cta[0], v.cta[1])}</div>` : ''}</div>${v.side ? `<aside class="m-side"><div>${v.side}</div>${v.cut ? btn(v.cut[0], ic('bin') + 'Delete', 'link cut', v.cut[1]) : ''}${btn(v.cta[0], v.cta[1], 'pill', v.cta[2] ? 'disabled' : '')}</aside>` : ''}</div></div>`;
  });
  layer.dataset.v = M.v; $('.m-list', layer).scrollTop = y;
}
let opener = null;
function openM(v, o = {}) { if (!M) { const e = document.activeElement; opener = e && e !== document.body ? [e.dataset.k, e.dataset.a, e.dataset.i, e.dataset.id] : null; } M = { v, err: {}, ...o }; toastBox.className = ''; app.inert = true; document.body.classList.add('lock'); drawM(); $('.modal', layer).focus(); }
function closeM() {
  if (!M) return; M = null; layer.innerHTML = ''; layer.dataset.v = ''; app.inert = false; document.body.classList.remove('lock');
  if (opener) { const [k, a, i, id] = opener, n = k ? $(`[data-k="${CSS.escape(k)}"]`) : $$(`[data-a="${a}"]`).find(e => e.dataset.i === i && e.dataset.id === id); n?.focus({ preventScroll: true }); }
}
let tt; function toast(t, undo) { clearTimeout(tt); toastBox.innerHTML = `<span>${esc(t)}</span>${undo ? btn('undo', 'UNDO', 'link') : ''}`; toastBox.className = 'on'; tt = setTimeout(() => toastBox.className = '', undo ? 6000 : 3200); }
function change(fn, msg) { undoTo = copy(q); fn(); if (q.status !== 'Draft') q.status = 'Draft'; store(); draw(); if (msg) toast(msg, true); }
function store() { const i = S.quotes.findIndex(x => x.id === q.id); if (i < 0) S.quotes.unshift(q); else S.quotes[i] = q; }
function go(s) { if (location.hash === '#' + s) show(); else location.hash = s; }
function show() {
  const h = location.hash.slice(1) || 'home'; closeM(); toastBox.className = '';
  S.screen = ['quote', 'saved'].includes(h) ? h : 'home';
  if (S.screen !== 'home' && !q) { q = newQuote(S.form); store(); }
  if (S.screen === 'saved' && !q.who) S.screen = 'quote';
  S.open = ''; S.mk = null; draw(); scrollTo(0, 0);
}
function fit(t) { // keep planned sights inside each city's days after nights or order change
  t.stops.forEach((s, i) => s.sights.forEach(x => { x.day = Math.min(x.day, i === t.stops.length - 1 ? s.nights : s.nights - 1); }));
  t.transfer.cabs = Math.max(t.transfer.cabs, Math.ceil(sum(t.rooms) / 4));
}
/* ---------- actions ---------- */
const rooms = (list, a) => ({ [a](d) { list()[d.i] = Math.min(4, Math.max(1, list()[d.i] + +d.by)); }, [a + 'add']() { list().push(2); }, [a + 'del'](d) { list().splice(d.i, 1); } });
const formRooms = rooms(() => S.form.rooms, 'room');
const A = {
  none: d => toast(`${d.n} ${/s$/.test(d.n) && !/Finance|options/.test(d.n) ? 'are' : 'is'} not part of this prototype.`), top: () => scrollTo({ top: 0, behavior: 'smooth' }),
  all() { S.all = !S.all; draw(); },
  mode(d) { S.form.mode = d.n; S.err = {}; draw(); }, dest(d) { S.form.dest = d.n; S.open = ''; S.filter = null; delete S.err.dest; draw(); $('[data-a=rooms]').focus(); },
  rooms() { S.open = S.open === 'rooms' ? '' : 'rooms'; draw(); },
  place(d) { S.form.dest = d.n; S.form.mode = 'Instant Quote'; S.err = {}; draw(); const b = $('#book'); b.classList.add('flash'); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); $('#nights').focus({ preventScroll: true }); toast(`${d.n} added. Check the dates and get a quote.`); },
  openq(d) { q = S.quotes.find(x => x.id === d.id); go('quote'); if (q.status === 'Reply Now') setTimeout(() => openM('chat'), 60); },
  call: () => toast('In the live product this calls the TravClan holidays team.'), chat() { openM('chat'); },
  hotel(d) { const s = q.stops[d.i]; openM('hotel', { i: +d.i, h: s.hotel, rr: { [s.hotel]: s.room }, open: null, star: '', find: '' }); },
  mh(d) { M.h = +d.id; drawM(); }, mopen(d) { M.open = M.open === +d.id ? null : +d.id; drawM(); }, mr(d) { M.h = +d.id; M.rr[d.id] = +d.r; drawM(); },
  mhsave() { const { i, h } = M, room = M.rr[h] ?? 0, s = q.stops[i], same = !s.off && s.hotel === h && s.room === room; closeM(); if (!same) change(() => { s.hotel = h; s.room = room; delete s.off; }, `${cityOf(q, s).hotels[h][0]} is now the ${s.city} hotel.`); },
  nohotel(d) { const s = q.stops[d.i]; closeM(); change(() => { s.off = true; }, `Hotel removed from ${s.city}.`); },
  drop(d) { const s = q.stops[d.i], id = +d.id; closeM(); change(() => { s.sights = s.sights.filter(x => x.id !== id); }, `${cityOf(q, s).sights[id][0]} removed.`); },
  sights(d) { const s = q.stops[d.i]; openM('sights', { i: +d.i, day: d.day != null ? +d.day : null, sel: copy(s.sights), ty: {}, find: '' }); },
  swap(d) { const s = q.stops[d.i]; openM('sights', { i: +d.i, swap: +d.id, sel: copy(s.sights.filter(x => x.id === +d.id)), ty: {}, find: '' }); },
  ms(d) { const id = +d.id, on = M.sel.find(x => x.id === id), s = q.stops[M.i];
    if (M.swap != null) M.sel = [{ id, type: M.ty[id] || 'SIC', day: M.sel[0].day }]; else if (on) M.sel = M.sel.filter(x => x !== on); else M.sel.push({ id, type: M.ty[id] || 'SIC', day: M.day ?? calmDay({ nights: s.nights, sights: M.sel }) }); drawM(); },
  mt(d) { const x = M.sel.find(y => y.id === +d.id); M.ty[d.id] = d.type; if (x) x.type = d.type; drawM(); },
  mssave() { const m = M, s = q.stops[m.i], next = m.swap != null ? s.sights.map(x => x.id === m.swap ? m.sel[0] : x) : m.sel, same = JSON.stringify(next) === JSON.stringify(s.sights); closeM(); if (!same) change(() => { s.sights = next; }, `Sightseeing updated in ${s.city}.`); },
  trip() { openM('trip', { t: copy(q) }); }, transfer() { openM('transfer', { t: copy(q) }); }, flight() { openM('flight', { t: copy(q) }); },
  tn(d) { M.t.stops[d.i].nights += +d.by; fit(M.t); delete M.t.name; drawM(); }, tdel(d) { M.t.stops.splice(d.i, 1); fit(M.t); drawM(); },
  tmove(d) { const s = M.t.stops, i = +d.i, j = i + +d.by; [s[i], s[j]] = [s[j], s[i]]; fit(M.t); drawM(); }, tadd(d) { M.t.stops.push(newStop(q.dest, DEST[q.dest].stops.findIndex(c => c.city === d.n), Math.min(2, 14 - nights(M.t)), 0)); fit(M.t); drawM(); },
  tsave() { const t = M.t, same = JSON.stringify(t) === JSON.stringify(q); closeM(); if (!same) change(() => { q = t; }, 'Route updated. Dates and prices follow the new route.'); },
  tt(d) { M.t.transfer.type = d.n; drawM(); }, tc(d) { M.t.transfer.cabs += +d.by; drawM(); },
  ttsave() { const t = M.t.transfer, msg = M.v === 'flight' ? 'Flight times updated.' : 'Transfers updated.', same = JSON.stringify(t) === JSON.stringify(q.transfer); closeM(); if (!same) change(() => { q.transfer = t; }, msg); },
  flights() { if (M) closeM(); change(() => { q.flights = !q.flights; }, q.flights ? 'Flight removed.' : 'Flight added.'); },
  undo() { if (!undoTo) return; q = undoTo; undoTo = null; store(); draw(); toast('Change undone.'); },
  mkedit() { S.mk = String(q.markup || ''); draw(); const n = $('#markup'); n.focus(); n.select(); },
  mkcancel() { S.mk = null; draw(); $('[data-k=mkedit]').focus(); },
  mksave() { saveMarkup(); $('[data-k=mkedit]').focus(); },
  proceed() { saveMarkup(); openM('proceed', { w: q.who ? { ...q.who } : { name: 'Sample Traveller', phone: '90000 00000', email: '', note: '' } }); },
  save() { const w = M.w, e = M.err = {}; if (!w.name.trim()) e.name = 'Enter the traveller name.'; if (w.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a number with at least 10 digits.'; if (w.email && !/^\S+@\S+\.\S+$/.test(w.email)) e.email = 'Enter an email like name@example.com.';
    if (Object.keys(e).length) { drawM(); return $('[aria-invalid]', layer).focus(); } q.who = w; q.status = 'Ready to Share'; store(); go('saved'); },
  share(d) { openM('share', { ch: d.n }); }, chan(d) { M.ch = d.n; drawM(); },
  async copy() { const t = $('#msg'); try { await navigator.clipboard.writeText(t.value); } catch { t.select(); document.execCommand('copy'); } if (q.who) { q.status = 'Shared'; store(); } const ch = M.ch; closeM(); draw(); toast(`Message copied. Paste it in ${ch}.`); },
  book() { q.status = 'Booking Requested'; store(); draw(); scrollTo(0, 0); }, pdf() { saveMarkup(); const back = S.screen; S.screen = 'quote'; draw(); print(); S.screen = back; draw(); }, close: closeM
};
for (const [k, f] of Object.entries(formRooms)) A[k] = d => { f(d); draw(); };

document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (S.open && !e.target.closest('.pop-host')) { S.open = ''; S.filter = null; $('.pop', app)?.remove(); $$('[aria-expanded=true]', $('#book')).forEach(x => x.setAttribute('aria-expanded', 'false')); }
  if (b && b.tagName !== 'SELECT' && !b.disabled) A[b.dataset.a](b.dataset);
});
document.addEventListener('focusin', e => { if (e.target.id === 'dest' && S.open !== 'dest') { S.open = 'dest'; S.filter = null; draw(); const n = $('#dest'); if (document.activeElement === n) n.select(); } else if (S.open === 'dest' && !e.target.closest('.pop-host')) { S.open = ''; $('#destlist')?.remove(); } });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'dest') { S.form.dest = t.value; S.filter = t.value; S.open = 'dest'; draw(); }
  else if (t.id === 'markup') S.mk = t.value;
  else if (t.dataset.f) S.form[t.dataset.f] = t.value;
  else if (t.dataset.m?.startsWith('w-')) M.w[t.dataset.m.slice(2)] = t.value;
  else if (t.dataset.m === 'find') { M.find = t.value; drawM(); }
});
document.addEventListener('change', e => {
  const t = e.target, m = t.dataset.m;
  if (m === 'sday') { M.sel[0].day = +t.value; drawM(); }
  else if (m === 'star') { M[m] = t.value; drawM(); }
  else if (m === 'arrive' || m === 'depart') { if (t.value) { M.t.transfer[m] = t.value; drawM(); } }
});
/* drag a city up or down in the route panel: mouse anywhere on the row, touch on the handle */
let row = null;
document.addEventListener('pointerdown', e => {
  const el = e.target.closest?.('.can-drag'); if (!el || row || e.button || e.target.closest('button') || (e.pointerType === 'touch' && !e.target.closest('.grip'))) return;
  e.preventDefault(); const all = $$('.can-drag', layer), list = el.closest('.m-list'), i = +el.dataset.stop;
  row = { el, all, list, i, to: i, y: e.clientY, top: list.scrollTop, id: e.pointerId, mid: all.map(x => x.offsetTop + x.offsetHeight / 2), h: all[1].offsetTop - all[0].offsetTop };
  try { el.setPointerCapture(e.pointerId); } catch {} el.classList.add('moving');
});
document.addEventListener('pointermove', e => {
  if (!row || e.pointerId !== row.id) return; const box = row.list.getBoundingClientRect();
  if (e.clientY > box.bottom - 40) row.list.scrollTop += 8; else if (e.clientY < box.top + 40) row.list.scrollTop -= 8;
  const n = row.all.length - 1, dy = Math.max(-row.i * row.h - 12, Math.min((n - row.i) * row.h + 12, e.clientY - row.y + row.list.scrollTop - row.top)), at = row.mid[row.i] + dy;
  row.to = row.mid.reduce((best, m, k) => Math.abs(m - at) < Math.abs(row.mid[best] - at) ? k : best, 0);
  row.all.forEach((x, k) => { x.style.transform = k === row.i ? `translateY(${dy}px)` : k > row.i && k <= row.to ? `translateY(${-row.h}px)` : k < row.i && k >= row.to ? `translateY(${row.h}px)` : ''; });
});
const endRow = drop => e => {
  if (!row || e.pointerId !== row.id) return; const { i, to, all } = row; row = null;
  all.forEach(x => { x.style.transform = ''; x.classList.remove('moving'); });
  if (drop && i !== to && M?.v === 'trip') { const s = M.t.stops; s.splice(to, 0, s.splice(i, 1)[0]); fit(M.t); drawM(); }
};
document.addEventListener('pointerup', endRow(true)); document.addEventListener('pointercancel', endRow(false));
let drag = null;
document.addEventListener('dragstart', e => { const c = e.target.closest?.('[data-drag]'); if (!c) return; drag = c.dataset.drag.split('-').map(Number); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', c.dataset.drag); setTimeout(() => { c.classList.add('lift'); $$(`[data-drop^="${drag[0]}-"]`).forEach(x => x.classList.add('can')); }); });
document.addEventListener('dragover', e => { if (!drag) return; const z = e.target.closest?.('.can'); $$('.over').forEach(x => x !== z && x.classList.remove('over')); if (z) { e.preventDefault(); z.classList.add('over'); } });
document.addEventListener('drop', e => { const z = drag && e.target.closest?.('.can'); if (!z) return; e.preventDefault(); const [i, id] = drag, n = +z.dataset.drop.split('-')[1], x = q.stops[i].sights.find(y => y.id === id); drag = null; if (x.day === n) return draw(); change(() => { x.day = n; }, `Moved to day ${starts(q)[i] + n + 1}.`); });
document.addEventListener('dragend', () => { drag = null; $$('.lift,.can,.over').forEach(x => x.classList.remove('lift', 'can', 'over')); });
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'chat') { const v = $('#chatin').value.trim(); if (!v) return; q.chat.push(['You', v]); if (q.status === 'Reply Now') { q.status = 'Need Customization'; store(); draw(); } drawM(); $('#chatin').focus(); return; }
  const f = S.form, x = S.err = {}, n = Number(f.nights), k = Object.keys(DEST).find(d => d.toLowerCase() === f.dest.trim().toLowerCase());
  if (!k) x.dest = 'Choose a destination from the list.'; else f.dest = k;
  if (!f.date || f.date < today) x.date = 'Pick a date from today onwards.'; if (!Number.isInteger(n) || n < 1 || n > 14) x.nights = 'Enter 1 to 14 nights.';
  if (f.mode !== 'Instant Quote' && !f.note.trim()) x.note = 'Tell us what the customer needs.';
  S.open = ''; if (Object.keys(x).length) { draw(); $('[aria-invalid]', app).focus(); return; }
  f.nights = n; q = newQuote(f); undoTo = null;
  if (f.mode !== 'Instant Quote') { q.status = 'Need Customization'; q.chat = [['You', f.note]]; store(); f.note = ''; f.mode = 'Instant Quote'; draw(); scrollTo(0, 0); return toast(`Inquiry ${q.id} sent. Track it in Recent Quotes.`); }
  store(); go('quote');
});
document.addEventListener('keydown', e => {
  if (e.target.id === 'markup' && (e.key === 'Enter' || e.key === 'Escape')) { e.preventDefault(); return A[e.key === 'Enter' ? 'mksave' : 'mkcancel'](); }
  if (e.key === 'Escape') { if (M) closeM(); else if (S.open) { S.open = ''; draw(); } }
  if (e.key === 'ArrowDown' && e.target.id === 'dest') { e.preventDefault(); $('#destlist button')?.focus(); }
  if (/^Arrow(Up|Down)$/.test(e.key) && e.target.closest('#destlist')) { e.preventDefault(); const l = $$('#destlist button'), i = l.indexOf(e.target) + (e.key === 'ArrowDown' ? 1 : -1); (l[i] || $('#dest')).focus(); }
  if (e.key === 'Tab' && M) { const f = $$('button:not([disabled]),input,select,textarea', layer), a = document.activeElement; if (e.shiftKey && (a === f[0] || a === $('.modal'))) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
});
addEventListener('hashchange', show); show();
// ?open=h0,mo0 presses controls in turn, used to open a ready state
(link.get('open') || '').split(',').filter(Boolean).forEach(k => $(`[data-k="${CSS.escape(k)}"]`)?.click());
})();
