'use strict';
/* Rungholt – Anzeige, Eingabe, Ton und Spielstand */
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const warte = ms => new Promise(r => setTimeout(r, ms * (M.tempo ? .5 : 1)));

// ---------- Spielstand
const LEER = { v: 1, pkt: 0, erf: [], enden: [], siege: {}, sturm: {}, laeufe: 0, ton: 1, tempo: 0, tut: 0, best: 0 };
let M = { ...LEER }, N = null, seite = 'titel', over = null, sel = null, busy = false, alteHand = new Set(), orte = {}, szeneAlt = 0, boh = false;
const lies = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const schreib = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch { /* ohne Speicher läuft das Spiel trotzdem */ } };
const level = () => STUFEN.filter(s => M.pkt >= s).length;
function sichere() {
  if (G) { for (const e of G.erf) if (!M.erf.includes(e)) { M.erf.push(e); toast('Erfolg: ' + ERFOLGE[e][0]); if (e === 'boss1') toast('Neue Klasse: Strandräuberin'); if (e === 'boss3') toast('Neue Klasse: Glöcknerin'); } }
  schreib('rungholt-chronik', M); schreib('rungholt-lauf', G && !G.ende ? G : null);
}
const code = () => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ m: M, g: G && !G.ende ? G : null }))));
function ladeCode(t) {
  const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.trim()), c => c.charCodeAt(0))));
  if (!d.m || !Array.isArray(d.m.erf) || (d.g && (d.g.v !== 1 || !KLASSEN[d.g.kl]))) throw Error('falsches Format');
  M = { ...LEER, ...d.m }; G = d.g; B = G ? G.b || null : null;
}
function toast(t) { const d = document.createElement('div'); d.textContent = t; $('#toast').append(d); setTimeout(() => d.remove(), 4000); }

// ---------- Ton
let ac = null, meer = null;
function tonAn() {
  if (!M.ton) { if (meer) meer.gain.value = 0; return; }
  try {
    ac ||= new AudioContext(); if (ac.state === 'suspended') ac.resume();
    if (!meer) {
      const b = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), d = b.getChannelData(0); let v = 0;
      for (let i = 0; i < d.length; i++) { v = (v + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = v * 3.5 * Math.min(1, i / 4000, (d.length - i) / 4000); }
      const s = ac.createBufferSource(); s.buffer = b; s.loop = true; meer = ac.createGain(); const w = ac.createGain(), lf = ac.createOscillator(), lg = ac.createGain();
      w.gain.value = .6; lf.frequency.value = .11; lg.gain.value = .35; lf.connect(lg).connect(w.gain); s.connect(w).connect(meer).connect(ac.destination); s.start(); lf.start();
    }
    meer.gain.value = .1;
  } catch { ac = null; }
}
function tn(f, d, typ = 'sine', v = .12, zu = f, t = 0) {
  if (!ac || !M.ton) return; const s = ac.currentTime + t, os = ac.createOscillator(), g = ac.createGain();
  os.type = typ; os.frequency.setValueAtTime(f, s); os.frequency.exponentialRampToValueAtTime(Math.max(20, zu), s + d);
  g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.0001, s + d); os.connect(g).connect(ac.destination); os.start(s); os.stop(s + d);
}
const KLANGE = {
  schaden: () => { tn(150, .16, 'triangle', .22, 50); tn(90, .1, 'square', .05, 40); }, block: () => tn(420, .1, 'triangle', .09, 300), heil: () => { tn(520, .2, 'sine', .08, 660); },
  gold: () => { tn(1250, .1, 'sine', .07); tn(1650, .18, 'sine', .07, 1650, .07); }, glocke: () => [1, 2.01, 2.76, 4.1].forEach((m, i) => tn(196 * m, 2.4 / (i + 1), 'sine', .17 / (i + 1))),
  tide: () => tn(110, 1.1, 'sine', .15, 240), karte: () => tn(700, .05, 'triangle', .05, 420), tot: () => tn(220, .5, 'sawtooth', .05, 45)
};

// ---------- Texte
const TYP = { A: 'Angriff', F: 'Fertigkeit', K: 'Kraft', L: 'Last' };
function kText(c, live) {
  const k = KARTEN[c.i], v = c.u ? k.u : k.v; let t = esc(k.x);
  t = t.replace(/\{([db]?)(\d)\}/g, (_, a, i) => {
    const n = v[i]; if (!live || !a) return n;
    const w = a === 'd' ? adWert(n, k.z && lebend().length === 1 ? lebend()[0] : null) : blWert(n);
    return w === n ? n : `<span class="${w > n ? 'plus' : 'minus'}">${w}</span>`;
  }).replace(/\[E:(.*?)\]/g, (_, x) => `<span class="te ${live && ebbe() ? 'an' : ''}">Ebbe: ${x}</span>`).replace(/\[F:(.*?)\]/g, (_, x) => `<span class="tf ${live && flut() ? 'an' : ''}">Flut: ${x}</span>`);
  if (c.i === 'deichbruch' && live) t += ` (${adWert(B.blk)})`;
  if (c.i === 'keule' && live) t += ` (${adWert(v[0] + Math.min(10, G.holz), lebend().length === 1 ? lebend()[0] : null)})`;
  return t + (k.ex ? ' Verklingt.' : '');
}
function kTip(c) {
  const k = KARTEN[c.i], t = k.x + (k.ex ? ' Verklingt' : ''), out = [];
  for (const b in BEGRIFFE) if (b === 'Ebbe' ? t.includes('[E:') : b === 'Flut' ? t.includes('[F:') : t.includes(b)) out.push([b, BEGRIFFE[b]]);
  for (const s of ['salz', 'leck', 'klamm', 'pfahl', 'bann', 'kraft', 'stand']) if (new RegExp('\\b' + STATUS[s][0] + '(?!-)').test(t)) out.push(STATUS[s]);
  if (t.includes('Pfahl')) out.push(STATUS.pfahl);
  return tipH([...new Map(out.map(x => [x[0], x])).values()]);
}
const tipH = l => esc(l.map(([a, b]) => `<div><b>${esc(a)}</b> ${esc(b)}</div>`).join(''));
const tip = (a, b) => `data-tip="${tipH([[a, b]])}"`;
function kHtml(c, o = {}) {
  const k = KARTEN[c.i], ko = kosten(c), kl = k.k === 'N' ? '' : k.k;
  const t = o.a ? 'button' : 'div';
  return `<${t} class="k ${kl} ${c.u ? 'u' : ''} ${o.cl || ''}" style="${o.st || ''}" ${o.a ? `data-a="${o.a}" data-v="${o.v}"` : ''} data-tip="${o.tip || kTip(c)}">
    ${k.c >= 0 ? `<span class="ko ${ko < k.c ? 'neu' : ''}">${ko}</span>` : ''}<span class="na">${esc(k.n)}${c.u ? '+' : ''}</span><span class="bi">${ic(k.g)}</span>
    <span class="tx"><span>${kText(c, o.live)}</span></span><span class="fu r${k.r}"><i></i>${TYP[k.t]}</span></${t}>`;
}
const reliktH = i => { const r = RELIKTE[i]; return `<span class="ri r${r.r}" tabindex="0" ${tip(r.n, r.x)}>${ic(r.g)}</span>`; };
const dingH = (a, i, x = '') => { const d = a === 'r' ? RELIKTE[i] : TRAENKE[i]; return `<button class="ding" ${x}>${a === 'r' ? `<span class="r${d.r}">${ic(d.g)}</span>` : `<span style="color:${d.c}">${ic('flasche')}</span>`}<b>${esc(d.n)}</b>${esc(d.x)}</button>`; };
const zustand = s => Object.entries(s).filter(([, n]) => n).map(([k, n]) => STATUS[k] ? `<span class="${BOESE.includes(k) ? 'bo' : ''}" ${tip(...STATUS[k])}>${STATUS[k][0]}${['ring', 'hall', 'ewig', 'finger', 'segel'].includes(k) && n === 1 ? '' : ' ' + n}</span>` : '').join('');

