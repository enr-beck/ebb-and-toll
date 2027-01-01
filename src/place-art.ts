/* Pictures of the places, as SVG of 320 x 80. Everyone who meets you there looks to the left, you stand on
   the left yourself. */
import { heroDrawing, l, o, p, spriteDrawing } from './art.ts';
import { type BuildingId, BUILDINGS, type EventId, type HeroId, type IsleId } from './content.ts';
import {
  bag,
  barrel,
  bell,
  book,
  bottle,
  coin,
  crate,
  facing,
  hull,
  DAY,
  disc,
  dyke,
  EARTH_DARK,
  EVENING,
  figure,
  flame,
  FOAM,
  GLOW,
  GRASS,
  GRASS_DARK,
  house,
  LANTERN,
  leaf,
  mud,
  NIGHT,
  OYSTERCATCHER,
  put,
  rain,
  sailor,
  sea,
  SEA,
  SEA_DARK,
  SHIP,
  sky,
  SPADE,
  splash,
  STEEL_DARK,
  STORM,
  storm,
  tufts,
  WOOD,
  WOOD_DARK,
  woman,
} from './things.ts';

/* ---------- Things only found here ---------- */

const wide = (...drawings: string[]) => `<g transform="scale(2 1)">${drawings.join('')}</g>`;
const table = (x: number, y: number) =>
  p(`M${x - 40} ${y - 20}H${x + 40}V${y - 15}H${x - 40}z`, WOOD) +
  l(`M${x - 34} ${y - 15}V${y}M${x + 34} ${y - 15}V${y}`, WOOD_DARK, 4);
const awning = (x: number, y: number, tone: string) =>
  l(`M${x - 40} ${y - 52}V${y}M${x + 40} ${y - 52}V${y}`, WOOD_DARK, 4) +
  [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const left = x - 48 + i * 16;
      return p(
        `M${left + 3} ${y - 64}H${left + 13}L${left + 16} ${y - 48}Q${left + 8} ${y - 41} ${left} ${y - 48}z`,
        i % 2 ? '#efe6cc' : tone,
      );
    })
    .join('');
const reeds = (x: number, y: number) =>
  l(`M${x} ${y}q-2 -14 -6 -22M${x + 4} ${y}V${y - 26}M${x + 8} ${y}q2 -12 7 -20`, GRASS_DARK, 2.4);
const town = (y: number, tone: string) =>
  p(
    `M176 ${y}V${y - 22}l12 -12 12 12v-8l10 -12 10 12v10h8V${y - 42}l10 -22 10 22v22l12 -12 12 12v-6l10 -10 10 10v20l10 -8 12 8V${y}z`,
    tone,
  ) + [188, 210, 262, 284].map((x) => p(`M${x - 2} ${y - 14}h4v6h-4z`, GLOW)).join('');
/* A church tower that shines up through the water, only the cock on top is clear to see */
const sunkenTower = (x: number, y: number, size: number) =>
  put(
    x,
    y,
    0,
    size,
    `<g opacity=".7">${p('M-9 0V-24H9V0z', '#7fb5a4')}${p('M3 0V-24H9V0z', '#4d8a84')}${p('M-11 -24L0 -42 11 -24z', '#3c7478')}${p('M-3 -10V-17Q0 -21 3 -17V-10z', '#245a62')}</g>` +
      l('M0 -41V-47', '#a3731f', 1.6) +
      p(
        'M-9 -54L-5 -57Q-2 -57 -1 -52Q2 -51 4 -55Q3 -62 10 -62Q7 -59 12 -58Q9 -56 11 -53Q8 -46 2 -45Q-5 -45 -5 -53z',
        '#f2c14e',
      ),
  );
/* Her head on the pillow, with a nightcap */
const SOW =
  p('M252 32L249 22 260 28zM274 30L280 21 282 33z', '#c77f78') +
  o(266, 42, 17, 14, '#e8a79c') +
  p('M250 34Q256 20 270 22Q286 22 294 42L286 40Q276 30 250 34z', '#f3ead2') +
  o(295, 44, 3.4, 3.4, '#e2492f') +
  o(256, 46, 8, 6, '#d48a80') +
  o(253, 46, 1.4, 2, '#7a4038') +
  o(258.5, 46, 1.4, 2, '#7a4038') +
  l('M259 38q2.500 2 5 0M270 38q2.500 2 5 0', '#3c2a22', 1.8) +
  l('M258 53q6 3 11 -1', '#7a4038', 1.5);
const TUNIC = ['#7d8a5a', '#525d3c'] as const;
const NAVY = ['#4d6f7a', '#2c4650'] as const;
const RUST = ['#a8543a', '#62301f'] as const;
const DROWNED = ['#5b7f86', '#2e474c'] as const;

/* ---------- Pictures ---------- */

/* The hero as a drawing */
type Picture = (hero: string) => string;
const you = (hero: string, x = 56, y = 68) => figure(x, y, 0.29, hero);

