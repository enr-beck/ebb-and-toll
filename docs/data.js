'use strict';
/* Rungholt – Spielinhalte. Wirkungen benutzen die Helfer aus engine.js. */

const KLASSEN = {
  D: { n: 'Deichwacht', hp: 80, rel: 'erbspaten', farbe: '#2f6f62', x: 'Zäh und geduldig. Stapelt Block, rammt Pfähle in den Schlick und lässt Gegner daran zerschellen.', start: ['hieb','hieb','hieb','hieb','wehr','wehr','wehr','wehr','spaten','sode'] },
  S: { n: 'Strandräuberin', hp: 76, rel: 'irrlampe', farbe: '#a8452f', frei: 'Besiege den ersten Kapitelboss', x: 'Schnell und gierig. Sammelt Beute, die sie im Kampf ausgibt oder danach zu Geld macht, und zersetzt Gegner mit Salz.', start: ['hieb','hieb','hieb','hieb','wehr','wehr','wehr','wehr','haken','salzwurf'] },
  G: { n: 'Glöcknerin', hp: 76, rel: 'stimmgabel', farbe: '#5d5794', frei: 'Besiege den dritten Kapitelboss', x: 'Baut Klang auf, bis ein Glockenschlag alle Gegner trifft. Lässt Karten nachhallen und verklingen.', start: ['hieb','hieb','hieb','hieb','wehr','wehr','wehr','wehr','anschlag','summen'] }
};

/* k Klasse, t A/F/K (Angriff, Fertigkeit, Kraft), r Seltenheit 0-3, c Kosten, uc Kosten verbessert,
   v Werte, u Werte verbessert, x Text, f Wirkung, z braucht Ziel, ex verklingt, lv Freischaltstufe */
