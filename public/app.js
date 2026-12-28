'use strict';
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];
const IC = {
  snd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>'
};

/* ---------- tekeningen ---------- */
const AV = [
  { skin: '#f0c19c', hair: '#c98a3a', st: 'kort', shirt: '#1667a8' }, { skin: '#e2aa80', hair: '#3a221a', st: 'lang', shirt: '#2f7d5b' },
  { skin: '#8d5a3b', hair: '#1c1413', st: 'krul', shirt: '#e4452f' }, { skin: '#c98d63', hair: '#1f1a1a', st: 'bob', shirt: '#7a3b69' },
  { skin: '#f3cdb0', hair: '#a8482a', st: 'knot', shirt: '#12324a' }, { kat: 1 } ];
const HAAR = {
  kort: ['', 'M34 48c-2-22 10-32 27-32s28 11 25 32c-4-8-8-13-13-15-12 4-26 4-33 1-3 4-5 8-6 14z'],
  lang: ['M30 96c-6-30-6-50 0-62 6-12 18-18 30-18s24 6 30 18c6 12 6 32 0 62z', 'M36 50c0-14 6-22 16-24 4 8 18 14 33 14-2-16-11-23-25-23S35 28 34 52z'],
  knot: ['M46 14a14 13 0 1 1 28 0 14 13 0 1 1-28 0z', 'M34 50c-1-20 9-30 26-30s27 10 26 30c-4-12-13-18-26-18s-22 6-26 18z'],
  krul: ['', 'M32 50a10 10 0 0 1-1-16 11 11 0 0 1 11-15 13 13 0 0 1 21-4 12 12 0 0 1 17 8 11 11 0 0 1 8 14 10 10 0 0 1-3 13c-2-8-6-13-11-15-10 4-24 4-32 0-5 3-8 8-10 15z'],
  bob: ['M29 74c-4-34 6-58 31-58s35 24 31 58z', 'M35 46c4-10 10-14 25-14s21 4 25 14c-1-18-10-27-25-27s-24 9-25 27z'] };
function figuur(p) {
  if (p.kat) return `<path d="M22 120c0-26 14-40 38-40s38 14 38 40z" fill="#23272e"/><path d="M28 34 32 8l20 16h16L88 8l4 26c4 28-10 46-32 46S24 62 28 34z" fill="#23272e"/><path d="m35 17 3 15 10-6zM85 17l-3 15-10-6z" fill="#e58d8d"/><path d="M38 46q8-9 16 0-8 8-16 0zM66 46q8-9 16 0-8 8-16 0z" fill="#ffd02e"/><path d="M46 41v10M74 41v10" stroke="#111" stroke-width="3"/><path d="m55 57 5 5 5-5z" fill="#e58d8d"/><path d="M60 62q-6 8-12 3M60 62q6 8 12 3M34 58l-16-4M34 63l-16 3M86 58l16-4M86 63l16 3" fill="none" stroke="#c9d2da" stroke-width="2" stroke-linecap="round"/>`;
  const [a, b] = HAAR[p.st];
  return `<path d="${a}" fill="${p.hair}"/><path d="M12 120c0-22 18-33 48-33s48 11 48 33z" fill="${p.shirt}"/><path d="M50 72h20v18q-10 9-20 0z" fill="${p.skin}"/><path d="M50 78q10 8 20 0v5q-10 8-20 0z" fill="#000" opacity=".12"/><ellipse cx="60" cy="52" rx="25" ry="29" fill="${p.skin}"/>${p.baard ? `<path d="M36 58q4 24 24 24t24-24q-6 8-14 8-10-6-20 0-8 0-14-8z" fill="${p.hair}"/>` : ''}<path d="${b}" fill="${p.hair}"/><circle cx="50" cy="52" r="3" fill="#222"/><circle cx="70" cy="52" r="3" fill="#222"/><path d="M51 67q9 8 18 0" fill="none" stroke="${p.baard ? '#fff' : '#8c2f22'}" stroke-width="3" stroke-linecap="round"/>${p.bril ? '<g fill="none" stroke="#333" stroke-width="2.4"><circle cx="50" cy="52" r="8.5"/><circle cx="70" cy="52" r="8.5"/><path d="M58.500 51h3"/></g>' : ''}`;
}
const face = (p, z = 48) => `<svg class="fc" viewBox="0 0 120 120" width="${z}" height="${z}" aria-hidden="true"><circle cx="60" cy="60" r="60" fill="var(--sun)"/><g clip-path="url(#rond)">${figuur(p)}</g></svg>`;
const huis = (x, y, w, h, m = '#fff3dc') => `<path d="M${x} ${y}h${w}v${-h}h${-w}z" fill="${m}"/><path d="M${x - 4} ${y - h}l${w * .22} -16h${w * .56 + 8}l${w * .22} 16z" fill="#d4532f"/><path d="M${x + w * .2} ${y - h + 12}h9v13h-9zM${x + w * .6} ${y - h + 12}h9v13h-9z" fill="#2b6d86"/>`;
const BG = {
  haven: () => `<path d="M0 150q80-46 190-22t210-20v72H0z" fill="#8fb7a0"/>${huis(14, 168, 48, 44)}${huis(66, 168, 42, 60, '#ffe2bd')}${huis(112, 168, 50, 40)}<path d="M170 168V92h20v76z" fill="#fff3dc"/><path d="m166 92 14-24 14 24z" fill="#d4532f"/>${huis(198, 168, 46, 52, '#ffe2bd')}<path d="M0 166h400v74H0z" fill="#2a94bd"/><path d="M0 206h400v34H0z" fill="#1f7ea4"/><g transform="translate(66 200)"><path d="M0-4v-46l-26 40zM4-4v-38L22-8z" fill="#fff"/><path d="M-32 0h62q-5 14-18 14h-26Q-28 14-32 0z" fill="#e4452f"/></g>`,
  plein: () => `<path d="M0 170h400v70H0z" fill="#efd7ae"/>${huis(-6, 176, 74, 84, '#ffe2bd')}${huis(72, 176, 62, 104)}${huis(140, 176, 66, 78, '#ffd9b8')}<path d="M8 128h50l8 16H0z" fill="#e4452f"/><path d="M20 128h12v16H20zM44 128h12v16H44z" fill="#fff"/><path d="M96 196h44v5H96zM115 201h6v24h-6z" fill="#7a4a2b"/><path d="M106 186h10v10h-10zM122 189h9v7h-9z" fill="#fff"/><path d="M0 214h400M60 170l-40 70M180 170l-20 70" stroke="#d9bb8a" stroke-width="2"/>`,
  keuken: () => `<path d="M0 0h400v240H0z" fill="#ffe1a8"/><path d="M0 172h400v68H0z" fill="#c9793f"/><path d="M34 28h86v74H34z" fill="#fff"/><path d="M40 34h74v62H40z" fill="#79c5de"/><path d="M40 78q30-16 74-4v22H40z" fill="#2a94bd"/><path d="M75 34h4v62h-4zM40 62h74v4H40z" fill="#fff"/><path d="M144 40h76v6h-76z" fill="#8c5229"/><path d="M152 22h12v18h-12zM170 26h16v14h-16zM194 18h10v22h-10z" fill="#2f7d5b"/><path d="M0 160h250v12H0z" fill="#fff"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${i * 36} 172h18v14h-18z" fill="#e4452f"/><path d="M${i * 36 + 18} 172h18v14h-18z" fill="#fff"/>`).join('')}<path d="M52 146h58q-2 16-29 16t-29-16z" fill="#1667a8"/><path d="M66 138q4-6 0-12M82 138q4-6 0-12M98 138q4-6 0-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M150 160q4-20 28-20t28 20z" fill="#d59a52"/>`,
  strand: () => `<circle cx="70" cy="52" r="26" fill="#ffd02e"/><path d="M180 128q50-34 120-18t100-8v40H180z" fill="#8fb7a0"/><path d="M0 128h400v60H0z" fill="#2a94bd"/><path d="M0 178q100-22 200-6t200-8v76H0z" fill="#f6dfae"/><path d="M20 146h60M120 154h50M230 144h40" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><path d="M116 214 100 118" stroke="#7a4a2b" stroke-width="5"/><path d="M44 134q14-46 56-52t70 32z" fill="#e4452f"/><path d="M74 129q4-38 26-47 20 20 40 38z" fill="#fff"/><path d="M130 212h76l12 14h-80z" fill="#1667a8"/>`,
  binnen: () => `<path d="M0 0h400v240H0z" fill="#cfe6ee"/><path d="M0 184h400v56H0z" fill="#a9785a"/><path d="M22 26h118v78H22z" fill="#2f5d50"/><path d="M36 48h60M36 62h82M36 76h44" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M164 30h78v112h-78z" fill="#8c5229"/><path d="M170 38h66v28h-66zM170 72h66v28h-66zM170 106h66v28h-66z" fill="#6d3f1f"/><path d="M174 44h8v22h-8zM206 42h9v24h-9zM190 78h9v22h-9z" fill="#e4452f"/><path d="M184 42h9v24h-9zM176 80h9v20h-9zM212 112h9v22h-9z" fill="#ffd02e"/><path d="M196 46h7v20h-7zM204 76h10v24h-10zM180 110h9v24h-9z" fill="#1667a8"/><path d="M0 164h210v12H0z" fill="#d59a52"/><path d="M60 128h52v32H60z" fill="#12324a"/><path d="M50 160h72v5H50z" fill="#33566e"/><path d="M146 146h16v18h-16z" fill="#fff"/>` };
const scene = (bg, who) => `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0h400v240H0z" fill="#bfe5f0"/>${BG[bg]()}<g transform="translate(222 58) scale(1.52)">${figuur(WIE[who])}</g></svg>`;

/* ---------- staat ---------- */
const LS = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }, del(k) { try { localStorage.removeItem(k); } catch {} } };
const fresh = () => ({ v: 2, r: 0, st: 0, name: '', av: 0, me: 0, doel: 'cultuur', size: 1, ob: 0, done: {}, days: {}, it: {}, sk: null, skt: 0, acc: .85, start: 0, test: 0 });
const day = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dnum = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

const F = s => String(s).replace(/\{([^{}|]*)\|([^{}]*)\}/g, (_, m, v) => S.me ? v : m);
/* ---------- talen ----------
   Elke taal heeft een eigen databestand en een eigen voortgang. Naam, personage en bewaarcode gelden voor allemaal. */