const EVENTS: Record<EventId, Picture> = {
  tideway: (hero) =>
    wide(sky(EVENING), mud(50)) +
    disc(240, 18, 9) +
    p('M132 46H170L214 80H104z', EARTH_DARK) +
    p('M138 48H166L200 80H114z', SEA) +
    l('M136 56q8 -4 16 0t18 0M128 67q10 -4 20 0t22 0 14 0', FOAM, 2) +
    you(hero) +
    crate(250, 62, 0.95) +
    coin(228, 63) +
    coin(276, 64),
  porridge: (hero) =>
    wide(sky(NIGHT), mud(54)) +
    o(160, 50, 60, 34, GLOW, 'opacity=".14"') +
    you(hero) +
    put(160, 64, 0, 0.6, l('M-22 2L20 -6M-20 -6L22 2', WOOD_DARK, 6) + flame(1)) +
    p('M196 56H220Q218 67 208 67T196 56z', '#8d7350') +
    o(208, 56, 12, 3, '#efe6cc') +
    facing(
      246,
      68,
      0.19,
      sailor('#6b7a4a', '#454f30') +
        p('M72 44Q84 -14 126 -6Q118 8 130 46Q100 30 72 44z', '#d8402c'),
    ),
  footprints: (hero) =>
    wide(sky(EVENING), mud(46)) +
    disc(160, 24, 12) +
    [92, 110, 128, 146, 164, 182, 200, 218]
      .map((x, i) => o(x, 64 + (i % 2) * 5, 5, 2.2, EARTH_DARK))
      .join('') +
    you(hero) +
    figure(246, 66, 0.28, woman('#5f8f8c', '#3b6668', '#3c2a22')),
  altar: (hero) =>
    wide(sky(STORM), mud(54)) +
    o(222, 40, 56, 32, GLOW, 'opacity=".16"') +
    you(hero) +
    p('M184 50H262V57H184z', '#b9a183') +
    l('M192 57L188 70M254 57L258 70M206 50L198 20M240 50L250 18M198 26H250', '#8b7459', 5) +
    bottle(206, 50, '#4f8a72') +
    bottle(238, 50, '#a8432f') +
    o(222, 42, 8, 7.5, '#efe6cc') +
    p('M217 46H227V51H217z', '#efe6cc') +
    o(219, 42, 2.2, 2.6, '#22312f') +
    o(225, 42, 2.2, 2.6, '#22312f') +
    p('M194 50q-3 -6 0 -10 4 5 0 10zM250 50q-3 -6 0 -10 4 5 0 10z', '#ffcf70'),
  sealedChest: (hero) =>
    wide(sky(NIGHT), mud(54)) +
    you(hero) +
    p('M196 68V42Q196 26 212 26H256Q272 26 272 42V68z', WOOD) +
    p('M252 68V26H256Q272 26 272 42V68z', WOOD_DARK) +
    l('M196 44H272M210 27V68M258 27V68', '#3c4a4a', 4) +
    o(234, 46, 9, 9, '#a92d1a') +
    p('M230 51V43H232V40L234 37 236 40V43H238V51z', '#f0c9a6') +
    l('M182 36L174 32M182 48H172M184 24L178 18M286 36L294 32M286 48H296M284 24L290 18', GLOW, 2.6),
  freshWater: (hero) =>
    wide(sky(DAY), mud(54)) +
    disc(120, 18, 9) +
    you(hero) +
    l('M200 48V18M260 48V18', WOOD_DARK, 5) +
    p('M190 20L230 2 270 20z', '#8b6039') +
    l('M230 18V36', '#d8c8a0', 2) +
    p('M223 36H237L235 47H225z', WOOD) +
    p('M192 46H268V68H192z', '#8d9791') +
    p('M246 46H268V68H246z', '#626f6c') +
    o(230, 46, 38, 6, '#a9b3ae') +
    o(230, 46, 31, 4, '#6fc0c0') +
    coin(216, 46) +
    coin(240, 47) +
    reeds(286, 68),
  forge: (hero) =>
    wide(p('M0 0H160V80H0z', '#2a1d18')) +
    l(
      'M20 80Q30 20 90 -6M90 80Q96 24 140 -6M230 80Q224 24 180 -6M300 80Q290 20 230 -6',
      '#4f3628',
      9,
    ) +
    p('M0 66H320V80H0z', '#3a281f') +
    o(224, 46, 70, 40, '#ff9a4a', 'opacity=".2"') +
    you(hero) +
    p('M196 68V50H250V68z', '#6a6f6c') +
    `<g transform="translate(222 52)">${flame(0.7)}</g>` +
    p('M130 44H172L166 52H158V62H168V68H134V62H144V52Q132 52 130 44z', STEEL_DARK) +
    facing(276, 70, 0.31, sailor('#5d4a3c', '#382b22') + l('M82 53H124', '#efe6cc', 9)),
  deadGamblers: (hero) =>
    wide(sky(NIGHT), mud(54)) +
    disc(120, 18, 8) +
    you(hero) +
    facing(178, 66, 0.26, spriteDrawing('human', DROWNED)) +
    facing(272, 66, 0.26, spriteDrawing('human', ['#47506f', '#242a40'])) +
    facing(226, 60, 0.3, spriteDrawing('human', ['#6c7f74', '#3c4a45'])) +
    barrel(226, 74, 1.1) +
    o(226, 44, 17, 4, '#c69a68') +
    put(220, 43, 60, 0.36, leaf(0, 0, 0, '#a8452f')) +
    put(232, 43, 100, 0.36, leaf(0, 0, 0)) +
    coin(238, 45),
  children: (hero) =>
    wide(sky(DAY), sea(44)) +
    p('M0 68Q150 46 320 60V80H0z', '#e0c48e') +
    you(hero) +
    p('M180 66Q196 46 224 46T270 66z', '#bd9c66') +
    l('M224 46V34', WOOD_DARK, 1.6) +
    p('M224 34L234 37 224 41z', '#e2492f') +
    figure(176, 68, 0.16, sailor('#c98a3f', '#8d5d26')) +
    facing(282, 68, 0.13, woman('#a8543a', '#62301f', '#c9a25a')),
  pilot: (hero) =>
    wide(sky(EVENING), mud(50)) +
    you(hero) +
    facing(230, 68, 0.3, sailor(...NAVY)) +
    p('M252 30L296 24 300 50 256 56z', '#efe6cc') +
    l('M260 46Q268 34 278 42T294 34', '#c9402a', 2, 'stroke-dasharray="4 3"') +
    l('M262 36q5 -4 10 0', SEA, 1.8) +
    l('M150 68V30', WOOD_DARK, 4) +
    p('M136 32H166L172 37 166 42H136z', WOOD),
  stillPool: (hero) =>
    wide(sky(NIGHT), mud(44)) +
    disc(226, 16, 9) +
    o(140, 66, 100, 12, '#5d96a0') +
    o(140, 65, 92, 9, '#9cc7c9') +
    figure(96, 60, 0.27, hero) +
    `<g opacity=".5" transform="translate(0 122) scale(1 -1)">${figure(96, 60, 0.27, hero)}</g>` +
    reeds(250, 68) +
    reeds(32, 70),
  peddler: (hero) =>
    wide(sky(DAY), mud(52)) +
    you(hero) +
    facing(232, 68, 0.3, woman('#8a5a7a', '#5b3852', '#b8b2aa')) +
    p('M198 44H250V54H198z', WOOD) +
    l('M200 44L221 37M248 44L242 37', '#4a3526', 2) +
    bottle(206, 44, '#4f8a72') +
    bottle(216, 44, '#a8432f') +
    o(229, 42, 5, 3, '#d8c8a0') +
    o(240, 40, 4, 4, '#e8b84a') +
    bag(286, 68),
  siren: (hero) =>
    wide(sky(NIGHT), sea(50, '#2b6a70', '#1d4a52')) +
    disc(250, 20, 12) +
    p('M0 80V56Q60 44 130 66T170 80z', '#a98a62') +
    you(hero, 50, 62) +
    p('M196 68Q210 46 236 48Q262 50 272 68z', '#55656a') +
    facing(228, 56, 0.25, woman('#6fb5a8', '#3f8078', '#c9774a')) +
    p('M232 52Q262 54 276 44L290 38 286 50 292 60 276 54Q254 66 230 58z', '#4f9a8c') +
    l('M168 24v14M168 24l9 -3v14M146 38v11M146 38l7 -2v11', '#f3ead2', 2) +
    o(165.5, 38, 3, 2.4, '#f3ead2') +
    o(174.5, 35, 3, 2.4, '#f3ead2') +
    o(143.8, 49, 2.6, 2, '#f3ead2') +
    o(150.8, 47, 2.6, 2, '#f3ead2'),
  refugees: (hero) =>
    wide(sky(STORM), rain(), mud(54)) +
    you(hero) +
    `<g transform="rotate(4 230 60)">${p('M176 48H256V58H176z', WOOD)}${p('M196 18H226V48H196z', '#6b4a33')}${p('M216 18H226V48H216z', '#452e1f')}${o(210, 33, 1.6, 1.6, GLOW)}${p('M232 48V38Q232 32 240 32H248L252 26 254 34 250 40V48z', '#efe9da')}</g>` +
    `<circle cx="192" cy="64" r="10" fill="none" stroke="${WOOD_DARK}" stroke-width="4"/><circle cx="240" cy="66" r="10" fill="none" stroke="${WOOD_DARK}" stroke-width="4"/>` +
    facing(160, 70, 0.24, sailor(...TUNIC)) +
    facing(276, 70, 0.25, woman('#7a5a4a', '#523b30', '#3c2a22')) +
    facing(296, 71, 0.15, sailor(...RUST)),
  register: (hero) =>
    wide(sky(EVENING), mud(56)) +
    disc(150, 22, 10) +
    you(hero) +
    p('M188 70L196 44H264L274 70z', '#8d9791') +
    p('M246 44H264L274 70H252z', '#626f6c') +
    book(230, 46, 1.25) +
    l('M262 40L276 12', '#f4f7f4', 3) +
    p('M276 12Q286 2 288 -4Q276 0 270 14z', '#f4f7f4'),
  twelveStrokes: (hero) =>
    wide(sky(EVENING), mud(56)) +
    you(hero) +
    l('M190 70L204 4M270 70L256 4M196 8H264', WOOD_DARK, 6) +
    bell(230, 54, 1.05) +
    l(
      'M182 20Q172 34 180 48M168 14Q154 34 166 54M278 20Q288 34 280 48M292 14Q306 34 294 54',
      GLOW,
      3,
    ) +
    `<circle cx="132" cy="28" r="15" fill="#f2ead2" stroke="#6b5a3a" stroke-width="2.500"/>` +
    l('M132 28V17M132 28L134 18', '#33474b', 2.4),
  twoLights: (hero) =>
    wide(sky(NIGHT), mud(56)) +
    figure(160, 70, 0.29, hero) +
    l('M132 74Q96 64 62 60M188 74Q224 64 258 60', '#927462', 4, 'stroke-dasharray="6 7"') +
    figure(52, 62, 0.28, spriteDrawing('wisp', ['#ffe08a', '#e88a3a'])) +
    figure(268, 62, 0.28, spriteDrawing('wisp', ['#c9f4ff', '#4a9ac0'])),
  market: (hero) =>
    wide(p('M0 0H160V80H0z', '#1b3f4a'), p('M0 66H160V80H0z', '#264d5a')) +
    town(66, '#234a56') +
    you(hero) +
    facing(150, 68, 0.27, spriteDrawing('human', DROWNED)) +
    facing(252, 68, 0.27, spriteDrawing('human', ['#8a3f4e', '#471c26'])) +
    table(150, 74) +
    table(252, 74) +
    awning(150, 72, '#5d5794') +
    awning(252, 72, '#a8452f') +
    coin(136, 52) +
    bottle(150, 54, '#4f8a72') +
    o(164, 51, 4, 4, '#a6d6d4') +
    put(244, 54, 0, 0.3, LANTERN) +
    bottle(262, 54, '#a8432f'),
  lookout: (hero) =>
    wide(sky(DAY), sea(54), p('M0 80V62Q40 52 90 62T160 70V80z', GRASS)) +
    disc(110, 18, 9) +
    you(hero) +
    l('M206 68L216 22M262 68L252 22M210 50H258M214 34L256 50M254 34L212 50', WOOD_DARK, 4) +
    p('M204 18H264V24H204z', WOOD) +
    l('M204 18V6H264V18', WOOD_DARK, 2.6) +
    l(
      'M186 70L206 20M196 72L216 22M189 62H199M192 54H202M195 46H205M198 38H208M201 30H211',
      '#efe6cc',
      3,
    ) +
    l('M284 20q5 -5 9 0q5 -5 9 0M160 14q4 -4 7 0q4 -4 7 0', '#33474b', 2),
  ownGrave: (hero) =>
    wide(sky(EVENING), mud(56)) +
    tufts([176, 68], [282, 66]) +
    you(hero) +
    p('M206 66V30Q206 12 230 12Q254 12 254 30V66z', '#8d9791') +
    p('M240 66V14Q254 18 254 30V66z', '#626f6c') +
    l('M216 32H242M220 40H238', '#4d5a59', 2.6) +
    l('M230 18V27M226 21H234', '#4d5a59', 2.4) +
    p('M192 70Q230 56 270 70z', EARTH_DARK) +
    l('M212 66V56M222 66V53M232 66V57', GRASS_DARK, 1.8) +
    o(212, 55, 3.4, 3.4, '#f0c9d6') +
    o(222, 52, 3.4, 3.4, '#f4e6a6') +
    o(232, 56, 3.4, 3.4, '#e2492f'),
  sickbed: (hero) =>
    wide(p('M0 0H160V80H0z', '#4a3327')) +
    l('M0 22H320M0 46H320M50 0V22M120 22V46M90 46V66M210 0V22', '#614536', 2) +
    p('M0 66H320V80H0z', '#33231b') +
    o(118, 38, 46, 34, GLOW, 'opacity=".16"') +
    facing(166, 66, 0.27, sailor(...TUNIC)) +
    facing(206, 62, 0.27, sailor(...RUST)) +
    you(hero) +
    /* The bed, with its head on the right */
    p('M286 20Q294 14 300 20V72H286z', WOOD_DARK) +
    p('M168 56H292V66H168z', WOOD) +
    p('M162 42H170V74H162z', WOOD_DARK) +
    p('M246 57Q242 44 258 42H284Q292 48 288 57z', '#c3bda6') +
    SOW +
    p('M170 58Q170 42 190 40Q216 30 238 42Q246 48 246 58z', '#5d7f9a') +
    p('M226 36Q240 40 246 58H236Q236 46 226 36z', '#efe6cc') +
    l('M188 41Q184 50 186 57M208 36Q206 48 208 57', '#42607a', 2) +
    put(118, 74, 0, 0.7, table(0, 0)) +
    p('M116 46H120V60H116z', '#f3ead2') +
    p('M118 34Q123 41 118 46Q113 41 118 34z', '#ffcf70') +
    barrel(306, 78, 0.7),
  sunkenTowers: (hero) =>
    wide(sky(DAY), p('M0 24H160V80H0z', '#4f9c94'), p('M0 48Q80 40 160 48V80H0z', '#2f7478')) +
    disc(250, 12, 7) +
    sunkenTower(178, 80, 0.8) +
    sunkenTower(222, 92, 1.05) +
    sunkenTower(268, 80, 0.75) +
    sunkenTower(300, 84, 0.9) +
    l('M166 34q8 -3 16 0t16 0M236 30q8 -3 16 0t16 0M276 42q8 -3 16 0t16 0', FOAM, 1.6) +
    you(hero, 58, 62) +
    facing(108, 62, 0.28, sailor(...NAVY)) +
    hull(80, 68, 0.95) +
    l('M8 76q10 -4 20 0t20 0 20 0 20 0 20 0 20 0 20 0', FOAM, 2),
};

