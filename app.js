'use strict';
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const IC = {
  snd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 5 5L19 7"/></svg>',
  dlg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>'
};

/* ---------- staat en opslag ---------- */
const LS = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }, del(k) { try { localStorage.removeItem(k); } catch {} } };
const fresh = () => ({ r: 0, st: 0, me: 0, pa: 0, goal: 40, age: 22, town: 'Breda', done: {}, days: {}, it: {}, sk: null, skt: 0, start: 0, test: 0, pd: '' });
const day = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dnum = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
function merge(a, b) {
  if (!b) return a;
  a = { ...fresh(), ...a }; b = { ...fresh(), ...b };
  if (a.r !== b.r) return a.r > b.r ? a : b;
  const s = b.st > a.st ? b : a, o = { r: a.r, st: s.st, me: s.me, pa: s.pa, goal: s.goal, age: s.age, town: s.town, ...(({ sk, skt, start, test }) => ({ sk, skt, start, test }))(b.skt > a.skt ? b : a), pd: a.pd > b.pd ? a.pd : b.pd, done: { ...a.done }, days: { ...a.days }, it: { ...a.it } };
  for (const k in b.done) o.done[k] = 1;
  for (const k in b.days) o.days[k] = Math.max(o.days[k] || 0, b.days[k]);
  for (const k in b.it) if (!o.it[k] || b.it[k].t > o.it[k].t) o.it[k] = b.it[k];
  return o;
}
const INC = !!window.claude; // draait binnen Claude, of als losse web-app
/* Voortgang meenemen: een code die je op een ander toestel plakt. */
const toCode = () => 'KAT1.' + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(S))));
function fromCode(c) {
  const x = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.replace(/\s+/g, '').replace(/^KAT1\./, '')), q => q.charCodeAt(0)))), num = (v, d, a, b) => Number.isFinite(v) && v >= a && v <= b ? v : d, o = fresh();
  if (!x || typeof x !== 'object' || !x.it || !x.done) throw 0;
  o.me = x.me ? 1 : 0; o.pa = x.pa ? 1 : 0; o.goal = [20, 40, 60].includes(x.goal) ? x.goal : 40; o.age = num(x.age, 22, 10, 98); o.town = TOWNS[x.town] ? x.town : 'anders';
  o.r = S.r; o.st = Date.now(); o.skt = num(x.skt, 0, 0, 9e15); o.test = num(x.test, 0, 0, 9e15); o.start = num(x.start, 0, 0, 6) | 0; if (/^\d{4}-\d\d-\d\d$/.test(x.pd)) o.pd = x.pd;
  for (const k in x.done) if (/^u[0-6](l\d|d)$/.test(k)) o.done[k] = 1;
  for (const k in x.days || {}) if (/^\d{4}-\d\d-\d\d$/.test(k)) o.days[k] = num(x.days[k], 0, 0, 1e5);
  for (const k in x.it) if (IT[k]) { const i = x.it[k]; o.it[k] = { b: num(i.b, 0, 0, 5) | 0, d: num(i.d, 0, 0, 1e6), t: num(i.t, 1, 0, 9e15), ...(IT[i.x] ? { x: i.x } : {}) }; }
  if (x.sk) o.sk = { lees: num(x.sk.lees, 8, 0, 100), luister: num(x.sk.luister, 8, 0, 100), maak: num(x.sk.maak, 8, 0, 100), spreek: num(x.sk.spreek, 8, 0, 100), ...(x.sk.m ? { m: 1 } : {}) };
  return o;
}
let S = merge(fresh(), LS.get('hr-s')), ses = null, tab = 'learn', ref = null, busy = false, dirty = false;
async function push() {
  if (!ref) return; if (busy) { dirty = true; return; }
  busy = true; try { await ref.set({ v: JSON.stringify(S) }); } catch {} busy = false;
  if (dirty) { dirty = false; push(); }
}
let pt; const save = () => { LS.set('hr-s', S); clearTimeout(pt); pt = setTimeout(push, 800); };
const saveSes = () => ses ? LS.set('hr-ses', { ...ses, at: Date.now() }) : LS.del('hr-ses');
async function cloud() {
  try {
    if (!window.claude?.use) return;
    const [db, u] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !u) return;
    const id = await u.id(); if (!id) return;
    const r = db.doc('data/users/' + id + '/progress'), sn = await r.get();
    if (sn.metadata?.fromCache && !sn.exists) return;
    if (sn.exists) S = merge(S, JSON.parse(sn.data().v));
    ref = r; save(); if (!ses && !talk) home();
  } catch {}
}