// ---------- Kopfleiste
const kopf = () => `<header><span class="kap">${G.kap}. ${KAPITEL[G.kap].n}</span>
  <span class="w" ${tip('Leben', 'Sinkt es auf 0, erlischt eine Laterne.')}>${ic('herz')}${G.hp}/${G.max}</span>
  <span class="w" ${tip('Taler', 'Für Händler und manche Begegnung.')}>${ic('muenze')}${G.taler}</span>
  <span class="w" ${tip('Treibholz', 'Damit baust du zwischen den Kapiteln deine Warft aus.')}>${ic('holz')}${G.holz}</span>
  <span class="w lat" ${tip('Laternen', 'Bei einer Niederlage erlischt eine, und das Kapitel beginnt von vorn. Ohne Laterne endet die Kampagne.')}>${Array.from({ length: G.latMax }, (_, i) => ic('laterne', i < G.lat ? '' : 'leer')).join('')}</span>
  <button class="w" data-a="over" data-v="deck">${ic('karten')}Deck ${G.deck.length}</button><button class="rund" data-a="over" data-v="menue" aria-label="Menü">${ic('menue')}</button></header>
  <div class="rel">${G.rel.map(reliktH).join('')}<span class="lg"></span>${G.trank.map((t, i) => `<button class="trank" style="color:${TRAENKE[t].c}" ${B ? '' : 'disabled'} data-a="trank" data-v="${i}" aria-label="${esc(TRAENKE[t].n)}" ${tip(TRAENKE[t].n, TRAENKE[t].x + (B ? ' Klicken zum Trinken.' : ' Nur im Kampf.'))}>${ic('flasche')}</button>`).join('')}</div>`;