/* The green top of a hallig, with its worn edge towards the sea */
const marsh = (y: number, light = GRASS, dark = GRASS_DARK) =>
  p(`M0 ${y + 5}Q90 ${y - 4} 190 ${y - 2}T320 ${y + 3}V80H0z`, light) +
  p('M0 77Q50 72 100 76T200 75 320 76V80H0z', dark);
const gull = (x: number, y: number, size = 1) =>
  put(x, y, 0, size, l('M-9 -3Q-4 -7 0 0Q4 -7 9 -3', '#f8fbf7', 2.6));
const nest = (x: number, y: number) =>
  o(x, y, 10, 3.4, '#8d7350') +
  [-4, 0.5, 5].map((dx) => o(x + dx, y - 2, 2.6, 3.2, '#e6dcc0')).join('');
const cross = (x: number, y: number, turn = 0, size = 1) =>
  put(x, y, turn, size, l('M0 2V-22M-7 -15H7', '#4f3420', 3.6));
/* What matters is in the right half, which is also the picture in the chronicle. */
const ISLES: Record<IsleId, Picture> = {
  birds: (hero) =>
    wide(sky(DAY), sea(48)) +
    disc(120, 16, 8) +
    marsh(58) +
    house(296, 60, 0.8) +
    [
      [176, 14, 1],
      [198, 24, 0.8],
      [214, 10, 1.1],
      [262, 16, 1],
      [284, 28, 0.8],
      [304, 12, 1],
      [88, 24, 0.9],
    ]
      .map(([x = 0, y = 0, size]) => gull(x, y, size))
      .join('') +
    tufts([150, 66], [258, 66], [312, 70]) +
    nest(196, 70) +
    nest(266, 73) +
    you(hero) +
    facing(232, 71, 0.27, OYSTERCATCHER),
  biike: (hero) =>
    wide(sky(NIGHT), sea(50, '#2b6a70', '#1d4a52')) +
    marsh(58, '#4c6238', '#33452a') +
    o(238, 44, 74, 44, '#ffb35c', 'opacity=".16"') +
    o(238, 50, 42, 30, '#ffb35c', 'opacity=".22"') +
    you(hero) +
    l('M206 72L254 54M214 54L270 72M222 72L240 44M254 72L236 44', WOOD_DARK, 6) +
    `<g class="fire">${put(226, 68, 0, 0.9, flame(1))}${put(252, 68, 0, 0.95, flame(1))}${put(239, 64, 0, 1.3, flame(1))}</g>` +
    figure(186, 70, 0.22, sailor(...RUST)) +
    facing(288, 70, 0.22, woman('#5f8f8c', '#3b6668', '#c9a25a')) +
    facing(308, 72, 0.15, sailor(...TUNIC)),
  bailiff: (hero) =>
    wide(sky(STORM), rain(), sea(50)) +
    marsh(58) +
    house(286, 62, 1.35) +
    you(hero) +
    crate(186, 72, 0.7) +
    barrel(206, 73, 0.75) +
    crate(312, 76, 0.6) +
    l('M166 70V34', WOOD_DARK, 4) +
    p('M152 34H180V46H152z', WOOD) +
    l('M157 38H175M157 42H170', '#4f3420', 1.6) +
    facing(238, 71, 0.32, spriteDrawing('human', ['#4d6f7a', '#26343f'])) +
    coin(226, 74) +
    coin(252, 75),
  nameless: (hero) =>
    wide(sky(EVENING), sea(48)) +
    disc(262, 30, 11) +
    marsh(56) +
    cross(178, 63, -4, 0.75) +
    cross(210, 62, 3, 0.75) +
    cross(246, 62, -2, 0.75) +
    cross(302, 64, 4, 0.75) +
    cross(194, 75, 4, 1.25) +
    cross(230, 74, -5, 1.25) +
    cross(284, 74, 3, 1.25) +
    `<circle cx="222" cy="60" r="3" fill="none" stroke="#f2c14e" stroke-width="1.800"/>` +
    tufts([212, 75], [306, 75]) +
    put(258, 69, 0, 0.5, LANTERN) +
    you(hero),
};