const KARTEN = {
  hieb: { n: 'Hieb', k: 'N', t: 'A', r: 0, c: 1, g: 'klinge', z: 1, v: [6], u: [9], x: '{d0} Schaden.', f: (v, t) => A(t, v[0]) },
  wehr: { n: 'Abwehr', k: 'N', t: 'F', r: 0, c: 1, g: 'schild', v: [5], u: [8], x: '{b0} Block.', f: v => BL(v[0]) },

  // ---------- Deichwacht
  spaten: { n: 'Spatenstich', k: 'D', t: 'A', r: 0, c: 2, g: 'spaten', z: 1, v: [9, 2], u: [12, 3], x: '{d0} Schaden. {1} Leck.', f: (v, t) => { A(t, v[0]); S(t, 'leck', v[1]); } },
  sode: { n: 'Sode setzen', k: 'D', t: 'F', r: 0, c: 1, g: 'deich', v: [6, 4], u: [8, 6], x: '{b0} Block. [E:{b1} weiterer Block.]', f: v => { BL(v[0]); if (ebbe()) BL(v[1]); } },
  sandsack: { n: 'Sandsäcke', k: 'D', t: 'F', r: 1, c: 1, g: 'deich', v: [8], u: [11], x: '{b0} Block. [F:Ziehe 1 Karte.]', f: v => { BL(v[0]); if (flut()) D(1); } },
  pfahlstoss: { n: 'Pfahlstoß', k: 'D', t: 'A', r: 1, c: 1, g: 'pfahl', z: 1, v: [7, 2], u: [9, 3], x: '{d0} Schaden. Erhalte {1} Pfähle.', f: (v, t) => { A(t, v[0]); P('pfahl', v[1]); } },
  schulter: { n: 'Schulterstoß', k: 'D', t: 'A', r: 1, c: 1, g: 'faust', z: 1, v: [5, 5], u: [7, 7], x: '{d0} Schaden. {b1} Block.', f: (v, t) => { BL(v[1]); A(t, v[0]); } },
  klei: { n: 'Kleiwurf', k: 'D', t: 'A', r: 1, c: 1, g: 'stein', z: 1, v: [8, 1], u: [10, 2], x: '{d0} Schaden. {1} Klamm.', f: (v, t) => { A(t, v[0]); S(t, 'klamm', v[1]); } },
  rammbock: { n: 'Rammbock', k: 'D', t: 'A', r: 1, c: 2, g: 'pfahl', z: 1, v: [15, 2], u: [20, 3], x: '{d0} Schaden. [E:{1} Leck.]', f: (v, t) => { A(t, v[0]); if (ebbe()) S(t, 'leck', v[1]); } },
  deichschau: { n: 'Deichschau', k: 'D', t: 'F', r: 1, c: 0, g: 'auge', v: [3], u: [6], x: '{b0} Block. Ziehe 1 Karte.', f: v => { BL(v[0]); D(1); } },
  flutwall: { n: 'Flutwall', k: 'D', t: 'F', r: 1, c: 2, g: 'deich', v: [13, 6], u: [17, 8], x: '{b0} Block. [F:{b1} weiterer Block.]', f: v => { BL(v[0]); if (flut()) BL(v[1]); } },
  breitseite: { n: 'Rundschlag', k: 'D', t: 'A', r: 1, c: 1, g: 'spaten', v: [7], u: [10], x: '{d0} Schaden an allen Gegnern.', f: v => AA(v[0]) },
  deichbruch: { n: 'Deichbruch', k: 'D', t: 'A', r: 2, c: 1, uc: 0, g: 'welle', z: 1, v: [], u: [], x: 'Schaden in Höhe deines Blocks.', f: (v, t) => A(t, B.blk) },
  pfahlwerk: { n: 'Pfahlwerk', k: 'D', t: 'K', r: 2, c: 1, g: 'pfahl', v: [4], u: [6], x: 'Erhalte {0} Pfähle.', f: v => P('pfahl', v[0]) },
  grassode: { n: 'Grasnarbe', k: 'D', t: 'K', r: 2, c: 1, g: 'deich', v: [3], u: [5], x: 'Am Ende jeder Runde: {0} Block.', f: v => P('narbe', v[0]) },
  spatenrecht: { n: 'Spatenrecht', k: 'D', t: 'A', r: 2, c: 2, g: 'spaten', z: 1, v: [17, 20], u: [23, 30], x: '{d0} Schaden. Tötet dies: {1} Taler.', f: (v, t) => { A(t, v[0]); if (t.hp <= 0) TALER(v[1]); } },
  wieken: { n: 'Wer nicht deicht, weicht', k: 'D', t: 'F', r: 2, c: 1, g: 'hand', v: [2, 5], u: [3, 7], x: 'Alle Gegner: {0} Klamm. {b1} Block.', f: v => { SA('klamm', v[0]); BL(v[1]); } },
  warfthoch: { n: 'Warft erhöhen', k: 'D', t: 'F', r: 2, c: 1, uc: 0, ex: 1, g: 'deich', v: [], u: [], x: 'Verdopple deinen Block.', f: () => BLR(B.blk) },
  schlickgraben: { n: 'Schlickgraben', k: 'D', t: 'F', r: 2, c: 1, g: 'welle', z: 1, v: [2, 2], u: [3, 3], x: '{0} Leck. {1} Klamm.', f: (v, t) => { S(t, 'leck', v[0]); S(t, 'klamm', v[1]); } },
  sturmwache: { n: 'Sturmwache', k: 'D', t: 'F', r: 2, c: 1, g: 'laterne', v: [7], u: [10], x: '{b0} Block. Nächste Runde: 1 Energie.', f: v => { BL(v[0]); P('vorrat', 1); } },
  gegendruck: { n: 'Gegendruck', k: 'D', t: 'A', r: 2, c: 1, g: 'pfahl', v: [2], u: [3], x: 'Alle Gegner erleiden {0}-fachen Schaden deiner Pfähle.', f: v => ROHA((B.p.pfahl || 0) * v[0]) },
  ablandig: { n: 'Ablandiger Wind', k: 'D', t: 'F', r: 2, c: 0, ex: 1, g: 'sturm', v: [2, 8], u: [3, 12], x: '[E:{0} Energie.] [F:{b1} Block.]', f: v => { if (ebbe()) E(v[0]); else BL(v[1]); } },
  goldring: { n: 'Der Goldene Ring', k: 'D', t: 'K', r: 3, c: 3, uc: 2, g: 'deich', v: [], u: [], x: 'Dein Block verfällt nicht mehr.', f: () => P('ring', 1) },
  schimmel: { n: 'Schimmelritt', k: 'D', t: 'A', r: 3, c: 2, g: 'sturm', v: [10], u: [14], x: '{d0} Schaden an allen. Erhalte Block in Höhe des Schadens, der durchkommt.', f: v => BLR(AA(v[0])) },
  jahrhundert: { n: 'Jahrhundertdeich', k: 'D', t: 'F', r: 3, c: 2, ex: 1, g: 'deich', v: [28], u: [38], x: '{b0} Block.', f: v => BL(v[0]) },
  opfer: { n: 'Deichopfer', k: 'D', t: 'F', r: 3, c: 0, ex: 1, g: 'hand', v: [2, 2], u: [3, 3], x: 'Verliere 5 Leben. {0} Energie. Ziehe {1} Karten.', f: v => { WUND(5); E(v[0]); D(v[1]); } },
  festland: { n: 'Festes Land', k: 'D', t: 'K', r: 3, c: 2, lv: 2, g: 'stein', v: [4], u: [6], x: 'Gibt dir eine Karte Block: {0} Schaden an einem zufälligen Gegner.', f: v => P('festland', v[0]) },
  eichenpfahl: { n: 'Eichenpfähle', k: 'D', t: 'A', r: 3, c: 2, lv: 5, g: 'pfahl', z: 1, v: [5, 4], u: [6, 5], x: '{1}-mal {d0} Schaden. Jeder Treffer: 1 Pfahl.', f: (v, t) => { for (let i = 0; i < v[1]; i++) { A(t, v[0]); P('pfahl', 1); } } },
  nachtwache: { n: 'Nachtwache', k: 'D', t: 'F', r: 2, c: 1, lv: 8, g: 'laterne', v: [4], u: [6], x: '{b0} Block je lebendem Gegner, danach {b0} Block.', f: v => { const n = lebend().length; for (let i = 0; i <= n; i++) BL(v[0]); } },

  // ---------- Strandräuberin
  haken: { n: 'Enterhaken', k: 'S', t: 'A', r: 0, c: 0, g: 'haken', z: 1, v: [4, 1], u: [6, 2], x: '{d0} Schaden. {1} Beute.', f: (v, t) => { A(t, v[0]); BT(v[1]); } },
  salzwurf: { n: 'Salzwurf', k: 'S', t: 'F', r: 0, c: 1, g: 'salz', z: 1, v: [6], u: [8], x: '{0} Salz.', f: (v, t) => S(t, 'salz', v[0]) },
  messer: { n: 'Kurzmesser', k: 'S', t: 'A', r: 1, c: 0, g: 'klinge', z: 1, v: [4, 3], u: [6, 4], x: '{d0} Schaden. [E:{d1} weiterer Schaden.]', f: (v, t) => { A(t, v[0]); if (ebbe()) A(t, v[1]); } },
  doppel: { n: 'Doppelschnitt', k: 'S', t: 'A', r: 1, c: 1, g: 'klinge', z: 1, v: [5], u: [7], x: '2-mal {d0} Schaden.', f: (v, t) => A(t, v[0], 2) },
  pluendern: { n: 'Plündern', k: 'S', t: 'A', r: 1, c: 1, g: 'muenze', z: 1, v: [8, 2], u: [11, 3], x: '{d0} Schaden. {1} Beute.', f: (v, t) => { A(t, v[0]); BT(v[1]); } },
  lake: { n: 'Lake', k: 'S', t: 'F', r: 1, c: 1, g: 'salz', v: [4], u: [6], x: 'Alle Gegner: {0} Salz.', f: v => SA('salz', v[0]) },
  ducken: { n: 'Wegducken', k: 'S', t: 'F', r: 1, c: 1, g: 'schild', v: [7], u: [10], x: '{b0} Block. Ziehe 1 Karte.', f: v => { BL(v[0]); D(1); } },
  irrlicht: { n: 'Falsches Feuer', k: 'S', t: 'F', r: 1, c: 1, g: 'laterne', z: 1, v: [2, 6], u: [3, 9], x: '{0} Klamm. {b1} Block.', f: (v, t) => { S(t, 'klamm', v[0]); BL(v[1]); } },
  wunde: { n: 'Salz in die Wunde', k: 'S', t: 'A', r: 1, c: 1, g: 'salz', z: 1, v: [6], u: [8], x: '{d0} Schaden. Hat das Ziel Salz: noch einmal.', f: (v, t) => A(t, v[0], t.st.salz ? 2 : 1) },
  seesack: { n: 'Seesack', k: 'S', t: 'F', r: 1, c: 1, g: 'sack', v: [3], u: [4], x: 'Ziehe {0} Karten. Wirf 1 zufällige Karte ab.', f: v => { D(v[0]); WEG(1); } },
  hehler: { n: 'Hehler', k: 'S', t: 'F', r: 1, c: 0, g: 'muenze', v: [2, 1], u: [2, 2], x: 'Gib 3 Beute aus: {0} Energie, ziehe {1}. Sonst: 2 Beute.', f: v => { if (ZAHL(3)) { E(v[0]); D(v[1]); } else BT(2); } },
  strandgut: { n: 'Strandgut', k: 'S', t: 'K', r: 2, c: 1, g: 'sack', v: [2], u: [3], x: 'Zu Beginn jeder Runde: {0} Beute.', f: v => P('strandgut', v[0]) },
  schmuggel: { n: 'Schmuggelpfad', k: 'S', t: 'F', r: 2, c: 1, g: 'sack', v: [4, 4], u: [6, 5], x: '{b0} Block. Gib alle Beute aus: je {1} Block.', f: v => { BL(v[0]); BLR(ALLES() * v[1]); } },
  auszahlen: { n: 'Zahltag', k: 'S', t: 'A', r: 2, c: 1, g: 'muenze', z: 1, v: [6, 5], u: [8, 7], x: '{d0} Schaden. Gib alle Beute aus: je {1} Schaden.', f: (v, t) => { const n = ALLES(); A(t, v[0]); ROH(t, n * v[1]); } },
  poekeln: { n: 'Pökeln', k: 'S', t: 'F', r: 2, c: 1, ex: 1, g: 'salz', z: 1, v: [2], u: [3], x: 'Salz auf dem Ziel mal {0}.', f: (v, t) => S(t, 'salz', (t.st.salz || 0) * (v[0] - 1)) },
  brandung: { n: 'Ätzende Brandung', k: 'S', t: 'K', r: 2, c: 1, g: 'welle', v: [2], u: [3], x: 'Zu Beginn jeder Runde erhalten alle Gegner {0} Salz, [F:das Doppelte.]', f: v => P('brandung', v[0]) },
  nebelbank: { n: 'Nebelbank', k: 'S', t: 'F', r: 2, c: 1, g: 'sturm', v: [8, 1], u: [11, 2], x: '{b0} Block. [F:Alle Gegner: {1} Klamm.]', f: v => { BL(v[0]); if (flut()) SA('klamm', v[1]); } },
  hinterhalt: { n: 'Hinterhalt', k: 'S', t: 'A', r: 2, c: 2, g: 'klinge', z: 1, v: [13], u: [18], x: '{d0} Schaden. [E:2 Energie.]', f: (v, t) => { A(t, v[0]); if (ebbe()) E(2); } },
  finger: { n: 'Flinke Finger', k: 'S', t: 'K', r: 2, c: 1, uc: 0, g: 'hand', v: [], u: [], x: 'Nach je 3 Karten in einer Runde: ziehe 1.', f: () => P('finger', 1) },
  kielholen: { n: 'Kielholen', k: 'S', t: 'A', r: 2, c: 2, g: 'haken', z: 1, v: [6], u: [8], x: '3-mal {d0} Schaden.', f: (v, t) => A(t, v[0], 3) },
  bestechung: { n: 'Bestechung', k: 'S', t: 'F', r: 2, c: 0, g: 'muenze', z: 1, v: [2], u: [3], x: 'Gib 3 Beute aus: {0} Leck und {0} Klamm. Sonst: 1 Leck.', f: (v, t) => { if (ZAHL(3)) { S(t, 'leck', v[0]); S(t, 'klamm', v[0]); } else S(t, 'leck', 1); } },
  strandrecht: { n: 'Strandrecht', k: 'S', t: 'K', r: 3, c: 2, g: 'muenze', v: [3], u: [2], x: 'Je {0} Beute in deinem Besitz: Angriffe verursachen 1 mehr Schaden.', f: v => { B.p.recht = Math.min(B.p.recht || 9, v[0]); } },
  salzwueste: { n: 'Salzwüste', k: 'S', t: 'A', r: 3, c: 2, g: 'salz', v: [1], u: [2], x: 'Salz aller Gegner wirkt {0}-mal sofort, ohne abzunehmen.', f: v => { for (let i = 0; i < v[0]; i++) lebend().forEach(e => ROH(e, e.st.salz || 0, 1)); } },
  raubzug: { n: 'Letzter Raubzug', k: 'S', t: 'A', r: 3, c: 1, g: 'klinge', z: 1, v: [4], u: [5], x: '{d0} Schaden für jede Karte, die du diese Runde gespielt hast (diese zählt mit).', f: (v, t) => A(t, v[0], B.n) },
  kapern: { n: 'Kapergriff', k: 'S', t: 'A', r: 3, c: 3, ex: 1, g: 'haken', z: 1, v: [26, 40], u: [35, 60], x: '{d0} Schaden. Tötet dies: {1} Taler.', f: (v, t) => { A(t, v[0]); if (t.hp <= 0) TALER(v[1]); } },
  schwarzsegel: { n: 'Schwarze Segel', k: 'S', t: 'K', r: 3, c: 3, uc: 2, lv: 2, g: 'boot', v: [], u: [], x: 'Zu Beginn jeder Runde: 1 Energie.', f: () => P('segel', 1) },
  goldrausch: { n: 'Goldrausch', k: 'S', t: 'F', r: 3, c: 0, ex: 1, lv: 5, g: 'muenze', v: [2], u: [5], x: '{0} Beute. Verdopple dann deine Beute.', f: v => { BT(v[0]); BT(B.beute); } },
  kristall: { n: 'Salzkristall', k: 'S', t: 'A', r: 2, c: 1, lv: 8, g: 'salz', z: 1, v: [5, 4], u: [7, 5], x: '{d0} Schaden. {1} Salz. [F:Ziehe 1 Karte.]', f: (v, t) => { A(t, v[0]); S(t, 'salz', v[1]); if (flut()) D(1); } },

  // ---------- Glöcknerin
  anschlag: { n: 'Anschlag', k: 'G', t: 'A', r: 0, c: 1, g: 'glocke', z: 1, v: [7, 2], u: [10, 3], x: '{d0} Schaden. {1} Klang.', f: (v, t) => { A(t, v[0]); KL(v[1]); } },
  summen: { n: 'Summen', k: 'G', t: 'F', r: 0, c: 0, g: 'ton', v: [2], u: [3], x: '{0} Klang.', f: v => KL(v[0]) },
  kloeppel: { n: 'Klöppelschlag', k: 'G', t: 'A', r: 1, c: 1, g: 'glocke', z: 1, v: [8, 1], u: [11, 2], x: '{d0} Schaden. {1} Klang.', f: (v, t) => { A(t, v[0]); KL(v[1]); } },
  laeuten: { n: 'Läuten', k: 'G', t: 'F', r: 1, c: 1, g: 'glocke', v: [3], u: [4], x: '{0} Klang. Ziehe 1 Karte.', f: v => { KL(v[0]); D(1); } },
  bronzeschild: { n: 'Bronzeschild', k: 'G', t: 'F', r: 1, c: 1, g: 'schild', v: [8, 1], u: [11, 2], x: '{b0} Block. {1} Klang.', f: v => { BL(v[0]); KL(v[1]); } },
  dissonanz: { n: 'Dissonanz', k: 'G', t: 'A', r: 1, c: 1, g: 'ton', v: [5, 1], u: [7, 2], x: 'Alle Gegner: {d0} Schaden und {1} Klamm.', f: v => { AA(v[0]); SA('klamm', v[1]); } },
  tonleiter: { n: 'Tonleiter', k: 'G', t: 'A', r: 1, c: 1, g: 'ton', z: 1, v: [3], u: [4], x: '3-mal {d0} Schaden.', f: (v, t) => A(t, v[0], 3) },
  stille: { n: 'Stille vor dem Sturm', k: 'G', t: 'F', r: 1, c: 1, g: 'auge', v: [8, 2], u: [11, 3], x: '{b0} Block. [E:{1} Klang.]', f: v => { BL(v[0]); if (ebbe()) KL(v[1]); } },
  flutecho: { n: 'Echo der Flut', k: 'G', t: 'A', r: 1, c: 1, g: 'welle', z: 1, v: [7], u: [9], x: '{d0} Schaden. [F:Noch einmal.]', f: (v, t) => A(t, v[0], flut() ? 2 : 1) },
  vesper: { n: 'Vesper', k: 'G', t: 'F', r: 1, c: 0, ex: 1, g: 'laterne', v: [5, 2], u: [8, 3], x: '{b0} Block. Heile {1}.', f: v => { BL(v[0]); HEIL(v[1]); } },
  totengelaeut: { n: 'Totengeläut', k: 'G', t: 'A', r: 1, c: 2, g: 'glocke', z: 1, v: [15], u: [20], x: '{d0} Schaden. Tötet dies: 6 Klang.', f: (v, t) => { A(t, v[0]); if (t.hp <= 0) KL(6); } },
  nachhall: { n: 'Nachhall', k: 'G', t: 'F', r: 2, c: 1, uc: 0, g: 'ton', v: [], u: [], x: 'Deine nächste Karte wird zweimal gespielt.', f: () => P('hall', 1) },
  sturmgelaeut: { n: 'Sturmgeläut', k: 'G', t: 'A', r: 2, c: 2, g: 'sturm', v: [8, 4], u: [11, 5], x: '{d0} Schaden an allen. {1} Klang.', f: v => { AA(v[0]); KL(v[1]); } },
  resonanz: { n: 'Resonanz', k: 'G', t: 'K', r: 2, c: 1, g: 'glocke', v: [5], u: [8], x: 'Glockenschläge verursachen {0} mehr Schaden.', f: v => P('resonanz', v[0]) },
  stundenglocke: { n: 'Stundenglocke', k: 'G', t: 'K', r: 2, c: 1, g: 'glocke', v: [2], u: [3], x: 'Zu Beginn jeder Runde: {0} Klang.', f: v => P('stunde', v[0]) },
  kanon: { n: 'Kanon', k: 'G', t: 'F', r: 2, c: 1, g: 'ton', v: [2, 1], u: [3, 2], x: 'Ziehe {0} Karten. {1} Klang.', f: v => { D(v[0]); KL(v[1]); } },
  bronzehaut: { n: 'Bronzehaut', k: 'G', t: 'K', r: 2, c: 1, g: 'schild', v: [6], u: [9], x: 'Jeder Glockenschlag: {0} Block.', f: v => P('bronze', v[0]) },
  bannspruch: { n: 'Bannspruch', k: 'G', t: 'F', r: 2, c: 1, ex: 1, g: 'auge', v: [1, 8], u: [2, 11], x: '{0} Bann. {b1} Block.', f: v => { P('bann', v[0]); BL(v[1]); } },
  verstummen: { n: 'Verstummen', k: 'G', t: 'F', r: 2, c: 1, g: 'hand', v: [5, 4], u: [7, 5], x: '{b0} Block. Verbrauche allen Klang: je {1} Block.', f: v => { BL(v[0]); BLR(B.klang * v[1]); B.klang = 0; } },
  glockenguss: { n: 'Glockenguss', k: 'G', t: 'F', r: 2, c: 1, uc: 0, ex: 1, g: 'feuer', v: [], u: [], x: 'Verbessere alle Handkarten für diesen Kampf.', f: () => B.hand.forEach(c => { if (!KARTEN[c.i].x0) c.u = 1; }) },
  geisterchor: { n: 'Geisterchor', k: 'G', t: 'F', r: 2, c: 1, g: 'geist', v: [2], u: [3], x: 'Nimm {0} Töne auf die Hand.', f: v => NEU('ton', 'hand', v[0]) },
  gezeitenlied: { n: 'Gezeitenlied', k: 'G', t: 'F', r: 2, c: 1, g: 'welle', v: [4], u: [6], x: 'Die Gezeit kippt. {0} Klang.', f: v => { KIPP(); KL(v[0]); } },
  grosseglocke: { n: 'Hora', k: 'G', t: 'A', r: 3, c: 3, g: 'glocke', v: [2], u: [3], x: 'Löse {0} Glockenschläge aus.', f: v => { for (let i = 0; i < v[0]; i++) SCHLAG(); } },
  requiem: { n: 'Requiem', k: 'G', t: 'A', r: 3, c: 2, g: 'geist', v: [4, 4], u: [6, 5], x: 'Alle Gegner: {d0} Schaden und {1} für jede verklungene Karte.', f: v => { AA(v[0]); ROHA(B.exh.length * v[1]); } },
  ewigerton: { n: 'Ewiger Ton', k: 'G', t: 'K', r: 3, c: 3, uc: 2, lv: 2, g: 'ton', v: [], u: [], x: 'Die erste Karte jeder Runde wird zweimal gespielt.', f: () => P('ewig', 1) },
  zwoelf: { n: 'Zwölf Schläge', k: 'G', t: 'A', r: 3, c: 2, lv: 5, g: 'glocke', v: [3, 8], u: [3, 12], x: '{1}-mal {d0} Schaden an zufälligen Gegnern.', f: v => { for (let i = 0; i < v[1]; i++) { const l = lebend(); if (l.length) A(pick(l), v[0]); } } },
  memento: { n: 'Memento', k: 'G', t: 'K', r: 3, c: 1, lv: 8, g: 'geist', v: [2], u: [3], x: 'Immer wenn eine Karte verklingt: {0} Klang.', f: v => P('memento', v[0]) },
  ton: { n: 'Ton', k: 'X', t: 'F', r: 0, c: 0, ex: 1, g: 'ton', v: [2], u: [3], x: '{0} Klang.', f: v => KL(v[0]) },

  // ---------- Für alle
  laternenlicht: { n: 'Laternenlicht', k: 'N', t: 'F', r: 2, c: 0, ex: 1, g: 'laterne', v: [2], u: [3], x: 'Ziehe {0} Karten.', f: v => D(v[0]) },
  wende: { n: 'Gezeitenwende', k: 'N', t: 'F', r: 2, c: 0, g: 'welle', v: [1], u: [2], x: 'Die Gezeit kippt. Ziehe {0}.', ex: 1, f: v => { KIPP(); D(v[0]); } },
  garn: { n: 'Seemannsgarn', k: 'N', t: 'F', r: 2, c: 1, uc: 0, ex: 1, g: 'ton', v: [], u: [], x: 'Nimm eine zufällige Karte deiner Klasse auf die Hand. Sie kostet 0.', f: () => { const c = NEU(pick(pool(G.kl).filter(i => i !== 'garn')), 'hand', 1); if (c) c.z = 1; } },
  anker: { n: 'Vor Anker', k: 'N', t: 'F', r: 1, c: 2, g: 'anker', v: [12], u: [16], x: '{b0} Block. Nächste Runde: ziehe 1 Karte mehr.', f: v => { BL(v[0]); P('mehrzug', 1); } },
  steinwurf: { n: 'Steinwurf', k: 'N', t: 'A', r: 1, c: 0, g: 'stein', z: 1, v: [5], u: [8], x: '{d0} Schaden.', f: (v, t) => A(t, v[0]) },
  koem: { n: 'Köm', k: 'N', t: 'F', r: 2, c: 1, ex: 1, g: 'flasche', v: [5], u: [8], x: 'Heile {0}.', f: v => HEIL(v[0]) },
  boe: { n: 'Sturmbö', k: 'N', t: 'A', r: 1, c: 1, g: 'sturm', v: [5], u: [7], x: '{d0} Schaden an allen. [F:Noch einmal.]', f: v => { AA(v[0]); if (flut()) AA(v[0]); } },
  kompass: { n: 'Kompass', k: 'N', t: 'K', r: 2, c: 1, g: 'auge', v: [1], u: [2], x: 'Wechselt die Gezeit: ziehe {0}.', f: v => P('kompass', v[0]) },
  wattlauf: { n: 'Wattläufer', k: 'N', t: 'K', r: 2, c: 1, g: 'fuss', v: [3], u: [4], x: '[E:Angriffe verursachen {0} mehr Schaden.]', f: v => P('watt', v[0]) },
  schwimmer: { n: 'Seebein', k: 'N', t: 'K', r: 2, c: 1, g: 'boot', v: [3], u: [4], x: '[F:Karten geben {0} mehr Block.]', f: v => P('seebein', v[0]) },
  springtide: { n: 'Springtide', k: 'N', t: 'A', r: 3, c: 2, lv: 3, g: 'welle', v: [14], u: [19], x: '{d0} Schaden an allen. Es wird Flut und bleibt 3 Runden.', f: v => { AA(v[0]); if (ebbe()) KIPP(); B.tl = 3; } },
  seewut: { n: 'Wut der See', k: 'N', t: 'K', r: 3, c: 2, lv: 6, g: 'sturm', v: [2], u: [3], x: '{0} Kraft.', f: v => P('kraft', v[0]) },
  ruhe: { n: 'Auge des Sturms', k: 'N', t: 'F', r: 3, c: 1, lv: 9, ex: 1, g: 'auge', v: [10, 1], u: [14, 2], x: '{b0} Block. {1} Kraft und {1} Standfest.', f: v => { BL(v[0]); P('kraft', v[1]); P('stand', v[1]); } },
  treibnetz: { n: 'Treibnetz', k: 'N', t: 'F', r: 1, c: 1, g: 'sack', v: [6], u: [9], x: '{b0} Block. Nimm eine zufällige Karte aus der Ablage auf die Hand.', f: v => { BL(v[0]); HOL(1); } },
  bugwelle: { n: 'Bugwelle', k: 'N', t: 'A', r: 1, c: 1, g: 'boot', z: 1, v: [8, 5], u: [11, 7], x: '{d0} Schaden. [F:{b1} Block.]', f: (v, t) => { A(t, v[0]); if (flut()) BL(v[1]); } },
  sandbank: { n: 'Sandbank', k: 'N', t: 'F', r: 1, c: 1, g: 'deich', v: [5], u: [8], x: '{b0} Block. [E:1 Energie.]', f: v => { BL(v[0]); if (ebbe()) E(1); } },
  ballast: { n: 'Ballast abwerfen', k: 'N', t: 'F', r: 1, c: 0, g: 'anker', v: [4, 1], u: [6, 2], x: '{b0} Block. Alle Lasten auf deiner Hand verklingen: ziehe je {1}.', f: v => { BL(v[0]); const l = B.hand.filter(c => KARTEN[c.i].t === 'L'); B.hand = B.hand.filter(c => !l.includes(c)); l.forEach(AUS); D(l.length * v[1]); } },
  gesichter: { n: 'Zwei Gesichter', k: 'N', t: 'A', r: 2, c: 1, g: 'auge', z: 1, v: [12, 12], u: [16, 16], x: '[E:{d0} Schaden.] [F:{b1} Block.]', f: (v, t) => { if (ebbe()) A(t, v[0]); else BL(v[1]); } },
  keule: { n: 'Treibholzkeule', k: 'N', t: 'A', r: 2, c: 2, g: 'holz', z: 1, v: [12], u: [17], x: '{d0} Schaden, je Treibholz in deinem Besitz 1 mehr (höchstens 10).', f: (v, t) => A(t, v[0] + Math.min(10, G.holz)) },
  ueberbord: { n: 'Über Bord', k: 'N', t: 'F', r: 2, c: 1, g: 'hand', v: [3], u: [4], x: 'Eine zufällige Karte auf deiner Hand verklingt. Ziehe {0} Karten.', f: v => { if (B.hand.length) AUS(B.hand.splice(ri(0, B.hand.length - 1), 1)[0]); D(v[0]); } },
  strandfeuer: { n: 'Strandfeuer', k: 'N', t: 'K', r: 2, c: 1, g: 'feuer', v: [3], u: [5], x: 'Immer wenn eine Karte verklingt: {0} Block.', f: v => P('feuer', v[0]) },
  haende: { n: 'Alle Mann an Deck', k: 'N', t: 'A', r: 2, c: 1, g: 'faust', z: 1, v: [3], u: [4], x: '{d0} Schaden für jede andere Karte auf deiner Hand.', f: (v, t) => A(t, v[0], B.hand.length) },
  rudelruf: { n: 'Ruf übers Watt', k: 'N', t: 'F', r: 2, c: 1, uc: 0, ex: 1, lv: 4, g: 'ton', v: [1], u: [1], x: 'Deine Gefährten sind sofort wieder bereit. Ziehe {0} Karte.', f: v => { for (const g in B.cd) B.cd[g] = 0; D(v[0]); } },
  letztelaterne: { n: 'Letztes Licht', k: 'N', t: 'F', r: 3, c: 1, ex: 1, g: 'laterne', v: [10, 10], u: [14, 14], x: '{b0} Block. Hast du höchstens halbes Leben: {b1} weiterer Block.', f: v => { BL(v[0]); if (G.hp <= G.max / 2) BL(v[1]); } },
  mondkraft: { n: 'Mondkraft', k: 'N', t: 'K', r: 3, c: 2, uc: 1, lv: 10, g: 'welle', v: [1], u: [1], x: 'Wechselt die Gezeit: {0} Kraft.', f: v => P('mond', v[0]) },

  // ---------- Lasten (nicht spielbar oder lästig)
  schlick: { n: 'Schlick', k: 'X', t: 'L', r: 0, c: -1, x0: 1, g: 'welle', v: [], u: [], x: 'Nicht spielbar. Nur für diesen Kampf.', f: () => {} },
  stiefel: { n: 'Nasse Stiefel', k: 'X', t: 'L', r: 0, c: 1, x0: 1, ex: 1, g: 'fuss', v: [], u: [], x: 'Keine Wirkung. Nur für diesen Kampf.', f: () => {} },
  reue: { n: 'Reue', k: 'X', t: 'L', r: 0, c: -1, x0: 1, fluch: 1, g: 'geist', v: [], u: [], x: 'Nicht spielbar. Am Rundenende auf der Hand: verliere 2 Leben.', f: () => {} },
  schuld: { n: 'Alte Schuld', k: 'X', t: 'L', r: 0, c: -1, x0: 1, fluch: 1, g: 'muenze', v: [], u: [], x: 'Nicht spielbar.', f: () => {} },
  heimweh: { n: 'Heimweh', k: 'X', t: 'L', r: 0, c: 1, x0: 1, ex: 1, fluch: 1, g: 'laterne', v: [], u: [], x: 'Keine Wirkung.', f: () => {} }
};