// ---------- Kampf
function zugText(m) {
  const t = []; if (m.flip) t.push('Kippt die Gezeit'); if (m.d) t.push(`Greift an${m.h ? `, ${m.h}-mal` : ''}`); if (m.b) t.push('Erhält Block'); if (m.heal) t.push('Heilt sich');
  const z = o => Object.entries(o).map(([k, n]) => n + ' ' + STATUS[k][0]).join(', ');
  if (m.p) t.push('Du erhältst ' + z(m.p)); if (m.s) t.push('Erhält ' + z(m.s)); if (m.a) t.push('Alle Gegner erhalten ' + z(m.a)); if (m.add) t.push(`Legt ${m.n || 1}-mal ${KARTEN[m.add].n} in deine Ablage`); if (m.sum) t.push('Ruft Verstärkung'); return t.join('. ') + '.';
}
function absicht(e) {
  if (omen('nebel') && B.turn === 1) return `<div class="ab" ${tip('Nebel', 'In der ersten Runde siehst du keine Absichten.')}>?</div>`;
  const [n, m] = zug(e);
  return `<div class="ab" ${tip(n, zugText(m))}>${m.d ? `<span class="d">${ic('klinge')} ${gWert(e, m.d)}${m.h ? '×' + m.h : ''}</span>` : ''}${m.b ? ic('schild') : ''}${m.p || m.add ? ic('sturm') : ''}${m.s || m.a || m.heal ? ic('feuer') : ''}${m.sum ? ic('ton') : ''}${m.flip ? ic('welle') : ''}</div>`;
}
const hpH = (h, m, b) => `<div class="hp ${b ? 'bl' : ''}"><i style="width:${Math.max(0, h / m * 100)}%"></i><span>${h} / ${m}</span></div>`;
const eigen = e => { const g = GEGNER[e.id], t = []; if (g.tf) t.push(`Bei Flut ${Math.round(g.tf * 100)} % mehr Schaden.`); if (g.te) t.push(`Bei Ebbe ${Math.round(g.te * 100)} % mehr Schaden.`); if (g.m2 && e.ph === 1) t.push('Ändert sein Verhalten bei halbem Leben.'); return t.join(' ') || 'Keine Besonderheiten.'; };
const TUT = ['Über jedem Gegner steht, was er als Nächstes tut. Eine Klinge mit Zahl ist Schaden. Dein Block fängt ihn ab, verfällt aber zu Beginn deiner nächsten Runde.', 'Karten kosten Energie. Klicke eine Karte an und danach, wenn nötig, einen Gegner. Oder drücke die Zifferntasten, und E beendet die Runde.', 'Oben siehst du die Gezeit. Manche Karten wirken nur bei Ebbe oder Flut, und manche Gegner werden dann stärker. Die Punkte zeigen, wie viele Runden sie noch bleibt.'];
function kampfH() {
  const l = lebend(), n = B.hand.length, kb = innerWidth <= 1000 ? 138 : 156, pl = innerWidth - (innerWidth <= 1000 ? 300 : 330), eng = n > 1 ? Math.max(0, (n * kb - pl) / (n - 1)) : 0; let neu = 0;
  return `<div class="kampf"><div class="gez" ${tip('Gezeit', 'Ebbe und Flut wechseln sich ab. Die Punkte zeigen die verbleibenden Runden.')}>${ic('welle')}<b>${flut() ? 'Flut' : 'Ebbe'}</b><span class="pu">${'<i></i>'.repeat(Math.max(0, B.tl))}</span>${bau('siel') && !B.siel ? '<button class="kn b" data-a="siel">Siel öffnen</button>' : ''}</div>
  ${M.tut < TUT.length ? `<div class="hinweis">${TUT[M.tut]}<br><button class="kn" data-a="tut">${M.tut < TUT.length - 1 ? 'Weiter' : 'Verstanden'}</button></div>` : ''}
  <div class="feld"><div class="fi held" data-k="p">
    ${B.klang || G.kl === 'G' || B.beute || G.kl === 'S' ? `<div class="res">${G.kl === 'G' || B.klang ? `<span class="klang" ${tip('Klang', BEGRIFFE.Klang)}>${Array.from({ length: KLANG_MAX }, (_, i) => `<i class="${i < B.klang ? 'an' : ''}"></i>`).join('')}</span>` : ''}${G.kl === 'S' || B.beute ? `<span ${tip('Beute', BEGRIFFE.Beute)}>Beute ${B.beute}</span>` : ''}</div>` : ''}
    <div class="gef">${G.gef.map(g => `<button data-a="gef" data-v="${g}" ${B.cd[g] > 0 ? 'disabled' : ''} ${tip(GEFAEHRTEN[g].n, GEFAEHRTEN[g].x + ` Danach ${GEFAEHRTEN[g].cd} Runden Pause.`)}>${ic(GEFAEHRTEN[g].g)}${GEFAEHRTEN[g].n.split(/[ ,]/)[0]}${B.cd[g] > 0 ? ' ' + B.cd[g] : ''}</button>`).join('')}</div>
    <div class="bild">${held(G.kl)}${B.blk ? `<div class="bz" ${tip('Block', BEGRIFFE.Block)}>${B.blk}</div>` : ''}</div>${hpH(G.hp, G.max, B.blk)}<div class="fn">${KLASSEN[G.kl].n}</div><div class="zu">${zustand(B.p)}</div></div>
   <div class="gegner">${l.map(e => { const g = GEGNER[e.id]; return `<div class="fi ${g.boss || g.e ? 'gr' : ''} ${sel != null ? 'ziel' : ''}" data-k="${e.k}" data-a="ziel" data-v="${e.k}">${absicht(e)}<div class="bild" ${tip(g.n, eigen(e))}>${sprite(g.a, g.c)}${e.blk ? `<div class="bz">${e.blk}</div>` : ''}</div>${hpH(e.hp, e.max, e.blk)}<div class="fn">${esc(g.n)}</div><div class="zu">${zustand(e.st)}</div></div>`; }).join('')}</div></div>
  <div class="unten"><div class="en"><div class="kugel ${B.e ? '' : 'leer'}" ${tip('Energie', 'Zu Beginn jeder Runde hast du wieder 3.')}>${B.e}</div><button class="st" data-a="over" data-v="zieh">Stapel ${B.draw.length}</button></div>
   <div class="hand" style="--eng:${eng.toFixed(1)}px">${B.hand.map((c, i) => { const m = i - (n - 1) / 2, z = !alteHand.has(c.k); return kHtml(c, { live: 1, a: 'karte', v: i, cl: (spielbar(c) ? '' : 'no ') + (sel === i ? 'sel ' : '') + (z ? 'zieh' : ''), st: `--w:${(m * 1.8).toFixed(1)};--b:${(m * m * 1.3).toFixed(1)};${z ? `animation-delay:${neu++ * 45}ms` : ''}` }); }).join('')}</div>
   <div class="re"><button class="st" data-a="over" data-v="ablage">Ablage ${B.disc.length}</button>${B.exh.length ? `<button class="st" data-a="over" data-v="weg">Verklungen ${B.exh.length}</button>` : ''}<button class="kn" data-a="ende" ${busy ? 'disabled' : ''}>Runde beenden</button></div></div></div>`;
}