/* At the end of the chapters 1 to 4 */
const TURNING_POINTS: readonly Picture[] = [
  (hero) =>
    wide(sky(EVENING), mud(54)) +
    you(hero, 46) +
    hull(226, 62, 0.95) +
    facing(210, 48, 0.2, sailor(...NAVY)) +
    facing(262, 46, 0.2, sailor(...RUST)) +
    figure(138, 66, 0.24, woman('#4f9a8c', '#2f6f68', '#6b8a4a')) +
    l(
      'M112 34Q138 12 168 34M110 48Q138 40 168 50M114 62Q138 58 166 64M120 26L116 68M138 20V68M156 26L162 68M168 34L200 30',
      '#d8c8a0',
      1.8,
    ),
  (hero) =>
    wide(sky(STORM), storm(14, '#25343c'), rain(), dyke(40)) +
    p('M150 40H196L210 80H128z', EARTH_DARK) +
    p('M156 42H188L204 80H140z', SEA) +
    splash(172, 72, 0.7) +
    you(hero, 60, 54) +
    house(246, 56, 0.9) +
    house(278, 64, 0.8),
  (hero) =>
    wide(p('M0 0H160V80H0z', '#33241c')) +
    l('M0 20H320M0 44H320M60 0V20M180 20V44M110 44V66M260 0V20M280 44V66', '#4f3628', 2.4) +
    p('M0 66H320V80H0z', '#4f3628') +
    o(270, 30, 50, 40, GLOW, 'opacity=".14"') +
    `<circle cx="146" cy="30" r="15" fill="${SEA_DARK}" stroke="#a3731f" stroke-width="4"/>` +
    you(hero) +
    p('M184 48H286V54H184z', WOOD) +
    l('M192 54V72M278 54V72', WOOD_DARK, 5) +
    book(226, 46, 1.1) +
    put(270, 36, 0, 0.75, LANTERN),
  (hero) =>
    wide(p('M0 0H160V80H0z', '#1f4652'), p('M0 30Q60 20 160 28V80H0z', '#33646e')) +
    town(62, '#1d404c') +
    wide(p('M0 62Q80 56 160 62V80H0z', '#2a3b3b')) +
    you(hero) +
    facing(200, 70, 0.32, spriteDrawing('human', ['#d8a63e', '#93702c'])),
];

