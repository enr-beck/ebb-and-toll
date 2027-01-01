// Spielt ganze Kampagnen mit einem einfachen Automaten. Aufruf: node test/sim.js [Anzahl] [Sturmstufe] [Freischaltstufe]
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = ['data.js', 'engine.js'].map(f => fs.readFileSync(path.join(__dirname, '../docs', f), 'utf8').replace("'use strict';", '')).join('\n');
const main = `
const POWV = { K: 9 };
function bewerte() {
  if (B.ende === 'sieg') return 1e5 + G.hp * 10;
  if (B.ende === 'tot') return -1e6;
  let s = 0, ein = 0;
  for (const e of lebend()) {
    s -= e.hp + e.blk * .5 + 9; s += Math.min(e.hp, (e.st.salz||0) * ((e.st.salz||0)+1) / 2) * .8;
    s += (e.st.leck||0) * 3 + (e.st.klamm||0) * 2;
    const m = zug(e)[1]; if (m.d) { ein += gWert(e, m.d) * (m.h||1); s += Math.min(e.hp, (B.p.pfahl||0) * (m.h||1)); }
  }
  const durch = Math.max(0, ein - B.blk - (B.p.narbe||0));
  s -= durch * (G.hp < G.max * .4 ? 2.6 : 1.5); if (durch >= G.hp) s -= 5000;
  s += G.hp * 1.5 + Math.min(B.blk, ein) * .1 + (B.p.ring ? B.blk * .5 : 0);
  for (const k in B.p) if (!BOESE.includes(k)) s += Math.min(12, B.p[k] * 3) + 5;
  s += B.klang * 1.6 + B.beute * 1.5 + B.hand.length * 1.2 + B.e * 1.5;
  return s;
}
const SAVEK = () => { const sn = G.snap; G.snap = null; const s = JSON.stringify(G); G.snap = sn; return [s, sn]; };
const LADE = ([s, sn]) => { G = JSON.parse(s); G.snap = sn; B = G.b; FX = []; };
function botRunde() {
  for (const g of G.gef) if (!B.cd[g]) rufe(g);
  if (B.art !== 'K' && B.turn <= 2 && !B.ende) while (G.trank.length && !B.ende) trinke(0);
  for (let z = 0; z < 40 && !B.ende; z++) {
    const st = SAVEK(), b0 = bewerte(); let best = null, bs = b0;
    const seen = new Set();
    for (let i = 0; i < B.hand.length; i++) {
      const c = B.hand[i], k = KARTEN[c.i]; if (!spielbar(c) || k.t === 'L') continue;
      const key = c.i + c.u; if (seen.has(key)) continue; seen.add(key);
      for (const t of (k.z ? lebend().map(e => e.k) : [0])) { spiele(i, t); const s = bewerte(); LADE(st); if (s > bs + .01) { bs = s; best = [i, t]; } }
    }
    if (!best) break; spiele(...best);
  }
}
const wertK = c => { const k = KARTEN[c.i]; if (k.x0) return -5; if (k.r === 0) return c.u ? 1 : 0; return k.r + (c.u ? 1 : 0) + (k.k === G.kl ? .5 : 0); };
function spielQ() {
  while (G.q.length) {
    const a = G.q.shift();
    if (a.ks) { const grenze = G.deck.length > 24 ? 2.4 : G.deck.length > 18 ? 1.4 : 0; const b = a.ks.slice().sort((x, y) => wertK(y) - wertK(x))[0]; if (wertK(b) >= grenze) karte(b.i, b.u); }
    if (a.t === 'relikt') relikt(a.rs.find(r => r !== 'seemannsgrab') || a.rs[0]);
    if (a.t === 'verb') for (let i = 0; i < a.n; i++) { const c = waehlbar('verb').sort((x, y) => wertK(y) - wertK(x))[0]; if (c) deckTat('verb', c.k); }
    if (a.t === 'weg') for (let i = 0; i < a.n; i++) deckTat('weg', G.deck.slice().sort((x, y) => wertK(x) - wertK(y))[0].k);
    if (a.t === 'dup') deckTat('dup', waehlbar('dup').sort((x, y) => wertK(y) - wertK(x))[0].k);
  }
}
function kampagne(kl, sturm, lv, seed, LOG) {
  neueKampagne(kl, sturm, Object.keys(VORZEICHEN)[seed % 8], lv, seed * 7919 + 13);
  for (let s = 0; s < 2000 && !G.ende; s++) {
    spielQ();
    if (G.scr === 'kampf') {
      const id = B.en.map(e => e.id).join('+'), art = B.art, h0 = G.hp, kap = G.kap; let t = 0;
      while (!B.ende && t++ < 60) { botRunde(); if (!B.ende) gegnerPhase(); }
      if (!B.ende) { LOG.haenger.push(id); B.ende = 'tot'; }
      const tot = B.ende === 'tot';
      (LOG.k[kap + art] ||= []).push([tot ? h0 : h0 - G.hp, t, tot ? 1 : 0]);
      (LOG.g[id] ||= []).push([tot ? h0 : h0 - G.hp, t, tot ? 1 : 0]);
      if (tot) { nachTod(); } else nachSieg();
    } else if (G.scr === 'karte') {
      const z = ziele(); const W = { K: 2, E: 2.4, U: G.hp > G.max * .7 ? 3 : 0, R: G.hp < G.max * .5 ? 4 : 1, H: G.taler > 150 ? 3 : 1, T: 4 };
      if (z[0] === 'boss') gehe('boss'); else { const r = G.pos ? G.pos[0] + 1 : 0; gehe(z.sort((a, b) => W[G.karte[r][b].t] - W[G.karte[r][a].t])[0]); }
    } else if (G.scr === 'rast') { if (G.hp < G.max * .65 && !hat('steuerrad')) rasten(); else { G.q.push({ t: 'verb', n: 1 }); G.scr = 'karte'; } }
    else if (G.scr === 'laden') { if (G.taler >= wegPreis() && !omen('kahl')) { G.taler -= wegPreis(); G.auf++; G.q.push({ t: 'weg', n: 1 }); } G.laden.w.forEach((x, i) => { if (x.a === 'r' || (x.a === 'k' && KARTEN[x.i].r > 1 && G.deck.length < 28)) kaufe(i); }); G.laden.w.forEach((x, i) => x.a === 't' && kaufe(i)); G.scr = 'karte'; }
    else if (G.scr === 'ereignis') { const o = EREIGNISSE[G.evId].o.map((x, i) => i).filter(i => { const x = EREIGNISSE[G.evId].o[i]; return !x.b || x.b(); }); ereignisWahl(pick(o)); if (!G.evText) LOG.leer.push(G.evId); G.scr = 'karte'; }
    else if (G.scr === 'wende') { wendeWahl(seed % 5 === 0 ? 2 : ri(0, 2)); zurWarft(); }
    else if (G.scr === 'warft') { for (const b of ['raeucherei', 'leuchtfeuer', 'schmiede', 'garten', 'netzhuette', 'kapelle', 'bootshaus', 'siel']) baue(b); spielQ(); kapitel(G.kap + 1); }
    for (const [k, v] of Object.entries({ hp: G.hp, max: G.max, taler: G.taler, holz: G.holz })) if (!Number.isFinite(v) || v < 0) throw Error(k + ' = ' + v + ' bei ' + G.scr);
  }
  if (!G.ende) throw Error('Kampagne endet nicht: ' + G.scr);
  siegErfolge();
  return { ende: G.ende, kap: G.kap, lat: G.lat, kampf: G.stat.kaempfe, runden: G.stat.runden, deck: G.deck.length, rel: G.rel.length, bau: G.bau.length };
}
`;
vm.runInThisContext(src + main + `
;globalThis.LAUF = (N, sturm, lv) => {
  const LOG = { k: {}, g: {}, haenger: [], leer: [] }, avg = (a, i) => (a.reduce((s, x) => s + x[i], 0) / a.length);
  for (const kl of process.env.KL || 'DSG') {
    const rs = []; for (let s = 1; s <= N; s++) rs.push(kampagne(kl, sturm, lv, s, LOG));
    const e = {}; rs.forEach(r => e[r.ende] = (e[r.ende] || 0) + 1); const m = k => (rs.reduce((s, r) => s + r[k], 0) / N).toFixed(1);
    console.log(kl, JSON.stringify(e), 'Kap', m('kap'), 'Laternen', m('lat'), 'Kämpfe', m('kampf'), 'Runden', m('runden'), 'Deck', m('deck'), 'Relikte', m('rel'), 'Bauten', m('bau'));
  }
  for (const k of Object.keys(LOG.k).sort()) console.log(k, 'n', LOG.k[k].length, 'Verlust', avg(LOG.k[k], 0).toFixed(1), 'Runden', avg(LOG.k[k], 1).toFixed(1), 'Tod %', (avg(LOG.k[k], 2) * 100).toFixed(1));
  if (process.env.G) for (const k of Object.keys(LOG.g)) console.log('  ', k, LOG.g[k].length, avg(LOG.g[k], 0).toFixed(1), avg(LOG.g[k], 1).toFixed(1), (avg(LOG.g[k], 2) * 100).toFixed(0) + '%');
  console.log('Hänger', LOG.haenger.length, LOG.haenger.slice(0, 5), 'leer', LOG.leer);
};`);
LAUF(+process.argv[2] || 20, +process.argv[3] || 0, process.argv[4] == null ? 10 : +process.argv[4]);