const L = {};
for (const t in TALEN) {
  const D = TALEN[t], IT = {}, ALL = [], CI = {};
  D.CH.forEach((c, ci) => { CI[c.id] = ci; c.les.forEach((l, li) => l.i.forEach(([hr, nl, tip, alt]) => { IT[hr] = { k: hr, c: ci, l: li, lv: c.lv, hr, nl, tip: tip || '', alt: alt || [] }; ALL.push(hr); })); });
  L[t] = { K: {}, ...D, IT, ALL, CI, CORE: D.CH.filter(c => !c.doel).map(c => CI[c.id]) };
}
let taal, T, WIE, DOELEN, CH, SOUNDS, GETAL, K, IT, ALL, CI, CORE;
const laad = t => { taal = t; ({ T, WIE, DOELEN, CH, SOUNDS, GETAL, K, IT, ALL, CI, CORE } = L[t]); document.documentElement.dataset.taal = t; };
const items = c => CH[c].les.flatMap(l => l.i.map(x => x[0]));
const isCl = (k, l = L[taal]) => { const m = /^#(\w+):(\d)$/.exec(k); return !!(m && l.CH[l.CI[m[1]]]?.c[m[2]]); };

// Alles wat van buiten komt (opslag, oude code) wordt eerst nagekeken.
function clean(x, t) {
  if (!x || typeof x !== 'object' || !x.it) throw 0;
  const { IT, CI, DOELEN } = L[t];
  const num = (v, d, a, b) => Number.isFinite(v) && v >= a && v <= b ? v : d, o = fresh();
  o.r = num(x.r, 0, 0, 9e15); o.st = num(x.st, 0, 0, 9e15); o.me = x.me ? 1 : 0;
  if (x.v === 2) {
    o.name = typeof x.name === 'string' ? x.name.slice(0, 20) : ''; o.av = num(x.av, 0, 0, AV.length - 1) | 0; if (DOELEN[x.doel]) o.doel = x.doel; o.size = num(x.size, 1, 0, 2) | 0; o.ob = x.ob ? 1 : 0;
    o.acc = num(x.acc, .85, 0, 1); o.start = num(x.start, 0, 0, 9) | 0; o.test = num(x.test, 0, 0, 9e15); o.skt = num(x.skt, 0, 0, 9e15);
    for (const k in x.done || {}) { const m = /^(\w+):[gvdx]$/.exec(k); if (m && m[1] in CI) o.done[k] = 1; }
  }
  for (const k in x.days || {}) if (/^\d{4}-\d\d-\d\d$/.test(k)) o.days[k] = num(x.days[k], 0, 0, 1e5);
  for (const k in x.it) if (IT[k] || isCl(k, L[t])) { const i = x.it[k] || {}; o.it[k] = { b: num(i.b, 0, 0, 5) | 0, d: num(i.d, 0, 0, 1e6), t: num(i.t, 1, 0, 9e15), ...(i.c || i.t === 1 ? { c: 1 } : {}), ...(IT[i.x] ? { x: i.x } : {}) }; }
  if (x.sk) { o.sk = {}; for (const k of ['lees', 'luister', 'maak', 'spreek']) o.sk[k] = num(x.sk[k], 8, 0, 100); if (x.sk.m) o.sk.m = 1; }
  return o;
}
function merge(a, b) {
  if (a.r !== b.r) return a.r > b.r ? a : b;
  const p = b.st > a.st ? b : a, q = b.skt > a.skt ? b : a, o = { ...fresh(), r: a.r, st: p.st, name: p.name, av: p.av, me: p.me, doel: p.doel, size: p.size, ob: a.ob || b.ob, sk: q.sk, skt: q.skt, acc: q.acc, start: q.start, test: q.test, done: { ...a.done, ...b.done }, days: { ...a.days }, it: { ...a.it } };
  for (const k in b.days) o.days[k] = Math.max(o.days[k] || 0, b.days[k]);
  for (const k in b.it) if (!o.it[k] || b.it[k].t > o.it[k].t) o.it[k] = b.it[k];
  return o;
}
let S, ses = null, tab = 'home';
const AL = {};
for (const t in L) { try { AL[t] = clean(LS.get(t + '-s'), t); } catch { AL[t] = fresh(); } }
const inBezit = () => Object.keys(L).filter(t => AL[t].ob);
const bij = () => { AL[taal] = S; }, opslaan = () => { bij(); for (const t in L) LS.set(t + '-s', AL[t]); };
const save = () => { opslaan(); later(); };
// Naam, personage, vorm en lengte gelden voor elke taal.
const profiel = () => { S.st = Date.now(); bij(); for (const t in L) if (t !== taal) Object.assign(AL[t], { name: S.name, av: S.av, me: S.me, size: S.size, st: S.st }); save(); };
laad(L[LS.get('taal')] ? LS.get('taal') : 'hr'); S = AL[taal];
const sesKey = () => taal === 'hr' ? 'hr2-ses' : taal + '-ses';
const saveSes = () => ses ? LS.set(sesKey(), { ...ses, at: Date.now() }) : LS.del(sesKey());
function zet(t) { bij(); hush(); laad(t); S = AL[t]; LS.set('taal', t); ses = null; stap = 0; tab = 'home'; voice = null; spr = null; stil = false; pickVoice(); vooraf(); }
// Online staat alles in één pakket: Kroatisch bovenaan (zoals in de eerste versie) en andere talen ernaast.
const pak = () => { bij(); const { hr, ...rest } = AL; return JSON.stringify({ ...hr, ...rest }); };
const uitpak = v => { const x = JSON.parse(v), o = {}; for (const t in L) { try { o[t] = clean(t === 'hr' ? x : x[t], t); } catch { o[t] = fresh(); } } return o; };
const neem = (o, hoe) => { bij(); for (const t in L) AL[t] = hoe === 'nieuw' ? o[t] : merge(hoe === 'samen' ? { ...AL[t], r: o[t].r } : AL[t], o[t]); S = AL[taal]; opslaan(); };

/* ---------- bewaarcode: online opslag ---------- */
let C = LS.get('hr-code'), bezig = false, weer = false, laat, sync = '';
const schoon = c => String(c).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/đ/g, 'd').replace(/[^a-z0-9]/g, '');
async function api(wat, b) { const r = await fetch('/api/' + wat, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }); let d = {}; try { d = await r.json(); } catch {} return { s: r.status, d }; }
const setC = c => { if (c && !c.t) c.t = C?.c === c.c ? C.t : c.c; C = c; c ? LS.set('hr-code', c) : LS.del('hr-code'); };
const meld = t => { sync = t; const e = $('#sync'); if (e) e.textContent = t; };
async function bewaar() {
  if (!C) return; if (bezig) { weer = true; return; } bezig = true; clearTimeout(laat);
  try {
    for (let i = 0; i < 4; i++) {
      const c = C.c, { s, d } = await api('bewaar', { code: c, v: pak(), rev: C.rev }); if (C?.c !== c) break;
      if (s === 200) { setC({ c, rev: d.rev }); meld('Alles is online bewaard.'); break; }
      if (s === 409) { neem(uitpak(d.v)); setC({ c, rev: d.rev }); continue; }
      if (s === 404) { const n = await api('nieuw', { code: c, v: pak() }); if (n.s === 201) { setC({ c, rev: n.d.rev }); meld('Alles is online bewaard.'); break; } }
      meld('Online bewaren lukt nu niet. Op dit toestel staat alles wel.'); break;
    }
  } catch { meld('Geen verbinding. Zodra die er is, wordt alles bewaard.'); }
  bezig = false; if (weer) { weer = false; bewaar(); }
}
const later = () => { if (!C) return; clearTimeout(laat); laat = setTimeout(bewaar, 15000); };
const FOUT = { 400: 'Deze code kan niet. Neem minstens 6 letters of cijfers, en niet iets dat iedereen raadt, zoals 123456.', 409: 'Deze code is al bezet. Bedenk een andere of zet er een getal achter.', 429: 'Te veel pogingen. Wacht tien minuten en probeer het dan opnieuw.' };
async function codeNieuw(c) { try { const { s, d } = await api('nieuw', { code: c, v: pak() }); if (s !== 201) return FOUT[s] || 'Dat lukte niet. Probeer het later nog eens.'; setC({ c: schoon(c), t: c.trim(), rev: d.rev }); meld('Alles is online bewaard.'); return ''; } catch { return 'Geen verbinding. Probeer het straks nog eens.'; } }
async function codeOpen(c, hoe) {
  try {
    const { s, d } = await api('open', { code: c }); if (s === 404) return 'Deze code ken ik niet. Kijk of je hem goed hebt getypt.'; if (s !== 200) return FOUT[s] || 'Dat lukte niet. Probeer het later nog eens.';
    neem(uitpak(d.v), hoe === 'samen' ? 'samen' : 'nieuw'); setC({ c: schoon(c), t: c.trim(), rev: d.rev });
    const b = inBezit(); if (b.length && !S.ob) zet(b.sort((p, q) => AL[q].skt - AL[p].skt)[0]); await bewaar(); return '';
  } catch { return 'Geen verbinding. Probeer het straks nog eens.'; }
}
// Lange code uit de eerste versie (KAT1.…) blijft bruikbaar.
function oudeCode(c) { const x = clean(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.replace(/\s+/g, '').slice(5)), q => q.charCodeAt(0)))), 'hr'); x.r = AL.hr.r; bij(); AL.hr = merge(AL.hr, x); S = AL[taal]; save(); bewaar(); }

/* ---------- tekst vergelijken ---------- */
const H = k => F(IT[k] ? IT[k].hr : k), N = k => F(IT[k].nl), TIP = k => F(IT[k].tip), A = k => [H(k), ...(IT[k] ? IT[k].alt.map(F) : [])];
const norm = s => s.toLowerCase().normalize('NFC').replace(/€/g, taal === 'fr' ? ' euros ' : ' eura ').replace(/(\d)\s*h\b/g, taal === 'fr' ? '$1 heures' : '$1 h').replace(/\d+/g, n => ' ' + (GETAL[n] || n) + ' ').replace(/[^\p{L}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const bare = s => norm(s).replace(/đ/g, 'd').replace(/œ/g, 'oe').normalize('NFD').replace(/\p{M}/gu, '');
const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; };
const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
// Benadering in Nederlandse spelling. Kroatisch volgt de regels hieronder; andere talen hebben een lijst (K).
const PR = [['dž', 'dzj'], ['š', 'sj'], ['č', 'tsj'], ['ć', 'tsj'], ['ž', 'zj'], ['đ', 'dzj'], ['c', 'ts'], ['h', 'ch'], ['u', 'oe'], ['i', 'ie']];
const klank = s => taal !== 'hr' ? K[s] || '' : norm(s).replace(/dž|[šžčćđchui]/g, m => PR.find(p => p[0] === m)[1]);

/* ---------- stem ---------- */
let voice = null, spr = null, stopT;
const pickVoice = () => { try {
  const v = speechSynthesis.getVoices().filter(x => x.lang.replace('_', '-').toLowerCase().split('-')[0] === T.taal);
  const punt = x => (x.lang.replace('_', '-') === T.spraak ? 4 : 0) + (/enhanced|premium|natural|google|siri/i.test(x.name) ? 2 : 0) - (/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|jacques/i.test(x.name) ? 6 : 0);
  voice = v.sort((a, b) => punt(b) - punt(a))[0] || null;
} catch {} };
if (window.speechSynthesis) { pickVoice(); speechSynthesis.addEventListener?.('voiceschanged', pickVoice); }
/* Eén speler voor de reservestem. Telefoons laten geluid pas toe nadat hij bij een tik is gestart, dus dat doen we stil bij de eerste tik. */
const aud = new Audio(); aud.preload = 'auto'; let url = '', vrijgegeven = false, stil = false, beurt = 0, wacht, spreekT, gekapt = 0;
/* De geluiden staan als IMA ADPCM in de pakjes (4 bits per meting, 22050 per seconde). De app pakt ze zelf uit tot gewone wav,
   zodat het niet uitmaakt welke geluidsbestanden een telefoon kan lezen. */
const HZ = 22050, STAP = [7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767], SCHUIF = [-1, -1, -1, -1, 2, 4, 6, 8];
function pakUit(b) {
  const uit = new Int16Array(b.length * 2); let p = 0, i = 0;
  for (let k = 0; k < uit.length; k++) {
    const c = k & 1 ? b[k >> 1] >> 4 : b[k >> 1] & 15, s = STAP[i], e = (s >> 3) + (c & 4 ? s : 0) + (c & 2 ? s >> 1 : 0) + (c & 1 ? s >> 2 : 0);
    p = Math.max(-32768, Math.min(32767, c & 8 ? p - e : p + e)); i = Math.max(0, Math.min(88, i + SCHUIF[c & 7])); uit[k] = p;
  }
  return uit;
}
function wav(m) {
  const d = new DataView(new ArrayBuffer(44 + m.length * 2)), z = (o, t) => [...t].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
  z(0, 'RIFF'); d.setUint32(4, 36 + m.length * 2, true); z(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, HZ, true); d.setUint32(28, HZ * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); z(36, 'data'); d.setUint32(40, m.length * 2, true);
  for (let i = 0; i < m.length; i++) d.setInt16(44 + i * 2, m[i], true);
  return new Blob([d.buffer], { type: 'audio/wav' });
}
// Tweede route: Web Audio. Die gebruiken we als de gewone speler een geluid weigert.
let ctx = null, bron = null, viaWeb = false, pech = '';
const web = () => { const X = window.AudioContext || window.webkitAudioContext; if (!ctx && X) try { ctx = new X(); } catch {} if (ctx && ctx.state !== 'running') ctx.resume?.().catch?.(() => {}); return ctx; };
const ontgrendel = () => { luid('playback'); web(); if (vrijgegeven || url || !aud.paused) return; aud.src = url = URL.createObjectURL(wav(new Int16Array(HZ / 5))); const n = beurt, p = aud.play(); p?.then(() => { vrijgegeven = true; if (n === beurt) aud.pause(); }, () => {}); };
document.addEventListener('click', ontgrendel, true);
const luid = x => { try { if (navigator.audioSession) navigator.audioSession.type = x; } catch {} };
// De stem van de app is de standaard: elke zin is vooraf gemaakt en gecontroleerd. Een telefoonstem kan zwijgen zonder foutmelding.
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || /Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
const wilApp = () => LS.get('stem') !== 'tel';
const eigen = () => wilApp() || stil || !voice; // de stem van de app in plaats van die van het toestel
/* De stem: elke zin is een eigen geluidje. Ze zitten met 45 tegelijk in een pakje, ongeveer op volgorde van het verhaal.
   De kaart (spr) zegt in welk pakje een zin zit. Springen in één lang bestand ging op iPhones mis. */
let laden = null; const PAK = {};
const goed = r => { if (!r.ok) throw 0; return r; };
function loadSprite() {
  const t = taal; if (spr) return Promise.resolve(); if (laden?.t === t) return laden.p;
  const p = fetch(`stem-${t}.json`).then(goed).then(r => r.json()).then(j => { if (t === taal) spr = j; }).catch(() => {}).finally(() => { if (laden?.p === p) laden = null; });
  laden = { t, p }; return p;
}
const haal = n => { const x = PAK[n]; if (x) return x.p; const o = PAK[n] = {}; return o.p = fetch(n).then(goed).then(r => r.arrayBuffer()).then(b => { o.b = b; }).catch(() => { delete PAK[n]; }); };
// Haal vast op wat er in deze training aan bod komt.
async function vooraf() {
  if (!eigen()) return; await loadSprite(); const t = taal; if (!spr) return;
  const ks = ses ? [...Object.keys(ses.q || {}), ...ses.steps.slice(ses.i).map(s => s.k)] : items(nextCh() ?? 0);
  for (const n of uniq(ks.filter(k => IT[k]).map(k => spr.c[H(k)]?.[0]).filter(x => x !== undefined))) { if (t !== taal || !spr) return; await haal(spr.p[n]); }
}
setTimeout(() => { pickVoice(); vooraf(); }, 1200);
// Bij het allereerste bezoek bewaart de app pas iets als hij klaarstaat. Bied de geluiden dan nog eens aan.
navigator.serviceWorker?.addEventListener('controllerchange', () => Object.keys(PAK).forEach(n => fetch(n).catch(() => {})));
const LAADT = 'De stem wordt geladen…';
let klaarT;
function hush() {
  beurt++; say.u && (say.u.onend = say.u.onerror = say.u.onstart = null); clearTimeout(klaarT); clearTimeout(wacht); clearTimeout(spreekT); clearTimeout(stopT);
  try { if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); gekapt = Date.now(); } } catch {}
  aud.pause(); if (bron) { bron.onended = null; try { bron.stop(); } catch {} bron = null; }
}
let meldT;
function roep(x) { const m = $('#geluid'); m.textContent = x; m.hidden = !x; clearTimeout(meldT); if (x) meldT = setTimeout(() => roep(''), 6000); }
async function clip(t, slow, cb) {
  const n = beurt, naam = () => spr?.c[t] && spr.p[spr.c[t][0]], door = () => { if (cb) klaarT = setTimeout(cb, 1500); };
  if (!PAK[naam()]?.b) { // is het geluid er al, dan mag hier niets wachten: het afspelen moet direct op de tik volgen
    const w = setTimeout(() => n === beurt && roep(LAADT), 500); await loadSprite(); if (naam()) await haal(naam()); clearTimeout(w); if ($('#geluid').textContent === LAADT) roep('');
    if (n !== beurt) return;
    if (!PAK[naam()]?.b) { if (!spr || spr.c[t]) roep('De stem kon niet laden. Heb je internet?'); return door(); }
  }
  const [, van, lang, duur] = spr.c[t], r = slow ? .7 : 1; let klaar = false;
  const einde = () => { if (klaar || n !== beurt) return; klaar = true; clearTimeout(stopT); clearTimeout(wacht); cb?.(); };
  const maten = pakUit(new Uint8Array(PAK[naam()].b, van, lang));
  stopT = setTimeout(einde, duur * 1000 / r + 2500);
  const anders = async waarom => {
    if (klaar || n !== beurt || bron) return; pech = waarom; clearTimeout(wacht); aud.onerror = aud.onended = null; aud.pause(); const c = web();
    try {
      const b = c.createBuffer(1, maten.length, HZ), f = b.getChannelData(0); for (let i = 0; i < f.length; i++) f[i] = maten[i] / 32768;
      bron = c.createBufferSource(); bron.buffer = b; bron.playbackRate.value = slow ? .8 : 1; bron.connect(c.destination); bron.onended = einde; bron.start(); viaWeb = true;
      wacht = setTimeout(() => { if (n === beurt && !klaar && c.state !== 'running') roep('Tik op Luister om het te horen.'); }, 700);
    } catch (e) { pech += '/' + e.name; roep('Je telefoon speelt het geluid niet af. Kijk bij Oefenen, Hulp bij geluid.'); }
  };
  if (viaWeb) return anders(pech);
  const oud = url; aud.onerror = null; aud.src = url = URL.createObjectURL(wav(maten)); if (oud) URL.revokeObjectURL(oud);
  aud.volume = 1; aud.muted = false; aud.preservesPitch = true; aud.defaultPlaybackRate = aud.playbackRate = r; aud.onended = einde;
  aud.onerror = () => anders('fout' + (aud.error?.code || ''));
  wacht = setTimeout(() => { if (!aud.currentTime) anders('stil'); }, 1500);
  try { await aud.play(); vrijgegeven = true; } catch (e) {
    if (n !== beurt || bron) return;
    if (e.name === 'NotAllowedError' && web()?.state !== 'running') { clearTimeout(wacht); clearTimeout(stopT); roep('Tik op Luister om het te horen.'); return door(); }
    anders(e.name);
  }
}
function say(t, slow, cb) {
  hush(); luid('playback'); if (!voice) pickVoice(); if (eigen()) return clip(t, slow, cb);
  const n = beurt, u = new SpeechSynthesisUtterance(t.replace(/…/g, '')); u.voice = voice; u.lang = T.spraak; u.rate = slow ? .55 : .9;
  // Sommige telefoons noemen een stem die niets zegt. Begint hij niet, dan neemt de stem van de app het over.
  const over = () => { if (n !== beurt) return; stil = true; hush(); clip(t, slow, cb); };
  u.onstart = () => clearTimeout(wacht);
  u.onerror = e => { if (!/interrupt|cancel/.test(e.error)) over(); };
  u.onend = () => { clearTimeout(wacht); cb?.(); };
  say.u = u; const ga = () => { try { speechSynthesis.resume(); speechSynthesis.speak(u); } catch { return over(); } wacht = setTimeout(over, 2000); };
  // Vlak na het afbreken van een zin slaat Chrome op Android de volgende soms over.
  if (Date.now() - gekapt < 100) spreekT = setTimeout(ga, 100); else ga();
}
const spk = (t, cls = 'sp') => `<button class="${cls}" data-a="say" data-t="${esc(t)}" aria-label="Luister: ${esc(t)}">${IC.snd}</button>`;
const twee = t => `<div class="au"><button class="ab" data-a="say" data-t="${esc(t)}">${IC.snd}Luister</button><button class="ab" data-a="say" data-slow="1" data-t="${esc(t)}">Langzaam</button></div>`;