const STATUS = {
  kraft: ['Kraft', 'Angriffe verursachen je Punkt 1 mehr Schaden.'],
  stand: ['Standfest', 'Karten geben je Punkt 1 mehr Block.'],
  leck: ['Leck', 'Erleidet 50 % mehr Schaden durch Angriffe. Sinkt jede Runde um 1.'],
  klamm: ['Klamm', 'Verursacht 25 % weniger Schaden. Sinkt jede Runde um 1.'],
  sproed: ['Spröde', 'Karten geben 25 % weniger Block. Sinkt jede Runde um 1.'],
  salz: ['Salz', 'Verliert zu Rundenbeginn so viel Leben, ignoriert Block. Sinkt danach um 1.'],
  pfahl: ['Pfähle', 'Wer angreift, erleidet je Treffer so viel Schaden.'],
  bann: ['Bann', 'Hebt den nächsten schädlichen Zustand auf.'],
  regen: ['Heilung', 'Heilt zu Rundenbeginn so viel. Sinkt danach um 1.'],
  narbe: ['Grasnarbe', 'Block am Ende jeder Runde.'],
  ring: ['Goldener Ring', 'Block verfällt nicht.'],
  vorrat: ['Vorrat', 'Zusätzliche Energie in der nächsten Runde.'],
  mehrzug: ['Voraussicht', 'Zieht in der nächsten Runde mehr Karten.'],
  festland: ['Festes Land', 'Block aus Karten verletzt einen zufälligen Gegner.'],
  strandgut: ['Strandgut', 'Beute zu Beginn jeder Runde.'],
  brandung: ['Ätzende Brandung', 'Alle Gegner erhalten jede Runde Salz, bei Flut doppelt.'],
  finger: ['Flinke Finger', 'Nach je 3 Karten in einer Runde: ziehe 1.'],
  recht: ['Strandrecht', 'Je so viel Beute: 1 mehr Angriffsschaden.'],
  segel: ['Schwarze Segel', 'Zusätzliche Energie in jeder Runde.'],
  hall: ['Nachhall', 'Die nächste Karte wird zweimal gespielt.'],
  resonanz: ['Resonanz', 'Glockenschläge verursachen mehr Schaden.'],
  stunde: ['Stundenglocke', 'Klang zu Beginn jeder Runde.'],
  bronze: ['Bronzehaut', 'Block bei jedem Glockenschlag.'],
  ewig: ['Ewiger Ton', 'Die erste Karte jeder Runde wird zweimal gespielt.'],
  memento: ['Memento', 'Klang, wenn eine Karte verklingt.'],
  feuer: ['Strandfeuer', 'Block, wenn eine Karte verklingt.'],
  mond: ['Mondkraft', 'Kraft, wenn die Gezeit wechselt.'],
  kompass: ['Kompass', 'Zieht Karten, wenn die Gezeit wechselt.'],
  watt: ['Wattläufer', 'Mehr Angriffsschaden bei Ebbe.'],
  seebein: ['Seebein', 'Mehr Block bei Flut.'],
  wut: ['Zorn', 'Erhält jede Runde so viel Kraft.']
};
const BEGRIFFE = {
  Block: 'Fängt Schaden ab. Verfällt zu Beginn deiner nächsten Runde.',
  Beute: 'Vorrat der Strandräuberin. Übrige Beute bringt nach dem Kampf je 2 Taler.',
  Klang: 'Bei 6 Klang ertönt ein Glockenschlag: 14 Schaden an allen Gegnern.',
  Verklingt: 'Die Karte ist nach dem Spielen für diesen Kampf weg.',
  Ebbe: 'Wirkt nur, wenn gerade Ebbe ist.', Flut: 'Wirkt nur, wenn gerade Flut ist.'
};