// ---------- Wegkarte
const ORT = { K: 'Kampf', E: 'Ereignis', U: 'Ungeheuer', H: 'Händler', R: 'Feuerstelle', T: 'Truhe' };
const px = r => 5 + r * 8.7, py = (r, c) => r === 10 ? 50 : 12 + c * 19 + ((r * 7 + c * 13) % 9 - 4);
function karteH() {
  const z = ziele(), r0 = G.pos ? G.pos[0] + 1 : 0, war = (r, c) => G.weg.some(w => w[0] === r && w[1] === c); let li = '', on = '';
  G.karte.forEach((row, r) => Object.entries(row).forEach(([c, nd]) => {
    c = +c; (r === 9 ? ['b'] : nd.n).forEach(x => { const g = war(r, c) && (x === 'b' ? false : war(r + 1, x)); li += `<line x1="${px(r)}" y1="${py(r, c)}" x2="${px(r + 1)}" y2="${x === 'b' ? 50 : py(r + 1, x)}" stroke="${g ? '#ffd98a' : '#8fb0ae'}" stroke-width="${g ? 4 : 2}" ${g ? '' : 'stroke-dasharray="5 6" opacity=".6"'} vector-effect="non-scaling-stroke"/>`; });
    const auf = r === r0 && z.includes(c), bo = boh && r === r0 && !auf;
    on += `<button class="ort ${nd.t} ${war(r, c) ? 'war' : ''} ${auf ? 'auf' : ''} ${bo ? 'boh' : ''}" style="left:${px(r)}%;top:${py(r, c)}%" ${auf || bo ? `data-a="gehe" data-v="${c}"` : 'tabindex="-1"'} aria-label="${ORT[nd.t]}" ${tip(ORT[nd.t], { K: 'Taler, Treibholz und eine Karte.', E: 'Jemand oder etwas begegnet dir.', U: 'Schwerer Kampf. Bringt ein Relikt und 3 Treibholz.', H: 'Karten, Relikte, Tränke, und jemand nimmt dir Karten ab.', R: 'Rasten oder eine Karte verbessern.', T: 'Ein Relikt und Taler.' }[nd.t])}>${ic(nd.t)}</button>`;
  }));
  const bs = GEGNER[bossVon()], w = Math.max(4, Math.min(96, 50 + (G.see - G.kueste) * 11));
  return `<div class="wk"><div class="pfad"><svg class="li" viewBox="0 0 100 100" preserveAspectRatio="none">${li}</svg>${on}<button class="ort boss ${z[0] === 'boss' ? 'auf' : ''}" style="left:${px(10)}%;top:50%" ${z[0] === 'boss' ? 'data-a="gehe" data-v="boss"' : 'tabindex="-1"'} aria-label="Boss" ${tip(bs.n, 'Der Boss dieses Kapitels.')}>${ic('B')}</button></div>
  <div class="neben"><section><h3>Dein Weg</h3><div class="waage" ${tip('Küste und See', 'Deine Entscheidungen neigen die Waage. Am Ende bestimmt sie, wer dir in Rungholt gegenübersteht.')}><i style="left:${w}%"></i></div><div class="zw"><span>Küste ${G.kueste}</span><span>See ${G.see}</span></div><div ${tip('Glockensplitter', 'Drei davon führen zu einem verborgenen Ende.')}>Glockensplitter ${G.splitter} von 3</div></section>
  ${G.gefAlle.length ? `<section><h3>Gefährten</h3><div class="li2">${G.gefAlle.map(g => `<button class="${G.gef.includes(g) ? 'an' : ''}" data-a="gefw" data-v="${g}" ${tip(GEFAEHRTEN[g].n, GEFAEHRTEN[g].s)}><b>${GEFAEHRTEN[g].n}</b><br>${GEFAEHRTEN[g].x}</button>`).join('')}</div></section>` : ''}
  <section><h3>Orte</h3><div class="leg">${Object.keys(ORT).map(k => `<span>${ic(k)} ${ORT[k]}</span>`).join('')}</div></section>
  ${G.bau.length || G.omen ? `<section><h3>Warft</h3><div class="li2"><span ${tip(VORZEICHEN[G.omen].n, VORZEICHEN[G.omen].x)}>Vorzeichen: <b>${VORZEICHEN[G.omen].n}</b></span>${G.bau.length ? `<span>${G.bau.map(b => `<span ${tip(BAUTEN[b].n, BAUTEN[b].x)}>${BAUTEN[b].n}</span>`).join(', ')}</span>` : ''}${G.bohle > 0 ? `<button class="${boh ? 'an' : ''}" data-a="bohle">Bohlenweg legen (${G.bohle} übrig)</button>` : ''}</div></section>` : ''}</div></div>`;
}

// ---------- Übrige Orte
const blatt = (t, x, r = '') => `<div class="mitte"><div class="blatt" style="width:min(760px,100%)"><h2>${esc(t)}</h2><div class="text" style="margin-top:14px">${esc(x)}</div>${r}</div></div>`;
const wahlH = (os, a) => `<div class="wahl">${os.map((o, i) => `<button data-a="${a}" data-v="${i}" ${o.b && !o.b() ? 'disabled' : ''}><b>${esc(o.l)}</b>${o.w ? `<small>${esc(o.w)}</small>` : ''}</button>`).join('')}</div>`;
const weiterH = a => `<div style="margin-top:20px"><button class="kn" data-a="${a}">Weiter</button></div>`;
const SEITEN = {
  karte: karteH, kampf: kampfH,
  ereignis: () => { const e = EREIGNISSE[G.evId]; return G.evText ? blatt(e.t, G.evText, weiterH('zurKarte')) : blatt(e.t, e.x, wahlH(e.o, 'ereignis')); },
  wende: () => { const e = WENDEN[G.kap]; return G.evText ? blatt(e.t, G.evText, weiterH('warft')) : blatt(e.t, e.x, wahlH(e.o, 'wende')); },
  rast: () => blatt('Feuerstelle', 'Trockenes Holz, ein windstiller Platz. Für eine Stunde ist das Watt nur Sand.', wahlH([{ l: 'Rasten', w: hat('steuerrad') ? 'Das Steuerrad lässt dich nicht ruhen' : `Heile ${Math.round(G.max * .3 * (omen('mager') ? .5 : 1))} Leben`, b: () => !hat('steuerrad') }, { l: 'Werkzeug schärfen', w: 'Verbessere 1 Karte', b: () => waehlbar('verb').length > 0 }, { l: 'Weitergehen' }], 'rast')),
  laden: () => `<div class="mitte"><h2>Händler</h2><div class="waren">${G.laden.w.map((x, i) => { const no = G.taler < x.p || (x.a === 't' && G.trank.length >= 3), pr = `<span class="pr ${no ? 'no' : ''}">${ic('muenze')}${x.p}</span>`; return `<div class="ware ${x.weg ? 'weg' : ''}">${x.a === 'k' ? kHtml({ i: x.i, u: x.u }, { a: 'kaufe', v: i }) : dingH(x.a, x.i, `data-a="kaufe" data-v="${i}"`)}${pr}</div>`; }).join('')}</div><div class="reihe">${omen('kahl') ? '' : `<button class="kn b" data-a="ladenweg" ${G.laden.weg || G.taler < wegPreis() ? 'disabled' : ''}>Karte entfernen für ${wegPreis()} Taler</button>`}<button class="kn" data-a="zurKarte">Weiterziehen</button></div></div>`,
  warft: () => `<div class="mitte"><div class="blatt breit"><div class="reihe" style="justify-content:space-between"><h2>Deine Warft</h2><b style="font-size:22px">${ic('holz')} ${G.holz} Treibholz</b></div><p class="text">Hier oben ist es trocken. Was du baust, hilft dir für den Rest dieser Kampagne. Für alles reicht das Holz nicht.</p>
    <div class="bauten">${Object.entries(BAUTEN).map(([k, b]) => `<button data-a="baue" data-v="${k}" class="${bau(k) ? 'steht' : ''}" ${bau(k) || G.holz < b.c ? 'disabled' : ''}><b><span>${b.n}</span><span>${bau(k) ? 'steht' : b.c}</span></b>${b.x}</button>`).join('')}</div><div style="margin-top:20px"><button class="kn" data-a="naechstes">Aufbruch: ${KAPITEL[G.kap + 1].n}</button></div></div></div>`,
  ende: () => { const e = G.ende === 'tod' ? { n: 'Die letzte Laterne', x: 'Das Licht geht aus, und das Watt ist nur noch ein Geräusch. Irgendwo schlägt eine Glocke, sehr geduldig.\n\nAuf der Warft zündet jemand drei neue Laternen an.' } : ENDEN[G.ende], s = G.stat;
    return blatt(e.n, e.x, `<div class="zw" style="flex-wrap:wrap;gap:6px 24px;margin:18px 0;justify-content:flex-start"><span><b>${s.kaempfe}</b> Kämpfe gewonnen</span><span><b>${s.runden}</b> Runden</span><span><b>${s.best}</b> Schaden in der besten Runde</span><span><b>${G.deck.length}</b> Karten im Deck</span></div>
    <p><b>${G.pk} Erinnerungen</b> für die Chronik.</p>${G.frei?.length ? `<p>Neu freigeschaltet: ${G.frei.map(esc).join(', ')}</p>` : ''}${G.ende !== 'tod' && G.sturm < 8 ? `<p>Sturmstufe ${G.sturm + 1} ist für ${KLASSEN[G.kl].n} offen.</p>` : ''}<button class="kn" data-a="fertig">Zurück zur Warft</button>`); }
};