export const eventPicture = (id: EventId, hero: HeroId) => EVENTS[id](heroDrawing(hero));
export const islePicture = (id: IsleId, hero: HeroId) => ISLES[id](heroDrawing(hero));
/* Without the hero for the chronicle, and only fog for those that were not found yet */
export const isleView = (id: IsleId | null) =>
  `<svg class="view" viewBox="160 0 160 80" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${
    id
      ? ISLES[id]('')
      : wide(sky(STORM), sea(52)) +
        o(240, 50, 70, 11, '#9fb0b1', 'opacity=".5"') +
        o(210, 40, 44, 7, '#9fb0b1', 'opacity=".35"')
  }</svg>`;
export const turningPointPicture = (chapter: number, hero: HeroId) =>
  TURNING_POINTS[chapter - 1]?.(heroDrawing(hero)) ?? '';
export const campfirePicture = (hero: HeroId) =>
  wide(sky(NIGHT), mud(56)) +
  [30, 92, 210, 256, 300].map((x, i) => o(x, 10 + ((i * 7) % 16), 1.2, 1.2, '#fff')).join('') +
  disc(268, 20, 9) +
  o(160, 48, 96, 42, '#ffb35c', 'opacity=".16"') +
  o(160, 52, 56, 28, '#ffb35c', 'opacity=".2"') +
  figure(104, 68, 0.29, heroDrawing(hero)) +
  l('M134 72L184 62M138 62L182 72', WOOD_DARK, 7) +
  `<g class="fire">${put(160, 66, 0, 1.15, flame(1))}</g>` +
  p('M206 68Q208 58 222 58H246Q256 60 256 68z', '#8b6039') +
  put(226, 62, 20, 0.5, SPADE) +
  l('M206 70H262', WOOD_DARK, 5);