/* Relikte. Haken: bs Kampfbeginn, ts Rundenbeginn, te Rundenende, cd Karte gespielt, td Gezeitenwechsel,
   bu Glockenschlag, kl Gegner besiegt, win Sieg, hurt Leben verloren, get beim Erhalten */
const RELIKTE = {
  erbspaten: { n: 'Erbspaten', r: 0, g: 'spaten', x: 'Beginne jeden Kampf mit 8 Block und 1 Pfahl.', bs: () => { BLR(8); P('pfahl', 1); } },
  irrlampe: { n: 'Irrlampe', r: 0, g: 'laterne', x: 'Beginne jeden Kampf mit 2 Beute und 1 zusätzlichen Karte. Alle Gegner erhalten 1 Klamm.', bs: () => { BT(2); P('mehrzug', 1); SA('klamm', 1); } },
  stimmgabel: { n: 'Stimmgabel', r: 0, g: 'ton', x: 'Beginne jeden Kampf mit 3 Klang und 5 Block.', bs: () => { KL(3); BLR(5); } },
  bernstein: { n: 'Bernstein', r: 1, g: 'stein', x: 'Nach jedem Kampf: heile 4.', win: () => heil(4) },
  hufeisen: { n: 'Hufeisen', r: 1, g: 'haken', x: 'Beginne jeden Kampf mit 1 Kraft.', bs: () => P('kraft', 1) },
  walbein: { n: 'Walbein', r: 1, g: 'haken', x: 'Beginne jeden Kampf mit 1 Standfest.', bs: () => P('stand', 1) },
  muschelhorn: { n: 'Muschelhorn', r: 1, g: 'ton', x: 'Kampfbeginn: Alle Gegner erhalten 1 Leck.', bs: () => SA('leck', 1) },
  teer: { n: 'Teertopf', r: 1, g: 'flasche', x: 'Jede dritte Runde: 8 Block.', ts: () => { if (B.turn % 3 === 0) BLR(8); } },
  seekiste: { n: 'Seekiste', r: 1, g: 'sack', x: 'Sofort 120 Taler.', get: () => { G.taler += 120; } },
  brotlaib: { n: 'Schiffszwieback', r: 1, g: 'stein', x: 'Sofort 10 maximales Leben.', get: () => maxhp(10) },
  gezeitenuhr: { n: 'Gezeitenuhr', r: 1, g: 'auge', x: 'Wechselt die Gezeit: 4 Block.', td: () => BLR(4) },
  moewenfeder: { n: 'Möwenfeder', r: 1, g: 'vogel', x: 'In der ersten Runde: ziehe 2 Karten mehr.', bs: () => P('mehrzug', 2) },
  rostnagel: { n: 'Rostiger Nagel', r: 1, g: 'pfahl', x: 'Kampfbeginn: 3 Pfähle.', bs: () => P('pfahl', 3) },
  salzfass: { n: 'Salzfass', r: 1, g: 'salz', x: 'Kampfbeginn: Alle Gegner erhalten 3 Salz.', bs: () => SA('salz', 3) },
  eisernehand: { n: 'Eiserne Hand', r: 2, g: 'faust', x: 'Jeder zehnte Angriff verursacht doppelten Schaden.' },
  nebelhorn: { n: 'Nebelhorn', r: 2, g: 'sturm', x: 'Wird es Flut: Alle Gegner erhalten 1 Klamm.', td: () => { if (flut()) SA('klamm', 1); } },
  strandlaeufer: { n: 'Strandläufer', r: 2, g: 'vogel', x: 'Wird es Ebbe: ziehe 1 Karte und erhalte 1 Energie.', td: () => { if (ebbe()) { D(1); E(1); } } },
  kalfater: { n: 'Kalfaterhammer', r: 2, g: 'faust', x: 'Spielst du 3 Angriffe in einer Runde: 1 Kraft.', cd: c => { if (KARTEN[c.i].t === 'A' && ++B.ang === 3) P('kraft', 1); } },
  tranlampe: { n: 'Tranlampe', r: 2, g: 'laterne', x: 'Gerät ein Kampf in die vierte Runde: 2 Energie.', ts: () => { if (B.turn === 4) E(2); } },
  fischbein: { n: 'Korallenkamm', r: 2, g: 'haken', x: 'Jedes Mal, wenn du eine Kraft-Karte spielst: ziehe 1.', cd: c => { if (KARTEN[c.i].t === 'K') D(1); } },
  ebbestein: { n: 'Hühnergott', r: 2, g: 'stein', x: 'Das erste Mal im Kampf, wenn du Leben verlierst: 12 Block.', hurt: () => { if (!B.hg) { B.hg = 1; BLR(12); } } },
  knochenwuerfel: { n: 'Knochenwürfel', r: 2, g: 'stein', x: 'Kartenbelohnungen zeigen 1 Karte mehr.' },
  deichrolle: { n: 'Deichrolle', r: 2, g: 'sack', x: 'Hast du am Rundenende keinen Block: 7 Block.', te: () => { if (!B.blk) BLR(7); } },
  messingknopf: { n: 'Messingknopf', r: 2, g: 'muenze', x: 'Besiegst du einen Gegner: 1 Energie und 5 Taler.', kl: () => { E(1); TALER(5); } },
  wasserleiche: { n: 'Totenlaterne', r: 3, g: 'laterne', x: 'Beim ersten Tod im Kapitel stehst du mit 40 % Leben wieder auf.' },
  kirchensilber: { n: 'Kirchensilber', r: 3, g: 'muenze', x: 'Je 100 Taler in deinem Besitz: 1 Kraft zu Kampfbeginn (höchstens 4).', bs: () => { const n = Math.min(4, Math.floor(G.taler / 100)); if (n) P('kraft', n); } },
  seeherz: { n: 'Herz der See', r: 3, g: 'welle', x: 'Bei Flut ziehst du jede Runde 1 Karte mehr.', ts: () => { if (flut()) D(1); } },
  grimoire: { n: 'Pfarrbuch von 1362', r: 3, g: 'sack', x: 'Kampfbeginn: 2 Bann und 2 Heilung.', bs: () => { P('bann', 2); P('regen', 2); } },
  sturmglas: { n: 'Sturmglas', r: 3, lv: 4, g: 'flasche', x: 'Jeder Kampf beginnt mit 2 Kraft, aber auch mit 1 Leck auf dir.', bs: () => { P('kraft', 2); P('leck', 1); } },
  klabauter: { n: 'Klabautermann', r: 3, lv: 7, g: 'geist', x: 'Die erste Karte jedes Kampfes wird zweimal gespielt.', bs: () => P('hall', 1) },
  // Bossrelikte
  krone: { n: 'Schlickkrone', r: 4, g: 'sturm', x: '1 Energie mehr pro Runde. Alle Gegner haben 1 Kraft.', ts: () => E(1), bs: () => B.en.forEach(e => S(e, 'kraft', 1)) },
  steuerrad: { n: 'Steuerrad', r: 4, g: 'boot', x: '1 Energie mehr pro Runde. Am Feuer kannst du nicht mehr rasten.', ts: () => E(1) },
  seemannsgrab: { n: 'Leichentuch', r: 4, g: 'geist', x: 'Ziehe jede Runde 2 Karten mehr. Dein maximales Leben sinkt um 15.', ts: () => D(2), get: () => maxhp(-15) },
  siegel: { n: 'Siegel der Edomsharde', r: 4, g: 'muenze', x: '1 Energie mehr pro Runde. Du erhältst keine Taler mehr aus Kämpfen.', ts: () => E(1) },
  amboss: { n: 'Versunkener Amboss', r: 4, g: 'faust', x: 'Verbessere sofort 6 zufällige Karten.', get: () => { shuf(G.deck.filter(c => !c.u && !KARTEN[c.i].x0)).slice(0, 6).forEach(c => c.u = 1); } },
  mondstein: { n: 'Mondstein', r: 4, g: 'auge', x: 'Jede Runde, in der die Gezeit wechselt: 2 Energie.', td: () => E(2) },
  tiefenauge: { n: 'Auge der Tiefe', r: 4, lv: 3, g: 'auge', x: '30 maximales Leben. Heile nach jedem Kampf 6.', get: () => maxhp(30), win: () => heil(6) }
};

const TRAENKE = {
  koernchen: { n: 'Doppelkorn', x: '3 Kraft in diesem Kampf.', f: () => P('kraft', 3), c: '#d9a441' },
  grog: { n: 'Steifer Grog', x: 'Heile 20 % deines Lebens.', f: () => HEIL(Math.ceil(G.max * .2)), c: '#b5452c' },
  teepunsch: { n: 'Teepunsch', x: '2 Energie.', f: () => E(2), c: '#b98a5c' },
  lebertran: { n: 'Lebertran', x: '18 Block.', f: () => BLR(18), c: '#d6c56a' },
  tinte: { n: 'Tintenfischtinte', x: 'Alle Gegner: 3 Klamm.', f: () => SA('klamm', 3), c: '#8f8cc4' },
  saeure: { n: 'Quallensaft', x: 'Alle Gegner: 9 Salz.', f: () => SA('salz', 9), c: '#9ec7b5' },
  pulver: { n: 'Pulverflasche', x: '22 Schaden an allen Gegnern.', f: () => ROHA(22), c: '#9aa3a3' },
  seewasser: { n: 'Flaschenflut', x: 'Die Gezeit kippt. Ziehe 3 Karten.', f: () => { KIPP(); D(3); }, c: '#3f8f95' }
};

const GEFAEHRTEN = {
  nis: { n: 'Nis Puk', cd: 3, g: 'hand', x: 'Ziehe 2 Karten.', s: 'Ein Hauskobold mit roter Mütze. Will nur Grütze mit Butter.', f: () => D(2) },
  wiebke: { n: 'Wiebke, Wattführerin', cd: 3, g: 'fuss', x: 'Die Gezeit kippt. 5 Block.', s: 'Kennt jeden Priel beim Vornamen.', f: () => { KIPP(); BLR(5); } },
  ole: { n: 'Ole, Schmied', cd: 4, g: 'faust', x: 'Block: 8 plus 4 je Kapitel.', s: 'Redet wenig. Hämmert viel.', f: () => BLR(8 + 4 * G.kap) },
  momme: { n: 'Momme, Seehund', cd: 4, g: 'auge', x: 'Alle Gegner: 1 Klamm und 1 Leck.', s: 'Schaut so, dass selbst Gespenster zögern.', f: () => { SA('klamm', 1); SA('leck', 1); } },
  ekke: { n: 'Ekke Nekkepenn', cd: 4, g: 'welle', x: 'Alle Gegner erleiden 6 Schaden je Kapitel.', s: 'Meermann aus den Sagen. Folgt nur, wer die See achtet.', f: () => ROHA(6 * G.kap) },
  hark: { n: 'Pastor Hark', cd: 4, g: 'laterne', x: 'Entfernt deine schädlichen Zustände. 1 Bann, heile 3.', s: 'Predigt gegen den Wind, und manchmal hört der Wind zu.', f: () => { for (const k of ['leck', 'klamm', 'sproed']) delete B.p[k]; P('bann', 1); HEIL(3); } }
};