/* ---------- spreken ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
// Andere browsers op een iPhone tonen de spraakherkenning soms wel, maar Apple laat hem daar niet werken.
const ANDER = IOS && /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA\//.test(navigator.userAgent);
let micOff = !SR || ANDER, rec = null;
function grade(heard, targets) {
  let best = null;
  for (const h of heard) for (const t of targets) {
    const tw = norm(t).split(' '), hw = norm(h).split(' ').filter(Boolean), used = new Set();
    const hit = tw.map(w => { let bi = -1, bs = 0; hw.forEach((x, i) => { const s = used.has(i) ? 0 : sim(bare(w), bare(x)); if (s > bs) { bs = s; bi = i; } }); const okk = bs >= (w.length < 4 ? .99 : .7); if (okk) used.add(bi); return okk; });
    const sc = Math.max(hit.filter(Boolean).length / tw.length - Math.max(0, hw.length - tw.length - 1) * .08, sim(bare(t), bare(h)) >= .85 ? 1 : 0);
    if (!best || sc > best.sc) best = { sc, hit: sc === 1 ? tw.map(() => true) : hit, tw, h };
  }
  return best;
}
const WAAROM = {
  'not-allowed': 'De microfoon is geblokkeerd. Sta hem toe in de instellingen van je telefoon of browser.',
  'service-not-allowed': IOS ? 'Spraakherkenning werkt op een iPhone alleen in Safari, en alleen als Dicteren aanstaat.' : 'Je telefoon staat spraakherkenning hier niet toe. Open de site in Chrome.',
  ander: 'Op een iPhone kan alleen Safari controleren wat je zegt. Hier kun je jezelf wel opnemen en terugluisteren.',
  'audio-capture': 'Ik kan geen microfoon vinden.',
  'language-not-supported': IOS ? 'Je iPhone kan deze taal niet verstaan.' : 'Deze browser kent deze taal niet. Probeer Chrome.',
  network: 'De spraakherkenning heeft internet nodig.'
};
// Oefenblok: microfoon als dat mag, anders toetsenborddictee of zelf vergelijken.
function speakBlock(box, k, done) {
  const zin = H(k), targets = A(k); let tries = 0, op = null, eigenUrl = '';
  const show = b => `<p class="wd">${b.tw.map((w, i) => `<span class="${b.hit[i] ? 'g' : 'b'}">${esc(w)}</span>`).join(' ')}</p>`;
  const verdict = heard => {
    const b = grade(heard, targets); tries++; const o = box.querySelector('.o');
    const good = b.sc >= .8, near = b.sc >= .5;
    o.innerHTML = `${show(b)}<p class="c">Verstaan: <span lang="${T.taal}">${esc(b.h)}</span></p><p class="c"><b>${good ? 'Goed te verstaan!' : near ? 'Bijna. Luister nog eens naar de gemarkeerde woorden.' : tries > 2 ? 'Lastige zin. Ga gerust verder, hij komt later terug.' : 'Nog niet verstaan. Probeer het langzamer.'}</b></p>`;
    if (good) done(true); else if (tries > 2) done(false);
  };
  const typed = () => `<form class="sk" data-f="dict"><label for="dict">Laat je toetsenbord meeluisteren: tik in het vak, kies op je toetsenbord ${T.naam} en tik op het microfoontje.</label><input class="fld" id="dict" lang="${T.taal}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn sm">Controleer wat ik zei</button></form>`;
  // Zonder spraakherkenning kun je jezelf vaak nog wel opnemen en terugluisteren.
  const kanOp = !!(window.MediaRecorder && navigator.mediaDevices?.getUserMedia);
  const stopOp = () => { try { if (op?.state === 'recording') op.stop(); } catch {} };
  const neemOp = async () => {
    if (op) return stopOp();
    hush(); luid('auto'); const kn = box.querySelector('[data-s=op]'), m = box.querySelector('.m');
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true }), stuk = [], x = op = new MediaRecorder(st);
      const t = setTimeout(stopOp, 8000);
      x.ondataavailable = e => e.data.size && stuk.push(e.data);
      x.onstop = () => { clearTimeout(t); op = null; st.getTracks().forEach(q => q.stop()); luid('playback'); if (!kn.isConnected) return; kn.textContent = 'Opnieuw opnemen'; if (eigenUrl) URL.revokeObjectURL(eigenUrl); eigenUrl = URL.createObjectURL(new Blob(stuk, { type: x.mimeType })); m.innerHTML = 'Luister terug en vergelijk met het voorbeeld.<br><audio controls style="width:100%;margin-top:10px"></audio>'; const au = m.querySelector('audio'); au.src = eigenUrl; au.play().catch(() => {}); };
      if (!kn.isConnected) { clearTimeout(t); st.getTracks().forEach(q => q.stop()); op = null; return; }
      x.start(); kn.textContent = 'Stop opname'; m.textContent = 'Ik neem op…';
    } catch { op = null; if (m.isConnected) m.textContent = WAAROM['not-allowed']; }
  };
  const self = why => {
    box.innerHTML = `<div class="sk"><p class="c">${WAAROM[why] || 'De microfoon luistert hier niet mee.'} Zeg de zin hardop en vergelijk met de stem.</p>${kanOp ? '<div style="text-align:center"><button class="btn sm" data-s="op">Neem jezelf op</button></div>' : ''}<p class="c m"></p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn sm" data-s="ok">Klonk goed</button><button class="btn sm bl" data-s="again">Nog eens horen</button></div><div class="o"></div>${SR && !ANDER ? '<button class="lnk" data-s="weer">Microfoon opnieuw proberen</button>' : ''}<details><summary style="min-height:44px;padding-top:10px;font-weight:600">Toch laten controleren</summary>${typed()}</details></div>`;
  };
  const live = () => { box.innerHTML = `<div class="sk"><button class="mic" data-s="mic" aria-label="Spreek in">${IC.mic}</button><p class="c m">Tik en zeg de zin hardop</p><div class="o"></div><button class="lnk" data-s="self">Microfoon werkt niet</button></div>`; };
  const listen = () => {
    if (rec) { try { rec.stop(); } catch {} return; }
    hush(); const b = box.querySelector('.mic'), m = box.querySelector('.m'); let fin = false, err = '', last = '';
    luid('auto'); const r = rec = new SR(); r.lang = T.spraak; r.interimResults = true; r.maxAlternatives = 5;
    const end = () => { if (rec === r) rec = null; clearTimeout(to); if (!b.isConnected) return; b.classList.remove('on'); m.textContent = 'Tik om het nog eens te zeggen'; };
    const to = setTimeout(() => { try { r.stop(); } catch {} }, 9000);
    r.onresult = e => { const x = e.results[e.results.length - 1]; last = [...e.results].map(q => q[0].transcript).join(' '); if (!b.isConnected) return; m.textContent = last; if (x.isFinal && !fin) { fin = true; verdict([last, ...[...x].map(a => a.transcript)]); } };
    r.onerror = e => { err = e.error; };
    r.onend = () => {
      end(); if (!b.isConnected || fin) return;
      if (/not-allowed|service-not-allowed|audio-capture|language-not-supported|network/.test(err)) { micOff = true; self(err); }
      else if (last) { fin = true; verdict([last]); }
      else m.textContent = 'Ik hoorde niets. Tik en probeer het nog eens.';
    };
    b.classList.add('on'); m.textContent = 'Ik luister…';
    try { r.start(); } catch { end(); micOff = true; self(); }
  };
  box.onclick = e => { const s = e.target.closest('[data-s]')?.dataset.s; if (s === 'mic') listen(); if (s === 'op') neemOp(); if (s === 'weer') { stopOp(); micOff = false; live(); } if (s === 'self') { try { rec?.abort(); } catch {} micOff = true; self(); } if (s === 'ok') { stopOp(); done(true, true); } if (s === 'again') { stopOp(); say(zin); } };
  box.onsubmit = e => { e.preventDefault(); const v = box.querySelector('#dict').value.trim(); if (v) verdict([v]); };
  micOff ? self(ANDER ? 'ander' : '') : live();
}

/* ---------- niveau ----------
   Vier vaardigheden (0-100). Elke oefening heeft een moeilijkheid. Goed of fout schuift de score op,
   het meest als het resultaat verrast. De training kiest daarmee de volgende oefening. */