export const merchantPicture = (hero: HeroId) =>
  wide(sky(EVENING), mud(54)) +
  disc(112, 20, 9) +
  you(heroDrawing(hero)) +
  facing(214, 66, 0.28, woman('#3f6f62', '#28483f', '#8a3a24')) +
  table(214, 74) +
  awning(214, 72, '#a8452f') +
  bottle(190, 54, '#4f8a72') +
  bottle(200, 54, '#a8432f') +
  put(232, 46, 0, 0.5, LANTERN) +
  coin(216, 53) +
  coin(222, 53) +
  crate(280, 72, 0.8) +
  barrel(156, 74, 0.85);

/* ---------- The terp, 640 x 96, with what was built ---------- */

/* All of them stand on 0 0. */
const wall = (w: number, h: number, light = '#b9614a', dark = '#8a4433') =>
  p(`M${-w} 0V${-h}H${w}V0z`, light) + p(`M${w * 0.4} 0V${-h}H${w}V0z`, dark);
const roof = (w: number, y: number, h: number) =>
  p(`M${-w - 4} ${-y}L${-w * 0.6} ${-y - h}H${w * 0.6}L${w + 4} ${-y}z`, '#6b5440') +
  p(`M${w * 0.6} ${-y - h}L${w + 4} ${-y}H${w * 0.3}z`, '#453528');