const BAUTEN = {
  schmiede: { n: 'Schmiede', c: 9, x: 'Bei jedem Halt auf der Warft: verbessere 2 Karten.' },
  kapelle: { n: 'Kapelle', c: 9, x: 'Bei jedem Halt auf der Warft: entferne 1 Karte.' },
  raeucherei: { n: 'Räucherei', c: 8, x: 'Sofort 15 maximales Leben, geheilt.' },
  leuchtfeuer: { n: 'Leuchtfeuer', c: 12, x: 'Beginne jeden Kampf mit 1 Energie mehr.' },
  netzhuette: { n: 'Netzhütte', c: 10, x: 'Ziehe in der ersten Runde 2 Karten mehr.' },
  garten: { n: 'Kräutergarten', c: 9, x: 'Nach jedem Kampf: heile 4.' },
  kraemer: { n: 'Kramladen', c: 8, x: 'Händler verlangen 30 % weniger.' },
  siel: { n: 'Siel', c: 11, x: 'Einmal pro Kampf kannst du die Gezeit kippen.' },
  bootshaus: { n: 'Bootshaus', c: 11, x: 'Zwei Gefährten begleiten dich statt einem.' },
  bohlenweg: { n: 'Bohlenweg', c: 8, x: 'Zweimal je Kapitel: gehe zu einem beliebigen Ort der nächsten Reihe.' }
};

const VORZEICHEN = {
  springflut: { n: 'Springflut', x: 'Die Gezeit wechselt jede Runde. Du beginnst mit einer Gezeitenuhr.', get: () => relikt('gezeitenuhr') },
  nebel: { n: 'Dichter Nebel', x: 'In der ersten Kampfrunde siehst du keine Absichten. Kämpfe bringen 50 % mehr Taler.' },
  mager: { n: 'Mageres Jahr', x: 'Rasten heilt nur halb so viel. Du beginnst mit 200 Talern.', get: () => { G.taler += 200; } },
  schulden: { n: 'Alte Schulden', x: 'Zwei Lasten in deinem Deck. Dafür ein seltenes Relikt.', get: () => { karte('schuld'); karte('reue'); relikt(ziehRelikt(3)); } },
  gross: { n: 'Volle Netze', x: 'Du beginnst mit 4 zufälligen Karten mehr. Belohnungen zeigen 1 Karte mehr.', get: () => { for (let i = 0; i < 4; i++) karte(wahl(0)[0].i); } },
  brut: { n: 'Brutzeit', x: 'Ungeheuer haben 20 % mehr Leben, lassen aber zwei Relikte zurück.' },
  kahl: { n: 'Kahle Küste', lv: 3, x: 'Zwei Hiebe und zwei Abwehren fehlen. Kein Händler nimmt Karten entgegen.', get: () => { for (const i of ['hieb', 'hieb', 'wehr', 'wehr']) G.deck.splice(G.deck.findIndex(c => c.i === i), 1); } },
  bauzeit: { n: 'Bauzeit', lv: 4, x: 'Du findest doppelt so viel Treibholz, aber 30 % weniger Taler.' }
};

const STURM = ['Ruhige See', 'Ungeheuer haben 15 % mehr Leben', 'Gegner verursachen 8 % mehr Schaden', '25 % weniger Taler', 'Du beginnst mit Heimweh im Deck', 'Bosse haben 15 % mehr Leben', 'Zwischen Kapiteln heilst du nur 60 %', 'Eine Laterne weniger', 'Alle Gegner: 10 % mehr Leben und Schaden'];

/* Gegner. Zug: [Name, {d Schaden, h Treffer, b Block, p Zustand auf Spieler, s auf sich, a auf alle Gegner,
   add Karte in Ablage, n Anzahl, sum Beschwörung, heal, flip}] ; tf/te Schaden bei Flut/Ebbe erhöht */