// ---------- Titel, neue Kampagne
const freiK = k => k === 'D' || M.erf.includes(k === 'S' ? 'boss1' : 'boss3');
const TITEL = {
  titel: () => `<div class="titel"><h1>Ebb &amp; Toll<small>The Bells of Rungholt</small></h1><p>Die See ist fort bis zum Horizont. Du hast drei Laternen und ein Deck voll Karten, bis sie wiederkommt.</p><div class="reihe" style="justify-content:flex-start">${G && !G.ende ? `<button class="kn" data-a="weiter">Weiterspielen: ${KLASSEN[G.kl].n}, Kapitel ${G.kap}</button>` : ''}<button class="kn ${G && !G.ende ? 'b' : ''}" data-a="neu">Neue Kampagne</button><button class="kn b" data-a="over" data-v="chronik">Chronik</button><button class="kn b" data-a="over" data-v="menue">Einstellungen</button></div></div>`,
  neu: () => `<div class="mitte"><div class="blatt breit"><h2>Wer geht hinaus?</h2><div class="kl3" style="margin:16px 0 22px">${Object.entries(KLASSEN).map(([k, c]) => `<button data-a="kl" data-v="${k}" class="${N.kl === k ? 'an' : ''}" ${freiK(k) ? '' : 'disabled'}>${held(k)}<h3>${c.n}</h3><span>${freiK(k) ? `${c.x} <b>${c.hp} Leben.</b>` : c.frei + ', um diese Klasse freizuschalten.'}</span></button>`).join('')}</div>
    <h3>Vorzeichen dieser Nacht</h3><div class="vz" style="margin:10px 0 20px">${N.oms.map(o => `<button data-a="om" data-v="${o}" class="${N.om === o ? 'an' : ''}"><b>${VORZEICHEN[o].n}</b>${VORZEICHEN[o].x}</button>`).join('')}</div>
    <div class="stufe"><button class="kn b" data-a="st" data-v="-1" ${N.st ? '' : 'disabled'} aria-label="Sturmstufe senken">−</button><b>Sturmstufe ${N.st}</b><button class="kn b" data-a="st" data-v="1" ${N.st < (M.sturm[N.kl] || 0) ? '' : 'disabled'} aria-label="Sturmstufe erhöhen">+</button><span>${N.st ? STURM.slice(1, N.st + 1).join('. ') + '.' : M.sturm[N.kl] ? 'Ruhige See.' : 'Gewinne mit dieser Klasse, um höhere Stufen zu öffnen.'}</span></div>
    <div class="reihe" style="justify-content:flex-start;margin-top:22px"><button class="kn" data-a="start">Hinausgehen</button><button class="kn b" data-a="titel">Zurück</button></div>${G && !G.ende ? '<p style="margin:12px 0 0">Deine laufende Kampagne wird dabei beendet.</p>' : ''}</div></div>`,
  prolog: () => blatt('Trutz, Blanke Hans', PROLOG, weiterH('weiter'))
};