const pane = (x: number, y: number) => p(`M${x} ${-y}h6v6h-6z`, GLOW);
/* x is the place on the terp, half how far the building reaches to both sides of it */
const BUILT: Record<BuildingId, { x: number; half: number; drawing: string }> = {
  boathouse: {
    x: 88,
    half: 19,
    drawing:
      wall(19, 16, '#8b6039', '#5f4028') +
      roof(19, 16, 13) +
      p('M-11 0V-11H7V0z', '#2b2019') +
      put(-43, 1, 0, 0.5, SHIP),
  },
  netHut: {
    x: 128,
    half: 13,
    drawing:
      wall(13, 15, '#a8774a', '#6f4a2d') +
      roof(13, 15, 11) +
      pane(-7, 11) +
      l('M17 0V-20M38 0V-20', WOOD_DARK, 2.6) +
      l('M17 -19Q28 -8 38 -19M17 -13Q28 -2 38 -13M22 -16V-6M28 -13V-3M33 -16V-6', '#d8c8a0', 1.3),
  },
  smokehouse: {
    x: 188,
    half: 13,
    drawing:
      wall(13, 19, '#7c7f78', '#565a55') +
      roof(13, 19, 11) +
      p('M-3 0V-10H5V0z', '#2b2019') +
      l('M2 -32q-5 -5 0 -9t0 -9M9 -31q-4 -5 0 -8', '#dfe6e2', 2.6, 'opacity=".6"'),
  },
  smithy: {
    x: 244,
    half: 17,
    drawing:
      wall(17, 18) +
      roof(17, 18, 12) +
      p('M8 -26H15V-38H8z', '#565a55') +
      p('M-12 0V-13H2V0z', '#2b2019') +
      p('M-9 0Q-10 -7 -5 -10Q0 -6 -1 0z', '#ff9a4a') +
      p('M20 -7H34L31 -4H29V0H24V-4Q20 -4 20 -7z', STEEL_DARK),
  },
  herbGarden: {
    x: 428,
    half: 25,
    drawing:
      p('M-22 0V-5H22V0z', EARTH_DARK) +
      [-17, -9, -1, 7, 15]
        .map(
          (x, i) =>
            l(`M${x} -5v-8M${x} -8l-3 -4M${x} -8l3 -4`, i % 2 ? '#a3b866' : GRASS_DARK, 2) +
            o(x, -14, 2.2, 2.2, ['#f0c9d6', '#f4e6a6', '#fff'][i % 3] ?? '#fff'),
        )
        .join('') +
      l('M-25 1V-8M25 1V-8M-25 -5H25', WOOD, 2),
  },
  chapel: {
    x: 372,
    half: 24,
    drawing:
      wall(13, 17, '#dfe4da', '#a9b3ae') +
      roof(13, 17, 11) +
      p('M-24 0V-28H-11V0z', '#efeee2') +
      p('M-27 -27L-17.500 -48 -8 -27z', '#47626a') +
      l('M-17.500 -48V-55M-20.500 -52H-14.500', '#33474b', 1.8) +
      p('M-20 -15Q-17.500 -21 -15 -15V-10H-20z', GLOW) +
      pane(-4, 12),
  },
  generalStore: {
    x: 486,
    half: 17,
    drawing:
      wall(17, 17, '#c98a5f', '#94603d') +
      roof(17, 17, 11) +
      p('M-16 -16H10L13 -10H-19z', '#e2492f') +
      p('M-8 -16H-2L-2 -10H-9zM4 -16H10L13 -10H6z', '#efe6cc') +
      pane(-10, 8) +
      barrel(25, 1, 0.42),
  },
  beacon: {
    x: 540,
    half: 9,
    drawing:
      o(0, -48, 18, 18, GLOW, 'opacity=".3"') +
      p('M-9 0L-6 -38H6L9 0z', '#efeee2') +
      p('M2 0V-38H6L9 0z', '#b9beb4') +
      p('M-8 -12H8L7.500 -21H-7.500z', '#c9402a') +
      p('M-5 -40H5V-52H-5z', GLOW) +
      p('M-8 -51L0 -60 8 -51zM-9 -41H9V-37H-9z', '#33474b'),
  },
  sluice: {
    x: 586,
    half: 19,
    drawing:
      p('M-19 2V-19H-9V2zM9 2V-19H19V2z', '#8d9791') +
      p('M-9 2V-12H9V2z', WOOD) +
      l('M-9 -5H9M0 -12V2', WOOD_DARK, 1.6) +
      l('M-20 -20H20M0 -20V-12', '#33474b', 3),
  },
  boardwalk: {
    x: 631,
    half: 26,
    drawing:
      p('M-26 -6H34V-2H-26z', WOOD) +
      l('M-18 -2V9M0 -2V9M20 -2V9', WOOD_DARK, 3) +
      l('M-14 -6V-2M-2 -6V-2M10 -6V-2M22 -6V-2', WOOD_DARK, 1.3),
  },
};
/* One building on its own */
export const buildingPicture = (id: BuildingId) => {
  const inWater = id === 'sluice' || id === 'boardwalk';
  const water = (y: number) => p(`M-200 ${y}H200V20H-200z`, SEA) + l(`M-200 ${y}H200`, FOAM, 1.6);
  const back = inWater ? '' : p('M-200 1Q0 -8 200 1V20H-200z', GRASS);
  const shore = water(-3) + p('M-34 20Q-26 -4 0 -4H200V20z', GRASS);
  /* The water covers the foot of what stands in it */
  const front = inWater ? water(id === 'boardwalk' ? 5 : 0) : '';
  return `<svg class="view" viewBox="-80 -64 160 74" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${p('M-200 -90H200V20H-200z', '#eab48d')}${p('M-200 -90H200V-40Q100 -50 0 -42T-200 -46z', '#c97f63')}${id === 'boathouse' ? shore : back}${BUILT[id].drawing}${front}</svg>`;
};