const GEGNER = {
  // 1 Das Watt
  krebs: { n: 'Strandkrabbe', hp: [18, 22], a: 'krabbe', c: ['#c8583c', '#8e3527'], m: [['Zwicken', { d: 6 }], ['Panzern', { b: 6, d: 3 }]] },
  wurm: { n: 'Wattwurm', hp: [24, 28], a: 'wurm', c: ['#a98a78', '#6f5348'], te: .3, m: [['Aufbäumen', { d: 8 }], ['Schlick spucken', { d: 4, add: 'schlick' }]] },
  moewe: { n: 'Sturmmöwe', hp: [14, 17], a: 'vogel', c: ['#e9ebe6', '#8b979b'], m: [['Sturzflug', { d: 3, h: 2 }], ['Kreischen', { p: { leck: 1 } }]] },
  qualle: { n: 'Feuerqualle', hp: [22, 26], a: 'qualle', c: ['#d9768a', '#923f59'], tf: .3, st: { pfahl: 2 }, m: [['Nesseln', { d: 6 }], ['Pulsieren', { d: 3, p: { klamm: 1 } }]] },
  strandgeist: { n: 'Gonger', hp: [30, 35], a: 'geist', c: ['#b9cfc9', '#64857f'], m: [['Kalte Hand', { d: 7, p: { sproed: 1 } }], ['Klage', { s: { kraft: 2 } }], ['Griff', { d: 9 }]] },
  taschenkrebs: { n: 'Alter Taschenkrebs', hp: [62, 66], e: 1, a: 'krabbe', gr: 1.35, c: ['#8a4a63', '#55293d'], m: [['Festhalten', { d: 10, p: { leck: 1 } }], ['Panzer schließen', { b: 14, s: { kraft: 2 } }], ['Scherenschlag', { d: 6, h: 2 }]] },
  watttreter: { n: 'Der Verirrte', hp: [56, 60], e: 1, a: 'mensch', gr: 1.25, c: ['#6c7f74', '#3c4a45'], te: .25, m: [['Im Kreis gehen', { p: { klamm: 2 }, b: 8 }], ['Zerren', { d: 13 }], ['Hilferuf', { sum: 'moewe', b: 4 }]] },
  schlickfuerst: { n: 'Der Schlickfürst', hp: [118, 118], boss: 1, a: 'schlick', gr: 1.6, c: ['#8b7767', '#54443a'], te: .25, m: [['Schlickwurf', { d: 7, add: 'schlick', n: 2 }], ['Anschwellen', { b: 12, s: { kraft: 2 } }], ['Verschlingen', { d: 14 }]], m2: [['Auseinanderfließen', { sum: 'wurm', b: 10 }], ['Mahlstrom', { d: 5, h: 3 }], ['Verschlingen', { d: 16 }], ['Erstarren', { b: 16, p: { sproed: 2 } }]] },
  // 2 Die Halligen
  ratte: { n: 'Deichratte', hp: [22, 26], a: 'ratte', c: ['#8d7f73', '#574b44'], m: [['Nagen', { d: 7 }], ['Unterhöhlen', { p: { sproed: 2 } }], ['Biss', { d: 9 }]] },
  piet: { n: 'Plünderer', hp: [38, 43], a: 'mensch', c: ['#a8543a', '#62301f'], m: [['Säbel', { d: 11 }], ['Deckung', { b: 9, d: 5 }], ['Anfeuern', { a: { kraft: 2 } }]] },
  salzhexe: { n: 'Salzhexe', hp: [44, 48], a: 'geist', c: ['#e2d6ea', '#8a72a0'], m: [['Verwünschung', { p: { klamm: 2, leck: 1 } }], ['Salzstachel', { d: 12 }], ['Heilender Sud', { heal: 8, d: 6 }]] },
  ochse: { n: 'Ertrunkener Ochse', hp: [58, 64], a: 'ochse', c: ['#6a5a52', '#3d322d'], tf: .25, m: [['Schnauben', { s: { kraft: 3 } }], ['Hörner', { d: 12 }], ['Trampeln', { d: 5, h: 2 }]] },
  aal: { n: 'Prielaal', hp: [34, 38], a: 'aal', c: ['#4d7467', '#28443c'], tf: .4, m: [['Winden', { d: 4, h: 2 }], ['Schlag', { d: 9, p: { klamm: 1 } }]] },
  schimmelreiter: { n: 'Der Schimmelreiter', hp: [118, 124], e: 1, a: 'reiter', gr: 1.45, c: ['#dfe4e2', '#7d8b8c'], tf: .2, m: [['Heranreiten', { s: { kraft: 2 }, b: 10 }], ['Hufe', { d: 7, h: 2 }], ['Peitschenhieb', { d: 15, p: { leck: 2 } }]] },
  deichtroll: { n: 'Wühlerkönig', hp: [126, 132], e: 1, a: 'ratte', gr: 1.5, c: ['#70574f', '#3b2b28'], m: [['Rudel rufen', { sum: 'ratte', b: 8 }], ['Zernagen', { d: 14, p: { sproed: 2 } }], ['Raserei', { d: 5, h: 3 }]] },
  sturmmutter: { n: 'Die Sturmmutter', hp: [235, 235], boss: 1, a: 'welle', gr: 1.65, c: ['#8fb3b8', '#3f6a75'], tf: .2, m: [['Böen', { d: 5, h: 3 }], ['Wolken türmen', { s: { kraft: 2 }, b: 15 }], ['Blitz', { d: 20 }], ['Regenwand', { d: 8, p: { klamm: 2 } }]], m2: [['Sturmflut', { flip: 1, d: 14 }], ['Hagel', { d: 4, h: 5 }], ['Auge des Sturms', { b: 22, s: { kraft: 3 } }], ['Donnerschlag', { d: 24 }]] },
  // 3 Das Wrackfeld
  matrose: { n: 'Ertrunkener Matrose', hp: [52, 58], a: 'mensch', c: ['#5b7f86', '#2e474c'], m: [['Enterbeil', { d: 14 }], ['Seemannslied', { a: { kraft: 2 }, b: 6 }], ['Ankerkette', { d: 9, p: { sproed: 2 } }]] },
  muschel: { n: 'Riesenmuschel', hp: [60, 66], a: 'muschel', c: ['#9a8db0', '#584c70'], st: { pfahl: 3 }, m: [['Zuschnappen', { d: 17 }], ['Schließen', { b: 18 }], ['Perlenschuss', { d: 6, h: 2 }]] },
  rochen: { n: 'Stachelrochen', hp: [56, 62], a: 'rochen', c: ['#6f6a62', '#3e3a35'], te: .25, m: [['Stachel', { d: 10, p: { salz: 3 } }], ['Eingraben', { b: 12, s: { kraft: 2 } }], ['Hervorbrechen', { d: 17 }]] },
  krake: { n: 'Jungkrake', hp: [72, 78], a: 'krake', c: ['#a5485e', '#5f2536'], tf: .25, m: [['Fangarme', { d: 5, h: 3 }], ['Tinte', { p: { klamm: 2 }, add: 'stiefel', n: 1 }], ['Würgen', { d: 15 }]] },
  ratsherr: { n: 'Kaperkapitän', hp: [66, 72], a: 'mensch', c: ['#47506f', '#242a40'], m: [['Befehl', { a: { kraft: 2 }, b: 8 }], ['Pistole', { d: 18 }], ['Degen', { d: 6, h: 2, p: { leck: 1 } }]] },
  galion: { n: 'Die Galionsfigur', hp: [176, 184], e: 1, a: 'galion', gr: 1.4, c: ['#b98a4e', '#6a4a28'], m: [['Gesang', { p: { leck: 2, klamm: 2 } }], ['Rammstoß', { d: 24 }], ['Splitter', { d: 6, h: 3 }], ['Hartholz', { b: 20, s: { kraft: 2 } }]] },
  grabtaucher: { n: 'Der Taucher', hp: [168, 176], e: 1, a: 'taucher', gr: 1.4, c: ['#b0793c', '#5d3d1f'], tf: .25, m: [['Atem holen', { b: 16, s: { kraft: 3 } }], ['Bleischuh', { d: 21, p: { sproed: 2 } }], ['Harpune', { d: 9, h: 2 }]] },
  kraken: { n: 'Die Wrackmutter', hp: [345, 345], boss: 1, a: 'krake', gr: 1.75, c: ['#7c3f68', '#41203a'], tf: .2, m: [['Fangarme', { d: 7, h: 3 }], ['Tintenmeer', { p: { klamm: 2 }, add: 'stiefel', n: 2, d: 8 }], ['Zermalmen', { d: 26 }], ['Wrackpanzer', { b: 24, s: { kraft: 2 } }]], m2: [['Brut', { sum: 'aal', b: 14 }], ['Alle Arme', { d: 5, h: 6 }], ['Strudel', { flip: 1, d: 18, p: { leck: 2 } }], ['Zermalmen', { d: 30 }]] },
  // 4 Der versunkene Wald
  baum: { n: 'Mooreiche', hp: [92, 100], a: 'baum', c: ['#5a4a3a', '#2e251d'], m: [['Wurzeln', { d: 12, p: { sproed: 2 } }], ['Rinde', { b: 20, s: { kraft: 2 } }], ['Astschlag', { d: 22 }]] },
  irrwisch: { n: 'Irrwisch', hp: [48, 54], a: 'irrwisch', c: ['#c9f0d8', '#5fae91'], m: [['Blenden', { p: { klamm: 1, leck: 1 } }], ['Brennen', { d: 8, h: 2 }], ['Locken', { a: { kraft: 2 } }]] },
  moorleiche: { n: 'Moorleiche', hp: [84, 92], a: 'mensch', c: ['#6d5b3f', '#392e1e'], st: { regen: 4 }, m: [['Schlinge', { d: 16, p: { klamm: 1 } }], ['Erinnerung', { add: 'reue', n: 1, d: 10 }], ['Umarmung', { d: 21 }]] },
  hirsch: { n: 'Geweihgeist', hp: [88, 94], a: 'hirsch', c: ['#a9c0ae', '#566f60'], te: .25, m: [['Scharren', { s: { kraft: 3 }, b: 10 }], ['Geweih', { d: 19 }], ['Anstürmen', { d: 8, h: 2 }]] },
  egel: { n: 'Blutegel', hp: [60, 66], a: 'wurm', c: ['#6d2f3c', '#38151d'], tf: .3, m: [['Saugen', { d: 12, heal: 10 }], ['Festbeißen', { d: 6, h: 2, p: { sproed: 1 } }]] },
  waldmutter: { n: 'Die Wurzelfrau', hp: [256, 266], e: 1, a: 'baum', gr: 1.45, c: ['#6c7a4c', '#37411f'], m: [['Austreiben', { sum: 'irrwisch', b: 16 }], ['Dornenhieb', { d: 11, h: 2 }], ['Erdrücken', { d: 28 }], ['Blühen', { heal: 18, s: { kraft: 2 } }]] },
  wolf: { n: 'Der Wolf von Strand', hp: [240, 250], e: 1, a: 'wolf', gr: 1.45, c: ['#7e8788', '#3c4345'], te: .25, m: [['Heulen', { s: { kraft: 3 }, p: { leck: 2 } }], ['Reißen', { d: 10, h: 2 }], ['Kehlbiss', { d: 27 }]] },
  priester: { n: 'Der Mönch im Moor', hp: [500, 500], boss: 1, a: 'moench', gr: 1.65, c: ['#4f4a57', '#25222b'], m: [['Litanei', { s: { kraft: 2 }, b: 20 }], ['Geißel', { d: 9, h: 3 }], ['Beichte', { add: 'reue', n: 1, d: 14, p: { klamm: 2 } }], ['Urteil', { d: 33 }]], m2: [['Schwarze Messe', { s: { kraft: 3 }, heal: 20 }], ['Bannfluch', { p: { leck: 2, sproed: 2 }, d: 15 }], ['Geißel', { d: 9, h: 4 }], ['Höllensturz', { flip: 1, d: 36 }]] },
  // 5 Rungholt
  waechter: { n: 'Ertrunkener Wächter', hp: [112, 120], a: 'mensch', c: ['#6b8a8a', '#33494b'], m: [['Hellebarde', { d: 24 }], ['Schildwall', { a: { kraft: 1 }, b: 20 }], ['Stoß', { d: 11, h: 2 }]] },
  kaufmann: { n: 'Kaufherr ohne Gesicht', hp: [104, 112], a: 'mensch', c: ['#8a3f4e', '#471c26'], m: [['Schuldschein', { add: 'schlick', n: 2, d: 13 }], ['Goldgier', { s: { kraft: 3 }, b: 12 }], ['Abrechnung', { d: 27 }]] },
  chor: { n: 'Chor der Ertrunkenen', hp: [126, 134], a: 'geist', c: ['#a5c9cf', '#4d757e'], tf: .2, m: [['Kyrie', { p: { klamm: 2, sproed: 2 } }], ['Crescendo', { d: 6, h: 4 }], ['Amen', { d: 25 }]] },
  turmaal: { n: 'Turmaal', hp: [110, 118], a: 'aal', c: ['#365f6b', '#18333b'], tf: .3, m: [['Umschlingen', { d: 10, h: 2 }], ['Blitzschlag', { d: 21, p: { leck: 1 } }], ['Häuten', { b: 18, s: { kraft: 2 } }]] },
  orgel: { n: 'Die Orgel', hp: [330, 340], e: 1, a: 'orgel', gr: 1.45, c: ['#a39a86', '#585040'], m: [['Alle Register', { d: 8, h: 4 }], ['Tiefer Ton', { p: { leck: 2, klamm: 2 }, b: 20 }], ['Tutti', { d: 36 }], ['Präludium', { s: { kraft: 3 }, b: 15 }]] },
  henker: { n: 'Der Henker von Rungholt', hp: [320, 330], e: 1, a: 'moench', gr: 1.4, c: ['#8f3230', '#451615'], m: [['Schleifen', { s: { kraft: 4 }, b: 12 }], ['Beil', { d: 34 }], ['Kette', { d: 10, h: 2, p: { sproed: 2 } }]] },
  hans: { n: 'Der Blanke Hans', hp: [640, 640], boss: 1, a: 'welle', gr: 1.9, c: ['#5fa3a3', '#1f5560'], tf: .25, m: [['Brecher', { d: 30 }], ['Wellenkamm', { d: 8, h: 4 }], ['Auflaufen', { s: { kraft: 3 }, b: 28 }], ['Sog', { d: 16, p: { leck: 2, sproed: 2 } }]], m2: [['Mandränke', { flip: 1, d: 24, s: { kraft: 2 } }], ['Brandung', { d: 7, h: 6 }], ['Grundsee', { d: 38 }], ['Ebbstrom', { b: 30, p: { klamm: 2 }, add: 'stiefel', n: 2 }]] },
  deichherr: { n: 'Der Deichherr von Rungholt', hp: [610, 610], boss: 1, a: 'moench', gr: 1.75, c: ['#a07a3a', '#4f3814'], te: .25, st: { pfahl: 3 }, m: [['Zehnt', { d: 20, add: 'schlick', n: 2 }], ['Stadtmauer', { b: 32, s: { kraft: 2 } }], ['Zepter', { d: 32 }], ['Wachen!', { sum: 'waechter', b: 10 }]], m2: [['Hochmut', { s: { kraft: 4, pfahl: 2 }, b: 20 }], ['Trutz', { d: 11, h: 4 }], ['Edikt', { p: { leck: 2, klamm: 2, sproed: 2 }, d: 14 }], ['Zepter', { d: 40 }]] },
  glocke: { n: 'Die Stimme unter dem Turm', hp: [720, 720], boss: 1, a: 'glocke', gr: 1.8, c: ['#b08d57', '#584224'], m: [['Erster Schlag', { d: 28 }], ['Nachklang', { d: 9, h: 4 }], ['Dröhnen', { p: { leck: 2, klamm: 2 }, b: 30 }], ['Anschwellen', { s: { kraft: 3 }, flip: 1 }]], m2: [['Mitternacht', { d: 4, h: 12 }], ['Gesprungen', { s: { kraft: 3 }, heal: 30 }], ['Grabgeläut', { d: 42 }], ['Erinnerung', { add: 'reue', n: 1, d: 24, flip: 1 }]] }
};

const KAPITEL = [null,
  { n: 'Das Watt', g: [['krebs', 'krebs'], ['wurm'], ['moewe', 'moewe'], ['qualle'], ['krebs', 'moewe']], h: [['strandgeist'], ['wurm', 'krebs'], ['qualle', 'moewe'], ['moewe', 'moewe', 'krebs'], ['krebs', 'krebs', 'krebs'], ['wurm', 'moewe']], e: [['taschenkrebs'], ['watttreter']], b: 'schlickfuerst' },
  { n: 'Die Halligen', g: [['ratte', 'ratte'], ['piet'], ['aal', 'ratte'], ['salzhexe']], h: [['ochse'], ['piet', 'piet'], ['salzhexe', 'ratte'], ['aal', 'aal'], ['ratte', 'ratte', 'ratte'], ['piet', 'salzhexe']], e: [['schimmelreiter'], ['deichtroll']], b: 'sturmmutter' },
  { n: 'Das Wrackfeld', g: [['matrose'], ['muschel'], ['rochen'], ['matrose', 'aal']], h: [['krake'], ['matrose', 'matrose'], ['muschel', 'rochen'], ['ratsherr', 'matrose'], ['krake', 'aal'], ['rochen', 'matrose']], e: [['galion'], ['grabtaucher']], b: 'kraken' },
  { n: 'Der versunkene Wald', g: [['baum'], ['irrwisch', 'irrwisch'], ['moorleiche'], ['egel', 'irrwisch']], h: [['hirsch', 'irrwisch'], ['moorleiche', 'egel'], ['baum', 'irrwisch'], ['egel', 'egel'], ['hirsch', 'moorleiche'], ['irrwisch', 'irrwisch', 'egel']], e: [['waldmutter'], ['wolf']], b: 'priester' },
  { n: 'Rungholt', g: [['waechter'], ['kaufmann'], ['turmaal'], ['chor']], h: [['waechter', 'waechter'], ['kaufmann', 'waechter'], ['chor', 'irrwisch'], ['turmaal', 'kaufmann'], ['chor', 'matrose']], e: [['orgel'], ['henker']], b: 'hans' }
];

const PROLOG = 'Im Januar 1362 nahm die große Flut die Stadt Rungholt. Seither, sagen die Leute auf den Halligen, hört man bei stiller See ihre Glocken.\n\nHeute Nacht ist das Meer gegangen. Nicht wie bei jeder Ebbe. Es ist fort bis zum Horizont, und die Glocken läuten lauter als je zuvor. Jeder hier weiß, was das heißt: Was so weit zurückweicht, kommt höher wieder.\n\nDu nimmst drei Laternen und gehst hinaus. Irgendwo dort draußen liegt Rungholt trocken. Und irgendjemand läutet.';