/* ---------- inhoud ---------- */
const F = s => String(s).replace(/\{([^{}|]*)\|([^{}]*)\}/g, (_, m, v) => S.me ? v : m).replace(/<([^<>|]*)\|([^<>]*)>/g, (_, g, b) => S.pa ? b : g);
const IT = {}, ALL = [];
UNITS.forEach((u, ui) => u.lessons.forEach((l, li) => l.i.forEach(([hr, nl, tip, alt]) => { IT[hr] = { k: hr, u: ui, l: li, hr, nl, tip: tip || '', alt: alt || [] }; ALL.push(hr); })));
const DYN = {
  'Imam dvadeset dvije godine.': () => { const n = S.age, w = numF(n), g = jaar(n); return { hr: `Imam ${w} ${g}.`, nl: `Ik ben ${n} jaar.`, tip: `Letterlijk: ik heb ${n} jaren. Na je verjaardag wordt het ‘${numF(n + 1)} ${jaar(n + 1)}’.`, alt: [`Ja imam ${w} ${g}`, ...(w.includes(' ') ? [`Imam ${w.replace(' ', ' i ')} ${g}`] : [])] }; },
  'Živim u Bredi.': () => { const [hr, nl, van] = TOWNS[S.town] || TOWNS.anders; return { hr: `Živim u ${hr}.`, nl: `Ik woon in ${nl}.`, tip: `${van} wordt ${hr} na ‘u’ (in).`, alt: [`Ja živim u ${hr}`] }; }
};
const info = k => DYN[k] ? DYN[k]() : IT[k];
const H = k => F(IT[k] ? info(k).hr : k), N = k => F(info(k).nl), TIP = k => F(info(k).tip), A = k => [H(k), ...(IT[k] ? info(k).alt.map(F) : [])];
const norm = s => s.toLowerCase().normalize('NFC').replace(/\d+/g, n => ' ' + (+n > 0 && +n < 100 ? (+n < 11 ? EEN[n] : numF(+n)) : n) + ' ').replace(/[^\p{L}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const bare = s => norm(s).replace(/đ/g, 'd').normalize('NFD').replace(/\p{M}/gu, '');
const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; };
const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
// Benadering in Nederlandse spelling; het Kroatisch schrijft bijna alles zoals je het zegt.
const PR = [['dž', 'dzj'], ['š', 'sj'], ['č', 'tsj'], ['ć', 'tsj'], ['ž', 'zj'], ['đ', 'dzj'], ['c', 'ts'], ['h', 'ch'], ['u', 'oe'], ['i', 'ie']];
const klank = s => norm(s).replace(/dž|[šžčćđchui]/g, m => PR.find(p => p[0] === m)[1]);

/* ---------- stem ---------- */
let voice = null, spr = null, aud = null, stopT;
const pickVoice = () => { try { const v = speechSynthesis.getVoices().filter(x => /^hr\b/i.test(x.lang.replace('_', '-'))); voice = v.find(x => /enhanced|premium|natural|google/i.test(x.name)) || v[0] || null; } catch {} };
if (window.speechSynthesis) { pickVoice(); speechSynthesis.addEventListener?.('voiceschanged', pickVoice); }
async function loadSprite() { if (spr) return; try { const [j, m] = await Promise.all([fetch('stem.json').then(r => r.json()), fetch('stem.mp3').then(r => r.blob())]); aud = new Audio(URL.createObjectURL(m)); aud.preload = 'auto'; spr = j; } catch {} }
setTimeout(() => { pickVoice(); if (!voice) loadSprite(); }, 1200);
function hush() { try { speechSynthesis.cancel(); } catch {} if (aud) aud.pause(); clearTimeout(stopT); }
async function clip(t, slow) {
  await loadSprite(); const c = spr && spr[t]; if (!c) return;
  const r = slow ? .65 : 1; aud.pause(); aud.currentTime = c[0]; aud.preservesPitch = true; aud.playbackRate = r;
  try { await aud.play(); clearTimeout(stopT); stopT = setTimeout(() => aud.pause(), (c[1] + .12) * 1000 / r); } catch {}
}
function say(t, slow) {
  hush(); if (!voice) pickVoice(); if (!voice) return clip(t, slow);
  const u = new SpeechSynthesisUtterance(t.replace(/…/g, '')); u.voice = voice; u.lang = 'hr-HR'; u.rate = slow ? .55 : .9;
  u.onerror = e => { if (!/interrupt|cancel/.test(e.error)) clip(t, slow); };
  say.u = u; speechSynthesis.speak(u);
}
const spk = (t, cls = 'sp') => `<button class="${cls}" data-a="say" data-t="${esc(t)}" aria-label="Luister: ${esc(t)}">${IC.snd}</button>`;
const twee = t => `<div class="au"><button class="ab" data-a="say" data-t="${esc(t)}">${IC.snd}Luister</button><button class="ab" data-a="say" data-slow="1" data-t="${esc(t)}">Langzaam</button></div>`;

/* ---------- spreken ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let micOff = !SR, rec = null;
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
// Oefenblok: microfoon als dat mag, anders toetsenborddictee of zelf vergelijken.
function speakBlock(box, k, done) {
  const T = H(k), targets = A(k); let tries = 0;
  const show = b => `<p class="wd">${b.tw.map((w, i) => `<span class="${b.hit[i] ? 'g' : 'b'}">${esc(w)}</span>`).join(' ')}</p>`;
  const verdict = heard => {
    const b = grade(heard, targets); tries++; const o = box.querySelector('.o');
    const good = b.sc >= .8, near = b.sc >= .5;
    o.innerHTML = `${show(b)}<p class="c">Verstaan: <span lang="hr">${esc(b.h)}</span></p><p class="c"><b>${good ? 'Goed te verstaan!' : near ? 'Bijna. Luister nog eens naar de gemarkeerde woorden.' : tries > 2 ? 'Lastige zin. Ga gerust verder, hij komt later terug.' : 'Nog niet verstaan. Probeer het langzamer.'}</b></p>`;
    if (good) done(true); else if (tries > 2) done(false);
  };
  const typed = () => `<form class="sk" data-f="dict"><label for="dict">Laat je toetsenbord meeluisteren: tik in het vak, kies op je toetsenbord Kroatisch en tik op het microfoontje.</label><input class="fld" id="dict" lang="hr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn sm">Controleer wat ik zei</button></form>`;
  const self = () => {
    box.innerHTML = `<div class="sk"><p class="c">De microfoon werkt hier niet in de pagina. Luister, zeg de zin hardop na en vergelijk.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn sm" data-s="ok">Klonk goed</button><button class="btn sm" data-s="again" style="background:var(--deep);box-shadow:none">Nog eens horen</button></div><div class="o"></div><details><summary style="min-height:44px;padding-top:10px;font-weight:600">Toch laten controleren</summary>${typed()}</details></div>`;
  };
  const live = () => { box.innerHTML = `<div class="sk"><button class="mic" data-s="mic" aria-label="Spreek in">${IC.mic}</button><p class="c m">Tik en zeg de zin hardop</p><div class="o"></div><button class="lnk" data-s="self">Microfoon werkt niet</button></div>`; };
  const listen = () => {
    if (rec) { try { rec.stop(); } catch {} return; }
    hush(); const b = box.querySelector('.mic'), m = box.querySelector('.m'); let fin = false, err = '', last = '';
    const r = rec = new SR(); r.lang = 'hr-HR'; r.interimResults = true; r.maxAlternatives = 5;
    const end = () => { if (rec === r) rec = null; clearTimeout(to); if (!b.isConnected) return; b.classList.remove('on'); m.textContent = 'Tik om het nog eens te zeggen'; };
    const to = setTimeout(() => { try { r.stop(); } catch {} }, 9000);
    r.onresult = e => { const x = e.results[e.results.length - 1]; last = [...e.results].map(q => q[0].transcript).join(' '); if (!b.isConnected) return; m.textContent = last; if (x.isFinal && !fin) { fin = true; verdict([last, ...[...x].map(a => a.transcript)]); } };
    r.onerror = e => { err = e.error; };
    r.onend = () => {
      end(); if (!b.isConnected || fin) return;
      if (/not-allowed|service-not-allowed|audio-capture|language-not-supported|network/.test(err)) { micOff = true; self(); }
      else if (last) { fin = true; verdict([last]); }
      else m.textContent = 'Ik hoorde niets. Tik en probeer het nog eens.';
    };
    b.classList.add('on'); m.textContent = 'Ik luister…';
    try { r.start(); } catch { end(); micOff = true; self(); }
  };
  box.onclick = e => { const s = e.target.closest('[data-s]')?.dataset.s; if (s === 'mic') listen(); if (s === 'self') { try { rec?.abort(); } catch {} micOff = true; self(); } if (s === 'ok') done(true, true); if (s === 'again') say(T); };
  box.onsubmit = e => { e.preventDefault(); const v = box.querySelector('#dict').value.trim(); if (v) verdict([v]); };
  micOff ? self() : live();
}

/* ---------- lessen samenstellen ---------- */
const words = k => H(k).replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean);
const PROP = /^(Hrvatska|Nizozem.*|Vi|Vas|Božić|Nova)$/;
const tok = k => words(k).map((w, i) => i || PROP.test(w) ? w : w.toLowerCase());
/* ---------- niveau ----------
   Vier vaardigheden (0-100). Elke oefening heeft een moeilijkheid; goed of fout schuift de score op,
   het meest als het resultaat verrast. De les kiest daarmee de volgende oefening. */