/* The top of the terp as points of curves: start, control point, end */
const HILL = [
  [36, 96, 110, 70, 190, 60],
  [190, 60, 270, 50, 310, 50],
  [310, 50, 355, 50, 400, 50],
  [400, 50, 480, 52, 540, 64],
  [540, 64, 600, 76, 624, 96],
] as const;
function groundAt(x: number) {
  const [x0, y0, x1, y1, x2, y2] = HILL.find((part) => x <= part[4]) ?? HILL[4];
  const at = (t: number, a: number, b: number, c: number) =>
    (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t ** 2 * c;
  let t = 0;
  while (t < 1 && at(t, x0, x1, x2) < x) t += 0.01;
  return at(t, y0, y1, y2);
}
/* On a slope, a building stands as low as its lower side, otherwise that side would hang in the air. */
const floorOf = ({ x, half }: { x: number; half: number }) =>
  Math.round(Math.max(groundAt(x - half), groundAt(x + half))) + 1;
/* The sites that are still free are marked out faintly. */
export const terpPicture = (built: readonly BuildingId[]) => {
  const site = (place: { x: number; half: number }) => {
    const { x } = place;
    const y = floorOf(place);
    return l(
      `M${x - 15} ${y}v-7M${x + 15} ${y}v-7M${x - 15} ${y - 5}H${x + 15}`,
      '#e9dcb4',
      1.6,
      'opacity=".55" stroke-dasharray="3 3"',
    );
  };
  return (
    `<g transform="scale(4 1)">${sky(EVENING)}</g>` +
    disc(124, 20, 9) +
    `<g transform="translate(0 4) scale(4 1)">${sea(72)}</g>` +
    p('M0 83H640V96H0z', SEA_DARK) +
    p('M36 96Q110 70 190 60T310 50H400Q480 52 540 64T624 96z', GRASS_DARK) +
    p('M52 92Q130 66 210 58T320 49H390Q450 50 510 60T596 92z', GRASS) +
    house(308, 51, 1.15) +
    (Object.keys(BUILDINGS) as BuildingId[])
      .map((id) => {
        const { x, drawing } = BUILT[id];
        /* The boardwalk lies over the water */
        const y = id === 'boardwalk' ? 85 : floorOf(BUILT[id]);
        return built.includes(id) ? put(x, y, 0, 1, drawing) : site(BUILT[id]);
      })
      .join('')
  );
};