/* Entscheidungen nach den Kapiteln 1 bis 4 */
const WENDEN = [null,
  { t: 'Das Meerweib im Netz', x: 'Hinter dem erstarrten Schlick liegt ein Fischerboot auf dem Trockenen. Im Netz eine Frau mit Augen wie Priele. Die Fischer streiten schon über den Preis.\n\n„Sie singt die Flut herbei“, sagt der eine. „Sie singt, weil ihr sie festhaltet“, sagst du. In ihrem Haar hängt ein Stück Bronze, grün vom Salz.', o: [
    { l: 'Das Netz zerschneiden', w: 'See +1. Momme begleitet dich.', f: () => { G.see++; gefaehrte('momme'); return 'Sie gleitet in den letzten Priel. Kurz darauf taucht ein Seehund auf und weicht dir nicht mehr von der Seite.'; } },
    { l: 'Den Fischern recht geben', w: 'Küste +1. 130 Taler, Ole begleitet dich.', f: () => { G.kueste++; G.taler += 130; gefaehrte('ole'); return 'Das Geld ist schwer und riecht nach Tran. Ihr Schmied Ole packt seinen Hammer ein: „Bei dir ist wenigstens was los.“'; } },
    { l: 'Um die Bronze bitten', w: '1 Glockensplitter. Verliere 8 maximales Leben.', f: () => { G.splitter++; maxhp(-8); return 'Sie legt dir die Bronze in die Hand und nimmt dafür etwas Wärme mit. „Sammle sie“, flüstert sie. „Die Stimme unter dem Turm gehört niemandem.“'; } }] },
  { t: 'Der offene Koog', x: 'Der Sturm hat den Deich aufgerissen. Im Koog dahinter brennen noch Lichter. Die Menschen schlafen, und das Wasser sucht schon die Lücke.\n\nEs ist altes Land. Deine Großeltern haben es der See abgenommen. Die See hat es nicht vergessen.', o: [
    { l: 'Den Deich flicken', w: 'Küste +1. Verliere bis zu 5 Treibholz, Pastor Hark begleitet dich.', f: () => { G.kueste++; G.holz = Math.max(0, G.holz - 5); gefaehrte('hark'); return 'Ihr steht bis zum Morgen im Schlamm. Der Pastor hat als Einziger nicht gebetet, sondern geschaufelt. Er kommt mit.'; } },
    { l: 'Die Leute wecken und das Land aufgeben', w: 'See +1. Ekke Nekkepenn begleitet dich.', f: () => { G.see++; gefaehrte('ekke'); return 'Der letzte Karren rollt vom Koog, als das Wasser kommt, beinahe sanft. Ein bärtiger Mann steht darin bis zur Brust und zieht den Hut.'; } },
    { l: 'Die Sturmglocke läuten, bis sie springt', w: '1 Glockensplitter. Reue kommt in dein Deck.', f: () => { G.splitter++; karte('reue'); return 'Alle wachen auf. Nicht alle schaffen es. Du hebst einen Splitter der geborstenen Glocke auf und zählst im Gehen die Lichter.'; } }] },
  { t: 'Das Logbuch', x: 'In der Kajüte des größten Wracks liegt ein trockenes Buch. Der letzte Eintrag ist aus Rungholt, vom Tag der Flut.\n\n„Der Deichherr hat die See besteuert. Er ließ ihr die Stimme nehmen und in Bronze gießen, damit sie ihm gehorche. Nun schlägt die Glocke, und draußen antwortet etwas.“', o: [
    { l: 'Das Buch zur Küste schicken', w: 'Küste +1. Verbessere 3 Karten.', f: () => { G.kueste++; G.q.push({ t: 'verb', n: 3 }); return 'Wer weiß, wie man die See bindet, kann es wieder tun. Die Deichbauer schicken dir ihre besten Werkzeuge.'; } },
    { l: 'Das Buch der See zurückgeben', w: 'See +1. Ein seltenes Relikt.', f: () => { G.see++; relikt(ziehRelikt(3)); return 'Die Seiten lösen sich, und die Tinte zieht davon wie ein Fischschwarm. Etwas bleibt auf dem Sand zurück. Ein Geschenk.'; } },
    { l: 'Den Einband aufschneiden', w: '1 Glockensplitter. Verliere 100 Taler, oder 10 maximales Leben, wenn du sie nicht hast.', f: () => { G.splitter++; if (G.taler >= 100) G.taler -= 100; else maxhp(-10); return 'Im Leder steckt Bronze. Der tote Kapitän hält die Hand auf, und du zahlst. Man zahlt hier draußen immer.'; } }] },
  { t: 'Das Angebot', x: 'Hinter dem Wald fällt das Land ab, und da liegt es. Giebel, Gassen, ein Turm. Am Stadttor wartet ein Mann in Gold, nass bis auf die Knochen.\n\n„Ich bin der Deichherr“, sagt er. „Hilf mir, die Glocke ein letztes Mal zu schlagen. Dann gehorcht die See für immer.“ Hinter dir, sehr weit weg, beginnt es zu rauschen.', o: [
    { l: '„Die Küste muss leben.“', w: 'Küste +1. 20 maximales Leben.', f: () => { G.kueste++; maxhp(20); return 'Er lächelt mit zu vielen Zähnen und tritt zur Seite. Das Rauschen klingt jetzt zornig.'; } },
    { l: '„Gib ihr die Stimme zurück.“', w: 'See +1. Wähle eine seltene Karte.', f: () => { G.see++; G.q.push({ t: 'karte', ks: wahl(3) }); return 'Sein Lächeln verschwindet. Das Tor fällt zu, aber das Rauschen hinter dir schiebt es wieder auf.'; } },
    { l: 'Ihm den Ring vom Finger reißen', w: '1 Glockensplitter. Zwei Lasten kommen in dein Deck.', f: () => { G.splitter++; karte('reue'); karte('schuld'); return 'Unter dem Gold ist Bronze. Er schreit nicht. Er zählt. Und du spürst jede Zahl.'; } }] }
];

const ENDEN = {
  deich: { n: 'Der letzte Deich', x: 'Der Blanke Hans zerbricht an dir wie an keinem Deich zuvor. Die Flut kommt, und sie bleibt stehen, eine Handbreit unter der Krone.\n\nAn der Küste feiern sie drei Tage. Die Kinder lernen deinen Namen und dann das Deichen. Nur nachts, wenn es sehr still ist, fehlt etwas. Die Glocken läuten nicht mehr. Die See hat aufgehört zu reden.' },
  see: { n: 'Was der See gehört', x: 'Der Deichherr sinkt in sein eigenes Gold. Die Glocke löst sich vom Balken, und im Fallen wird aus Bronze ein Lied.\n\nDie Flut holt Rungholt zurück, und mit ihm jedes Feld, das ihr einmal abgenommen wurde. Die Menschen ziehen auf die Warften und bauen Boote statt Deiche. Es ist weniger Land. Es ist ein guter Fang.' },
  wacht: { n: 'Die Wache am Priel', x: 'Der Blanke Hans weicht, aber er geht nicht. Ihr seht euch lange an, du auf dem Turm, er am Horizont.\n\nEiner muss bleiben, der beide Sprachen spricht. Du hängst die letzte Laterne ins Glockenhaus. Seitdem gibt es zweimal am Tag Ebbe und Flut, pünktlich und maßvoll, und manchmal winkt jemand aus dem Watt.' },
  stimme: { n: 'Die Stimme unter dem Turm', x: 'Du setzt die Splitter in den Riss. Ein letzter Schlag, und die Glocke ist keine Glocke mehr. Sie ist, was sie immer war: eine Stimme, sechshundert Jahre lang festgehalten.\n\nRungholt atmet aus. Die Ertrunkenen legen ihre Werkzeuge hin. Die Flut kommt herein wie jemand, der nach Hause kommt, und hebt dich behutsam auf die nächste Hallig. Im Watt liegt am Morgen nichts. Kein Turm, kein Gold. Nur ein Ton in der Luft, den man gern hört.' }
};