const words = k => H(k).replace(taal === 'hr' ? /[^\p{L}\s]/gu : /[^\p{L}\s’-]/gu, '').split(/\s+/).filter(Boolean);
const PROP = /^(Hrvatska|Nizozem.*|Vi|Vas|Božić|Nova)$/;
const tok = k => words(k).map((w, i) => i || taal === 'hr' && PROP.test(w) ? w : w.toLowerCase());
const SKN = { lees: 'Lezen', luister: 'Luisteren', maak: 'Zinnen maken', spreek: 'Spreken' };
const SKT = { mc: 'lees', match: 'lees', listen: 'luister', dict: 'luister', sq: 'luister', mcr: 'maak', build: 'maak', type: 'maak', cloze: 'maak', speak: 'spreek' };
const OFF = { mc: -8, listen: 0, mcr: 2, build: 6, type: 14, speak: 8, dict: 14 };
const sk = () => S.sk || (S.sk = { lees: 8, luister: 8, maak: 8, spreek: 8 });
// Spreken telt pas mee als de microfoon of het toetsenborddictee het echt heeft gecontroleerd (m).
const niv = () => { const x = sk(), v = (x.lees + x.luister + x.maak) / 3; return x.m ? (v * 3 + x.spreek) / 4 : v; };
const TITEL = ['Bezoeker', 'Gast', 'Buur', 'Vriend', 'Thuis'], trap = v => Math.min(4, v / 20 | 0), nvn = v => TITEL[trap(v)];
const hard = s => s.t === 'match' ? hard({ t: 'mc', k: s.ks[0] }) : s.k ? Math.max(2, Math.min(95, 6 + IT[s.k].lv * 7 + words(s.k).length * 3 + (OFF[s.t] || 0))) : 10 + CH[s.c].lv * 7;
function rate(s, good, K) { const n = SKT[s.t]; if (!n) return; const x = sk(); if (n === 'spreek' && !x.m) { x.spreek = niv(); x.m = 1; } const p = 1 / (1 + Math.exp(-(x[n] - hard(s)) / 12)); x[n] = Math.max(0, Math.min(100, x[n] + K * (good - p))); S.skt = Date.now(); }

/* ---------- oefeningen maken ----------
   Vaste regel: niets wordt gevraagd voordat je er een kaart van hebt gezien (c), ook niet als fout antwoord.
   Alleen de niveautest en de toets om iets over te slaan vormen een uitzondering (vrij). */
