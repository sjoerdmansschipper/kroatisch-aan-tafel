/* Bewaart voortgang achter een zelfbedachte code. Geen account, geen e-mailadres.
   De code zelf wordt nergens opgeslagen: hij wijst alleen (gehasht) naar het juiste vakje. */
import { DurableObject } from 'cloudflare:workers';

const MAX = 150000, BEWAAR = 400 * 864e5; // na 400 dagen zonder gebruik wordt een vakje gewist
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const ZWAK = /^(\d+|(.)\2+|abcdef\w*|qwerty\w*|wachtwoord\d*|password\d*|kroatisch\d*|hrvatski\d*|welkom\d*|test\w{0,4})$/;
export const schoon = c => String(c ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/đ/g, 'd').replace(/[^a-z0-9]/g, '');

export class Voortgang extends DurableObject {
  async lees() { return (await this.ctx.storage.get('d')) ?? null; }
  async maak(v) {
    if (await this.ctx.storage.get('d')) return null;
    return this.schrijf(v, 1);
  }
  async bewaar(v, rev) {
    const d = await this.ctx.storage.get('d');
    if (!d) return { weg: 1 };
    if (d.rev !== rev) return { bots: 1, ...d };
    // Een oude versie van de app kent maar één taal. Gooi de andere talen dan niet weg.
    try { const oud = JSON.parse(d.v), nw = JSON.parse(v); if (oud.fr && !nw.fr) { nw.fr = oud.fr; v = JSON.stringify(nw); } } catch {}
    return this.schrijf(v, rev + 1);
  }
  async schrijf(v, rev) {
    await this.ctx.storage.put('d', { v, rev });
    await this.ctx.storage.setAlarm(Date.now() + BEWAAR);
    return { rev };
  }
  async wis() { await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); }
  async alarm() { await this.ctx.storage.deleteAll(); }
}

// Rem op raden: telt per bezoeker mislukte pogingen, alleen in het geheugen.
export class Rem extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.t = []; }
  vol() { const n = Date.now() - 6e5; this.t = this.t.filter(x => x > n); return this.t.length >= 20; }
  tel() { this.t.push(Date.now()); }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), m = url.pathname.match(/^\/api\/(nieuw|open|bewaar|wis)$/);
    if (!m) return json({ fout: 'onbekend' }, 404);
    if (req.method !== 'POST') return json({ fout: 'methode' }, 405);
    const van = req.headers.get('origin');
    if (van && van !== url.origin) return json({ fout: 'herkomst' }, 403);
    if (+(req.headers.get('content-length') || 0) > MAX * 2) return json({ fout: 'te groot' }, 413);
    let b; try { b = await req.json(); } catch { return json({ fout: 'vorm' }, 400); }
    const code = schoon(b?.code);
    if (code.length < 6 || code.length > 40) return json({ fout: 'kort' }, 400);
    const rem = env.REM.get(env.REM.idFromName(req.headers.get('cf-connecting-ip') || 'lokaal'));
    if (await rem.vol()) return json({ fout: 'wacht' }, 429);
    const vak = env.VOORTGANG.get(env.VOORTGANG.idFromName('code:' + code)), wat = m[1];
    if (wat === 'nieuw' || wat === 'bewaar') {
      if (typeof b.v !== 'string' || b.v.length > MAX) return json({ fout: 'te groot' }, 413);
      try { if (typeof JSON.parse(b.v).it !== 'object') throw 0; } catch { return json({ fout: 'vorm' }, 400); }
    }
    if (wat === 'nieuw') {
      if (ZWAK.test(code)) return json({ fout: 'zwak' }, 400);
      const r = await vak.maak(b.v); await rem.tel();
      return r ? json(r, 201) : json({ fout: 'bezet' }, 409);
    }
    if (wat === 'open') { const d = await vak.lees(); if (d) return json(d); await rem.tel(); return json({ fout: 'onbekend' }, 404); }
    if (wat === 'bewaar') { const r = await vak.bewaar(b.v, b.rev); if (r.weg) { await rem.tel(); return json({ fout: 'onbekend' }, 404); } return r.bots ? json({ v: r.v, rev: r.rev }, 409) : json(r); }
    if (!(await vak.lees())) { await rem.tel(); return json({ fout: 'onbekend' }, 404); }
    await vak.wis(); return json({ ok: 1 });
  }
};