/* Ereignisse. k: nur in diesen Kapiteln, w: Bedingung */
const EREIGNISSE = {
  priel: { t: 'Ein Priel schneidet den Weg ab', x: 'Das Wasser ist schmal, aber schnell. Drüben liegt eine aufgebrochene Kiste.', o: [
    { l: 'Hindurchwaten', w: 'Verliere 8 Leben, 70 Taler', f: () => { schaden(8); G.taler += 70; return 'Der Sog zieht dir einen Stiefel aus. Die Taler sind echt.'; } },
    { l: 'Auf die Ebbe warten', w: 'Heile 10', f: () => { heil(10); return 'Du sitzt im Sand und isst Brot. Selten war Warten so vernünftig.'; } }] },
  nis: { t: 'Jemand hat die Grütze gegessen', x: 'An deinem Lagerplatz sitzt ein Wesen, kaum kniehoch, mit roter Mütze. „War keine Butter dran“, sagt es vorwurfsvoll.', w: () => !G.gefAlle.includes('nis'), o: [
    { l: 'Butter auftreiben', w: '40 Taler. Nis Puk begleitet dich.', b: () => G.taler >= 40, f: () => { G.taler -= 40; gefaehrte('nis'); return 'Er zählt die Butterflocken nach. Dann klettert er in deine Kapuze.'; } },
    { l: 'Ihn verscheuchen', w: 'Eine zufällige Karte wird verbessert', f: () => { zverb(1); return 'Er verschwindet beleidigt. Dein Werkzeug ist am Morgen blank geputzt, allerdings mit deinem Hemd.'; } }] },
  wiebke: { t: 'Spuren im Watt', x: 'Eine Frau steht barfuß im Schlick und horcht. „Falsche Richtung“, sagt sie, ohne sich umzudrehen. „Außer du willst sterben, dann stimmt sie.“', w: () => !G.gefAlle.includes('wiebke'), k: [1, 2, 3], o: [
    { l: 'Sie um Führung bitten', w: 'Wiebke begleitet dich', f: () => { gefaehrte('wiebke'); return '„Zehn Schritt hinter mir. Und nicht singen.“'; } },
    { l: 'Nach einer Abkürzung fragen', w: '4 Treibholz, 30 Taler', f: () => { G.holz += 4; G.taler += 30; return 'Der Weg führt an einem zerschlagenen Steg vorbei. Du nimmst mit, was du tragen kannst.'; } }] },
  altar: { t: 'Altar aus Strandgut', x: 'Jemand hat aus Planken, Flaschen und Knochen einen Altar gebaut. Er ist warm.', o: [
    { l: 'Eine Karte opfern', w: 'Entferne 1 Karte', f: () => { G.q.push({ t: 'weg', n: 1 }); return 'Die Flamme nimmt, was du hergibst.'; } },
    { l: 'Blut opfern', w: 'Verliere 12 Leben, erhalte ein Relikt', f: () => { schaden(12); relikt(ziehRelikt()); return 'Der Altar trinkt. Zwischen den Knochen liegt auf einmal etwas, das vorher nicht da war.'; } },
    { l: 'Weitergehen', w: '', f: () => 'Hinter dir geht das Feuer aus.' }] },
  wrackkiste: { t: 'Versiegelte Kiste', x: 'Das Siegel zeigt einen Turm. Im Inneren klopft etwas, sehr höflich.', o: [
    { l: 'Öffnen', w: 'Ein Relikt. Vielleicht auch eine Last.', f: () => { relikt(ziehRelikt()); if (R() < .5) { karte('schuld'); return 'Ein Schatz und ein Schuldschein. Darunter steht jetzt dein Name.'; } return 'Nur ein Krebs. Er geht, und der Schatz gehört dir.'; } },
    { l: 'Verkaufen, wie sie ist', w: '60 Taler', f: () => { G.taler += 60; return 'Der Käufer stellt keine Fragen. Die Kiste klopft ihm nach.'; } }] },
  brunnen: { t: 'Süßwasser', x: 'Mitten im Salz ein Brunnen, und das Wasser ist süß. Auf dem Grund glänzen Münzen.', o: [
    { l: 'Trinken', w: 'Heile 25 % deines Lebens', f: () => { heil(Math.ceil(G.max * .25)); return 'Es schmeckt nach Regen und nach Zuhause.'; } },
    { l: 'Die Münzen nehmen', w: '90 Taler, Heimweh kommt in dein Deck', f: () => { G.taler += 90; karte('heimweh'); return 'Jede Münze war ein Wunsch. Du hörst sie noch eine Weile.'; } },
    { l: 'Selbst eine Münze werfen', w: '25 Taler für 5 maximales Leben', b: () => G.taler >= 25, f: () => { G.taler -= 25; maxhp(5); return 'Du verrätst niemandem, was du dir gewünscht hast.'; } }] },
  schmied: { t: 'Die Esse im Rumpf', x: 'In einem gekenterten Schiff brennt eine Esse. Der Schmied hat keine Augen, aber gute Hände.', o: [
    { l: 'Ihm Arbeit geben', w: '50 Taler: verbessere 2 Karten', b: () => G.taler >= 50, f: () => { G.taler -= 50; G.q.push({ t: 'verb', n: 2 }); return '„Halt still“, sagt er, und meint das Eisen.'; } },
    { l: 'Selbst hämmern', w: 'Verliere 5 Leben, verbessere 1 Karte', f: () => { schaden(5); G.q.push({ t: 'verb', n: 1 }); return 'Krumm, aber scharf.'; } }] },
  spieler: { t: 'Karten mit Toten', x: 'Drei Ertrunkene sitzen um ein Fass. Der vierte Platz ist frei. „Einsatz fünfzig“, blubbert der Dicke.', o: [
    { l: 'Mitspielen', w: '50 Taler Einsatz, mit Glück 140 zurück', b: () => G.taler >= 50, f: () => { G.taler -= 50; if (R() < .55) { G.taler += 140; return 'Du gewinnst. Sie klatschen, es klingt wie nasse Segel.'; } return 'Du verlierst. „Morgen wieder“, sagt der Dicke. Er sagt es seit langem.'; } },
    { l: 'Um eine Karte spielen', w: 'Tausche eine zufällige Karte gegen eine seltene', f: () => { const a = G.deck.filter(c => !KARTEN[c.i].x0), c = pick(a); G.deck.splice(G.deck.indexOf(c), 1); const n = wahl(3)[0]; karte(n.i); return `${KARTEN[c.i].n} bleibt auf dem Fass. ${KARTEN[n.i].n} gehört jetzt dir.`; } },
    { l: 'Dankend ablehnen', w: '', f: () => 'Sie mischen weiter.' }] },
  kinder: { t: 'Kinder auf der Sandbank', x: 'Zwei Kinder bauen einen Deich aus Sand. Sie sind nass und frieren nicht. „Hält der?“, fragt das kleinere.', k: [1, 2, 3], o: [
    { l: 'Mitbauen', w: 'Küste +1, verliere 1 Treibholz', b: () => G.holz >= 1, f: () => { G.kueste++; G.holz--; return 'Er hält. Die Kinder laufen lachend über das Watt davon und hinterlassen keine Spuren.'; } },
    { l: '„Die See kommt trotzdem.“', w: 'See +1', f: () => { G.see++; return 'Das kleinere nickt ernst. „Dann bauen wir ihr eine Tür.“'; } },
    { l: 'Ihnen Brot geben', w: 'Verliere 20 Taler, heile 15', b: () => G.taler >= 20, f: () => { G.taler -= 20; heil(15); return 'Sie teilen es in drei Teile. Das größte ist für dich.'; } }] },
  lotse: { t: 'Der Lotse ohne Schiff', x: '„Ich kenne jeden Weg“, sagt der Lotse. „Für ein wenig Holz zeige ich dir einen, den du dir merken solltest.“', o: [
    { l: 'Holz geben', w: '4 Treibholz: wähle 1 von 3 ungewöhnlichen Karten', b: () => G.holz >= 4, f: () => { G.holz -= 4; G.q.push({ t: 'karte', ks: wahl(2) }); return 'Er zeichnet mit dem Finger in den Sand. Du vergisst es nie wieder.'; } },
    { l: 'Ihm zuhören', w: 'Erhalte einen Trank', f: () => { trank(); return 'Die Geschichte ist lang, aber er schenkt nach.'; } }] },
  spiegel: { t: 'Das stille Becken', x: 'Ein Becken, so glatt wie Glas. Dein Spiegelbild hebt die Hand einen Moment zu früh.', o: [
    { l: 'Hineingreifen', w: 'Verdopple eine Karte', f: () => { G.q.push({ t: 'dup', n: 1 }); return 'Das Spiegelbild reicht dir etwas herauf.'; } },
    { l: 'Das Bild zerschlagen', w: 'Entferne 1 Karte, verliere 6 Leben', f: () => { schaden(6); G.q.push({ t: 'weg', n: 1 }); return 'Scherben aus Wasser schneiden auch.'; } }] },
  haendlerin: { t: 'Die Frau mit dem Bauchladen', x: '„Schnaps, Schnur, Schicksal“, ruft sie ins leere Watt. Sie wirkt überrascht, dass jemand antwortet.', o: [
    { l: 'Schnaps', w: '30 Taler für 2 Tränke', b: () => G.taler >= 30, f: () => { G.taler -= 30; trank(); trank(); return 'Selbst gebrannt. Man sieht es den Flaschen an.'; } },
    { l: 'Schicksal', w: '110 Taler für ein Relikt', b: () => G.taler >= 110, f: () => { G.taler -= 110; relikt(ziehRelikt()); return '„Umtausch ausgeschlossen“, sagt sie.'; } },
    { l: 'Nichts', w: '', f: () => '„Das haben alle am liebsten“, seufzt sie.' }] },
  sirene: { t: 'Gesang hinter der Düne', x: 'Jemand singt deinen Namen. Sehr schön. Ein wenig zu oft.', k: [2, 3, 4], o: [
    { l: 'Dem Gesang folgen', w: 'Verliere 15 Leben, wähle eine seltene Karte', f: () => { schaden(15); G.q.push({ t: 'karte', ks: wahl(3) }); return 'Du wachst mit dem Gesicht im Wasser auf. Das Lied kannst du jetzt.'; } },
    { l: 'Mitsingen', w: 'See +1, heile 12', f: () => { G.see++; heil(12); return 'Zweistimmig klingt es weniger gefährlich.'; } },
    { l: 'Ohren zuhalten', w: '', f: () => 'Du summst etwas Falsches und gehst schneller.' }] },
  bauern: { t: 'Fliehende Familie', x: 'Ein Karren steckt im Schlick. Darauf ein Schrank, eine Ziege und vier Menschen, die nicht mehr können.', k: [1, 2, 3], o: [
    { l: 'Den Karren herausziehen', w: 'Küste +1, verliere 6 Leben, heimliches Geschenk', f: () => { G.kueste++; schaden(6); trank(); return 'Die Großmutter steckt dir eine Flasche zu. „Nicht vor dem Essen“, sagt sie.'; } },
    { l: 'Den Schrank eintauschen', w: '5 Treibholz für 30 Taler', b: () => G.taler >= 30, f: () => { G.taler -= 30; G.holz += 5; return 'Ohne den Schrank rollt der Karren. Die Ziege sieht dich an, als wüsste sie etwas.'; } }] },
  kirchenbuch: { t: 'Das Verzeichnis', x: 'Ein Kirchenbuch, aufgeschlagen auf einem Stein. Die Seite von heute ist noch leer. Eine Feder liegt bereit.', k: [3, 4, 5], o: [
    { l: 'Deinen Namen eintragen', w: 'Verliere 10 maximales Leben, seltenes Relikt', f: () => { maxhp(-10); relikt(ziehRelikt(3)); return 'Die Tinte ist warm. Du stehst jetzt in guter Gesellschaft.'; } },
    { l: 'Einen Namen streichen', w: 'Entferne 2 Karten', f: () => { G.q.push({ t: 'weg', n: 2 }); return 'Irgendwo atmet jemand auf. Du fühlst dich leichter.'; } }] },
  glockenschlag: { t: 'Zwölf Schläge', x: 'Die Glocke schlägt zwölf, dabei ist es nicht einmal Abend. Beim dreizehnten Schlag steht die Zeit.', k: [3, 4, 5], o: [
    { l: 'Die Zeit nutzen', w: 'Verbessere 2 Karten', f: () => { G.q.push({ t: 'verb', n: 2 }); return 'Du schleifst, flickst und übst. Dann fällt der Tropfen zu Ende, der in der Luft hing.'; } },
    { l: 'In der Stille schlafen', w: 'Heile vollständig, Heimweh kommt in dein Deck', f: () => { G.hp = G.max; karte('heimweh'); return 'Du träumst von einer Küche mit Licht. Das Aufwachen tut weh.'; } }] },
  moorlicht: { t: 'Zwei Lichter', x: 'Links ein warmes Licht, rechts ein kaltes. Beide winken.', k: [3, 4], o: [
    { l: 'Dem warmen folgen', w: 'Sicher oder teuer', f: () => { if (R() < .6) { heil(20); return 'Eine Köhlerhütte, und die Suppe ist echt.'; } schaden(12); return 'Ein Irrwisch. Natürlich ein Irrwisch.'; } },
    { l: 'Dem kalten folgen', w: 'Gefährlich, aber lohnend', f: () => { schaden(9); relikt(ziehRelikt()); return 'Ein Grab mit brennender Kerze. Der Tote hat etwas für dich aufgehoben.'; } },
    { l: 'Im Dunkeln bleiben', w: '4 Treibholz', f: () => { G.holz += 4; return 'Du stolperst über einen ganzen Stapel Bohlen. Auch eine Art Glück.'; } }] },
  markt: { t: 'Der Markt von Rungholt', x: 'Die Stände sind gedeckt, die Händler lächeln, und niemand atmet. Alles kostet dasselbe: etwas von dir.', k: [5], o: [
    { l: 'Mit Kraft bezahlen', w: '12 maximales Leben für 2 Relikte', f: () => { maxhp(-12); relikt(ziehRelikt()); relikt(ziehRelikt()); return 'Sie wickeln alles in Seetang ein.'; } },
    { l: 'Mit Gold bezahlen', w: 'Alle Taler: heile vollständig, verbessere 3 Karten', b: () => G.taler >= 60, f: () => { G.taler = 0; G.hp = G.max; G.q.push({ t: 'verb', n: 3 }); return 'Zum ersten Mal seit Jahrhunderten klingelt die Kasse.'; } },
    { l: 'Alles umwerfen', w: 'Küste +1 oder See +1, was bei dir schwerer wiegt', f: () => { if (G.kueste >= G.see) G.kueste++; else G.see++; return 'Die Händler sehen dir nach. Einer applaudiert.'; } }] },
  ausguck: { t: 'Der alte Ausguck', x: 'Eine Leiter aus Walknochen führt auf ein Gerüst. Von oben müsste man weit sehen können.', o: [
    { l: 'Hinaufklettern', w: 'Kann klappen: 2 Relikte zur Wahl. Kann schiefgehen.', f: () => { if (R() < .65) { G.q.push({ t: 'relikt', rs: [ziehRelikt(0, 1), ziehRelikt(0, 1)] }); return 'Du siehst Rungholt. Und zwei Dinge, die dort oben jemand vergessen hat.'; } schaden(10); return 'Die siebte Sprosse war keine.'; } },
    { l: 'Das Gerüst abbauen', w: '5 Treibholz', f: () => { G.holz += 5; return 'Gutes Holz. Die Aussicht hätte nur Angst gemacht.'; } }] },
  grab: { t: 'Ein Grab mit deinem Namen', x: 'Der Stein ist alt, der Name ist deiner. Das Datum ist verwittert, aber die Blumen sind frisch.', k: [4, 5], o: [
    { l: 'Graben', w: 'Erhalte Reue und 15 maximales Leben', f: () => { karte('reue'); maxhp(15); return 'Der Sarg ist leer, bis auf deine Stiefel. Sie passen.'; } },
    { l: 'Die Blumen gießen', w: 'Heile 20', f: () => { heil(20); return 'Es gehört sich so.'; } }] }
};

const ERFOLGE = {
  boss1: ['Aus dem Schlick', 'Besiege den Schlickfürsten'], boss3: ['Wrackbergung', 'Besiege die Wrackmutter'],
  sieg: ['Trockenen Fußes', 'Beende eine Kampagne'], siegD: ['Spatenrecht', 'Gewinne als Deichwacht'], siegS: ['Strandrecht', 'Gewinne als Strandräuberin'], siegG: ['Geläut', 'Gewinne als Glöcknerin'],
  enden: ['Vier Lieder', 'Erlebe alle vier Enden'], ohne: ['Drei Lichter', 'Gewinne, ohne eine Laterne zu verlieren'], klein: ['Leichtes Gepäck', 'Gewinne mit höchstens 20 Karten'], gross: ['Schwere Ladung', 'Gewinne mit mindestens 45 Karten'],
  heil: ['Unberührt', 'Besiege einen Boss, ohne in diesem Kampf Leben zu verlieren'], hundert: ['Grundsee', 'Verursache mindestens 100 Schaden in einer Runde'], bau: ['Dorfgründung', 'Errichte 6 Bauten in einer Kampagne'], sturm4: ['Windstärke neun', 'Gewinne auf Sturmstufe 4 oder höher'], sturm8: ['Trutz, Blanke Hans', 'Gewinne auf Sturmstufe 8']
};
const STUFEN = [0, 25, 60, 105, 160, 225, 300, 385, 480, 600];