// ---------- Dialoge
const stapel = (t, cs, sort) => `<div class="mitte"><h2>${t}</h2><div class="deck">${(sort ? cs.slice().sort((a, b) => KARTEN[a.i].n.localeCompare(KARTEN[b.i].n)) : cs).map(c => kHtml(c)).join('') || '<p>Hier liegt nichts.</p>'}</div><button class="kn" data-a="zu">Schließen</button></div>`;
const freiListe = s => [...Object.values(KARTEN), ...Object.values(RELIKTE), ...Object.values(VORZEICHEN)].filter(x => x.lv === s).map(x => x.n);
const OVER = {
  deck: () => stapel('Dein Deck', G.deck, 1), zieh: () => stapel('Zugstapel', B.draw, 1), ablage: () => stapel('Ablage', B.disc), weg: () => stapel('Verklungen', B.exh),
  menue: () => `<div class="mitte"><div class="blatt" style="width:min(620px,100%)"><h2>Einstellungen</h2><div class="reihe" style="justify-content:flex-start;margin:18px 0"><button class="kn b" data-a="ton">${ic(M.ton ? 'an' : 'aus')} Ton ${M.ton ? 'an' : 'aus'}</button><button class="kn b" data-a="tempo">Tempo: ${M.tempo ? 'schnell' : 'normal'}</button><button class="kn b" data-a="tutneu">Einführung wiederholen</button></div>
    <h3>Spielstand</h3><p>Das Spiel speichert nach jedem Zug in diesem Browser. Mit dem Code nimmst du alles auf einen anderen Rechner mit.</p><textarea id="stand" spellcheck="false" aria-label="Spielstand-Code" placeholder="Code hier einfügen"></textarea><div class="reihe" style="justify-content:flex-start;margin:10px 0 24px"><button class="kn b" data-a="code">Code erzeugen</button><button class="kn b" data-a="codeladen">Code laden</button></div>
    <div class="reihe" style="justify-content:flex-start"><button class="kn" data-a="zu">Schließen</button>${seite === 'spiel' ? '<button class="kn b" data-a="titel">Zum Titel</button><button class="kn b" data-a="over" data-v="aufgabe">Kampagne aufgeben</button>' : ''}</div></div></div>`,
  aufgabe: () => `<div class="mitte"><div class="blatt"><h2>Wirklich aufgeben?</h2><p class="text" style="margin-top:12px">Die Kampagne endet hier. Erinnerungen für die Chronik bekommst du trotzdem.</p><div class="reihe"><button class="kn" data-a="aufgeben">Aufgeben</button><button class="kn b" data-a="zu">Weiterspielen</button></div></div></div>`,
  chronik: () => { const lv = level(), a = STUFEN[lv - 1], z = STUFEN[lv]; return `<div class="mitte"><div class="blatt breit"><h2>Chronik</h2><p style="margin-top:12px"><b>Stufe ${lv} von ${STUFEN.length}</b>, ${M.pkt} Erinnerungen. ${z ? `Noch ${z - M.pkt} bis: ${freiListe(lv + 1).join(', ') || 'mehr Auswahl'}.` : 'Alles ist freigeschaltet.'}</p><div class="bal"><i style="width:${z ? (M.pkt - a) / (z - a) * 100 : 100}%"></i></div>
    <h3 style="margin:22px 0 10px">Enden</h3><div class="cod">${Object.entries(ENDEN).map(([k, e]) => M.enden.includes(k) ? `<div><b>${e.n}</b>${esc(e.x.split('\n')[0])}</div>` : '<div class="zu2"><b>Noch nicht erzählt</b></div>').join('')}</div>
    <h3 style="margin:22px 0 10px">Klassen</h3><div class="cod">${Object.entries(KLASSEN).map(([k, c]) => `<div class="${freiK(k) ? '' : 'zu2'}"><b>${c.n}</b>${M.siege[k] || 0} Siege, Sturmstufe ${M.sturm[k] || 0} offen</div>`).join('')}</div>
    <h3 style="margin:22px 0 10px">Erfolge, ${M.erf.length} von ${Object.keys(ERFOLGE).length}</h3><div class="cod">${Object.entries(ERFOLGE).map(([k, e]) => `<div class="${M.erf.includes(k) ? '' : 'zu2'}"><b>${e[0]}${M.erf.includes(k) ? ' ✓' : ''}</b>${e[1]}</div>`).join('')}</div><div style="margin-top:22px"><button class="kn" data-a="zu">Schließen</button></div></div></div>`; }
};
const AUFG = {
  lohn: a => `<div class="mitte"><h2>${a.titel}</h2><div class="reihe" style="font-size:20px;font-weight:700">${a.zeilen.map(z => `<span>${esc(z)}</span>`).join('')}</div>${a.rel?.length ? `<div class="reihe">${a.rel.map(r => r ? dingH('r', r, 'tabindex="-1"') : '<span>80 Taler statt eines Relikts</span>').join('')}</div>` : ''}${a.ks ? `<p style="margin:0">Nimm eine Karte in dein Deck auf.</p><div class="reihe" style="gap:22px">${a.ks.map((c, i) => kHtml(c, { a: 'nimm', v: i })).join('')}</div>` : ''}<button class="kn ${a.ks ? 'b' : ''}" data-a="qweg">${a.ks ? 'Keine Karte nehmen' : 'Weiter'}</button></div>`,
  karte: a => `<div class="mitte"><h2>Wähle eine Karte</h2><div class="reihe" style="gap:22px">${a.ks.map((c, i) => kHtml(c, { a: 'nimm', v: i })).join('')}</div><button class="kn b" data-a="qweg">Keine nehmen</button></div>`,
  relikt: a => `<div class="mitte"><h2>${a.titel || 'Wähle ein Relikt'}</h2><div class="reihe">${a.rs.filter(Boolean).map(r => dingH('r', r, `data-a="nimmr" data-v="${r}"`)).join('')}</div><button class="kn b" data-a="qweg">Keines nehmen</button></div>`,
  verb: a => deckWahl(a, 'Karte verbessern'), weg: a => deckWahl(a, 'Karte entfernen'), dup: a => deckWahl(a, 'Karte verdoppeln')
};
const deckWahl = (a, t) => `<div class="mitte"><h2>${t}${a.n > 1 ? `, noch ${a.n}` : ''}</h2>${a.t === 'verb' ? '<p style="margin:0">Du siehst die Karten so, wie sie danach sind. Fahre darüber, um den jetzigen Stand zu lesen.</p>' : ''}<div class="deck">${waehlbar(a.t).sort((x, y) => KARTEN[x.i].n.localeCompare(KARTEN[y.i].n)).map(c => kHtml(a.t === 'verb' ? { ...c, u: 1 } : c, { a: 'dw', v: c.k, tip: a.t === 'verb' ? tipH([['Jetzt', KARTEN[c.i].uc != null ? 'Kosten ' + KARTEN[c.i].c + '. ' + klar(c) : klar(c)]]) : '' })).join('') || '<p>Keine passende Karte.</p>'}</div>${a.muss ? '' : '<button class="kn b" data-a="qweg">Überspringen</button>'}</div>`;
const klar = c => KARTEN[c.i].x.replace(/\{[db]?(\d)\}/g, (_, i) => KARTEN[c.i].v[i]).replace(/\[E:(.*?)\]/g, 'Ebbe: $1').replace(/\[F:(.*?)\]/g, 'Flut: $1');