const geleerd = k => { const o = S.it[k]; return !!o && (!!o.c || o.b >= 2); };
let vrij = false;
const near = (k, n, streng) => {
  const it = IT[k], mine = N(k), me = bare(H(k)), L = niv(), mix = S.it[k]?.x;
  const rank = x => (vrij || geleerd(x) ? 0 : 50) + (x === mix ? -99 : 0) + (IT[x].c === it.c ? 0 : 10) + (IT[x].l === it.l ? 0 : 1) + Math.abs(words(x).length - words(k).length) + Math.random() - (L > 40 ? sim(bare(H(x)), me) * 8 : 0);
  const a = ALL.filter(x => x !== k && N(x) !== mine && bare(H(x)) !== me), g = a.filter(geleerd);
  return (streng && !vrij && g.length ? g : a).map(x => [rank(x), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
};
const mk = (t, k, o) => {
  if (t === 'build') { const own = tok(k).map(bare), extra = []; for (const w of near(k, 8, 1).filter(x => vrij || geleerd(x)).flatMap(tok)) if (!own.includes(bare(w)) && !extra.some(e => bare(e) === bare(w))) extra.push(w); return { t, k, tiles: shuf([...tok(k), ...extra.slice(0, niv() < 15 ? 1 : niv() < 45 ? 3 : 5)]), ...o }; }
  if (t === 'speak') return { t, k, mem: niv() > 35 || (S.it[k]?.b || 0) >= 3, ...o };
  if (t === 'card' || t === 'type' || t === 'dict') return { t, k, ...o };
  return { t, k, o: shuf([k, ...near(k, niv() < 15 ? 2 : 3, t === 'mcr')]), ...o };
};
const cloze = (c, i, o) => { const [, g, f] = CH[c].c[i]; return { t: 'cloze', c, i, o: shuf([g, ...f]), ...o }; };
const ckey = s => s.t === 'cloze' ? `#${CH[s.c].id}:${s.i}` : s.k;
const vlag = (a, f) => { if (a.length) a.at(-1).vlag = f; return a; };
const gram = c => vlag([{ t: 'gram', c, ph: 'Uitleg' }, ...CH[c].c.map((_, i) => cloze(c, i, { ph: 'Uitleg' }))], CH[c].id + ':g');
const story = (c, r) => vlag([{ t: 'story', c, r, ph: 'Verhaal' }, ...CH[c].v.q.map((q, i) => ({ t: 'sq', c, i, o: shuf(q[1]), ph: 'Verhaal' }))], CH[c].id + ':v');
const gesprek = c => { const d = CH[c].dlg; return vlag([...d.s.flatMap((x, n) => x[0] === 'j' ? [{ t: 'dlg', c, n, k: x[1], o: shuf([x[1], ...x[2]]), ph: 'Gesprek' }] : []), ...(d.s.at(-1)[0] === 'z' ? [{ t: 'dlg', c, n: d.s.length, ph: 'Gesprek' }] : [])], CH[c].id + ':d'); };

// Zinnen voor een gesprek die nog geen kaart hadden, krijgen die vlak ervoor.
const voorGesprek = st => uniq(st.filter(s => s.t === 'dlg' && s.k && !geleerd(s.k)).map(s => s.k)).map(k => ({ t: 'card', k, ph: 'Gesprek' }));

/* ---------- herhalen met tussenpozen ---------- */
const seen = () => Object.keys(S.it).filter(k => IT[k] && geleerd(k)), due = () => Object.keys(S.it).filter(k => (IT[k] ? geleerd(k) : isCl(k)) && S.it[k].d <= dnum());
const DAYS = [0, 1, 3, 7, 16, 35];
function mark(k, good, x, sprong) {
  const o = S.it[k] || { b: 0, d: 0, t: 0 }, b = good ? Math.min(5, o.d <= dnum() || !o.t ? o.b + (sprong || 1) : o.b) : Math.max(0, o.b - (o.b > 2 ? 2 : 1));
  S.it[k] = { b, d: good ? (o.d > dnum() ? o.d : dnum() + DAYS[b]) : dnum(), t: Date.now(), ...(o.c ? { c: 1 } : {}), ...(x || (o.x && !good) ? { x: x || o.x } : {}) };
}
const vers = k => Date.now() - (S.it[k]?.t || 0) < 9e5 ? 3 : 0, zwak = ks => shuf(ks).sort((a, b) => (S.it[a]?.b || 0) + vers(a) - (S.it[b]?.b || 0) - vers(b));

/* ---------- volgorde van het verhaal ---------- */
const volg = () => { const g = CI[S.doel], o = [...CORE]; o.splice(4, 0, g); return [...o, ...CH.keys()].filter((c, i, a) => a.indexOf(c) === i); };
const kent = c => !!S.done[CH[c].id + ':x'] || CORE.indexOf(c) > -1 && CORE.indexOf(c) < S.start;
const nieuwe = c => items(c).filter(k => !geleerd(k));
const af = c => !nieuwe(c).length && 'gvd'.split('').every(x => S.done[CH[c].id + ':' + x]);
const nextCh = () => volg().find(c => !kent(c) && !af(c));
const deel = c => { const n = items(c).length; return kent(c) ? 1 : (n - nieuwe(c).length + 'gvd'.split('').filter(x => S.done[CH[c].id + ':' + x]).length * 3) / (n + 9); };

/* ---------- de training ----------
   Vier delen, naar het idee van Nation: begrijpen, zelf zeggen, bewust leren en vlot worden.
   Daarbij: eerst ophalen uit je geheugen, met tussenpozen herhalen en oud en nieuw door elkaar. */
function plan() {
  const c = nextCh(), z = S.size, id = c === undefined ? '' : CH[c].id, tempo = S.acc > .92 ? 1.5 : S.acc > .75 ? 1 : .6;
  let n = Math.max(3, Math.round([4, 6, 9][z] * tempo)); const nw = c === undefined ? [] : nieuwe(c); if (nw.length - n < 3) n = Math.min(nw.length, n + 2);
  const main = nw.length ? nw.slice(0, n) : c === undefined ? zwak(uniq([...due().filter(k => IT[k]), ...seen()])).slice(0, [5, 8, 12][z]) : zwak(items(c)).slice(0, [3, 4, 6][z]);
  const rest = nw.length - (nw.length ? n : 0), has = x => S.done[id + ':' + x];
  // opwarmen: wat vandaag terug moet komen, plus een controle van overgeslagen hoofdstukken
  const oud = uniq([...due(), ...seen()]).filter(k => !main.includes(k)), d = dnum(), wm = zwak(oud).sort((a, b) => (S.it[a].d > d) - (S.it[b].d > d)).slice(0, [4, 7, 11][z]);
  const ctrl = shuf(volg().filter(kent).flatMap(nieuwe)).slice(0, [1, 2, 3][z]);
  const post = []; let wat = [];
  if (c !== undefined) {
    const g = !rest && !has('g'), v = !rest && !has('v') && (z || !g); // pas als alle zinnen van het hoofdstuk geleerd zijn
    if (g) { post.push(...gram(c)); wat.push('uitleg'); }
    if (v) { post.push(...story(c)); wat.push('een verhaal'); }
    if (!rest && !has('d') && (has('g') || g) && (has('v') || v) && (z || !(g || v))) { post.push(...gesprek(c)); wat.push('een gesprek'); }
  }
  const gehad = [...CH.keys()].filter(x => S.done[CH[x].id + ':g'] && x !== c), vh = [...CH.keys()].filter(x => S.done[CH[x].id + ':v']);
  if (!wat.includes('uitleg') && gehad.length) post.unshift(...shuf(gehad.flatMap(x => CH[x].c.map((_, i) => [x, i]))).slice(0, [2, 3, 5][z]).map(([x, i]) => cloze(x, i, { ph: 'Door elkaar' })));
  if (z && !wat.includes('een verhaal') && vh.length) { post.push(...story(shuf(vh)[0], 1)); wat.push('een verhaal'); }
  if (c === undefined) { post.push(...gesprek(Math.random() * CH.length | 0)); wat.push('een gesprek'); }
  const vl = shuf(seen().filter(k => S.it[k].b >= 2 && words(k).length > 1 && !main.includes(k) && !wm.includes(k))).slice(0, [2, 3, 5][z]);
  post.push(...vl.map(k => mk('speak', k, { mem: 1, ph: 'Vlot spreken' })));
  return { c, main, nw: nw.length ? n : 0, wm, ctrl, post, wat };
}
const warm = (k, i) => {
  const o = { ph: 'Opwarmen' }; if (!IT[k]) { const [, id, n] = /^#(\w+):(\d)$/.exec(k); return cloze(CI[id], +n, o); }
  const b = S.it[k].b, n = words(k).length, t = b < 2 ? ['listen', 'mcr', n > 1 ? 'build' : 'mc'][i % 3] : ['speak', n < 6 ? 'type' : 'build', niv() > 25 && n < 5 ? 'dict' : 'listen', n > 1 ? 'build' : 'type'][i % 4];
  return mk(t, k, o);
};
function prog() {
  const p = plan(), pre = [...p.wm.map(warm)]; p.ctrl.forEach((k, i) => pre.splice(i * 2, 0, { t: 'card', k, ph: 'Opfrissen', ctrl: 1 })); p.ctrl.forEach((k, i) => pre.push(mk(i % 2 ? 'mcr' : 'listen', k, { ph: 'Opfrissen', ctrl: 1 })));
  adapt('prog', 'Training', p.main, pre, p.post, [3, 4, 6][S.size]);
}
function adapt(id, name, ks, pre = [], post = [], spT = 3) {
  const L = niv(), q = {};
  for (const k of ks) { const o = S.it[k], g = L < 18 && !(o && o.b > 2) ? 3 : 4; q[k] = { r: Math.min(g, !geleerd(k) ? 0 : o.b >= 4 ? 4 : o.b >= 2 ? 3 : o.b), g, w: 0 }; }
  ses = { id, name, steps: pre, i: 0, ok: 0, bad: 0, pts: 0, q, sp: 0, spT, max: pre.length + Math.min(36, 8 + Math.round(ks.length * 3.2)), post, np: pre.length, nd: post.length, nw: ks.filter(k => !geleerd(k)).length };
  if (!pre.length) ses.steps.push(pick()); saveSes(); render();
}
// Trede per zin: 0 nieuw, 1 herkennen, 2 luisteren of kiezen, 3 bouwen, 4 zelf zeggen of schrijven.
const weak = (a, b) => { const x = sk(), v = n => n === 'spreek' && !x.m ? niv() : x[n], d = v(b) - v(a); return Math.random() < Math.max(.2, Math.min(.8, .5 + d / 40)); };
function pick() {
  const q = ses.q, ks = Object.keys(q), L = niv(), eigen = ses.steps.slice(ses.np), last = ses.steps.at(-1), put = (t, k) => { if (t === 'speak') ses.sp++; return mk(t, k, { ph: ses.nw ? 'Nieuw' : 'Oefenen' }); };
  const open = ks.filter(k => q[k].r > 0 && q[k].r <= q[k].g), neu = ks.filter(k => !q[k].r);
  const spoken = eigen.filter(s => s.t === 'speak').map(s => s.k), rijp = ks.find(k => q[k].r > q[k].g && !spoken.includes(k));
  if (rijp && ses.sp < ses.spT && last && last.t !== 'speak') return put('speak', rijp);
  if (ses.steps.length >= ses.max && neu.length) { q[neu[0]].r = 1; return put('card', neu[0]); }
  if (ses.steps.length < ses.max && (open.length || neu.length)) {
    const again = open.find(k => q[k].re && k !== last?.k); if (again) { q[again].re = 0; return { t: 'card', k: again, re: 1, ph: 'Nieuw' }; }
    const snel = L > 45 || S.acc > .94 && L > 25;
    if (neu.length && (open.length < 2 || (open.length < (snel ? 5 : 3) && last?.t !== 'card'))) { const k = neu[0]; q[k].r = snel ? 2 : 1; return put('card', k); }
    if (!ses.m && eigen.length > 9) { const m = ks.filter(k => q[k].r > 1).slice(0, 5); if (m.length > 3) { ses.m = 1; return { t: 'match', ks: shuf(m), ph: 'Nieuw' }; } }
    const c = open.filter(k => k !== last?.k), k = (c.length ? c : open).map(k => [q[k].r - q[k].w * .6 + Math.random(), k]).sort((a, b) => a[0] - b[0])[0][1], n = words(k).length, r = q[k].r;
    const ear = () => { const x = sk(); return x.luister < Math.min(x.lees, x.maak) - 6 && Math.random() < .55; };
    if (r === 1) return put(ear() ? 'listen' : 'mc', k);
    if (r === 3 && ear()) return put('listen', k);
    if (r === 2) return put(weak('luister', 'maak') ? 'listen' : 'mcr', k);
    if (r === 3) return put(n > 1 ? 'build' : L < 18 ? 'listen' : 'type', k);
    if (L > 28 && n < 6 && Math.random() < .25) return put('dict', k);
    return put(n > (L > 50 ? 6 : 4) || weak('spreek', 'maak') ? 'speak' : 'type', k);
  }
  if (ses.sp < ses.spT) { const k = shuf(ks).filter(k => !spoken.includes(k) && geleerd(k)).sort((a, b) => (words(b).length > 1) - (words(a).length > 1))[0]; if (k) return put('speak', k); }
  if (ses.id === 'prog' && !doof() && ses.steps.filter(s => s.t === 'listen' || s.t === 'dict').length < 2) return put('listen', shuf(ks.filter(k => k !== last?.k))[0] || ks[0]);
  return null;
}
const part = () => { const v = Object.values(ses.q); return Math.min(1, v.reduce((n, x) => n + Math.min(1, x.r / (x.g + 1)), 0) / v.length); };
const pct = () => { if (!ses.q) return ses.i / (ses.n || ses.steps.length); const a = ses.np, m = ses.max - a, b = ses.nd, d = b - ses.post.length; return Math.min(.98, (Math.min(ses.i, a) + (d ? 1 : part()) * m * .8 + Math.max(0, d - 1)) / (a + m * .8 + b)); };

/* ---------- toetsen ----------
   Niveautest: goed is een hoofdstuk omhoog, fout of ‘weet ik niet’ een hoofdstuk omlaag. */
const TESTN = 14;
function testQ() { vrij = true; const s = vraag(); vrij = false; return s; }
function vraag() {
  const c = CORE[Math.max(0, Math.min(9, Math.round(ses.lvl)))], n = ses.i % 5, used = ses.steps.map(ckey);
  if (n === 4) { const i = shuf([0, 1, 2, 3]).find(i => !used.includes(`#${CH[c].id}:${i}`)); if (i !== undefined) return cloze(c, i); }
  const t = ['mc', 'listen', 'mcr', 'build', 'mcr'][n], ks = shuf(items(c).filter(k => !used.includes(k) && (t !== 'build' || words(k).length > 2)));
  return mk(ks.length ? t : 'mcr', ks[0] || shuf(ALL.filter(k => !used.includes(k)))[0]);
}
function test() { ses = { id: 'test', name: 'Niveautest', steps: [], i: 0, ok: 0, bad: 0, pts: 0, lvl: 1, rij: 0, log: [], low: 0, n: TESTN }; ses.steps.push(testQ()); saveSes(); render(); }
function toets(c) { vrij = true; const ks = shuf(items(c)).sort((a, b) => (words(b).length > 1) - (words(a).length > 1)); start('toets', CH[c].t, shuf([...ks.slice(0, 8).map((k, i) => mk(['mcr', 'listen', 'build', 'type'][i % 4] === 'build' && words(k).length < 2 ? 'mcr' : ['mcr', 'listen', 'build', 'type'][i % 4], k)), cloze(c, 0), cloze(c, 2)])); vrij = false; ses.c = c; ses.vast = 1; saveSes(); }
const start = (id, name, steps) => { ses = { id, name, steps, i: 0, ok: 0, bad: 0, pts: 0 }; saveSes(); render(); };
const voorraad = seen;
const LOS = {
  spreek: () => start('los', 'Spreken', zwak(voorraad()).sort((a, b) => (words(b).length > 1) - (words(a).length > 1)).slice(0, 12).map(k => mk('speak', k))),
  luister: () => { LS.del('doof'); const vh = [...CH.keys()].filter(c => S.done[CH[c].id + ':v']); start('los', 'Luisteren', [...zwak(voorraad()).slice(0, 10).map((k, i) => mk(i % 3 === 2 && niv() > 20 && words(k).length < 6 ? 'dict' : 'listen', k)), ...(vh.length ? story(shuf(vh)[0], 1) : [])]); },
  zwak: () => adapt('los', 'Lastige zinnen', zwak(voorraad()).slice(0, 10)),
  invul: () => { const g = [...CH.keys()].filter(c => S.done[CH[c].id + ':g']); start('los', 'Invullen', shuf((g.length ? g : [CORE[0]]).flatMap(c => CH[c].c.map((_, i) => cloze(c, i)))).slice(0, 12)); }
};

/* ---------- verloop van een les ---------- */
let locked = false;
const cur = () => ses.steps[ses.i];
const foot = (cls, h, b, dis) => { const f = $('#ft'); f.className = cls; f.innerHTML = `<div class="f">${h ? `<div>${h}</div>` : ''}${b ? `<button class="btn" id="nx" data-a="next"${dis ? ' disabled' : ''}>${b}</button>` : ''}</div>`; };
function result(good, extra = '', opt = {}) {
  locked = true; const s = cur(), isT = ses.id === 'test', key = ckey(s); try { rec?.abort(); } catch {}
  const quick = good && s.k && !opt.self && Date.now() - s.at < 3500 + words(s.k).length * 900;
  if (key && s.t !== 'dlg' && !s.again && !isT && (!ses.vast || geleerd(key))) mark(key, good, opt.x, s.ctrl ? 3 : quick && sk()[SKT[s.t]] > hard(s) ? 2 : 1);
  if (!s.again && !opt.self && s.t !== 'dlg') { rate(s, good, isT ? 12 : 5); if (s.t !== 'match' && !isT) S.acc = S.acc * .94 + .06 * good; }
  if (isT) { ses.log.push(ses.lvl); ses.rij = good ? ses.rij + 1 : 0; ses.low = !good && ses.lvl <= 0 ? ses.low + 1 : 0; ses.lvl = Math.max(0, Math.min(9, ses.lvl + (good ? (ses.rij > 1 ? 2 : 1) : -1))); }
  const q = s.ph !== 'Opwarmen' && ses.q?.[s.k];
  if (q) { if (good) q.r = s.t === 'speak' ? q.g + 1 : q.r + (quick && !q.w && sk()[SKT[s.t]] > hard(s) ? 2 : 1); else if (s.t === 'speak') q.r = q.g + 1; else { q.w++; q.r = Math.max(1, q.r - 1); if (q.w === 2 || (q.w === 1 && niv() > 25)) q.re = 1; } }
  if (good) { ses.ok++; ses.pts++; } else {
    ses.bad++;
    const weer = { ...s, again: (s.again || 0) + 1, vlag: undefined, ...(s.o ? { o: shuf(s.o) } : {}) };
    if (!isT && !ses.vast && weer.again < 3 && !/speak|dlg|sq/.test(s.t) && !q) { if (!ses.q) ses.steps.push(weer); else if (s.t === 'cloze' && ses.post.length) ses.post.splice(Math.min(2, ses.post.length), 0, weer); }
  }
  ses.fin = true; save(); saveSes();
  foot(good ? 'ok' : 'no', `<strong>${opt.head || (good ? T.lof[Math.random() * 4 | 0] : 'Nog niet goed')}</strong>${extra || (good || !s.k ? '' : `<b lang="${T.taal}">${esc(H(s.k))}</b> = ${esc(N(s.k))}`)}`, 'Verder');
  $('#nx').focus({ preventScroll: true });
}
function next() {
  hush(); try { rec?.abort(); } catch {} rec = null; const s = cur();
  if (s.t === 'card') { const o = S.it[s.k]; S.it[s.k] = o ? { ...o, c: 1, t: Date.now() } : { b: 0, d: dnum(), t: 1, c: 1 }; }
  if (s.vlag) { S.done[s.vlag] = 1; } if (s.t === 'card' || s.vlag) save();
  if (ses.q?.[s.k] && s.t === 'speak' && !ses.fin) ses.q[s.k].r = ses.q[s.k].g + 1;
  if (ses.id === 'test' && ses.i + 1 < TESTN && ses.low < 4) { ses.i++; ses.steps.push(testQ()); ses.i--; }
  if (ses.q && ses.i + 1 >= ses.steps.length) { let n = ses.na ? null : pick(); if (!n) { ses.na = 1; if (ses.post[0]?.t === 'dlg') ses.post.unshift(...voorGesprek(ses.post)); n = ses.post.shift(); } if (n) ses.steps.push(n); }
  ses.i++; ses.fin = false;
  if (ses.i >= ses.steps.length) return finish(); saveSes(); render();
}
const einde = (h, knop) => { $('#pr i').style.width = '100%'; $('#ph').textContent = ''; $('#body').innerHTML = `<div class="st end">${h}</div>`; ses = null; saveSes(); save(); bewaar(); $('#ft').className = ''; $('#ft').innerHTML = `<div class="f">${knop}</div>`; $('#nx')?.focus(); };
const DOOR = '<button class="btn" id="nx" data-a="prog">Ga door</button><button class="lnk" data-a="home">Stoppen voor nu</button>';
function finish() {
  const pts = ses.pts + 5, k = day(), tot = ses.ok + ses.bad, pc = tot ? Math.round(ses.ok / tot * 100) : 100; S.days[k] = (S.days[k] || 0) + pts;
  if (ses.id === 'test') return testEnd();
  if (ses.id === 'toets') {
    const c = ses.c, ok = pc >= 80; if (ok) S.done[CH[c].id + ':x'] = 1;
    return einde(`${face(WIE[CH[c].who], 110)}<h2>${ok ? 'Dit ken je al!' : 'Nog even oefenen'}</h2><p class="q">${pc}%</p><p>${ok ? 'Je slaat dit hoofdstuk over. Af en toe frissen we er een zin uit op.' : 'Vanaf 80% sla je een hoofdstuk over. Doe het gewoon mee in je training, dan gaat het vanzelf goed.'}</p>`, DOOR);
  }
  const c = nextCh(), nw = ses.nw || 0, t = trap(niv());
  einde(`${face(AV[S.av], 110)}<h2>${ses.id === 'prog' ? 'Goed gedaan' + (S.name ? ', ' + esc(S.name) : '') + '!' : esc(ses.name) + ': klaar!'}</h2><p class="q">${pc}%</p><p>van je antwoorden was goed.${nw ? ` Je leerde ${nw} nieuwe ${nw === 1 ? 'zin' : 'zinnen'}.` : ''}</p><p>${S.acc > .92 ? 'Het gaat je makkelijk af. Je krijgt nu sneller nieuwe stof.' : S.acc < .75 ? 'Het was pittig. Je krijgt nu wat minder nieuws en meer herhaling.' : 'Dit tempo past goed bij je.'}</p><p>${c === undefined ? 'Je hebt het hele verhaal gehad. De training blijft alles voor je herhalen.' : `Je zit in hoofdstuk <b>${esc(CH[c].t)}</b> en bent nu <b>${TITEL[t]}</b>.`}</p>`, DOOR);
}
function testEnd() {
  const g = ses.log.slice(-6).concat(ses.lvl), top = Math.max(0, Math.min(9, Math.floor(g.reduce((a, b) => a + b, 0) / g.length - .3)));
  S.start = top; S.test = S.skt = Date.now(); S.ob = 1; const c = nextCh();
  einde(`${face(WIE[T.gids], 110)}<h2>Je begint als ${nvn(niv()).toLowerCase()}</h2>${bars()}<p>${top ? `Je kent al een flink stuk. Je stapt in bij <b>${esc(CH[c].t)}</b>. Af en toe frissen we iets op uit eerdere hoofdstukken.` : 'We beginnen bij het begin. Je hoeft nog niets te kennen.'}</p><p>Gaat het te makkelijk of te moeilijk? De training past zich na elk antwoord aan.</p>`, '<button class="btn" id="nx" data-a="prog">Start mijn eerste training</button><button class="lnk" data-a="home">Eerst rondkijken</button>');
}
const bars = () => { const x = sk(); return `<div class="lv">${Object.keys(SKN).map(k => { const o = k === 'spreek' && !x.m; return `<div><span>${SKN[k]}</span><div class="pr"><i style="width:${o ? 0 : Math.max(4, x[k])}%"></i></div><b>${o ? 'nog open' : nvn(x[k])}</b></div>`; }).join('')}</div>`; };

/* De opfrisvragen staan al klaar voordat je iets hebt geleerd. Daarom kijken we hier, vlak voor het tonen, of alle keuzes bekend zijn. */
// 'Ik kan nu niet luisteren' geldt een uur voor alle vragen. Daarna komen de luistervragen vanzelf terug.
const doof = () => { const t = LS.get('doof') || 0; return t > Date.now() && t < Date.now() + 36e5 + 1; };
function net(s) {
  if (doof()) {
    if (s.t === 'listen' || s.t === 'dict') { const t = s.t === 'dict' ? 'type' : 'mc'; delete s.o; Object.assign(s, mk(t, s.k)); saveSes(); }
    if (s.t === 'story') delete s.r;
  }
  if (s.t !== 'mcr' || ses.id === 'test' || ses.vast || s.o.every(geleerd)) return;
  const o = near(s.k, 3, 1).filter(geleerd);
  if (o.length) s.o = shuf([s.k, ...o]); else { delete s.o; Object.assign(s, mk(words(s.k).length > 1 ? 'build' : 'type', s.k)); }
}
function render() {
  $('#home').hidden = true; $('#les').hidden = false; $('.x').hidden = false; locked = false; hush();
  net(cur()); vooraf();
  const s = cur(), B = $('#body'), t = s.k ? H(s.k) : '', test = ses.id === 'test' || ses.vast; B.scrollTop = 0; s.at = Date.now();
  const pc = Math.round(pct() * 100); $('#pr i').style.width = pc + '%'; $('#pr').setAttribute('aria-valuenow', pc); $('#ph').textContent = s.again ? 'Nog een keer' : s.ph || ses.name;
  const put = h => { B.innerHTML = `<div class="st">${h}${test ? '<button class="lnk l" data-a="dunno">Weet ik niet</button>' : ''}</div>`; };
  const opts = f => `<div class="op">${s.o.map((k, i) => `<button data-a="opt" data-i="${i}">${esc(f(k))}</button>`).join('')}</div>`;
  const full = s.k ? `<div class="big"><p class="hr" lang="${T.taal}">${esc(t)}</p><p class="nl">${IT[s.k] ? esc(N(s.k)) : ''}</p>${klank(t) ? `<p class="kl">Klinkt als: ${esc(klank(t))}</p>` : ''}${twee(t)}</div>` : '';
  const inp = `<form data-f="type" class="sk"><input class="fld" id="ty" lang="${T.taal}" aria-label="Jouw antwoord" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div class="dk">${[...T.tekens].map(c => `<button type="button" data-a="ch" data-c="${c}">${c}</button>`).join('')}</div></form>${test ? '' : '<button class="lnk l" data-a="giveup">Ik weet het niet</button>'}`;
  if (s.t === 'card') { put(`<h2>${s.re ? 'Nog even goed kijken' : s.ctrl ? 'Opfrissen' : 'Nieuw'}</h2>${full}${TIP(s.k) ? `<p class="tip">${esc(TIP(s.k))}</p>` : ''}`); foot('', '', 'Verder'); say(t); }
  if (s.t === 'mc') { put(`<h2>Wat betekent dit?</h2><div class="big"><p class="hr" lang="${T.taal}">${esc(t)}</p>${twee(t)}</div>${opts(N)}`); foot('', '', ''); say(t); }
  if (s.t === 'mcr') { put(`<h2>Hoe zeg je ‘${esc(N(s.k))}’</h2>${opts(H)}`); foot('', '', ''); }
  if (s.t === 'listen') { put(`<h2>Wat hoor je?</h2><div class="big">${twee(t)}</div>${opts(N)}<button class="lnk l" data-a="skip">Ik kan nu niet luisteren</button>`); foot('', '', ''); say(t); }
  if (s.t === 'build') { s.pick = []; put(`<h2>Bouw de zin</h2><p class="vr">${esc(N(s.k))}</p><div class="tl an" id="an" aria-label="Jouw zin"></div><div class="tl" id="tl"></div>`); foot('', '', 'Controleer', true); tiles(); }
  if (s.t === 'type') { put(`<h2>Schrijf in het ${T.naam}</h2><p class="vr">${esc(N(s.k))}</p>${inp}`); foot('', '', 'Controleer', true); $('#ty').focus({ preventScroll: true }); }
  if (s.t === 'dict') { put(`<h2>Schrijf wat je hoort</h2><div class="big">${twee(t)}</div>${inp}<button class="lnk l" data-a="skip">Ik kan nu niet luisteren</button>`); foot('', '', 'Controleer', true); say(t); $('#ty').focus({ preventScroll: true }); }
  if (s.t === 'match') { s.L = s.L || shuf(s.ks); s.R = s.R || shuf(s.ks); s.hit = []; s.miss = 0; s.sel = null; put(`<h2>Zoek de paren</h2><div class="mt">${s.L.map((k, i) => `<button lang="${T.taal}" data-a="m" data-c="L" data-i="${i}">${esc(H(k))}</button><button data-a="m" data-c="R" data-i="${i}">${esc(N(s.R[i]))}</button>`).join('')}</div>`); foot('', '', ''); }
  if (s.t === 'speak') {
    put(`<h2>${s.mem ? 'Zeg het uit je hoofd' : 'Zeg het hardop'}</h2><div id="sh">${s.mem ? `<div class="big"><p class="nl">${esc(N(s.k))}</p><div class="au"><button class="ab" data-a="peek">Laat de zin zien</button></div></div>` : full}</div><div id="sb"></div>`); s.full = full; foot('', '', 'Overslaan');
    speakBlock($('#sb'), s.k, (g, self) => { if (s.mem) $('#sh').innerHTML = full; if (!locked) result(g, g ? (self ? 'Vergelijk gerust nog een keer met de stem.' : 'Je bent goed te verstaan.') : 'Deze zin komt vanzelf terug.', { self, head: g ? '' : 'Volgende keer beter' }); }); if (!s.mem) say(t);
  }
  if (s.t === 'gram') { const g = CH[s.c].g; put(`<h2>${esc(g.t)}</h2><p class="vr">${esc(g.u)}</p><ul class="li">${g.vb.map(v => `<li>${spk(F(v[0]))}<div><b lang="${T.taal}">${esc(F(v[0]))}</b><small>${esc(v[1])}</small></div></li>`).join('')}</ul>${g.w ? `<h3>Woorden die je hierbij nodig hebt</h3><ul class="li">${g.w.map(v => `<li>${spk(v[0])}<div><b lang="${T.taal}">${esc(v[0])}</b><small>${esc(v[1])}</small></div></li>`).join('')}</ul>` : ''}`); foot('', '', 'Oefenen'); }
  if (s.t === 'cloze') { const x = CH[s.c].c[s.i]; put(`<h2>Welk woord past?</h2><div class="big"><p class="hr" lang="${T.taal}" id="gat">${esc(x[0]).replace('_', '<span class="gat">&nbsp;</span>')}</p><p class="nl">${esc(x[3])}</p></div>${opts(w => w)}`); foot('', '', ''); }
  if (s.t === 'story') { const v = CH[s.c].v; put(`<h2>${esc(v.t)}</h2><p class="vr">${s.r ? 'Dit verhaal ken je. Probeer het nu zonder tekst te volgen.' : 'Luister en lees mee. De vertaling staat eronder.'}</p><div class="au dn"><button class="btn sm" data-a="speel">${IC.snd}Speel af</button><button class="lnk" data-a="toon" data-w="hr"${s.r ? '' : ' hidden'}>Toon tekst</button><button class="lnk" data-a="toon" data-w="nl">Vertaling aan of uit</button></div><div class="ch ${s.r ? 'geen nonl' : ''}" id="vh">${v.s.map((x, i) => bub(x[0], F(x[1]), F(x[2]), i)).join('')}</div>`); foot('', '', 'Naar de vragen'); if (ses.i) speel(); }
  if (s.t === 'sq') { const v = CH[s.c].v; put(`<h2>${esc(v.q[s.i][0])}</h2><button class="btn sm l" data-a="speel">${IC.snd}Luister nog eens</button>${opts(w => w)}<details><summary style="min-height:44px;padding-top:10px;font-weight:600;text-decoration:underline">Lees het verhaal nog eens</summary>${v.s.map(z => `<p lang="${T.taal}">${esc(F(z[1]))}</p>`).join('')}</details>`); foot('', '', ''); }
  if (s.t === 'dlg') { if (s.k) { const o = s.o.filter(k => k === s.k || geleerd(k)); s.o = o.length > 1 ? o : shuf([s.k, ...near(s.k, 2, 1)]); } chat(s); }
}
const bub = (w, hr, nl, i) => `<div class="bb" data-n="${i}">${face(WIE[w], 44)}<div><b lang="${T.taal}">${esc(hr)}</b><span>${esc(nl)}</span></div>${spk(hr)}</div>`;
function speel() { const v = CH[cur().c].v.s, s = cur(); let i = 0; const stap = () => { document.querySelectorAll('.bb.nu').forEach(e => e.classList.remove('nu')); if (!ses || cur() !== s || i >= v.length) return; document.querySelector(`.bb[data-n="${i}"]`)?.classList.add('nu'); say(F(v[i++][1]), 0, () => setTimeout(stap, 250)); }; stap(); }
function tiles() {
  const s = cur(), b = (i, c) => `<button lang="${T.taal}" data-a="tile" data-i="${i}" class="${c}">${esc(s.tiles[i])}</button>`;
  $('#an').innerHTML = s.pick.map(i => b(i, '')).join(''); $('#tl').innerHTML = s.tiles.map((_, i) => b(i, s.pick.includes(i) ? 'u0' : '')).join('');
  $('#nx').disabled = !s.pick.length;
}
function chat(s) {
  const d = CH[s.c].dlg, w = WIE[d.who], mij = k => `<div class="bb me">${spk(H(k))}<div><b lang="${T.taal}">${esc(H(k))}</b><span>${esc(N(k))}</span></div>${face(AV[S.av], 44)}</div>`;
  const past = d.s.slice(0, s.n), last = past.filter(x => x[0] === 'z').at(-1), B = $('#body');
  B.innerHTML = `<div class="st"><h2>${esc(d.t)}</h2><p class="in">Je praat met ${esc(d.wn || w.n)}.</p><div class="ch" id="ch">${past.map((x, i) => x[0] === 'j' ? mij(x[1]) : bub(d.who, F(x[1]), F(x[2]), i)).join('')}</div><div id="turn">${s.k ? `<p class="vr"><b>Zeg: ${esc(N(s.k))}</b></p><div class="op">${s.o.map((k, i) => `<button lang="${T.taal}" data-a="opt" data-i="${i}">${esc(H(k))}</button>`).join('')}</div>` : ''}</div></div>`;
  foot('', '', s.k ? '' : 'Verder'); s.wrong = false; if (last) say(F(last[1]));
  const down = () => requestAnimationFrame(() => { if (s.n > 1 || locked) B.scrollTop = B.scrollHeight; }); down();
  s.reveal = () => {
    $('#ch').insertAdjacentHTML('beforeend', mij(s.k)); $('#turn').innerHTML = '<p class="vr"><b>Zeg het nu zelf hardop.</b></p><div id="sb"></div>'; say(H(s.k));
    result(!s.wrong, 'Zeg de zin nu zelf, of ga verder.', { head: s.wrong ? 'Dit was de juiste zin' : '' });
    speakBlock($('#sb'), s.k, g => { const f = $('#ft .f>div'); if (f && g) f.innerHTML = '<strong>Goed gezegd!</strong>Ga verder met het gesprek.'; }); down();
  };
}
function checkType() {
  const s = cur(), v = $('#ty').value, T = H(s.k); if (!v.trim() || locked) return;
  const as = s.t === 'dict' ? [T] : A(s.k), full = `<b lang="${T.taal}">${esc(T)}</b>`, bet = s.t === 'dict' ? `${full} = ${esc(N(s.k))}` : ''; $('#ty').disabled = true; if (s.t !== 'dict') say(T);
  if (as.some(a => norm(a) === norm(v))) return result(true, bet);
  const nd = as.find(a => bare(a) === bare(v)); if (nd) return result(true, `Let op de tekens: <b lang="${T.taal}">${esc(nd)}</b>`);
  const los = as.find(a => bare(a).replace(/ /g, '') === bare(v).replace(/ /g, '')); if (los) return result(true, `Zo schrijf je het: <b lang="${T.taal}">${esc(los)}</b>`);
  if (as.some(a => bare(a).length > 5 && lev(bare(a), bare(v)) === 1)) return result(true, `Eén letter anders: ${full}`, { head: 'Bijna perfect' });
  result(false);
}
function checkBuild() {
  const s = cur(), got = s.pick.map(i => s.tiles[i]).join(' '), T = H(s.k); if (locked) return; say(T);
  $('#body').querySelectorAll('.tl button').forEach(b => b.disabled = true);
  if (A(s.k).some(a => norm(a) === norm(got))) return result(true);
  const same = norm(got).split(' ').sort().join() === norm(T).split(' ').sort().join();
  result(false, same ? `Juiste woorden, andere volgorde: <b lang="${T.taal}">${esc(T)}</b>` : '', { head: same ? 'Bijna' : '' });
}

/* ---------- welkom ---------- */
let stap = 0;
const kies = (n, v, o) => `<div class="kz">${o.map(([w, a, b]) => `<label><input type="radio" name="${n}" value="${w}"${w == v ? ' checked' : ''}><span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span></label>`).join('')}</div>`;
const avs = () => `<div class="av">${AV.map((a, i) => `<label><input type="radio" name="av" value="${i}"${i === S.av ? ' checked' : ''} aria-label="Personage ${i + 1}">${face(a, 64)}</label>`).join('')}</div>`;
const VORM = () => kies('me', S.me, [[0, 'Mannelijk', T.vorm[0]], [1, 'Vrouwelijk', T.vorm[1]]]);
const LANG = () => kies('size', S.size, [[0, 'Kort', 'Ongeveer 7 minuten'], [1, 'Normaal', 'Ongeveer 12 minuten'], [2, 'Lang', 'Ongeveer 20 minuten']]);
const DOEL = () => kies('doel', S.doel, Object.entries(DOELEN).map(([k, v]) => [k, v[0], v[1]]));
const stappen = () => inBezit().some(t => t !== taal) ? ['doel', 'test'] : ['taal', 'wie', 'doel', 'vorm', 'code', 'test'];
const taalkeuze = () => `<div class="kz">${Object.keys(L).map(t => `<label><input type="radio" name="taal" value="${t}"${t === taal ? ' checked' : ''}><span><b>${L[t].T.naam}</b><small>Een zomer in ${L[t].T.stad}</small></span></label>`).join('')}</div>`;
function welkom() {
  $('#home').hidden = true; $('#les').hidden = false; ses = null; const lijst = stappen(), wat = lijst[stap]; $('#ph').textContent = 'Welkom'; $('.x').hidden = true; $('#pr i').style.width = (stap + 1) / (lijst.length + 1) * 100 + '%'; $('#body').scrollTop = 0;
  const P = {
    taal: () => `<h2>Welke taal wil je leren?</h2><p class="vr">Je kunt er later altijd een taal bij doen.</p>${taalkeuze()}<button class="lnk l" data-a="heb">Ik heb al een bewaarcode</button>`,
    wie: () => `<div class="ww">${scene('haven', T.gids)}</div><h2>${esc(T.hallo)}</h2><p class="vr">Je blijft een zomer bij ons in ${T.stad}, en onderweg leer je ${T.naam}. Hoe mag ik je noemen?</p><input class="fld" id="nm" maxlength="20" placeholder="Je naam (mag leeg blijven)" aria-label="Je naam" autocomplete="off" value="${esc(S.name)}"><p class="vr">Kies je personage</p>${avs()}`,
    doel: () => `<h2>Waarom wil je ${T.naam} leren?</h2><p class="vr">Je doel krijgt een eigen hoofdstuk, vroeg in het verhaal.</p>${DOEL()}`,
    vorm: () => `<h2>Nog twee dingen</h2><p class="vr">Sommige woorden veranderen mee met wie iets zegt. Welke vorm wil je over jezelf leren?</p>${VORM()}<p class="vr">Hoe lang wil je per keer trainen? Je kunt daarna altijd doorgaan.</p>${LANG()}`,
    code: () => `<h2>Je voortgang bewaren</h2><p class="vr">Bedenk een code. Daarmee ga je op een andere telefoon of laptop verder waar je was.</p>${codeVeld()}`,
    test: () => `<div class="mid">${face(WIE[T.gids], 130)}</div><h2>Eerst een korte niveautest</h2><p class="vr">Zo begin je niet te makkelijk en niet te moeilijk. Weet je iets niet? Zeg dat gerust, raden helpt je niet.</p><p class="vr">Ken je nog geen woord ${T.naam}? Dan is de test na een paar vragen klaar.</p>` };
  $('#body').innerHTML = `<div class="st">${P[wat]()}</div>`;
  $('#ft').className = ''; $('#ft').innerHTML = `<div class="f">${stap || lijst.length < 3 ? '<button class="lnk" data-a="terug">Terug</button>' : ''}${wat === 'code' ? (C ? '<button class="btn" data-a="stap">Verder</button>' : '<button class="lnk" data-a="stap">Later</button><button class="btn" data-a="codenieuw">Bewaar code</button>') : wat === 'test' ? '<button class="btn" data-a="test">Start de test</button>' : '<button class="btn" data-a="stap">Verder</button>'}</div>`;
}
const codeVeld = () => C ? `<p class="tip"><b>Je bewaarcode is ${esc(C.t || C.c)}</b><br><span id="sync">${esc(sync || 'Alles wordt na elke training online bewaard.')}</span></p>` : `<input class="fld" id="cd" maxlength="40" placeholder="Bijvoorbeeld: gele zeemeeuw" aria-label="Je bewaarcode" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="lnk l" data-a="gok">Bedenk er een voor mij</button><p id="cm" role="status"></p><p class="in">Minstens 6 letters of cijfers. Hoofdletters en spaties maken niet uit. Wie je code kent, kan bij je voortgang, dus gebruik geen wachtwoord van iets anders. Maak er een schermafbeelding van: een vergeten code kan niemand terughalen.</p>`;
const gok = () => shuf(['more', 'kava', 'sunce', 'riba', 'kruh', 'otok', 'plaza', 'zeemeeuw', 'citroen', 'vijgenboom'])[0] + '-' + shuf(['blauw', 'geel', 'groen', 'rood', 'wit', 'oranje'])[0] + '-' + (100 + Math.random() * 900 | 0);

/* ---------- schermen ---------- */
const streak = () => { let n = 0; const dagen = Object.assign({}, ...Object.keys(L).map(t => t === taal ? S.days : AL[t].days)), d = new Date(); d.setHours(12, 0, 0, 0); if (!dagen[day(d)]) d.setDate(d.getDate() - 1); while (dagen[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
const fold = (t, sub, h, op) => `<details class="fo"${op ? ' open' : ''}><summary><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</summary>${h}</details>`;
const row = (k, x) => `<li>${spk(H(k))}<div><b lang="${T.taal}">${esc(H(k))}</b><small>${esc(N(k))}${x ? ' · ' + x : ''}</small></div></li>`;
function home() {
  if (!S.ob) return welkom();
  $('#les').hidden = true; $('#home').hidden = false; $('#tk').textContent = T.naam; $('#wie').innerHTML = face(AV[S.av], 44);
  document.querySelectorAll('#nav button').forEach(b => b.dataset.v === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  ({ home: vandaag, boek, los, ik, talen })[tab]();
}
function talen() {
  $('#pg').innerHTML = `<div class="w"><h1>Jouw talen</h1><p class="in">Elke taal heeft een eigen verhaal en een eigen niveau. Je bewaarcode onthoudt ze allemaal.</p><ul class="li">${Object.keys(L).map(t => { const nu = t === taal, s = nu ? S : AL[t], n = Object.keys(s.it).filter(k => L[t].IT[k]).length; return `<li>${face(L[t].WIE[L[t].T.gids], 56)}<div><b>${L[t].T.naam}</b><small>${s.ob ? n + ' zinnen en woorden gezien' : 'Een zomer in ' + L[t].T.stad}</small></div><button class="btn sm" data-a="taal" data-t="${t}">${s.ob ? (nu ? 'Ga verder' : 'Kies') : 'Begin'}</button></li>`; }).join('')}</ul></div>`;
}
function vandaag() {
  const p = plan(), c = p.c, ch = CH[c ?? CORE[6]], o = volg(), w = [p.wm.length + p.ctrl.length ? 'opwarmen' : '', p.nw ? p.nw + ' nieuwe ' + (p.nw === 1 ? 'zin' : 'zinnen') : 'herhalen', ...p.wat, 'spreken'].filter(Boolean);
  $('#pg').innerHTML = `<div class="sc">${scene(ch.bg, ch.who)}</div><div class="w vd"><p class="hk">${c === undefined ? 'Het verhaal is uit' : 'Hoofdstuk ' + (o.indexOf(c) + 1) + ' van ' + CH.length}</p><h1>${c === undefined ? 'Blijf oefenen' : esc(ch.t)}</h1><p class="vr">${c === undefined ? 'Je hebt alle hoofdstukken gehad. De training herhaalt wat je dreigt te vergeten.' : esc(ch.in)}</p>${c === undefined ? '' : `<div class="pr gr"><i style="width:${deel(c) * 100}%"></i></div>`}<button class="btn gr" data-a="prog">Start de training</button><p class="in">Vandaag: ${w.slice(0, -1).join(', ')} en ${w.at(-1)}.</p>${doof() ? '<p class="in">Luistervragen staan nu uit.</p><button class="lnk" data-a="hoor">Zet ze weer aan</button>' : ''}</div>`;
}
function boek() {
  const nu = nextCh();
  $('#pg').innerHTML = `<div class="w"><h1>Het verhaal</h1><p class="in">Je training loopt hier vanzelf doorheen. Wil je iets overslaan of opnieuw doen, tik dan op een hoofdstuk.</p><div class="fos">${volg().map((c, i) => { const h = CH[c], d = deel(c), knop = (a, t) => `<button class="lnk" data-a="${a}" data-c="${c}">${t}</button>`;
    return `<details class="fo hs" name="hs"><summary>${face(WIE[h.who], 52)}<span><b>${i + 1}. ${esc(h.t)}</b><small>${kent(c) ? 'Ken je al' : af(c) ? 'Klaar' : c === nu ? 'Hier ben je nu' : d ? 'Begonnen' : esc(h.d)}</small></span></summary><p class="in">${esc(h.in)}</p><div class="kn">${h.les.map((l, li) => `<button class="lnk" data-a="les" data-c="${c}" data-l="${li}">${esc(l.t)}</button>`).join('')}${kent(c) || !nieuwe(c).length ? knop('gram', 'Uitleg: ' + esc(h.g.t)) + knop('story', 'Verhaal: ' + esc(h.v.t)) + knop('dlg', 'Gesprek: ' + esc(h.dlg.t)) : ''}</div>${kent(c) || !nieuwe(c).length ? '' : '<p class="in">De uitleg, het verhaal en het gesprek komen vrij als je alle zinnen hebt geleerd.</p>'}${kent(c) || af(c) ? '' : `<button class="btn sm" data-a="toets" data-c="${c}">Ken ik al: doe de toets</button>`}</details>`; }).join('')}</div></div>`;
}
const stemknop = () => wilApp() ? 'Gebruik de stem van mijn telefoon' : 'Gebruik de stem van de app';
function los() {
  const r = (k, t, s) => `<li><div><b>${t}</b><small>${s}</small></div><button class="btn sm" data-a="los" data-k="${k}">Start</button></li>`;
  $('#pg').innerHTML = `<div class="w"><h1>Extra oefenen</h1><p class="in">Alles hieronder zit al in je training. Dit is voor als je één ding wilt oefenen.</p><ul class="li">${r('spreek', 'Spreken', 'Twaalf zinnen hardop')}${r('luister', 'Luisteren', 'Zinnen en een kort verhaal')}${r('zwak', 'Lastige zinnen', 'Wat bij jou nog niet vastzit')}${r('invul', 'Invullen', 'Het juiste woord in de zin')}</ul><div class="fos">${fold('Klanken', 'Letters die anders klinken dan in het Nederlands', `<p class="in">${T.klank}</p><ul class="li">${SOUNDS.map(x => `<li>${spk(x[2])}<div><b lang="${T.taal}">${esc(x[0])}</b> ${esc(x[1])}<small><span lang="${T.taal}">${esc(x[2])}</span> = ${esc(x[3])}</small></div></li>`).join('')}</ul>`)}${fold('Alle zinnen', ALL.length + ' zinnen en woorden om in te zoeken', '<input class="fld" id="q" autocomplete="off" aria-label="Zoek een zin" placeholder="Zoek in het Nederlands of ' + T.naam + '"><ul class="li" id="ql"></ul>')}${fold('Hulp bij geluid', 'Wat je doet als je niets hoort', `<ul class="uit"><li>Zet het volume omhoog terwijl er een zin speelt.</li><li>Zet de stille stand van je telefoon uit.</li><li>Kijk of het geluid niet naar oortjes of een speaker gaat.</li></ul><p><button class="btn sm" data-a="proef">Test het geluid</button></p><p class="in" id="proef"></p><p class="in">Hoor je dan nog niets? Kies de andere stem.</p><p><button class="btn sm" data-a="stem">${stemknop()}</button></p>`)}${fold('Hulp bij de microfoon', 'Wat je doet als hij niet meeluistert', '<p class="in">Geef toestemming als de app om je microfoon vraagt. De spraakherkenning van je telefoon of browser verwerkt dan je stem, meestal met internet. Werkt het niet vanaf je beginscherm? Open de site dan op een iPhone in Safari en op Android in Chrome, of dicteer met een ' + T.bn + ' toetsenbord.</p>')}${fold('Zo werkt deze cursus', 'Waarom je training zo is opgebouwd', `<ul class="uit"><li><b>Zelf ophalen.</b> Je moet een zin vaak zelf bedenken in plaats van alleen teruglezen. Dat onthoudt beter.</li><li><b>Met tussenpozen.</b> Een zin komt terug na 1, 3, 7, 16 en 35 dagen. Vergeet je hem, dan komt hij eerder.</li><li><b>Vier soorten oefening.</b> Verhalen begrijpen, zelf iets zeggen, bewust regels leren en vlot worden in wat je al kent.</li><li><b>Eerst apart, dan door elkaar.</b> Een nieuwe regel oefen je kort achter elkaar en daarna gemengd met oude.</li><li><b>Jouw tempo.</b> Gaat het goed, dan krijg je sneller nieuwe stof en moeilijkere vragen.</li></ul><p class="in">Gebaseerd op onderzoek van Karpicke en Roediger (2008), Kim en Webb (2022), Nation (2007) en Suzuki en collega’s naar gemengd oefenen.</p>`)}</div></div>`; find();
}
function ik() {
  const v = niv(), t = trap(v), a = seen(), klaar = [...CH.keys()].filter(c => af(c) || kent(c));
  $('#pg').innerHTML = `<div class="w"><div class="ikk">${face(AV[S.av], 104)}<div><h1>${esc(S.name || 'Jouw profiel')}</h1><p class="ti">${TITEL[t]}</p></div></div><div class="tr">${TITEL.map((x, i) => `<div class="${i < t ? 'h' : i === t ? 'n' : ''}"><i style="--p:${i < t ? 100 : i === t ? Math.max(6, (v - t * 20) * 5) : 0}%"></i><span>${x}</span></div>`).join('')}</div><p class="in">Je groeit van bezoeker tot iemand die zich thuis voelt in het verhaal. Het is een maat voor deze cursus, geen officieel taalniveau.</p><p style="margin-top:20px"><b>Je niveau in het ${T.naam}</b></p>${bars()}${sk().m ? '' : '<p class="in">Spreken wordt gemeten zodra de microfoon of je toetsenbord een zin heeft gecontroleerd.</p>'}<div class="cij"><div><b>${a.length}</b>zinnen en woorden</div><div><b>${a.filter(k => S.it[k].b >= 3).length}</b>zitten goed vast</div><div><b>${streak()}</b>${streak() === 1 ? 'dag' : 'dagen'} op rij</div></div>${klaar.length ? `<h3>Dit kun je al</h3><ul class="kan">${klaar.map(c => `<li>${esc(CH[c].d)}</li>`).join('')}</ul>` : ''}<div class="fos">${fold('Bewaarcode', C ? 'Je code is ' + esc(C.t || C.c) : 'Bewaar je voortgang online', codeBlok(), !C)}${fold('Aanpassen', 'Naam, personage, doel en lengte', `<label class="lb" for="nm">Naam</label><input class="fld" id="nm" maxlength="20" autocomplete="off" value="${esc(S.name)}"><p class="lb">Personage</p>${avs()}<p class="lb">Doel</p>${DOEL()}<p class="lb">Vorm</p>${VORM()}<p class="lb">Lengte van een training</p>${LANG()}`)}${fold('Meer', 'Niveautest, stem en opnieuw beginnen', `<p class="in">${voice ? 'Stem: ' + esc(voice.name) + ' (van je toestel).' : 'Je toestel heeft geen stem voor ' + T.naam + '. Je hoort de ingebouwde computerstem. Installeer ' + T.naam + ' bij de spraakinstellingen van je toestel voor een natuurlijker geluid.'}</p><button class="lnk l" data-a="test">Doe de niveautest opnieuw</button><button class="lnk l" data-a="reset" id="rs">Begin helemaal opnieuw met ${T.naam}</button>`)}</div></div>`;
}
const codeBlok = () => C ? `${codeVeld()}<p class="in">Vul deze code in op een ander toestel om daar verder te gaan. Na 400 dagen zonder gebruik wordt de online opslag gewist.</p><button class="lnk l" data-a="los1">Gebruik deze code niet meer op dit toestel</button><button class="lnk l" data-a="wis" id="ws">Verwijder mijn voortgang van internet</button>` : `${codeVeld()}<div class="kn2"><button class="btn sm" data-a="codenieuw">Bewaar met deze code</button><button class="lnk" data-a="codeopen">Ik heb deze code al</button></div>`;
function find() { const q = bare($('#q').value), r = ALL.filter(k => !q || bare(H(k)).includes(q) || bare(N(k)).includes(q)); $('#ql').innerHTML = r.slice(0, 60).map(k => row(k)).join('') + (r.length > 60 ? `<li>En nog ${r.length - 60} andere. Typ een woord om te zoeken.</li>` : '') || '<li>Niets gevonden. Probeer een korter woord.</li>'; }

/* ---------- bediening ---------- */
let zeker = '';
const twijfel = (b, w, t) => { if (zeker === w) { zeker = ''; return true; } zeker = w; b.textContent = t; return false; };
const cm = t => { const e = $('#cm'); if (e) e.textContent = t; };
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a, s = ses && cur(), c = +b.dataset.c;
  if (!/reset|wis/.test(a)) zeker = '';
  if (a === 'say') say(b.dataset.t, b.dataset.slow);
  if (a === 'tab') { tab = b.dataset.v; home(); scrollTo(0, 0); }
  if (a === 'prog') prog();
  if (a === 'taal') { if (b.dataset.t !== taal) zet(b.dataset.t); tab = 'home'; home(); scrollTo(0, 0); }
  if (a === 'les') adapt('los', CH[c].les[+b.dataset.l].t, CH[c].les[+b.dataset.l].i.map(x => x[0]));
  if (a === 'gram') start('los', 'Uitleg', gram(c));
  if (a === 'story') start('los', 'Verhaal', story(c));
  if (a === 'dlg') start('los', 'Gesprek', [...voorGesprek(gesprek(c)), ...gesprek(c)]);
  if (a === 'toets') toets(c);
  if (a === 'los') { if (seen().length < 8 || b.dataset.k === 'invul' && !CH.some(h => S.done[h.id + ':g'])) prog(); else LOS[b.dataset.k](); }
  if (a === 'proef') {
    const u = $('#proef'); u.textContent = 'Bezig…'; say(ALL[0], 0, () => { if (u.isConnected) u.textContent = `Als je niets hoorde, stuur dan een schermfoto hiervan: versie 4, ${eigen() ? 'appstem' : 'telefoonstem'}, geladen ${Object.values(PAK).filter(x => x.b).length}, route ${bron || viaWeb ? 'web' : 'speler'}, pech ${pech || 'geen'}, fout ${aud.error?.code || 0}, stand ${aud.readyState}, tijd ${aud.currentTime.toFixed(1)} van ${aud.duration.toFixed(1)}, web ${ctx?.state || 'geen'}.`; });
  }
  if (a === 'stem') { LS.set('stem', wilApp() ? 'tel' : 'app'); stil = false; b.textContent = stemknop(); say(ALL[0]); }
  if (a === 'home') { hush(); tab = 'home'; home(); scrollTo(0, 0); }
  if (a === 'quit') { hush(); try { rec?.abort(); } catch {} rec = null; if (ses?.pts) { S.days[day()] = (S.days[day()] || 0) + ses.pts; } ses = null; saveSes(); save(); bewaar(); if (!S.ob) stap = stappen().length - 1; home(); }
  if (a === 'next') { if (!locked && s.t === 'build') checkBuild(); else if (!locked && (s.t === 'type' || s.t === 'dict')) checkType(); else next(); }
  if (a === 'skip') { LS.set('doof', Date.now() + 36e5); render(); saveSes(); roep('Luistervragen staan een uur uit.'); }
  if (a === 'hoor') { LS.del('doof'); home(); }
  if (a === 'peek') { $('#sh').innerHTML = s.full; say(H(s.k)); }
  if (a === 'speel') speel();
  if (a === 'toon') { $('#vh').classList.toggle(b.dataset.w === 'nl' ? 'nonl' : 'geen'); if (b.dataset.w === 'nl') $('#vh').classList.remove('geen'); }
  if (a === 'dunno' && !locked) { document.querySelectorAll('.op button,.tl button').forEach(x => { x.disabled = true; }); const x = s.t === 'cloze' && CH[s.c].c[s.i]; result(false, x ? `<b lang="${T.taal}">${esc(x[0].replace('_', x[1]))}</b>` : '', { head: 'Geen probleem' }); }
  if (a === 'giveup' && !locked) { $('#ty').disabled = true; say(H(s.k)); result(false, '', { head: 'Zo zeg je het' }); }
  if (a === 'ch' && !locked) { const i = $('#ty'), p = i.selectionStart ?? i.value.length; i.setRangeText(b.dataset.c, p, i.selectionEnd ?? p, 'end'); i.focus(); $('#nx').disabled = false; }
  if (a === 'tile' && !locked) { const i = +b.dataset.i; s.pick = s.pick.includes(i) ? s.pick.filter(x => x !== i) : [...s.pick, i]; if (s.pick.includes(i)) say(s.tiles[i]); tiles(); }
  if (a === 'opt' && !locked) {
    const k = s.o[+b.dataset.i], x = s.t === 'cloze' ? CH[s.c].c[s.i] : null, goed = x ? x[1] : s.t === 'sq' ? CH[s.c].v.q[s.i][1][0] : s.k, good = k === goed;
    if (s.t === 'dlg') { if (good) s.reveal(); else { s.wrong = true; b.className = 'b'; b.disabled = true; } return; }
    document.querySelectorAll('.op button').forEach((y, i) => { y.disabled = true; if (s.o[i] === goed) y.className = 'g'; else if (y === b) y.className = 'b'; });
    if (x) { const vol = x[0].replace('_', x[1]); $('#gat').innerHTML = esc(x[0]).replace('_', `<span class="vol">${esc(x[1])}</span>`); say(vol); return result(good, good ? '' : `<b lang="${T.taal}">${esc(vol)}</b><br>De uitleg ‘${esc(CH[s.c].g.t)}’ staat bij Verhaal.`); }
    if (s.t === 'sq') return result(good, good ? '' : `Het goede antwoord is: <b>${esc(goed)}</b>`);
    if (s.t === 'mcr' || !good) say(H(s.k)); result(good, good ? (s.t === 'listen' ? `<b lang="${T.taal}">${esc(H(s.k))}</b>` : '') : `<b lang="${T.taal}">${esc(H(s.k))}</b> = ${esc(N(s.k))}${geleerd(k) ? `<br>Jij koos <span lang="${T.taal}">${esc(H(k))}</span> = ${esc(N(k))}` : ''}`, { x: good ? null : k });
  }
  if (a === 'm' && !locked) {
    const c = b.dataset.c, k = s[c][+b.dataset.i]; if (c === 'L') say(H(k));
    document.querySelectorAll('.mt .b').forEach(x => x.classList.remove('b'));
    if (!s.sel || s.sel.c === c) { document.querySelectorAll('.mt .s').forEach(x => x.classList.remove('s')); b.classList.add('s'); s.sel = { c, k }; return; }
    const o = document.querySelector('.mt .s'); o.classList.remove('s');
    if (s.sel.k === k) { [o, b].forEach(x => { x.classList.add('g'); x.disabled = true; }); s.hit.push(k); if (s.hit.length === s.ks.length) result(true, s.miss ? 'Alle paren gevonden.' : 'Alle paren in één keer goed.'); } else { s.miss++; o.classList.add('b'); b.classList.add('b'); }
    s.sel = null;
  }
  // welkom en profiel
  if (a === 'stap') { if ($('#nm')) S.name = $('#nm').value.trim().slice(0, 20); profiel(); stap++; welkom(); }
  if (a === 'terug') { if (stap) { stap--; welkom(); } else { zet(inBezit().find(t => t !== taal)); home(); } }
  if (a === 'heb') { $('#body').innerHTML = '<div class="st"><h2>Welkom terug!</h2><p class="vr">Vul je bewaarcode in, dan ga je verder waar je was.</p><input class="fld" id="cd" maxlength="6000" aria-label="Je bewaarcode" autocomplete="off" autocapitalize="off" spellcheck="false"><p id="cm" role="status"></p></div>'; $('#ft').innerHTML = '<div class="f"><button class="lnk" data-a="nieuwhier">Terug</button><button class="btn" data-a="codeopen">Ga verder</button></div>'; $('#cd').focus(); }
  if (a === 'nieuwhier') { stap = 0; welkom(); }
  if (a === 'gok') { $('#cd').value = gok(); cm(''); }
  if (a === 'codenieuw') { b.disabled = true; cm('Even bewaren…'); const m = await codeNieuw($('#cd').value); if (m) { b.disabled = false; cm(m); } else if (S.ob) home(); else welkom(); }
  if (a === 'codeopen' || a === 'samen' || a === 'vervang') {
    const v = $('#cd').value.trim();
    if (/^KAT1\./.test(v)) { try { oudeCode(v); S.ob ? home() : (cm('Gelukt, je oude voortgang is overgenomen.'), stap = 0, setTimeout(welkom, 1200)); } catch { cm('Deze oude code klopt niet. Kopieer hem helemaal.'); } return; }
    if (a === 'codeopen' && seen().length) { cm(''); $('#cm').innerHTML = 'Op dit toestel staat ook voortgang. Is die van jou? <button class="lnk" data-a="samen">Ja, voeg samen</button><button class="lnk" data-a="vervang">Nee, vervang</button>'; return; }
    cm('Even ophalen…'); const m = await codeOpen(v, a === 'samen' ? 'samen' : ''); if (m) cm(m); else { tab = 'home'; home(); }
  }
  if (a === 'los1') { await bewaar(); setC(null); home(); }
  if (a === 'wis' && twijfel(b, 'wis', 'Zeker weten? Tik nog eens')) { try { const r = await api('wis', { code: C.c }); if (r.s === 200 || r.s === 404) { setC(null); home(); } else meld('Verwijderen lukt nu niet.'); } catch { meld('Geen verbinding. Probeer het straks nog eens.'); } }
  if (a === 'reset' && twijfel(b, 'reset', 'Alles wissen? Tik nog eens')) { S = { ...fresh(), r: Date.now(), st: Date.now(), name: S.name, av: S.av, me: S.me, size: S.size }; save(); bewaar(); stap = 0; tab = 'home'; home(); }
  if (a === 'test') { S.st = S.st || Date.now(); save(); test(); }
});
document.addEventListener('change', e => { const n = e.target.name; if (n === 'taal') { zet(e.target.value); return welkom(); } if (/^(me|size|av)$/.test(n)) S[n] = +e.target.value; else if (n === 'doel') S.doel = e.target.value; else if (e.target.id === 'nm') S.name = e.target.value.trim().slice(0, 20); else return; profiel(); if (S.ob && !$('#home').hidden) { $('#wie').innerHTML = face(AV[S.av], 44); const h = $('.ikk'); if (h) { h.firstElementChild.outerHTML = face(AV[S.av], 104); h.querySelector('h1').textContent = S.name || 'Jouw profiel'; } } });
document.addEventListener('input', e => { if (e.target.id === 'q') find(); if (e.target.id === 'ty') $('#nx').disabled = !e.target.value.trim(); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.dataset.f === 'type') locked ? next() : checkType(); });
document.addEventListener('keydown', e => { if (ses && !locked && /^[1-4]$/.test(e.key) && e.target.tagName !== 'INPUT') document.querySelectorAll('.op button')[e.key - 1]?.click(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) bewaar(); });
addEventListener('online', bewaar);

const o = LS.get(sesKey());
if (o && Date.now() - o.at < 36e5 && o.steps?.[o.i] && [...o.steps, ...(o.post || [])].every(s => (!s.k || IT[s.k]) && (s.c === undefined || CH[s.c]))) { ses = o; if (ses.fin && cur().t !== 'dlg') next(); else render(); } else home();
bewaar().then(() => { if (!ses && S.ob && !$('#home').hidden && !document.activeElement?.matches('input')) home(); });
}
