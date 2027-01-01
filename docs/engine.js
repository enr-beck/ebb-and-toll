'use strict';
/* Rungholt – Regeln. Kein Zugriff auf die Seite, damit die Partien auch ohne Browser simuliert werden können.
   G ist die laufende Kampagne, B der laufende Kampf. Beide sind reines JSON und werden so gespeichert. */
let G = null, B = null;
let FX = [];                       // Ereignisse für die Anzeige: [Ziel, Text, Art]
const fx = (...a) => FX.push(a);
const KLANG_MAX = 6, KLANG_SCHADEN = 14;

// ---------- Zufall (mit Startwert, damit Laden nichts verändert)
const R = () => {
  let t = G.rng = (G.rng + 0x6D2B79F5) | 0;
  t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = a => a[Math.floor(R() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- Kampagne
const neuK = (i, u = 0) => ({ i, u, k: ++G.uid });
const karte = (i, u = 0) => { const c = neuK(i, u); G.deck.push(c); return c; };
const hat = r => G.rel.includes(r);
const omen = o => G.omen === o;
const bau = b => G.bau.includes(b);
const heil = n => { const v = Math.min(Math.round(n), G.max - G.hp); if (v > 0) G.hp += v; return Math.max(0, v); };
const schaden = n => { G.hp = Math.max(1, G.hp - n); };
const maxhp = n => { G.max = Math.max(10, G.max + n); G.hp = n > 0 ? G.hp + n : Math.min(G.hp, G.max); };
const gefMax = () => bau('bootshaus') ? 2 : 1;
const gefaehrte = g => { if (!G.gefAlle.includes(g)) { G.gefAlle.push(g); if (G.gef.length >= gefMax()) G.gef.shift(); G.gef.push(g); } };
const trank = t => { if (G.trank.length < 3) { t = t || pick(Object.keys(TRAENKE)); G.trank.push(t); return t; } G.taler += 20; return null; };

const relikt = id => {
  if (!id) { G.taler += 80; return; }
  if (hat(id)) return;
  G.rel.push(id); if (!G.relWeg.includes(id)) G.relWeg.push(id);
  RELIKTE[id].get?.();
};
const ziehRelikt = (r = 0) => {
  if (!r) { const z = R(); r = z < .5 ? 1 : z < .85 ? 2 : 3; }
  const frei = q => Object.keys(RELIKTE).filter(i => RELIKTE[i].r === q && !G.relWeg.includes(i) && (RELIKTE[i].lv || 0) <= G.lv);
  let p = frei(r); if (!p.length && r < 4) p = [1, 2, 3].flatMap(frei);
  if (!p.length) return null;
  const id = pick(p); G.relWeg.push(id); return id;
};
const pool = (kl, r) => Object.keys(KARTEN).filter(i => { const c = KARTEN[i]; return c.r > 0 && c.k === kl && (!r || c.r === r) && (c.lv || 0) <= G.lv; });
/* Kartenwahl: 0 normal, 1 Ungeheuer, 2 ungewöhnlich, 3 selten */
const wahl = (art = 0, n = 3) => {
  n += (hat('knochenwuerfel') ? 1 : 0) + (omen('gross') ? 1 : 0);
  const out = [], sel = .06 + G.kap * .02;
  while (out.length < n) {
    const z = R(), r = art > 1 ? art : art === 1 ? (z < .2 ? 3 : z < .65 ? 2 : 1) : (z < sel ? 3 : z < sel + .32 + G.kap * .03 ? 2 : 1);
    let p = pool(R() < .18 ? 'N' : G.kl, r).filter(i => !out.some(c => c.i === i));
    if (!p.length) p = pool(G.kl).filter(i => !out.some(c => c.i === i));
    out.push({ i: pick(p), u: R() < (G.kap - 1) * .11 ? 1 : 0 });
  }
  return out;
};
const zverb = n => shuf(G.deck.filter(c => !c.u && !KARTEN[c.i].x0)).slice(0, n).forEach(c => c.u = 1);

function neueKampagne(kl, sturm, om, lv, seed) {
  const k = KLASSEN[kl];
  G = { v: 1, kl, sturm, omen: om, lv, rng: seed | 0, uid: 0, hp: k.hp, max: k.hp, taler: 90, holz: 0, deck: [], rel: [], relWeg: [], trank: [], gef: [], gefAlle: [], bau: [],
    kap: 0, lat: sturm >= 7 ? 2 : 3, latMax: sturm >= 7 ? 2 : 3, kueste: 0, see: 0, splitter: 0, q: [], ev: [], scr: 'karte', karte: null, pos: null, weg: [], zeit: 0,
    stat: { kaempfe: 0, runden: 0, schaden: 0, best: 0, orte: 0 }, erf: [], ende: null };
  B = null;
  k.start.forEach(i => karte(i));
  relikt(k.rel);
  if (sturm >= 4) karte('heimweh');
  VORZEICHEN[om]?.get?.();
  kapitel(1);
}
const endart = () => G.splitter >= 3 ? 'stimme' : G.kueste > G.see ? 'deich' : G.see > G.kueste ? 'see' : 'wacht';
const bossVon = () => G.kap < 5 ? KAPITEL[G.kap].b : { stimme: 'glocke', see: 'deichherr', deich: 'hans', wacht: 'hans' }[endart()];

function kapitel(n) {
  G.kap = n; G.scr = 'karte'; G.pos = null; G.weg = []; G.bohle = bau('bohlenweg') ? 2 : 0; G.auf = 0; G.nk = 0;
  G.karte = neueKarte();
  G.snap = null; G.snap = JSON.stringify(G);
}
/* Verzweigte Wegkarte: 10 Reihen, 5 Spalten, danach der Boss */
function neueKarte() {
  const Z = 10, rows = Array.from({ length: Z }, () => ({}));
  const quer = new Set();
  for (let p = 0; p < 4; p++) {
    let c = p === 0 ? 1 : p === 1 ? 3 : ri(0, 4);
    for (let r = 0; r < Z; r++) {
      const nd = rows[r][c] ||= { t: null, n: [] };
      if (r === Z - 1) break;
      let d = pick([-1, 0, 1]), nx = c + d;
      if (nx < 0 || nx > 4) { d = 0; nx = c; }
      if (d && quer.has(r + ':' + nx + ':' + c)) { d = 0; nx = c; }
      if (d) quer.add(r + ':' + c + ':' + nx);
      if (!nd.n.includes(nx)) nd.n.push(nx);
      c = nx;
    }
  }
  rows.forEach((row, r) => Object.entries(row).forEach(([c, nd]) => {
    const eltern = r ? Object.values(rows[r - 1]).filter(e => e.n.includes(+c)).map(e => e.t) : [];
    if (r === 0) nd.t = 'K'; else if (r === 4) nd.t = 'T'; else if (r === Z - 1) nd.t = 'R';
    else for (let v = 0; v < 20; v++) {
      const z = R(); nd.t = z < .42 ? 'K' : z < .68 ? 'E' : z < .8 ? 'U' : z < .9 ? 'H' : 'R';
      if (nd.t === 'U' && r < 3) continue;
      if (nd.t === 'R' && (r < 3 || r === Z - 2)) continue;
      if ('UHR'.includes(nd.t) && eltern.includes(nd.t)) continue;
      break;
    }
    if (!nd.t) nd.t = 'K';
  }));
  return rows;
}
const ziele = () => {
  const r = G.pos ? G.pos[0] + 1 : 0;
  if (r >= G.karte.length) return G.pos && G.pos[0] >= G.karte.length ? [] : ['boss'];
  return !G.pos ? Object.keys(G.karte[0]).map(Number) : G.karte[G.pos[0]][G.pos[1]].n.slice();
};
function gehe(c, bohle) {
  G.stat.orte++;
  if (c === 'boss') { G.pos = [G.karte.length, 2]; return kampf([bossVon()], 'B'); }
  const r = G.pos ? G.pos[0] + 1 : 0;
  if (bohle) G.bohle--;
  G.pos = [r, c]; G.weg.push([r, c]);
  const t = G.karte[r][c].t, k = KAPITEL[G.kap];
  if (t === 'K') { const p = G.nk++ < 3 ? k.g : k.h; let e; do e = pick(p); while (p.length > 1 && e.join() === G.letzt); G.letzt = e.join(); kampf(e, 'K'); }
  else if (t === 'U') { const p = k.e.filter(e => e[0] !== G.letztU); const e = pick(p); G.letztU = e[0]; kampf(e, 'U'); }
  else if (t === 'T') { const h = ri(25, 40) + G.kap * 6, r1 = ziehRelikt(); G.taler += h; relikt(r1); G.q.push({ t: 'lohn', titel: 'Strandgut', zeilen: [h + ' Taler'], rel: [r1] }); }
  else if (t === 'R') G.scr = 'rast';
  else if (t === 'H') { G.scr = 'laden'; neuerLaden(); }
  else {
    const frei = Object.keys(EREIGNISSE).filter(i => { const e = EREIGNISSE[i]; return !G.ev.includes(i) && (!e.k || e.k.includes(G.kap)) && (!e.w || e.w()); });
    if (!frei.length) { G.ev = []; }
    G.evId = pick(frei.length ? frei : ['priel', 'brunnen', 'altar']); G.ev.push(G.evId); G.scr = 'ereignis'; G.evText = null;
  }
}
function ereignisWahl(i) { const o = EREIGNISSE[G.evId].o[i]; if (o.b && !o.b()) return; G.evText = o.f(); }

const preis = p => Math.round(p * (bau('kraemer') ? .7 : 1) * (1 + (G.kap - 1) * .06));
function neuerLaden() {
  const w = []; const nimm = (kl, r) => { const p = pool(kl, r).filter(i => !w.some(x => x.i === i)); if (p.length) w.push({ a: 'k', i: pick(p), u: R() < (G.kap - 1) * .1 ? 1 : 0, p: preis([0, 48, 74, 138][r] + ri(-5, 5)) }); };
  nimm(G.kl, 1); nimm(G.kl, 1); nimm(G.kl, 2); nimm(G.kl, 2); nimm(G.kl, 3); nimm('N', R() < .7 ? 2 : 3); nimm('N', 1);
  for (let i = 0; i < 3; i++) { const id = ziehRelikt(i === 2 ? 1 : 0); if (id) w.push({ a: 'r', i: id, p: preis([0, 135, 185, 250][RELIKTE[id].r] + ri(-8, 8)) }); }
  shuf(Object.keys(TRAENKE)).slice(0, 3).forEach(i => w.push({ a: 't', i, p: preis(ri(38, 52)) }));
  G.laden = { w, weg: 0 };
}
const wegPreis = () => preis(65 + G.auf * 25);
function kaufe(i) {
  const x = G.laden.w[i]; if (!x || x.weg || G.taler < x.p || (x.a === 't' && G.trank.length >= 3)) return false;
  G.taler -= x.p; x.weg = 1;
  if (x.a === 'k') karte(x.i, x.u); else if (x.a === 'r') relikt(x.i); else G.trank.push(x.i);
  return true;
}
function rasten() { const h = heil(G.max * .3 * (omen('mager') ? .5 : 1)); G.scr = 'karte'; return h; }

// ---------- Kampf
function gegner(id) {
  const g = GEGNER[id]; let hp = ri(...g.hp);
  if (g.e) hp *= (G.sturm >= 1 ? 1.15 : 1) * (omen('brut') ? 1.2 : 1);
  if (g.boss && G.sturm >= 5) hp *= 1.15;
  if (G.sturm >= 8) hp *= 1.1;
  hp = Math.round(hp * (g.boss ? 1 : g.e ? 1.15 : HPM[G.kap]));
  const e = { id, hp, max: hp, blk: 0, st: { ...(g.st || {}) }, z: -1, ph: 1, k: ++G.uid };
  naechster(e, 1); return e;
}
/* Feinabgleich je Kapitel: Leben normaler Gegner, Schaden aller Gegner (siehe test/sim.js) */
const HPM = [1, 1.2, 1.4, 1.5, 1.5, 1.55], DMM = [1, 1, 1, 1, 1.05, 1];
const zugL = e => { const g = GEGNER[e.id]; return e.ph === 2 && g.m2 ? g.m2 : g.m; };
function naechster(e, erst) {
  const l = zugL(e), g = GEGNER[e.id];
  if (g.boss) e.z = (e.z + 1) % l.length;
  else if (erst) e.z = ri(0, l.length - 1);
  else { let n; do n = ri(0, l.length - 1); while (l.length > 1 && n === e.z); e.z = n; }
  if (l[e.z][1].sum && B && lebend().length >= 4) e.z = (e.z + 1) % l.length;
}
const zug = e => zugL(e)[e.z];
const lebend = () => B.en.filter(e => e.hp > 0);
const ebbe = () => B.tide === 0, flut = () => B.tide === 1;
const tideDauer = () => omen('springflut') ? 1 : 2;

const hook = (h, ...a) => { for (const r of G.rel) RELIKTE[r][h]?.(...a); };

function kampf(ids, art) {
  G.scr = 'kampf';
  B = G.b = { art, en: [], p: {}, blk: 0, e: 0, hand: [], draw: shuf(G.deck.map(c => ({ ...c }))), disc: [], exh: [], turn: 0, tide: 0, tl: tideDauer() + 1, klang: 0, beute: 0, n: 0, ang: 0, cd: {}, hp0: G.hp, verl: 0, rs: 0 };
  B.en = ids.map(gegner);
  hook('bs');
  if (bau('netzhuette')) P('mehrzug', 2);
  if (bau('leuchtfeuer')) P('vorrat', 1);
  runde();
}
function runde() {
  B.turn++; B.n = 0; B.ang = 0; B.rs = 0; G.stat.runden++;
  if (!B.p.ring) B.blk = 0;
  if (B.turn === 1) { B.blk = B.start || B.blk; }
  B.e = 3 + (B.p.vorrat || 0) + (B.p.segel || 0); delete B.p.vorrat;
  if (--B.tl <= 0) KIPP();
  for (const g in B.cd) if (B.cd[g] > 0) B.cd[g]--;
  if (B.p.regen) { HEIL(B.p.regen); if (!--B.p.regen) delete B.p.regen; }
  if (B.p.salz) { WUND(B.p.salz); if (!--B.p.salz) delete B.p.salz; }
  if (B.p.strandgut) BT(B.p.strandgut);
  if (B.p.stunde) KL(B.p.stunde);
  if (B.p.brandung) SA('salz', B.p.brandung * (flut() ? 2 : 1));
  const m = B.p.mehrzug || 0; delete B.p.mehrzug;
  D(5 + m);
  hook('ts');
  pruefe();
}

// Wirkungen
const D = n => {
  for (let i = 0; i < n; i++) {
    if (B.hand.length >= 10) return;
    if (!B.draw.length) { if (!B.disc.length) return; B.draw = shuf(B.disc); B.disc = []; }
    B.hand.push(B.draw.pop());
  }
};
/* Karte verklingt */
const AUS = c => { B.exh.push(c); if (B.p.memento) KL(B.p.memento); if (B.p.feuer) BLR(B.p.feuer); };
const HOL = n => { for (let i = 0; i < n && B.disc.length && B.hand.length < 10; i++) B.hand.push(B.disc.splice(ri(0, B.disc.length - 1), 1)[0]); };
const E = n => { B.e += n; };
const WEG = n => { for (let i = 0; i < n && B.hand.length; i++) B.disc.push(B.hand.splice(ri(0, B.hand.length - 1), 1)[0]); };
const NEU = (i, wo, n = 1) => { let c; for (let j = 0; j < n; j++) { c = neuK(i); if (wo === 'hand' && B.hand.length >= 10) { B.disc.push(c); continue; } B[wo].push(c); } return c; };
const TALER = n => { G.taler += n; fx('p', '+' + n + ' Taler', 'gold'); };
const BT = n => { B.beute += n; };
const ZAHL = n => B.beute >= n ? (B.beute -= n, true) : false;
const ALLES = () => { const n = B.beute; B.beute = 0; return n; };
const HEIL = n => { const v = heil(n); if (v) fx('p', '+' + v, 'heil'); };
const BLR = n => { if (n > 0) { B.blk += n; if (B.turn === 0) B.start = B.blk; fx('p', '+' + n, 'block'); } };
const blWert = n => { let v = n + (B.p.stand || 0) + (flut() ? B.p.seebein || 0 : 0); if (B.p.sproed) v *= .75; return Math.max(0, Math.floor(v)); };
const BL = n => { const v = blWert(n); BLR(v); if (v && B.p.festland) { const l = lebend(); if (l.length) ROH(pick(l), B.p.festland); } };
const BOESE = ['leck', 'klamm', 'sproed', 'salz'];
const P = (k, n) => {
  if (BOESE.includes(k) && B.p.bann) { if (!--B.p.bann) delete B.p.bann; fx('p', 'Bann', 'info'); return; }
  B.p[k] = (B.p[k] || 0) + n; if (!B.p[k]) delete B.p[k];
};
const S = (e, k, n) => { if (!e || e.hp <= 0 || !n) return; e.st[k] = (e.st[k] || 0) + n; if (!e.st[k]) delete e.st[k]; };
const SA = (k, n) => lebend().forEach(e => S(e, k, n));
const adWert = (n, e) => {
  let v = n + (B.p.kraft || 0) + (ebbe() ? B.p.watt || 0 : 0) + (B.p.recht ? Math.floor(B.beute / B.p.recht) : 0);
  if (B.p.klamm) v *= .75; if (e?.st.leck) v *= 1.5;
  return Math.max(0, Math.floor(v));
};
/* Direkter Schaden. ig: ignoriert Block. Gibt zurück, was durchkam. */
const ROH = (e, n, ig) => {
  if (!e || e.hp <= 0 || n <= 0) return 0;
  let v = n; if (!ig) { const a = Math.min(e.blk, v); e.blk -= a; v -= a; }
  v = Math.min(v, e.hp); e.hp -= v; G.stat.schaden += v; B.rs += v; if (B.rs > G.stat.best) G.stat.best = B.rs;
  fx(e.k, v ? '-' + v : 'geblockt', v ? 'schaden' : 'block');
  if (e.hp <= 0) { G.stat.siege = (G.stat.siege || 0) + 1; hook('kl', e); fx(e.k, '', 'tot'); }
  else if (e.ph === 1 && GEGNER[e.id].m2 && e.hp <= e.max / 2) { e.ph = 2; e.z = -1; naechster(e); delete e.st.leck; delete e.st.klamm; fx(e.k, 'Zorn!', 'info'); }
  return v;
};
const ROHA = n => lebend().forEach(e => ROH(e, n));
const A = (e, n, h = 1) => {
  let s = 0;
  for (let i = 0; i < h; i++) {
    if (!e || e.hp <= 0) break;
    s += ROH(e, adWert(n, e) * (B.dbl ? 2 : 1));
    if (e.st.pfahl) WUND(e.st.pfahl, 1);
  }
  return s;
};
const AA = (n, h = 1) => { let s = 0; for (let i = 0; i < h; i++) lebend().forEach(e => s += A(e, n)); return s; };
/* Spieler verliert Leben. bl: Block hilft */
const WUND = (n, bl) => {
  if (G.hp <= 0) return 0;
  if (bl) { const a = Math.min(B.blk, n); B.blk -= a; n -= a; if (!n) { fx('p', 'geblockt', 'block'); return 0; } }
  G.hp -= n; B.verl += n; fx('p', '-' + n, 'schaden');
  if (G.hp <= 0 && hat('wasserleiche') && !G.auferstanden) { G.auferstanden = 1; G.hp = Math.ceil(G.max * .4); fx('p', 'Totenlaterne', 'info'); }
  if (G.hp > 0) hook('hurt'); else { G.hp = 0; B.ende = 'tot'; }
  return n;
};
const SCHLAG = () => { fx('p', 'Glockenschlag', 'glocke'); ROHA(KLANG_SCHADEN + (B.p.resonanz || 0)); if (B.p.bronze) BLR(B.p.bronze); hook('bu'); };
const KL = n => { B.klang += n; while (B.klang >= KLANG_MAX) { B.klang -= KLANG_MAX; SCHLAG(); } };
const KIPP = () => { B.tide ^= 1; B.tl = tideDauer(); fx('tide', B.tide ? 'Die Flut kommt' : 'Ebbe', 'tide'); if (B.p.mond) P('kraft', B.p.mond); if (B.p.kompass) D(B.p.kompass); hook('td'); };

const kosten = c => { const k = KARTEN[c.i]; return c.z ? 0 : c.u && k.uc != null ? k.uc : k.c; };
const spielbar = c => !B.ende && KARTEN[c.i].c >= 0 && kosten(c) <= B.e;
function spiele(idx, ziel) {
  const c = B.hand[idx]; if (!c || !spielbar(c)) return false;
  const k = KARTEN[c.i], v = c.u ? k.u : k.v;
  let t = B.en.find(e => e.k === ziel && e.hp > 0) || (k.z ? lebend()[0] : null);
  B.e -= kosten(c); B.hand.splice(idx, 1); B.n++;
  let mal = 1;
  if (k.t !== 'L') { if (B.p.ewig && B.n === 1) mal++; if (B.p.hall && c.i !== 'nachhall') { mal++; if (!--B.p.hall) delete B.p.hall; } }
  if (k.t === 'A' && hat('eisernehand')) { G.eh = (G.eh || 0) + 1; if (G.eh >= 10) { G.eh = 0; B.dbl = 1; } }
  for (let i = 0; i < mal && !B.ende; i++) {
    if (k.z && (!t || t.hp <= 0)) { t = lebend()[0]; if (!t) break; }
    k.f(v, t, c);
  }
  delete B.dbl;
  if (k.t !== 'K') { if (k.ex) AUS(c); else B.disc.push(c); }
  hook('cd', c);
  if (B.p.finger && B.n % 3 === 0) D(B.p.finger);
  pruefe(); return true;
}
function trinke(i) { const t = G.trank[i]; if (!t || !B || B.ende) return; G.trank.splice(i, 1); TRAENKE[t].f(); pruefe(); }
function rufe(g) { if (B.ende || B.cd[g] > 0 || !G.gef.includes(g)) return; B.cd[g] = GEFAEHRTEN[g].cd; GEFAEHRTEN[g].f(); pruefe(); }
function oeffneSiel() { if (bau('siel') && !B.siel) { B.siel = 1; KIPP(); pruefe(); } }
function pruefe() { if (!B.ende && !lebend().length) B.ende = 'sieg'; return B.ende; }

const gWert = (e, d) => {
  const g = GEGNER[e.id]; let n = d * DMM[G.kap] * (G.sturm >= 2 ? 1.08 : 1) * (G.sturm >= 8 ? 1.1 : 1) + (e.st.kraft || 0);
  if (g.tf && flut()) n *= 1 + g.tf; if (g.te && ebbe()) n *= 1 + g.te;
  if (e.st.klamm) n *= .75; if (B.p.leck) n *= 1.5;
  return Math.max(0, Math.floor(n));
};
/* Gegnerzug in Schritten, damit die Anzeige ihn einzeln zeigen kann */
function rundeEnde() {
  if (B.ende) return;
  if (B.p.narbe) BLR(B.p.narbe);
  hook('te');
  B.hand.forEach(c => { if (c.i === 'reue') WUND(2); });
  B.disc.push(...B.hand); B.hand = []; B.e = 0;
  for (const k of ['klamm', 'sproed']) if (B.p[k] && !--B.p[k]) delete B.p[k];
  B.lk = B.p.leck || 0;
  pruefe();
}
function gegnerZug(e) {
  if (B.ende || e.hp <= 0) return;
  e.blk = 0;
  if (e.st.salz) { ROH(e, e.st.salz, 1); if (e.st.salz && !--e.st.salz) delete e.st.salz; if (e.hp <= 0) return pruefe(); }
  if (e.st.regen) { e.hp = Math.min(e.max, e.hp + e.st.regen); fx(e.k, '+' + e.st.regen, 'heil'); }
  const [, m] = zug(e);
  if (m.flip) KIPP();
  if (m.d) for (let i = 0; i < (m.h || 1) && !B.ende && e.hp > 0; i++) {
    fx(e.k, '', 'stoss'); WUND(gWert(e, m.d), 1);
    if (B.p.pfahl) ROH(e, B.p.pfahl);
  }
  if (B.ende) return;
  if (e.hp <= 0) return pruefe();
  if (m.b) { e.blk += m.b; fx(e.k, '+' + m.b, 'block'); }
  if (m.heal) { const v = Math.min(m.heal, e.max - e.hp); e.hp += v; if (v) fx(e.k, '+' + v, 'heil'); }
  for (const k in m.p || {}) P(k, m.p[k]);
  for (const k in m.s || {}) S(e, k, m.s[k]);
  for (const k in m.a || {}) SA(k, m.a[k]);
  if (m.add) { NEU(m.add, 'disc', m.n || 1); fx('p', KARTEN[m.add].n, 'info'); }
  if (m.sum && lebend().length < 4) { const n = gegner(m.sum); n.neu = 1; B.en.push(n); }
  if (B.en.length > 5) B.en = B.en.filter(x => x.hp > 0 || GEGNER[x.id].boss);
  pruefe();
}
function rundeNeu() {
  if (B.ende) return;
  if (B.lk && B.p.leck && !--B.p.leck) delete B.p.leck;
  lebend().forEach(e => { for (const k of ['leck', 'klamm']) if (e.st[k] && !--e.st[k]) delete e.st[k]; if (e.neu) delete e.neu; else naechster(e); });
  runde();
}
function gegnerPhase() { rundeEnde(); for (const e of B.en.slice()) gegnerZug(e); rundeNeu(); }

/* Kampfende: Beute verteilen oder Laterne verlieren */
function nachSieg() {
  const art = B.art, zeilen = [], rel = [];
  G.stat.kaempfe++;
  if (art === 'B') { if (!B.verl) erfolg('heil'); if (G.kap === 1) erfolg('boss1'); if (G.kap === 3) erfolg('boss3'); }
  hook('win'); if (bau('garten')) heil(4);
  let t = art === 'B' ? 90 : art === 'U' ? ri(28, 38) : ri(11, 18); t += G.kap * 3;
  if (G.sturm >= 3) t *= .75; if (omen('nebel')) t *= 1.5; if (omen('bauzeit')) t *= .7; if (hat('siegel')) t = 0;
  t = Math.round(t); if (t) { G.taler += t; zeilen.push(t + ' Taler'); }
  if (B.beute) { G.taler += B.beute * 2; zeilen.push(B.beute * 2 + ' Taler aus übriger Beute'); }
  let h = art === 'B' ? 5 : art === 'U' ? 3 : 1; if (omen('bauzeit')) h *= 2; G.holz += h; zeilen.push(h + ' Treibholz');
  if (art === 'U') for (let i = 0; i < (omen('brut') ? 2 : 1); i++) { const r = ziehRelikt(); relikt(r); rel.push(r); }
  if (art === 'K' && R() < .3 && G.trank.length < 3) zeilen.push(TRAENKE[trank()].n);
  const boss = art === 'B'; B = G.b = null;
  if (boss && G.kap === 5) { G.ende = endart(); G.scr = 'ende'; return; }
  G.scr = boss ? 'wende' : 'karte'; G.evText = null;
  G.q.push({ t: 'lohn', titel: boss ? 'Kapitel geschafft' : 'Sieg', zeilen, rel, ks: wahl(boss ? 3 : art === 'U' ? 1 : 0) });
  if (boss) { const rs = [0, 1, 2].map(() => ziehRelikt(4)).filter(Boolean); if (rs.length) G.q.push({ t: 'relikt', rs, titel: 'Was der Boss hinterlässt' }); }
}
function nachTod() {
  B = null; G.lat--;
  if (G.lat <= 0) { G.b = null; G.q = []; G.ende = 'tod'; G.scr = 'ende'; return; }
  const { lat, zeit, stat, erf } = G, snap = G.snap, rng = G.rng;
  G = JSON.parse(snap); Object.assign(G, { lat, zeit, stat, erf, snap, rng, hp: G.max, neuAn: 1 });
  G.karte = neueKarte();
}
const erfolg = id => { if (!G.erf.includes(id)) G.erf.push(id); };

function wendeWahl(i) { G.evText = WENDEN[G.kap].o[i].f(); }
function zurWarft() {
  G.hp = Math.min(G.max, G.hp + Math.round((G.max - G.hp) * (G.sturm >= 6 ? .6 : 1)));
  G.scr = 'warft'; G.evText = null; delete G.auferstanden;
  if (bau('schmiede')) G.q.push({ t: 'verb', n: 2 });
  if (bau('kapelle')) G.q.push({ t: 'weg', n: 1 });
}
function baue(b) {
  if (bau(b) || G.holz < BAUTEN[b].c) return false;
  G.holz -= BAUTEN[b].c; G.bau.push(b);
  if (b === 'raeucherei') maxhp(15);
  if (b === 'schmiede') G.q.push({ t: 'verb', n: 2 });
  if (b === 'kapelle') G.q.push({ t: 'weg', n: 1 });
  if (G.bau.length >= 6) erfolg('bau');
  return true;
}
/* Kartenwahl aus dem Deck für die oberste offene Aufgabe (verb, weg, dup) */
const waehlbar = a => G.deck.filter(c => a === 'verb' ? !c.u && !KARTEN[c.i].x0 : a === 'dup' ? !KARTEN[c.i].x0 : true);
function deckTat(a, k) {
  const i = G.deck.findIndex(c => c.k === k); if (i < 0) return;
  if (a === 'verb') G.deck[i].u = 1; else if (a === 'weg') G.deck.splice(i, 1); else karte(G.deck[i].i, G.deck[i].u);
}
/* Punkte für die Chronik */
const punkte = () => G.stat.orte + (G.kap - 1) * 8 + (G.ende && G.ende !== 'tod' ? 40 + G.sturm * 8 : 0);
function siegErfolge() {
  if (G.ende === 'tod') return;
  erfolg('sieg'); erfolg('sieg' + G.kl);
  if (G.lat === G.latMax) erfolg('ohne');
  if (G.deck.length <= 20) erfolg('klein'); if (G.deck.length >= 45) erfolg('gross');
  if (G.sturm >= 4) erfolg('sturm4'); if (G.sturm >= 8) erfolg('sturm8');
}