// ---------- Zeichnen
function zeige(halteScroll) {
  $('#tip').style.display = 'none';
  const sp = seite === 'spiel' && G, k = sp ? G.kap : 5;
  if (k !== szeneAlt) { $('#szene').innerHTML = szene(k); szeneAlt = k; }
  document.body.className = (sp && B && flut() ? 'flut ' : '') + (sp && G.scr !== 'kampf' ? 'dunkel' : seite === 'neu' || seite === 'prolog' ? 'dunkel' : '');
  const y = halteScroll ? $('#app main')?.scrollTop : 0;
  $('#app').innerHTML = sp ? kopf() + '<main>' + SEITEN[G.scr]() + '</main>' : '<main>' + TITEL[seite]() + '</main>';
  if (y) $('#app main').scrollTop = y;
  const d = $('#dlg'), q = sp && G.q[0], h = over ? OVER[over]() : q && !busy ? AUFG[q.t](q) : sp && G.neuAn && !busy ? blatt('Eine Laterne erlischt', `Du kommst am Anfang des Kapitels wieder zu dir, mit dem Deck von damals und vollem Leben. ${G.lat === 1 ? 'Es ist nur noch ein Licht übrig.' : `Es bleiben ${G.lat} Lichter.`} Der Weg vor dir sieht anders aus.`, weiterH('neuan')) : '';
  const dy = d.scrollTop; d.innerHTML = h; d.classList.toggle('an', !!h); d.scrollTop = halteScroll ? dy : 0;
  if (sp && B) { alteHand = new Set(B.hand.map(c => c.k)); document.querySelectorAll('.fi').forEach(f => { const r = f.getBoundingClientRect(); orte[f.dataset.k] = [r.left + r.width / 2, r.top + r.height * .45]; }); } else alteHand = new Set();
}
function effekte() {
  const l = FX; FX = []; const v = {}; let laut = {};
  l.forEach(([z, t, art], i) => {
    const n = v[z] = (v[z] || 0) + 1;
    setTimeout(() => {
      if (!laut[art + n]) { laut[art + n] = 1; KLANGE[art]?.(); }
      const f = document.querySelector(`.fi[data-k="${z}"]`);
      if (f && (art === 'schaden' || art === 'stoss')) { const c = art === 'stoss' ? 'stoss' : 'hit'; f.classList.remove(c); void f.offsetWidth; f.classList.add(c); }
      if (!t) return;
      const s = document.createElement('span'), [x, y] = z === 'tide' || art === 'glocke' ? [innerWidth / 2, innerHeight * .34] : orte[z] || [innerWidth / 2, innerHeight / 2];
      s.textContent = t; s.className = art; s.style.left = x + ((n % 3) - 1) * 26 + 'px'; s.style.top = y - (n % 4) * 20 + 'px'; $('#fx').append(s); setTimeout(() => s.remove(), 1500);
    }, Math.min(i * 70, 900));
  });
}
async function nachAktion() {
  sel = null; const e = B.ende; if (e) busy = true;
  zeige(); effekte();
  if (!e) return sichere();
  await warte(1100);
  if (e === 'tot') { nachTod(); } else nachSieg();
  busy = false; FX = []; if (G.ende) abschluss(); sichere(); zeige();
}
async function rundeBeenden() {
  if (busy || !B || B.ende) return; busy = true; sel = null;
  rundeEnde(); zeige(); effekte(); await warte(350);
  for (const e of B.en.slice()) { if (B.ende) break; if (e.hp <= 0) continue; gegnerZug(e); zeige(); effekte(); await warte(650); }
  if (!B.ende) { rundeNeu(); }
  busy = false; nachAktion();
}
function abschluss() {
  if (G.gez) return; G.gez = 1; const vor = level(); G.pk = punkte(); M.pkt += G.pk; M.laeufe++;
  G.frei = []; for (let s = vor + 1; s <= level(); s++) G.frei.push(...freiListe(s));
  if (G.ende !== 'tod') {
    M.siege[G.kl] = (M.siege[G.kl] || 0) + 1; M.sturm[G.kl] = Math.max(M.sturm[G.kl] || 0, Math.min(8, G.sturm + 1));
    if (!M.enden.includes(G.ende)) M.enden.push(G.ende); siegErfolge(); if (M.enden.length === 4) erfolg('enden');
  }
}