const SKN = { lees: 'Lezen', luister: 'Luisteren', maak: 'Zinnen maken', spreek: 'Spreken' };
const SKT = { mc: 'lees', match: 'lees', listen: 'luister', mcr: 'maak', build: 'maak', type: 'maak', speak: 'spreek' };
const OFF = { mc: -8, listen: 0, mcr: 2, build: 6, type: 14, speak: 8 };
const sk = () => { if (!S.sk) { const v = Math.min(60, 8 + Object.keys(S.done).length * 1.8); S.sk = { lees: v, luister: v, maak: v, spreek: v }; } return S.sk; };
// Spreken telt pas mee als de microfoon of het toetsenborddictee het echt heeft kunnen controleren (m).
const niv = () => { const x = sk(), v = (x.lees + x.luister + x.maak) / 3; return x.m ? (v * 3 + x.spreek) / 4 : v; };
const nvn = v => ['Starter', 'Beginner', 'Op weg', 'Gevorderd', 'Sterk'][Math.min(4, v / 20 | 0)];
const hard = (t, k) => Math.max(2, Math.min(95, 6 + IT[k].u * 9 + words(k).length * 3 + (OFF[t] || 0)));
function rate(t, k, good, K = 6) { const n = SKT[t]; if (!n) return; const x = sk(); if (n === 'spreek' && !x.m) { x.spreek = niv(); x.m = 1; } const p = 1 / (1 + Math.exp(-(x[n] - hard(t, k)) / 12)); x[n] = Math.max(0, Math.min(100, x[n] + K * (good - p))); S.skt = Date.now(); }
const near = (k, n) => {
  const it = IT[k], mine = N(k), me = bare(H(k)), L = niv(), mix = S.it[k]?.x;
  const rank = x => (x === mix ? -99 : 0) + (IT[x].u === it.u ? 0 : 10) + (IT[x].l === it.l ? 0 : 1) + Math.abs(words(x).length - words(k).length) + Math.random() - (L > 40 ? sim(bare(H(x)), me) * 8 : 0);
  return ALL.filter(x => x !== k && N(x) !== mine && bare(H(x)) !== me).map(x => [rank(x), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
};
const mk = (t, k) => {
  if (t === 'build') { const own = tok(k).map(bare), extra = []; for (const w of near(k, 8).flatMap(tok)) if (!own.includes(bare(w)) && !extra.some(e => bare(e) === bare(w))) extra.push(w); return { t, k, tiles: shuf([...tok(k), ...extra.slice(0, niv() < 15 ? 1 : niv() < 45 ? 3 : 5)]) }; }
  if (t === 'speak') return { t, k, mem: niv() > 35 || (S.it[k]?.b || 0) >= 3 };
  if (t === 'card' || t === 'type') return { t, k };
  return { t, k, o: shuf([k, ...near(k, niv() < 15 ? 2 : 3)]) };
};
// Trede per zin: 0 nieuw, 1 herkennen, 2 luisteren of kiezen, 3 bouwen, 4 zelf zeggen of schrijven.
const weak = (a, b) => { const x = sk(), v = n => n === 'spreek' && !x.m ? niv() : x[n], d = v(b) - v(a); return Math.random() < Math.max(.2, Math.min(.8, .5 + d / 40)); };
function adapt(id, name, ks, pre = [], post = []) {
  const L = niv(), q = {};
  for (const k of ks) { const o = S.it[k], g = L < 18 && !(o && o.b > 2) ? 3 : 4; q[k] = { r: Math.min(g, !o ? 0 : o.b >= 4 ? 4 : o.b >= 2 ? 3 : o.b), g, w: 0 }; }
  ses = { id, name, steps: pre, i: 0, ok: 0, bad: 0, pts: 0, q, sp: 0, max: pre.length + Math.min(20, 6 + ks.length * 3), post, np: pre.length, nd: post.length };
  if (!pre.length) ses.steps.push(pick()); saveSes(); render();
}
function pick() {
  const q = ses.q, ks = Object.keys(q), L = niv(), last = ses.steps.at(-1), put = (t, k) => { if (t === 'speak') ses.sp++; return mk(t, k); };
  const open = ks.filter(k => q[k].r > 0 && q[k].r <= q[k].g), neu = ks.filter(k => !q[k].r);
  const spoken = ses.steps.filter(s => s.t === 'speak').map(s => s.k), rijp = ks.find(k => q[k].r > q[k].g && !spoken.includes(k));
  if (rijp && ses.sp < 3 && last && last.t !== 'speak') return put('speak', rijp);
  if (ses.steps.length < ses.max && (open.length || neu.length)) {
    const again = open.find(k => q[k].re && k !== last?.k); if (again) { q[again].re = 0; return { t: 'card', k: again, re: 1 }; }
    if (neu.length && (open.length < 2 || (open.length < (L > 45 ? 5 : 3) && last?.t !== 'card'))) { const k = neu[0]; if (L > 45) { q[k].r = 2; return put(weak('luister', 'maak') ? 'listen' : 'mcr', k); } q[k].r = 1; return put('card', k); }
    if (!ses.m && ses.steps.length > 9) { const m = ks.filter(k => q[k].r > 1).slice(0, 5); if (m.length > 3) { ses.m = 1; return { t: 'match', ks: shuf(m) }; } }
    const c = open.filter(k => k !== last?.k), k = (c.length ? c : open).map(k => [q[k].r - q[k].w * .6 + Math.random(), k]).sort((a, b) => a[0] - b[0])[0][1], n = words(k).length, r = q[k].r;
    const ear = () => { const x = sk(); return x.luister < Math.min(x.lees, x.maak) - 6 && Math.random() < .55; };
    if (r === 1) return put(ear() ? 'listen' : 'mc', k);
    if (r === 3 && ear()) return put('listen', k);
    if (r === 2) return put(weak('luister', 'maak') ? 'listen' : 'mcr', k);
    if (r === 3) return put(n > 1 ? 'build' : L < 18 ? 'listen' : 'type', k);
    return put(n > (L > 50 ? 6 : 4) || weak('spreek', 'maak') ? 'speak' : 'type', k);
  }
  if (ses.sp < 3) { const done = ses.steps.filter(s => s.t === 'speak').map(s => s.k), k = shuf(ks).filter(k => !done.includes(k)).sort((a, b) => (words(b).length > 1) - (words(a).length > 1))[0]; if (k) return put('speak', k); }
  if (ses.id === 'prog' && ses.steps.filter(s => s.t === 'listen').length < 2) return mk('listen', shuf(ks.filter(k => k !== last?.k))[0] || ks[0]);
  return null;
}
const pct = () => { if (ses.id !== 'prog') return part(); const a = ses.np, b = ses.nd, d = b - ses.post.length; return (Math.min(ses.i, a) + (d ? 1 : part()) * 16 + Math.max(0, d - 1)) / (a + 16 + b); };
const part = () => { if (!ses.q) return ses.i / ses.steps.length; const v = Object.values(ses.q); return Math.min(.97, v.reduce((n, x) => n + Math.min(1, x.r / (x.g + 1)), 0) / v.length * .9 + Math.min(3, ses.sp) * .02); };
// Een les komt in kleine stukken: hooguit 5 nieuwe zinnen per keer, plus 1 zin om te herhalen.
const todo = (u, l) => UNITS[u].lessons[l].i.map(x => x[0]).filter(k => !S.it[k]);
function lesson(u, l, max = 5) {
  const all = UNITS[u].lessons[l].i.map(x => x[0]), t = todo(u, l), ks = !t.length ? shuf(all).slice(0, 5) : t.length > max + 1 || t.length > 5 ? t.slice(0, Math.min(max, Math.ceil(t.length / 2) + 1)) : t;
  return [...ks, ...shuf(due().filter(k => !all.includes(k))).sort((a, b) => S.it[a].b - S.it[b].b).slice(0, 1)];
}
// Niveautest: goed is een thema omhoog, fout of 'weet ik niet' een thema omlaag.
const TESTN = 12;
const gesprek = u => { const d = UNITS[u].dlg; return [...d.s.flatMap((x, n) => x[0] === 'j' ? [{ t: 'dlg', u, n, k: x[1], o: shuf([x[1], ...x[2]]) }] : []), ...(d.s.at(-1)[0] === 'z' ? [{ t: 'dlg', u, n: d.s.length }] : [])]; };
/* Dagprogramma: opwarmen met oude zinnen, dan iets nieuws, spreken en luisteren ertussendoor.
   Is een thema af, dan volgt het gesprek. Is alles af, dan herhalen plus een gesprek. */
function plan() {
  const n = nextUp(), size = S.goal < 30 ? 3 : S.goal < 50 ? 4 : 5, w = k => (S.it[k]?.b || 0) + (Date.now() - (S.it[k]?.t || 0) < 9e5 ? 3 : 0), zw = ks => shuf(ks).sort((a, b) => w(a) - w(b)); // net geoefend? dan even iets anders
  const u = n ? n.u : Math.random() * UNITS.length | 0, les = n && n.l !== 'd';
  const main = les ? lesson(n.u, n.l, size).filter((k, i, a) => a.length === 1 || !S.it[k] || i < a.length - 1 || IT[k].u === n.u && IT[k].l === n.l) : n ? zw(ALL.filter(k => IT[k].u === u)).slice(0, size) : zw([...new Set([...due(), ...seen()])]).slice(0, size + 1);
  const warm = zw([...new Set([...due(), ...seen()])].filter(k => !main.includes(k))).sort((a, b) => (S.it[a].d > dnum()) - (S.it[b].d > dnum())).slice(0, S.goal < 50 ? 3 : 5);
  return { n, u, les, main, warm };
}
function prog() {
  const p = plan(); adapt('prog', 'Vandaag', p.main, p.warm.map((k, i) => ({ ...mk(['listen', 'speak', 'mcr', 'listen', 'speak'][i], k), pre: 1 })), p.les ? [] : gesprek(p.u));
  if (p.les) ses.les = 'u' + p.n.u + 'l' + p.n.l; else ses.gs = 'u' + p.u + 'd'; saveSes();
}
function testQ() { const u = Math.max(0, Math.min(6, Math.round(ses.lvl))), t = ['mc', 'listen', 'mcr', 'build'][ses.i % 4], used = ses.steps.map(s => s.k); const ks = shuf(ALL.filter(k => IT[k].u === u && !used.includes(k) && (t !== 'build' || words(k).length > 2) && words(k).length > (u === 4 ? 0 : 1) - (u === 2 ? 1 : 0))); return mk(t, ks[0] || shuf(ALL.filter(k => !used.includes(k) && words(k).length > 2))[0]); }
function test() { ses = { id: 'test', name: 'Niveautest', steps: [], i: 0, ok: 0, bad: 0, pts: 0, lvl: 1, log: [], low: 0 }; sk(); ses.steps.push(testQ()); saveSes(); render(); }
const start = (id, name, steps) => { ses = { id, name, steps, i: 0, ok: 0, bad: 0, pts: 0 }; saveSes(); render(); };
const seen = () => Object.keys(S.it).filter(k => IT[k]);
const due = () => seen().filter(k => S.it[k].d <= dnum());
const DAYS = [0, 1, 3, 7, 14, 30];
function mark(k, good, x) { const o = S.it[k] || { b: 0, d: 0, t: 0 }, b = good ? Math.min(5, o.d <= dnum() || !o.t ? o.b + 1 : o.b) : Math.max(0, o.b - 1); S.it[k] = { b, d: good ? (o.d > dnum() ? o.d : dnum() + DAYS[b]) : dnum(), t: Date.now(), ...(x || (o.x && !good) ? { x: x || o.x } : {}) }; }
// Training op maat: eerst wat vandaag terug moet komen, dan je zwakste zinnen, dan iets nieuws.
function review() {
  const n = nextUp(), d = shuf(due()).sort((a, b) => S.it[a].b - S.it[b].b).slice(0, 7), rest = shuf(seen().filter(k => !d.includes(k))).sort((a, b) => S.it[a].b - S.it[b].b);
  const ks = [...d, ...rest.slice(0, Math.max(0, 6 - d.length))], neu = n && n.l !== 'd' && d.length < 6 ? UNITS[n.u].lessons[n.l].i.map(x => x[0]).filter(k => !S.it[k]).slice(0, 2) : [];
  adapt('rev', 'Training op maat', [...ks, ...neu]);
}
function speakRun() { let ks = shuf(seen()); if (ks.length < 8) ks = [...new Set([...ks, ...UNITS[0].lessons.flatMap(l => l.i.map(x => x[0]))])]; start('spk', 'Spreken', ks.sort((a, b) => (words(b).length > 1) - (words(a).length > 1) || (S.it[a]?.b || 0) - (S.it[b]?.b || 0)).slice(0, 8).map(k => mk('speak', k))); }
function dialog(u) { start('u' + u + 'd', UNITS[u].dlg.t, gesprek(u)); }

/* ---------- les tonen ---------- */
let locked = false;
const cur = () => ses.steps[ses.i];
const foot = (cls, h, b, dis) => { const f = $('#ft'); f.className = cls; f.innerHTML = `<div class="f"${h ? '' : ' style="justify-content:flex-end"'}>${h ? `<div>${h}</div>` : ''}${b ? `<button class="btn" id="nx" data-a="next"${dis ? ' disabled' : ''}>${b}</button>` : ''}</div>`; };
function result(good, extra = '', opt = {}) {
  locked = true; const s = cur(); rec && rec.abort?.();
  const isT = ses.id === 'test';
  if (!s.again && s.k && IT[s.k]) { if (!isT) mark(s.k, good, opt.x); else if (good) mark(s.k, true); if (!opt.self && s.t !== 'dlg') rate(s.t, s.k, good, isT ? 14 : 6); }
  if (isT) { ses.log.push(ses.lvl); ses.low = !good && ses.lvl <= 0 ? ses.low + 1 : 0; ses.lvl = Math.max(0, Math.min(6, ses.lvl + (good ? 1 : -1))); }
  const q = ses.q?.[s.k];
  if (q) { if (good) { const quick = !q.w && Date.now() - s.at < 3500 + words(s.k).length * 900 && sk()[SKT[s.t]] > hard(s.t, s.k); q.r = s.t === 'speak' ? q.g + 1 : q.r + (quick ? 2 : 1); } else if (s.t === 'speak') q.r = q.g + 1; else { q.w++; q.r = Math.max(1, q.r - 1); if (q.w === 2 || (q.w === 1 && niv() > 45)) q.re = 1; } }
  if (good) { ses.ok++; ses.pts++; } else { ses.bad++; if (!ses.q && !isT && (s.again || 0) < 2 && s.t !== 'speak' && s.t !== 'dlg') ses.steps.push({ ...s, again: (s.again || 0) + 1, ...(s.o ? { o: shuf(s.o) } : {}) }); }
  ses.fin = true; save(); saveSes();
  const T = s.k ? H(s.k) : '';
  foot(good ? 'ok' : 'no', `<strong>${opt.head || (good ? ['Bravo!', 'Odlično!', 'Super!', 'Točno!'][Math.random() * 4 | 0] : 'Nog niet goed')}</strong>${extra || (good || !s.k ? '' : `<span lang="hr"><b>${esc(T)}</b></span> ${IT[s.k] ? '= ' + esc(N(s.k)) : ''}`)}`, 'Verder');
  $('#nx').focus({ preventScroll: true });
}
function next() {
  hush(); try { rec?.abort(); } catch {} rec = null; const s = cur();
  if (s.t === 'card' && !S.it[s.k]) { S.it[s.k] = { b: 0, d: dnum(), t: 1 }; save(); }
  if (ses.q?.[s.k] && s.t === 'speak' && !ses.fin) ses.q[s.k].r = ses.q[s.k].g + 1;
  if (ses.id === 'test' && ses.i + 1 < TESTN && ses.low < 4) { ses.i++; ses.steps.push(testQ()); ses.i--; }
  if (ses.q && ses.i + 1 >= ses.steps.length) { const n = (ses.nd && ses.post.length < ses.nd ? null : pick()) || ses.post?.shift(); if (n) ses.steps.push(n); }
  ses.i++; ses.fin = false;
  if (ses.i >= ses.steps.length) return finish(); saveSes(); render();
}
function finish() {
  const pts = ses.pts + 5, k = day(), was = S.days[k] || 0; S.days[k] = was + pts; if (ses.id === 'test') return testEnd(); const prg = ses.id === 'prog'; if (prg) { S.pd = k; if (ses.gs) S.done[ses.gs] = 1; } const L = (ses.les || ses.id).match(/^u(\d)l(\d)$/), rest = L ? todo(+L[1], +L[2]).length : 0; if (/^u/.test(ses.les || ses.id) && !rest) S.done[ses.les || ses.id] = 1; save(); const nn = nextUp(); LS.del('hr-ses');
  const tot = ses.ok + ses.bad, pc = tot ? Math.round(ses.ok / tot * 100) : 100, d = S.days[k];
  $('#pr i').style.width = '100%';
  $('#body').innerHTML = `<div class="st end"><h2>${prg ? 'Ronde klaar!' : rest ? 'Goed bezig!' : esc(ses.name) + ': klaar!'}</h2><p class="q">+${pts}</p><p>${pc}% goed.</p><p>${prg ? (nn ? `Hierna: ${esc(nn.l === 'd' ? 'het gesprek ‘' + nn.t + '’' : nn.t)}.` : 'Je hebt alle lessen gehad. Je programma blijft alles voor je herhalen.') : rest ? `Nog ${rest} ${rest === 1 ? 'zin' : 'zinnen'} in deze les. Die bewaren we voor het volgende stukje.` : ''}</p></div>`;
  ses = null; $('#ft').className = ''; $('#ft').innerHTML = `<div class="f"><button class="btn" id="nx" data-a="prog">Ga door</button><button class="lnk" data-a="home">Stoppen voor nu</button></div>`; $('#nx').focus();
}
function testEnd() {
  const g = ses.log.slice(-6).concat(ses.lvl), top = Math.max(0, Math.min(6, Math.floor(g.reduce((a, b) => a + b, 0) / g.length)));
  S.start = top; S.test = Date.now(); S.skt = Date.now(); save(); LS.del('hr-ses'); const n = nextUp();
  $('#pr i').style.width = '100%';
  $('#body').innerHTML = `<div class="st end"><h2>Jouw niveau: ${nvn(niv())}</h2>${bars()}<p>${top ? `Je kunt beginnen bij het thema <b>${esc(UNITS[top].t)}</b>. De eerdere thema’s blijven gewoon open.` : 'Je begint bij het begin, met begroeten. Dat is precies goed.'}</p><p>De lessen worden vanzelf makkelijker of moeilijker als dit niet klopt.</p></div>`;
  ses = null; $('#ft').className = ''; $('#ft').innerHTML = `<div class="f">${n ? `<button class="btn" id="nx" data-a="prog">Start mijn programma</button>` : ''}<button class="lnk" data-a="home">Naar het overzicht</button></div>`;
}
const bars = () => { const x = sk(); return `<div class="lv">${Object.keys(SKN).map(k => `<div><span>${SKN[k]}</span><div class="pr"><i style="width:${k === 'spreek' && !x.m ? 0 : Math.max(4, x[k])}%"></i></div><b>${k === 'spreek' && !x.m ? 'nog open' : nvn(x[k])}</b></div>`).join('')}</div>`; };
function render() {
  $('#home').hidden = true; $('#les').hidden = false; locked = false; hush();
  const s = cur(), B = $('#body'), t = s.k ? H(s.k) : ''; B.scrollTop = 0; s.at = Date.now();
  const pc = Math.round((ses.id === 'test' ? ses.i / TESTN : pct()) * 100); $('#pr i').style.width = pc + '%'; $('#pr').setAttribute('aria-valuenow', pc);
  const lab = s.pre ? '<p style="color:var(--soft);font-weight:600">Even opwarmen</p>' : s.again ? '<p style="color:var(--soft);font-weight:600">Nog een keer</p>' : '';
  const put = h => { B.innerHTML = `<div class="st">${lab}${h}${ses.id === 'test' ? '<button class="lnk" data-a="dunno" style="align-self:flex-start">Weet ik niet</button>' : ''}</div>`; };
  const opts = f => `<div class="op">${s.o.map((k, i) => `<button data-a="opt" data-i="${i}">${esc(f(k))}</button>`).join('')}</div>`;
  if (s.t === 'card') { put(`<h2>${s.re ? 'Nog even goed kijken' : 'Nieuw'}</h2><div class="big"><p class="hr" lang="hr">${esc(t)}</p><p class="nl">${esc(N(s.k))}</p><p class="kl">Klinkt als: ${esc(klank(t))}</p>${twee(t)}</div>${TIP(s.k) ? `<p class="tip">${esc(TIP(s.k))}</p>` : ''}`); foot('', '', 'Verder'); say(t); }
  if (s.t === 'mc') { put(`<h2>Wat betekent dit?</h2><div class="big"><p class="hr" lang="hr">${esc(t)}</p>${twee(t)}</div>${opts(N)}`); foot('', '', ''); say(t); }
  if (s.t === 'mcr') { put(`<h2>Hoe zeg je ‘${esc(N(s.k))}’</h2>${opts(H)}`); foot('', '', ''); }
  if (s.t === 'listen') { put(`<h2>Wat hoor je?</h2><div class="big">${twee(t)}</div>${opts(N)}<button class="lnk" data-a="skip" style="align-self:flex-start">Ik kan nu niet luisteren</button>`); foot('', '', ''); say(t); }
  if (s.t === 'build') { s.pick = []; put(`<h2>Bouw de zin</h2><p style="font-size:20px">${esc(N(s.k))}</p><div class="tl an" id="an" aria-label="Jouw zin"></div><div class="tl" id="tl"></div>`); foot('', '', 'Controleer', true); tiles(); }
  if (s.t === 'type') { put(`<h2>Schrijf in het Kroatisch</h2><p style="font-size:20px">${esc(N(s.k))}</p><form data-f="type" class="sk"><input class="fld" id="ty" lang="hr" aria-label="Jouw vertaling" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div class="dk">${[...'čćšžđ'].map(c => `<button type="button" data-a="ch" data-c="${c}">${c}</button>`).join('')}</div></form><button class="lnk" data-a="giveup" style="align-self:flex-start">Ik weet het niet</button>`); foot('', '', 'Controleer', true); $('#ty').focus({ preventScroll: true }); }
  if (s.t === 'match') { s.L = s.L || shuf(s.ks); s.R = s.R || shuf(s.ks); s.hit = []; s.miss = 0; s.sel = null; put(`<h2>Zoek de paren</h2><div class="mt">${s.L.map((k, i) => `<button lang="hr" data-a="m" data-c="L" data-i="${i}">${esc(H(k))}</button><button data-a="m" data-c="R" data-i="${i}">${esc(N(s.R[i]))}</button>`).join('')}</div>`); foot('', '', ''); }
  if (s.t === 'speak') { const full = `<div class="big"><p class="hr" lang="hr">${esc(t)}</p><p class="nl">${esc(N(s.k))}</p><p class="kl">Klinkt als: ${esc(klank(t))}</p>${twee(t)}</div>`; put(`<h2>${s.mem ? 'Zeg het uit je hoofd' : 'Zeg het hardop'}</h2><div id="sh">${s.mem ? `<div class="big"><p class="nl">${esc(N(s.k))}</p><div class="au"><button class="ab" data-a="peek">Laat de zin zien</button></div></div>` : full}</div><div id="sb"></div>`); s.full = full; foot('', '', 'Overslaan'); speakBlock($('#sb'), s.k, (g, self) => { if (s.mem && s.full) $('#sh').innerHTML = s.full; if (!locked) result(g, g ? (self ? 'Vergelijk gerust nog een keer met de stem.' : 'Je bent goed te verstaan.') : 'Deze zin komt terug bij Herhalen.', { self, head: g ? '' : 'Volgende keer beter' }); }); if (!s.mem) say(t); }
  if (s.t === 'dlg') chat(s);
  if (ses.fin) { ses.fin = false; }
}
function tiles() {
  const s = cur(), b = (i, c) => `<button lang="hr" data-a="tile" data-i="${i}" class="${c}">${esc(s.tiles[i])}</button>`;
  $('#an').innerHTML = s.pick.map(i => b(i, '')).join(''); $('#tl').innerHTML = s.tiles.map((_, i) => b(i, s.pick.includes(i) ? 'u0' : '')).join('');
  $('#nx').disabled = !s.pick.length;
}
function chat(s) {
  const d = UNITS[s.u].dlg, who = F(d.who), bub = (x, me) => { const hr = H(x[1]), nl = me ? N(x[1]) : F(x[2]); return `<div class="bb ${me ? 'me' : ''}">${spk(hr)}<div><b lang="hr">${esc(hr)}</b><span>${esc(nl)}</span></div></div>`; };
  const past = d.s.slice(0, s.n), last = past.filter(x => x[0] === 'z').at(-1);
  $('#body').innerHTML = `<div class="st"><h2>${esc(d.t)}</h2><p style="color:var(--soft)">Je praat met ${esc(F(d.wnl))} (${esc(who)}).</p><div class="ch" id="ch">${past.map(x => bub(x, x[0] === 'j')).join('')}</div><div id="turn">${s.k ? `<p style="margin-bottom:10px"><b>Zeg: ${esc(N(s.k))}</b></p><div class="op">${s.o.map((k, i) => `<button lang="hr" data-a="opt" data-i="${i}">${esc(H(k))}</button>`).join('')}</div>` : ''}</div></div>`;
  foot('', '', s.k ? '' : 'Afronden'); s.wrong = false;
  if (last) say(F(last[1]));
  const B = $('#body'); requestAnimationFrame(() => { if (s.n > 1) B.scrollTop = B.scrollHeight; });
  s.reveal = () => {
    $('#ch').insertAdjacentHTML('beforeend', bub(d.s[s.n], true)); $('#turn').innerHTML = '<p><b>Zeg het nu zelf hardop.</b></p><div id="sb"></div>'; say(H(s.k));
    result(!s.wrong, 'Zeg de zin nu zelf, of ga verder.', { head: s.wrong ? 'Dit was de juiste zin' : '' });
    speakBlock($('#sb'), s.k, g => { const f = $('#ft div div'); if (f && g) f.innerHTML = '<strong>Goed gezegd!</strong>Ga verder met het gesprek.'; });
    requestAnimationFrame(() => { B.scrollTop = B.scrollHeight; });
  };
}
function checkType() {
  const s = cur(), v = $('#ty').value, T = H(s.k); if (!v.trim() || locked) return;
  const as = A(s.k), full = `<b lang="hr">${esc(T)}</b>`; $('#ty').disabled = true; say(T);
  if (as.some(a => norm(a) === norm(v))) return result(true);
  const nd = as.find(a => bare(a) === bare(v)); if (nd) return result(true, `Let op de tekens: <b lang="hr">${esc(nd)}</b>`);
  if (as.some(a => bare(a).length > 5 && lev(bare(a), bare(v)) === 1)) return result(true, `Eén letter anders: ${full}`, { head: 'Bijna perfect' });
  result(false);
}
function checkBuild() {
  const s = cur(), got = s.pick.map(i => s.tiles[i]).join(' '), T = H(s.k); if (locked) return; say(T);
  $('#body').querySelectorAll('.tl button').forEach(b => b.disabled = true);
  if (A(s.k).some(a => norm(a) === norm(got))) return result(true);
  const same = norm(got).split(' ').sort().join() === norm(T).split(' ').sort().join();
  result(false, same ? `Juiste woorden, andere volgorde: <b lang="hr">${esc(T)}</b>` : '', { head: same ? 'Bijna' : '' });
}

/* ---------- vrij gesprek met Claude ---------- */
let AI = null, talk = null;
const CHATS = [['Kennismaken', 'Je schoonmoeder wil weten wie je bent', '<punica|svekrva>, warm en nieuwsgierig, bij de eerste ontmoeting thuis'], ['Aan tafel', 'Oma schept nog een keer op', 'baka, hartelijk, tijdens het eten; ze wil steeds bijscheppen'], ['Weer en voetbal', 'Kletsen met de broer van je <vriendin|vriend>', 'brat van de partner, los en grappig, op een terras aan zee'], ['Plannen maken', 'Je schoonvader stelt iets voor voor morgen', '<punac|svekar>, vriendelijk, wil morgen samen iets doen']];
async function ai() { try { AI = await window.claude?.use?.('sample') || null; if (AI && tab === 'speak' && !ses && !talk && !$('#home').hidden) page(); } catch {} }
const rules = c => { const L = niv(), known = seen().slice(-70).map(H).join(' | ');
  return `Je bent gesprekspartner in een cursus Kroatisch voor een Nederlandstalige beginner. Speel deze rol: ${F(c[2])}. De leerling is een ${S.me ? 'vrouw' : 'man'} van ${S.age}, uit Nederland, met een ${S.pa ? 'vriend' : 'vriendin'} uit een Kroatische familie. Gebruik de juiste geslachtsvormen voor de leerling en spreek hem of haar aan met ti.
Niveau (0-100): lezen ${Math.round(sk().lees)}, zinnen maken ${Math.round(sk().maak)}, gemiddeld ${Math.round(L)}.
${L < 20 ? 'Gebruik 1 zin van hoogstens 5 woorden, tegenwoordige tijd, bijna alleen woorden uit de lijst.' : L < 45 ? 'Gebruik 1 of 2 zinnen van hoogstens 7 woorden en hoogstens 1 nieuw woord per beurt.' : 'Gebruik 2 zinnen van hoogstens 12 woorden; verleden en toekomende tijd mogen.'}
Maak het iets makkelijker als de leerling vastloopt of Nederlands schrijft, en iets moeilijker als het drie keer achter elkaar goed gaat.
Bekende zinnen: ${known || 'nog geen; gebruik alleen begroetingen en de eenvoudigste woorden'}
Schrijf foutloos standaard-Kroatisch (geen Servische of Bosnische vormen) met alle diakritische tekens. Reageer op wat de leerling zegt en eindig meestal met een eenvoudige vraag. Blijf in de rol en houd het gezellig en netjes.
Beoordeel het laatste bericht van de leerling. Ontbrekende diakritische tekens, hoofdletters en leestekens zijn geen fout. Verbeter alleen echte fouten.
Antwoord met alleen dit JSON-object: {"hr":"jouw zin in het Kroatisch","nl":"natuurlijke Nederlandse vertaling","beter":"verbeterde Kroatische versie van het bericht van de leerling, of leeg als het goed was of er nog geen bericht is","waarom":"korte Nederlandse uitleg van hoogstens 15 woorden, of leeg","hulp_hr":"eenvoudig voorbeeldantwoord dat de leerling nu kan geven","hulp_nl":"vertaling daarvan"}`; };
const ERR = { not_granted: 'Zonder toestemming kan Claude hier niet meepraten. De vaste gesprekken werken wel.', sampling_disabled: 'Claude is voor dit account niet beschikbaar op deze pagina.', rate_limited: 'Even te veel berichten of je Claude-tegoed is op. Probeer het later nog eens.', session_expired: 'Log opnieuw in bij Claude en probeer het nog eens.' };
function chatPick(i) { talk = { c: CHATS[i], msg: [], log: [], n: 0 }; hush(); $('#home').hidden = true; $('#les').hidden = false; $('#pr i').style.width = '0'; turn(); }
function drawTalk(wait, err) {
  const T = talk, last = T.log.at(-1), B = $('#body');
  const old = $('#say2')?.value || '';
  B.innerHTML = `<div class="st"><h2>${T.c[0]}</h2><p style="color:var(--soft)">${esc(F(T.c[1]))}. Antwoord in het Kroatisch; Nederlands mag als je vastloopt.</p><div class="ch">${T.log.map(m => m.me ? `<div class="bb me"><div><b lang="hr">${esc(m.me)}</b>${m.beter ? `<span>Beter: <b lang="hr" style="font-size:16px">${esc(m.beter)}</b>${esc(m.waarom)}</span>` : m.ok ? '<span>Goed gezegd</span>' : ''}</div></div>` : `<div class="bb">${voice ? spk(m.hr) : ''}<div><b lang="hr">${esc(m.hr)}</b><details><summary>Vertaling</summary><span>${esc(m.nl)}</span></details></div></div>`).join('')}${wait ? '<p role="status">Even denken…</p>' : ''}${err ? `<p class="tip" role="alert">${esc(err)}</p>` : ''}</div>${!wait && last?.hulp_hr ? `<details class="tip"><summary>Help, wat kan ik zeggen?</summary><p style="margin-top:8px"><b lang="hr">${esc(last.hulp_hr)}</b><br>${esc(last.hulp_nl)}</p></details>` : ''}</div>`;
  const f = $('#ft'); f.className = '';
  f.innerHTML = err && !T.log.length ? '<div class="f"><button class="btn" data-a="quit">Terug</button></div>' : `<form class="f" data-f="talk" style="flex-wrap:nowrap">${micOff ? '' : `<button type="button" class="sp" id="tm" data-a="talkmic" aria-label="Spreek in">${IC.mic}</button>`}<input class="fld" id="say2" lang="hr" aria-label="Jouw antwoord" placeholder="Jouw antwoord" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" style="flex:1 1 auto"><button class="btn" style="flex:0 0 auto;padding-inline:16px"${wait ? ' disabled' : ''}>Stuur</button></form>`;
  if ($('#say2')) $('#say2').value = err ? T.fail || old : old;
  requestAnimationFrame(() => { B.scrollTop = B.scrollHeight; });
}
async function turn(txt) {
  const T = talk; if (T.busy) return; T.busy = true; T.fail = ''; const u = txt ? [{ role: 'user', content: 'Leerling: ' + txt.slice(0, 400) }] : [{ role: 'user', content: 'Begin het gesprek.' }];
  if (txt) T.log.push({ me: txt }); if ($('#say2')) $('#say2').value = ''; drawTalk(true);
  T.ctl = new AbortController();
  try {
    const a = await AI.json([{ role: 'user', content: rules(T.c) }, ...T.msg.slice(-16), ...u], { cache: false, signal: T.ctl.signal });
    const g = k => typeof a?.[k] === 'string' ? a[k].trim() : ''; if (!g('hr')) throw { code: 'invalid_json' };
    if (talk !== T) return;
    T.msg.push(...u, { role: 'assistant', content: JSON.stringify(a) });
    if (txt) { const m = T.log.at(-1); if (g('beter') && norm(g('beter')) !== norm(txt)) { m.beter = g('beter'); m.waarom = g('waarom'); } else m.ok = true; S.days[day()] = (S.days[day()] || 0) + 1; save(); }
    T.log.push({ hr: g('hr'), nl: g('nl'), hulp_hr: g('hulp_hr'), hulp_nl: g('hulp_nl') }); T.busy = false; drawTalk(); if (voice) say(g('hr'));
  } catch (e) {
    if (talk !== T || e?.code === 'cancelled') return; T.busy = false; if (txt) { T.log.pop(); T.fail = txt; }
    if (/not_granted|sampling_disabled|not_declared|capability/.test(e?.code)) AI = null;
    drawTalk(false, ERR[e?.code] || 'Dat lukte niet. Probeer het nog eens.');
  }
}
function talkMic() {
  if (rec) { try { rec.stop(); } catch {} return; } hush(); const b = $('#tm'), i = $('#say2'), r = rec = new SR(); let err = ''; r.lang = 'hr-HR'; r.interimResults = true; b.style.background = 'var(--red)'; b.style.color = '#fff';
  r.onresult = e => { i.value = [...e.results].map(q => q[0].transcript).join(' '); }; r.onerror = e => { err = e.error; };
  r.onend = () => { rec = null; b.style.background = b.style.color = ''; if (/not-allowed|service|audio-capture|language|network/.test(err)) { micOff = true; b.remove(); i.placeholder = 'Typ je antwoord'; } i.focus(); };
  try { r.start(); } catch { rec = null; micOff = true; b.remove(); }
}

/* ---------- overzicht ---------- */
const streak = () => { let n = 0; const d = new Date(); d.setHours(12, 0, 0, 0); if (!S.days[day(d)]) d.setDate(d.getDate() - 1); while (S.days[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
function nextUp() { for (const u of [...UNITS.keys()].sort((a, b) => (a < S.start) - (b < S.start) || a - b)) { for (let l = 0; l < UNITS[u].lessons.length; l++) if (!S.done['u' + u + 'l' + l]) return { u, l, t: UNITS[u].lessons[l].t }; if (!S.done['u' + u + 'd']) return { u, l: 'd', t: UNITS[u].dlg.t }; } return null; }
function home() {
  $('#les').hidden = true; $('#home').hidden = false; const n = streak(), nx = nextUp(), p = S.days[day()] || 0;
  $('#stk').textContent = n ? n + (n === 1 ? ' dag' : ' dagen') + ' op rij' : 'Dag 1 begint nu';
  $('#who').textContent = 'Praten met je schoonfamilie';
  const pl = plan(), klaar = S.pd === day(), nw = pl.main.filter(k => !S.it[k]).length, c = seen().length;
  const wat = [pl.warm.length ? 'opwarmen' : '', nw ? nw + (nw === 1 ? ' nieuwe zin' : ' nieuwe zinnen') : 'herhalen', 'luisteren', 'spreken', pl.les ? '' : 'een gesprek'].filter(Boolean);
  $('#go').innerHTML = `<div><h2>${klaar ? 'Vandaag al geoefend, bravo!' : 'Jouw programma voor vandaag'}</h2><p>${klaar ? 'Je kunt doorgaan zolang je wilt.' : wat.slice(0, -1).join(', ').replace(/^./, x => x.toUpperCase()) + ' en ' + wat.at(-1) + '.'}</p>${c ? `<div class="bar"><i style="width:${c / ALL.length * 100}%"></i></div><p style="font-size:15px;margin-top:6px">${c} van ${ALL.length} zinnen en woorden geleerd</p>` : ''}</div><button class="btn" data-a="prog">${klaar ? 'Ga door' : 'Start'}</button>${S.st && !S.test && !Object.keys(S.done).length ? '<button class="lnk" data-a="test" style="padding-left:0;text-align:left">Kan je al iets? Doe de niveautest</button>' : ''}`;
  $('#units').innerHTML = UNITS.map((u, ui) => { const nd = (l, t, ic) => { const id = 'u' + ui + (l === 'd' ? 'd' : 'l' + l), ok = S.done[id], now = nx && nx.u === ui && nx.l === l; return `<button class="n ${ok ? 'ok' : now ? 'now' : ''} ${l === 'd' ? 'dl' : ''}" data-a="les" data-u="${ui}" data-l="${l}"><i>${ok ? IC.ok : ic}</i>${esc(t)}${ok ? '<span style="position:absolute;clip-path:inset(50%)"> (klaar)</span>' : ''}</button>`; }; const n = u.lessons.filter((_, l) => S.done['u' + ui + 'l' + l]).length + (S.done['u' + ui + 'd'] ? 1 : 0), m = u.lessons.length + 1; return `<details class="u" name="th" ><summary><h2>${esc(u.t)}</h2><span>${n === m ? 'Klaar' : n ? n + ' van ' + m : ui < S.start ? 'Ken je al' : ''}</span></summary><div class="row">${u.lessons.map((l, li) => nd(li, l.t, li + 1)).join('')}${nd('d', 'Gesprek', IC.dlg)}</div></details>`; }).join('');
  document.querySelectorAll('#nav button').forEach(b => b.dataset.v === (tab === 'list' ? 'learn' : tab) ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  $('#learn').hidden = tab !== 'learn'; $('#page').hidden = tab === 'learn'; if (tab !== 'learn') page();
}
function page() {
  const P = $('#pgin'), n = due().length, a = seen().length;
  const fold = (t, sub, h) => `<details class="fo"><summary><b>${t}</b><small>${sub}</small></summary>${h}</details>`;
  if (tab === 'speak') P.innerHTML = `<h2>Spreken</h2><p class="in">Spreken zit al in je dagprogramma. Hier kun je extra oefenen.</p><button class="btn" data-a="spk">Start met spreken</button><div class="fos">${fold('Oefengesprekken', 'Korte gesprekken met vaste antwoorden', `<ul class="li">${UNITS.map((u, i) => `<li><div><b>${esc(u.dlg.t)}</b><small>Met ${esc(F(u.dlg.wnl))}</small></div><button class="btn sm" data-a="les" data-u="${i}" data-l="d">${S.done['u' + i + 'd'] ? 'Opnieuw' : 'Praat'}</button></li>`).join('')}</ul>`)}${!INC ? '' : fold('Vrij gesprek', 'Claude praat met je mee op jouw niveau', AI ? `<ul class="li">${CHATS.map((c, i) => `<li><div><b>${c[0]}</b><small>${esc(F(c[1]))}</small></div><button class="btn sm" data-a="chat" data-i="${i}">Praat</button></li>`).join('')}</ul><p class="in">Dit telt mee voor je Claude-gebruik. Claude kan soms een fout maken.</p>` : '<p class="in">Log in bij Claude om dit te gebruiken.</p>')}${fold('Hulp bij de microfoon', 'Waar hij werkt en wat je anders kunt doen', INC ? '<p class="in">In Chrome of Safari via claude.ai kan de pagina meeluisteren. De spraakherkenning van je browser verwerkt dan je stem. In de Claude-app kan dat niet. Daar zeg je de zin na en vergelijk je zelf, of je dicteert met je toetsenbord.</p>' : '<p class="in">Geef toestemming als de app om je microfoon vraagt. De spraakherkenning van je telefoon of browser verwerkt dan je stem, meestal met internet. Doet de microfoon het niet vanaf je beginscherm? Open de app dan in Safari of Chrome, of dicteer met je toetsenbord.</p>')}</div>`;
  if (tab === 'rev') {
    P.innerHTML = `<h2>Herhalen</h2><p class="in">${!a ? 'Doe eerst een les. Wat je leert, komt hier terug.' : n ? n + (n === 1 ? ' zin of woord staat' : ' zinnen en woorden staan') + ' klaar. Je dagprogramma neemt ze vanzelf mee.' : 'Alles is bij. Extra oefenen mag altijd.'}</p><button class="btn" data-a="${a ? 'rev' : 'first'}">${a ? 'Start herhalen' : 'Doe de eerste les'}</button><div class="fos">${fold('Jouw niveau: ' + nvn(niv()), 'Per onderdeel, en de niveautest', `${bars()}${sk().m ? '' : '<p class="in">Spreken wordt gemeten zodra de microfoon of je toetsenbord een zin heeft gecontroleerd.</p>'}<button class="btn sm" data-a="test">${S.test ? 'Niveautest opnieuw' : 'Doe de niveautest'}</button>`)}${a ? fold('Wat je al kent', a + ' van ' + ALL.length + ' zinnen en woorden', `<ul class="li">${seen().sort((x, y) => S.it[x].b - S.it[y].b).map(k => row(k, ['nieuw', 'oefenen', 'gaat goed', 'gaat goed', 'zit erin', 'zit erin'][S.it[k].b])).join('')}</ul>`) : ''}</div>`;
  }
  if (tab === 'list') { P.innerHTML = `<button class="lnk" data-a="tab" data-v="learn" style="padding-left:0">Terug</button><h2>Naslag</h2><p class="in">Kroatisch spreek je bijna precies uit zoals je het schrijft.</p><div class="fos">${fold('Klanken', 'Letters die anders klinken dan in het Nederlands', `<p class="in">De klemtoon ligt nooit op de laatste lettergreep. Bij twee lettergrepen ligt hij dus altijd op de eerste.</p><ul class="li">${SOUNDS.map(x => `<li>${spk(x[2])}<div><b lang="hr">${esc(x[0])}</b> ${esc(x[1])}<small><span lang="hr">${esc(x[2])}</span> = ${esc(x[3])}</small></div></li>`).join('')}</ul>`)}${fold('Alle zinnen', 'Zoeken in het Nederlands of Kroatisch', '<input class="fld" id="q" autocomplete="off" aria-label="Zoek een zin" placeholder="Zoek een zin" style="margin-top:10px"><ul class="li" id="ql"></ul>')}</div>`; find(); }
}
const row = (k, x) => `<li>${spk(H(k))}<div><b lang="hr">${esc(H(k))}</b><small>${esc(N(k))}${x ? ' · ' + x : ''}</small></div></li>`;
function find() { const q = bare($('#q').value), r = ALL.filter(k => !q || bare(H(k)).includes(q) || bare(N(k)).includes(q)); $('#ql').innerHTML = r.map(k => row(k)).join('') || '<li>Niets gevonden. Probeer een korter woord.</li>'; }

/* ---------- bediening ---------- */
const go = (u, l) => l === 'd' ? dialog(+u) : adapt('u' + u + 'l' + l, UNITS[u].lessons[l].t, lesson(+u, +l));
let wipe = false;
function openSet() { $('#dlg').dataset.go = ''; $('#me' + S.me).checked = $('#pa' + S.pa).checked = true; const g = $('#g' + S.goal); if (g) g.checked = true; $('#age').value = S.age; $('#town').value = S.town; wipe = false; $('#rs').textContent = 'Voortgang wissen'; pickVoice(); $('#vc').textContent = voice ? 'Stem: ' + voice.name + ' (van je toestel).' : 'Je toestel heeft geen Kroatische stem. Je hoort nu de ingebouwde computerstem. Installeer Kroatisch bij de spraakinstellingen van je toestel voor een natuurlijker geluid.'; $('#cd').value = ''; $('#cm').textContent = ''; if (!$('#dlg').open) $('#dlg').showModal(); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a, s = ses && cur();
  if (a === 'peek') { $('#sh').innerHTML = s.full; say(H(s.k)); }
  if (a === 'dunno' && !locked) { document.querySelectorAll('.op button,.tl button').forEach(x => { x.disabled = true; }); result(false, '', { head: 'Geen probleem' }); }
  if (a === 'test') test();
  if (a === 'chat') chatPick(b.dataset.i);

  if (a === 'say') say(b.dataset.t, b.dataset.slow);
  if (a === 'tab') { tab = b.dataset.v; home(); scrollTo(0, 0); }
  if (a === 'prog') { if (S.st) prog(); else { b.blur(); openSet(); $('#dlg').dataset.go = 1; } }
  if (a === 'les') go(b.dataset.u, b.dataset.l);
  if (a === 'first') go(0, 0);
  if (a === 'rev') review();
  if (a === 'spk') speakRun();
  if (a === 'talkmic') talkMic();
  if (a === 'home') { home(); scrollTo(0, 0); }
  if (a === 'quit') { hush(); try { rec?.abort(); } catch {} rec = null; talk?.ctl?.abort(); talk = null; if (ses?.pts) { S.days[day()] = (S.days[day()] || 0) + ses.pts; save(); } ses = null; saveSes(); home(); }
  if (a === 'next') { if (!locked && s.t === 'build') checkBuild(); else if (!locked && s.t === 'type') checkType(); else next(); }
  if (a === 'skip') { ses.steps[ses.i] = { t: 'mc', k: s.k, o: s.o, ...(s.again ? { again: s.again } : {}) }; saveSes(); render(); }
  if (a === 'giveup' && !locked) { $('#ty').disabled = true; say(H(s.k)); result(false, '', { head: 'Zo zeg je het' }); }
  if (a === 'ch' && !locked) { const i = $('#ty'), p = i.selectionStart ?? i.value.length; i.setRangeText(b.dataset.c, p, i.selectionEnd ?? p, 'end'); i.focus(); $('#nx').disabled = false; }
  if (a === 'tile' && !locked) { const i = +b.dataset.i; s.pick = s.pick.includes(i) ? s.pick.filter(x => x !== i) : [...s.pick, i]; if (s.pick.includes(i)) say(s.tiles[i]); tiles(); }
  if (a === 'opt' && !locked) {
    const k = s.o[+b.dataset.i], good = k === s.k;
    if (s.t === 'dlg') { if (good) s.reveal(); else { s.wrong = true; b.className = 'b'; b.disabled = true; } return; }
    document.querySelectorAll('.op button').forEach((x, i) => { x.disabled = true; if (s.o[i] === s.k) x.className = 'g'; else if (x === b) x.className = 'b'; });
    if (s.t === 'mcr' || !good) say(H(s.k)); result(good, good ? (s.t === 'listen' ? `<b lang="hr">${esc(H(s.k))}</b>` : '') : `<b lang="hr">${esc(H(s.k))}</b> = ${esc(N(s.k))}<br>Jij koos <span lang="hr">${esc(H(k))}</span> = ${esc(N(k))}`, { x: good ? null : k });
  }
  if (a === 'm' && !locked) {
    const c = b.dataset.c, k = s[c][+b.dataset.i]; if (c === 'L') say(H(k));
    document.querySelectorAll('.mt .b').forEach(x => x.classList.remove('b'));
    if (!s.sel || s.sel.c === c) { document.querySelectorAll('.mt .s').forEach(x => x.classList.remove('s')); b.classList.add('s'); s.sel = { c, k }; return; }
    const o = document.querySelector('.mt .s'); o.classList.remove('s');
    if (s.sel.k === k) { [o, b].forEach(x => { x.classList.add('g'); x.disabled = true; }); s.hit.push(k); if (s.hit.length === s.ks.length) result(true, s.miss ? 'Alle paren gevonden.' : 'Alle paren in één keer goed.'); } else { s.miss++; o.classList.add('b'); b.classList.add('b'); }
    s.sel = null;
  }
  if (a === 'set') openSet();
  if (a === 'closeset') { S.st = Date.now(); save(); const g = $('#dlg').dataset.go; $('#dlg').close(); g ? prog() : home(); }
  if (a === 'code') { const c = toCode(), t = $('#cd'); t.value = c; const ok = () => { $('#cm').textContent = 'Gekopieerd. Plak de code op je andere toestel.'; }, no = () => { t.select(); $('#cm').textContent = 'Kopieer de geselecteerde code.'; }; navigator.clipboard ? navigator.clipboard.writeText(c).then(ok, no) : no(); }
  if (a === 'load') { try { S = merge(S, fromCode($('#cd').value)); save(); openSet(); $('#cm').textContent = 'Gelukt. Je voortgang staat hier nu ook.'; home(); } catch { $('#cm').textContent = 'Deze code klopt niet. Kopieer hem helemaal en probeer het opnieuw.'; } }
  if (a === 'reset') { if (!wipe) { wipe = true; b.textContent = 'Zeker weten? Tik nog eens'; } else { S = { ...fresh(), r: Date.now(), st: Date.now(), me: S.me, pa: S.pa, goal: S.goal, age: S.age, town: S.town }; save(); $('#dlg').close(); home(); } }
});
$('#dlg').addEventListener('change', e => { if (!e.target.name) return; const n = e.target.name, v = e.target.value; if (n === 'age') { if (!(+v >= 10 && +v <= 98)) { e.target.value = S.age; return; } S.age = Math.round(+v); e.target.value = S.age; } else S[n] = n === 'town' ? v : +v; S.st = Date.now(); save(); home(); });
document.addEventListener('input', e => { if (e.target.id === 'q') find(); if (e.target.id === 'ty') $('#nx').disabled = !e.target.value.trim(); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.dataset.f === 'talk') { const v = $('#say2').value.trim(); if (v) turn(v); } if (e.target.dataset.f === 'type') locked ? next() : checkType(); });
document.addEventListener('keydown', e => { if (ses && !locked && /^[1-4]$/.test(e.key) && e.target.tagName !== 'INPUT') document.querySelectorAll('.op button')[e.key - 1]?.click(); });
$('#town').innerHTML = Object.keys(TOWNS).map(t => `<option value="${t}">${t === 'anders' ? 'Andere plaats in Nederland' : t}</option>`).join('');
const boot = d => {
  if (d?.S) S = merge(S, d.S);
  const o = d?.ses || LS.get('hr-ses');
  if (o && (d?.ses || Date.now() - o.at < 36e5) && !(/^u.l|^rev|^prog/.test(o.id) && !o.q) && o.steps?.[o.i] && o.steps.every(s => (!s.k || IT[s.k]) && (!s.o || s.o.every(k => IT[k])))) { ses = o; if (ses.fin && ses.steps[ses.i].t !== 'dlg') next(); else render(); } else home();
  cloud(); ai();
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => JSON.parse(JSON.stringify({ S, ses })));
hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
}