// ---------- Eingabe
const qFertig = () => { G.q.shift(); };
const AKT = {
  titel: () => { seite = 'titel'; over = null; }, weiter: () => { seite = 'spiel'; over = null; },
  neu: () => { const os = Object.keys(VORZEICHEN).filter(o => (VORZEICHEN[o].lv || 0) <= level()); for (let i = os.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [os[i], os[j]] = [os[j], os[i]]; } N = { kl: 'D', st: 0, oms: os.slice(0, 3), om: os[0] }; seite = 'neu'; },
  kl: v => { N.kl = v; N.st = Math.min(N.st, M.sturm[v] || 0); return 1; }, om: v => { N.om = v; return 1; }, st: v => { N.st += +v; return 1; },
  start: () => { neueKampagne(N.kl, N.st, N.om, level(), Math.floor(Math.random() * 2 ** 31)); seite = 'prolog'; sichere(); },
  over: v => { if (!busy) over = v; }, zu: () => { over = null; },
  ton: () => { M.ton ^= 1; tonAn(); sichere(); }, tempo: () => { M.tempo ^= 1; sichere(); }, tut: () => { M.tut++; sichere(); }, tutneu: () => { M.tut = 0; over = null; sichere(); },
  code: () => { const c = code(); setTimeout(() => { const t = $('#stand'); if (!t) return; t.value = c; t.select(); navigator.clipboard?.writeText(c).then(() => toast('Code kopiert'), () => toast('Code markiert, mit Strg+C kopieren')); }); },
  codeladen: () => { try { ladeCode($('#stand').value); seite = 'titel'; over = null; sichere(); toast('Spielstand geladen'); } catch { toast('Dieser Code lässt sich nicht lesen'); return 'nix'; } },
  aufgeben: () => { B = G.b = null; G.q = []; G.ende = 'tod'; G.scr = 'ende'; over = null; abschluss(); sichere(); },
  fertig: () => { G = null; B = null; seite = 'titel'; sichere(); },
  gehe: v => { const c = v === 'boss' ? v : +v, b = c !== 'boss' && !ziele().includes(c); gehe(c, b); boh = false; if (B) { KLANGE.tide(); FX = []; } sichere(); }, bohle: () => { boh = !boh; },
  gefw: v => { if (G.gef.includes(v)) return; if (G.gef.length >= gefMax()) G.gef.shift(); G.gef.push(v); sichere(); return 1; },
  ereignis: v => { ereignisWahl(+v); sichere(); }, wende: v => { wendeWahl(+v); sichere(); }, warft: () => { zurWarft(); sichere(); },
  zurKarte: () => { G.scr = 'karte'; G.evText = null; sichere(); }, naechstes: () => { kapitel(G.kap + 1); sichere(); }, neuan: () => { delete G.neuAn; sichere(); },
  rast: v => { if (v === '0') { const h = rasten(); toast(h + ' Leben geheilt'); } else { if (v === '1') G.q.push({ t: 'verb', n: 1 }); G.scr = 'karte'; } sichere(); },
  baue: v => { baue(v); KLANGE.block(); sichere(); return 1; }, kaufe: v => { if (kaufe(+v)) KLANGE.gold(); else toast(G.laden.w[v].a === 't' && G.trank.length >= 3 ? 'Kein Platz für noch einen Trank' : 'Dafür reichen deine Taler nicht'); sichere(); return 1; },
  ladenweg: () => { const p = wegPreis(); if (G.taler < p) return; G.taler -= p; G.auf++; G.laden.weg = 1; G.q.push({ t: 'weg', n: 1, muss: 1 }); sichere(); },
  nimm: v => { const c = G.q[0].ks[+v]; karte(c.i, c.u); qFertig(); KLANGE.karte(); sichere(); }, nimmr: v => { relikt(v); qFertig(); sichere(); }, qweg: () => { qFertig(); sichere(); },
  dw: v => { const a = G.q[0]; deckTat(a.t, +v); KLANGE.block(); if (--a.n <= 0) qFertig(); sichere(); return 1; },
  karte: v => { const c = B.hand[+v]; if (busy || !c) return 'nix'; if (!spielbar(c)) { toast(KARTEN[c.i].c < 0 ? 'Diese Karte kannst du nicht spielen' : 'Zu wenig Energie'); return 'nix'; }
    if (KARTEN[c.i].z && lebend().length > 1) { sel = sel === +v ? null : +v; return; } KLANGE.karte(); spiele(+v, null); nachAktion(); return 'nix'; },
  ziel: v => { if (sel == null || busy) return 'nix'; KLANGE.karte(); spiele(sel, +v); nachAktion(); return 'nix'; },
  trank: v => { if (busy || !B) return 'nix'; trinke(+v); nachAktion(); return 'nix'; }, gef: v => { if (busy) return 'nix'; rufe(v); nachAktion(); return 'nix'; }, siel: () => { if (busy) return 'nix'; oeffneSiel(); nachAktion(); return 'nix'; },
  ende: () => { rundeBeenden(); return 'nix'; }
};
const tu = (a, v) => { tonAn(); const r = AKT[a]?.(v); if (r !== 'nix') zeige(r === 1); };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) tu(b.dataset.a, b.dataset.v); else if (sel != null) { sel = null; zeige(); } });
document.addEventListener('contextmenu', e => { if (sel != null) { e.preventDefault(); sel = null; zeige(); } });
document.addEventListener('keydown', e => {
  if (e.target.matches('textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape') { if (sel != null) sel = null; else if (over) over = null; else if (seite === 'spiel' && !busy) over = 'menue'; else return; return zeige(); }
  if (!B || seite !== 'spiel' || over || busy || G.q.length) return;
  if (e.key === 'e' || e.key === 'E') return tu('ende');
  if (/^[0-9]$/.test(e.key)) { const n = e.key === '0' ? 9 : e.key - 1; if (sel != null) { const l = lebend(); if (l[n]) return tu('ziel', l[n].k); } else if (B.hand[n]) tu('karte', n); }
});
function zeigTip(e) {
  const t = e.target.closest?.('[data-tip]'), d = $('#tip'); if (!t || !t.dataset.tip) { d.style.display = 'none'; return; }
  d.innerHTML = t.dataset.tip; d.style.display = 'block'; const r = t.getBoundingClientRect(), w = d.offsetWidth, h = d.offsetHeight;
  let x = r.right + 10; if (x + w > innerWidth - 8) x = r.left - w - 10; if (x < 8) x = Math.min(innerWidth - w - 8, Math.max(8, r.left));
  d.style.left = x + 'px'; d.style.top = Math.max(8, Math.min(innerHeight - h - 8, r.top)) + 'px';
}
document.addEventListener('mouseover', zeigTip); document.addEventListener('focusin', zeigTip);
let gr = 0; addEventListener('resize', () => { clearTimeout(gr); gr = setTimeout(() => { if (!busy) zeige(1); }, 150); });

function los(alt) {
  const m = lies('rungholt-chronik') || alt?.m, g = lies('rungholt-lauf') || alt?.g;
  M = { ...LEER, ...m }; if (g && g.v === 1) { G = g; B = G.b || null; }
  zeige();
}
window.claude?.hot?.snapshot?.(() => ({ m: M, g: G && !G.ende && !busy ? G : null }));
if (window.claude?.hot?.ready) window.claude.hot.ready(los); else los(window.claude?.hot?.data);
}
