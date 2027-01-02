/* Pictures of the places, as SVG of 320 x 80. Everyone who meets you there looks to the left, you stand on
   the left yourself. */
import { heroDrawing, l, o, p, spriteDrawing } from './art.ts';
import { darker, dots, lighter, scatter } from './draw.ts';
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
  l(`M${x - 40} ${y - 19.5}H${x + 40}`, lighter(WOOD, 0.35), 1) +
  l(`M${x - 28} ${y - 17}H${x - 12}M${x + 4} ${y - 17}H${x + 24}`, WOOD_DARK, 0.8) +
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

/* Crossed logs in a ring of stones */
const campfireGround = () =>
  o(160, 72, 36, 5, EARTH_DARK, 'opacity=".7"') +
  [128, 138, 149, 172, 183, 193]
    .map((x, i) => o(x, 73 + (i % 2), 5.5, 3.6, i % 2 ? '#7d8683' : '#949d99'))
    .join('') +
  l('M134 72L184 62M138 62L182 72', WOOD_DARK, 7) +
  l('M136 70L182 61M140 61L180 70', WOOD, 1.6) +
  dots(
    [
      [134, 72, 2.6],
      [182, 72, 2.6],
    ],
    '#d9ae7c',
  ) +
  l('M150 68l6 -1M164 68l6 1', '#ff9a4a', 2);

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
    o(208, 68, 11, 2, EARTH_DARK, 'opacity=".6"') +
    p('M196 56H220Q218 67 208 67T196 56z', '#8d7350') +
    p('M211 56H220Q218 67 208 67Q212 62 211 56z', '#614c31') +
    l('M199 61H216', '#c9402a', 1.4) +
    o(208, 56, 12, 3, '#efe6cc') +
    o(208, 56, 3, 1, '#e8b84a') +
    l('M214 56L224 46', WOOD, 2) +
    l('M203 51q-3 -4 0 -7t0 -7M210 50q-3 -4 0 -7', '#fff', 1.4, 'opacity=".5"') +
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
    l('M196 52H252M196 60H252M200 35H250', '#7b5232', 1.2) +
    l('M200 30Q204 27.500 212 27.500H252', lighter(WOOD, 0.4), 1.4) +
    l('M196 44H272M210 27V68M258 27V68', '#3c4a4a', 4) +
    l('M197 43H256M209 29V66', '#8fa09e', 1) +
    dots(
      [
        [210, 34, 1.3],
        [210, 52, 1.3],
        [210, 62, 1.3],
        [258, 34, 1.3],
        [258, 52, 1.3],
        [258, 62, 1.3],
      ],
      '#c3d0ce',
    ) +
    o(234, 46, 9, 9, '#a92d1a') +
    p('M230 51V43H232V40L234 37 236 40V43H238V51z', '#f0c9a6') +
    l('M182 36L174 32M182 48H172M184 24L178 18M286 36L294 32M286 48H296M284 24L290 18', GLOW, 2.6),
  freshWater: (hero) =>
    wide(sky(DAY), mud(54)) +
    disc(120, 18, 9) +
    you(hero) +
    l('M200 48V18M260 48V18', WOOD_DARK, 5) +
    p('M190 20L230 2 270 20z', '#8b6039') +
    p('M230 2L270 20H244z', '#5f4028') +
    l('M202 18L226 6M214 18L229 7M226 18L231 7', '#6a4728', 1.2) +
    l('M230 18V36', '#d8c8a0', 2) +
    p('M223 36H237L235 47H225z', WOOD) +
    p('M192 46H268V68H192z', '#8d9791') +
    p('M246 46H268V68H246z', '#626f6c') +
    l(
      'M192 54H246M192 61H246M204 54V61M220 54V61M236 54V61M212 61V68M228 61V68M212 48V54M228 48V54',
      '#6f7c78',
      1,
    ) +
    l('M246 54H268M246 61H268M257 54V61', '#4d5a59', 1) +
    p('M192 68Q196 62 200 65T208 68zM250 68Q256 61 268 64V68z', '#5f8a62') +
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
    l(
      'M196 56H250M196 62H250M208 50V56M224 50V56M240 50V56M216 56V62M232 56V62M208 62V68M224 62V68M240 62V68',
      '#4a4f4c',
      1,
    ) +
    l('M196 50H250', '#8d9791', 2) +
    `<g transform="translate(222 52)">${flame(0.7)}</g>` +
    p('M130 44H172L166 52H158V62H168V68H134V62H144V52Q132 52 130 44z', STEEL_DARK) +
    l('M132 45H170M136 63H166', '#e6eeec', 1.2) +
    p('M152 52H158V62H168V68H156Q150 60 152 52z', '#6f8180') +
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
    l('M209 62V31Q209 15 229 15', '#c3ccc8', 1.4) +
    l('M246 24L242 31 247 36M212 50l5 3', '#4d5a59', 1.2) +
    p('M206 66V56Q210 54 212 58T218 66zM254 52Q249 56 250 66H254z', '#5f8a62') +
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
  lastShip: (hero) =>
    wide(sky(DUSK), sea(50)) +
    gables(4, 50, 3, 0.8) +
    put(232, 62, -2, 0.95, COG) +
    facing(262, 42, 0.17, woman('#3f6f78', '#28484f', '#2b211c')) +
    p('M0 62H168V80H0z', WOOD_DARK) +
    p('M0 62H168V66H0z', WOOD) +
    l('M24 66V80M70 66V80M118 66V80M160 66V80', '#3a2a20', 4) +
    l('M168 62L196 54', WOOD, 4) +
    you(hero, 46, 64) +
    figure(118, 64, 0.26, spriteDrawing('trader', ['#3f5b72', '#263a4c'])) +
    barrel(150, 64, 0.62) +
    bag(84, 62) +
    l('M168 74q8 -4 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0', FOAM, 1.8),
  sluiceGate: (hero) =>
    wide(sky(DUSK), storm(12, '#232838'), dyke(34)) +
    rain() +
    put(
      228,
      76,
      0,
      0.36,
      `<g transform="translate(-100 -194)">${spriteDrawing('gate', ['#8b6a4a', '#4f3826'])}</g>`,
    ) +
    you(hero) +
    facing(164, 72, 0.25, sailor(...RUST)) +
    put(284, 64, 0, 0.7, LANTERN),
  lastMass: (hero) =>
    wide(p('M0 0H160V80H0z', '#4a363c')) +
    [24, 92, 276]
      .map(
        (x) =>
          p(`M${x - 11} 46V18Q${x} 0 ${x + 11} 18V46z`, '#2b2029') +
          p(`M${x - 8} 43V19Q${x} 5 ${x + 8} 19V43z`, '#7fa6b8') +
          p(`M${x - 8} 30h8v13h-8zM${x} 19h8v11h-8z`, '#c9604a', 'opacity=".8"') +
          l(`M${x} 9V43M${x - 8} 30H${x + 8}`, '#2b2029', 1.4),
      )
      .join('') +
    l('M126 66V0M244 66V0', '#6b4a48', 9) +
    l('M123 66V0M241 66V0', '#8a6560', 2) +
    p('M0 66H320V80H0z', '#33272d') +
    o(186, 34, 60, 34, GLOW, 'opacity=".14"') +
    p('M156 50H216V66H156z', '#e9e0c8') +
    p('M152 46H220V51H152z', '#a8452f') +
    l('M162 51V60M172 51V58M182 51V60M192 51V58M202 51V60M212 51V58', GLOW, 2) +
    l('M186 46V24M179 31H193', GLOW, 3.4) +
    put(164, 46, 0, 0.8, CANDLE) +
    put(208, 46, 0, 0.8, CANDLE) +
    p('M196 46Q194 36 200 36Q206 36 204 46z', STEEL_DARK) +
    p('M196 46Q194 36 200 36L200 46z', '#e6eeec') +
    you(hero) +
    figure(240, 72, 0.27, spriteDrawing('singer', ['#e4dcc6', '#a89d83'])) +
    facing(292, 74, 0.24, woman('#5d7f9a', '#3f5b72', '#3c2a22')) +
    p('M264 66H320V71H264zM268 71H274V80H268zM308 71H314V80H308z', WOOD_DARK) +
    l('M264 66.5H320', WOOD, 1.6),
  dreamer: (hero) =>
    wide(sky(DUSK), rain()) +
    gables(100, 60, 7, 1.1) +
    cobbled(60) +
    you(hero) +
    figure(178, 72, 0.3, priest) +
    put(
      246,
      70,
      0,
      0.9,
      l('M0 0V-44', '#2b2029', 3) + `<g transform="translate(0 -40)">${LANTERN}</g>`,
    ) +
    p('M282 38q6 -7 12 0v8h-12z', '#3a2418') +
    o(288, 41, 3.4, 3.8, '#e3b590') +
    l('M286 43q2 2 4 0', '#7a3f30', 1),
  heiress: (hero) =>
    wide(p('M0 0H160V80H0z', '#5c444a')) +
    l('M0 20H320M0 46H320M44 0V20M150 20V46M96 46V66M250 0V20M298 20V46', '#73585c', 2) +
    p('M0 66H320V80H0z', '#3a2a28') +
    p('M128 6H168V40H128z', '#33272d') +
    p('M131 9H165V37H131z', '#3a4a60') +
    l('M148 9V37M131 23H165', '#8a6560', 2.4) +
    l(
      'M136 12l-3 8M146 14l-3 9M158 11l-3 8M154 26l-3 8M142 26l-3 8',
      '#cfe2e0',
      1,
      'opacity=".7"',
    ) +
    crate(290, 72, 0.95) +
    crate(284, 50, 0.7) +
    crate(118, 74, 0.7) +
    you(hero) +
    facing(226, 70, 0.3, woman('#7a3f52', '#4f2634', '#8a4a24')) +
    table(208, 76) +
    book(206, 54, 0.9) +
    put(236, 56, 0, 0.9, CANDLE) +
    coin(182, 54) +
    coin(187, 54) +
    coin(184, 51),
  flute: (hero) =>
    wide(sky(DUSK), storm(10, '#232838'), sea(52)) +
    rain() +
    p('M96 80Q150 44 214 40T320 64V80z', GRASS_DARK) +
    p('M110 80Q158 50 216 45T320 70V80z', GRASS) +
    house(268, 50, 0.9) +
    you(hero, 62, 72) +
    p('M0 72Q50 62 110 70T190 80H0z', GRASS_DARK) +
    put(200, 46, 0, 0.3, PIPER) +
    l('M166 20V9L174 6V16', GLOW, 1.6) +
    o(164, 20.5, 2.8, 2.1, GLOW) +
    o(172, 16.5, 2.8, 2.1, GLOW) +
    l('M152 32V22', GLOW, 1.6) +
    o(150, 32.5, 2.8, 2.1, GLOW),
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

/* ---------- Rungholt in its last night ---------- */

const DUSK: readonly [string, string] = ['#33384a', '#9a7568'];
/* Brick gables with light in them, from x on, standing at y */
const gables = (x: number, y: number, count: number, size = 1) =>
  Array.from({ length: count }, (_, i) => {
    const left = x + i * 30 * size;
    const high = (26 + ((i * 7) % 12)) * size;
    const wall = ['#6b4a48', '#7a5650', '#5c444a'][i % 3] ?? '#6b4a48';
    const w = 27 * size;
    return (
      p(
        `M${left} ${y}V${y - high}L${left + w / 2} ${y - high - 15 * size}L${left + w} ${y - high}V${y}z`,
        wall,
      ) +
      p(
        `M${left + w * 0.72} ${y}V${y - high - 7 * size}L${left + w} ${y - high}V${y}z`,
        '#2b2029',
        'opacity=".4"',
      ) +
      l(
        `M${left - 1.5} ${y - high + 1}L${left + w / 2} ${y - high - 15 * size}L${left + w + 1.5} ${y - high + 1}`,
        '#3d2f38',
        2.4 * size,
      ) +
      [0.2, 0.55]
        .flatMap((dx) => [0.25, 0.62].map((dy) => [left + w * dx, y - high + high * dy] as const))
        .map(([a, b]) => p(`M${a} ${b}h${5 * size}v${6 * size}h${-5 * size}z`, GLOW))
        .join('')
    );
  }).join('');
const cobbled = (y: number) =>
  p(`M0 ${y}H320V80H0z`, '#5a524c') +
  l(`M0 ${y}H320`, '#8a7c72', 1.4) +
  dots(
    Array.from({ length: 34 }, (_, i) => [(i * 47) % 320, y + 4 + ((i * 13) % (76 - y)), 3.4]),
    '#463f3c',
  );
/* A cog with a high board and its sail furled */
const COG =
  l('M0 -18V-84', WOOD_DARK, 4.5) +
  l('M-34 -66H34', WOOD_DARK, 3.4) +
  p('M-32 -65Q-16 -56 0 -64Q16 -56 32 -65L31 -70H-31z', '#efe3c6') +
  l('M-20 -69V-60M-6 -70V-62M8 -70V-61M22 -69V-60', '#a8916a', 1.4) +
  l('M0 -84L-50 -22M0 -84L52 -24', '#33272d', 1.1) +
  p('M0 -84L18 -80 0 -75z', '#c9402a') +
  p('M-60 -24Q-50 6 -30 8H34Q52 4 60 -28L44 -20H-44z', WOOD) +
  p('M34 8Q52 4 60 -28L44 -20H20Q38 -12 34 8z', WOOD_DARK) +
  p('M40 -22V-36H62V-26L44 -19z', '#8b6039') +
  l('M-54 -14Q0 -4 54 -16M-46 -4Q0 4 46 -6', WOOD_DARK, 1.6) +
  l('M-59 -24Q-52 -19 -44 -20H44', lighter(WOOD, 0.35), 1.4);
const priest = spriteDrawing('singer', ['#4a4450', '#2b2631']);
/* Jelle with the flute, on 60 x 100, standing at 0 0 */
const PIPER =
  p('M-13 -4L-10 -34H0L-2 -4zM2 -4L1 -34H11L13 -4z', '#4a5a66') +
  p('M-20 0Q-16 -6 -3 -6V0zM-3 0Q0 -6 13 -6V0z', '#33272d') +
  p('M-16 -30Q-18 -64 0 -66Q18 -64 17 -30z', '#a8773a') +
  p('M17 -30Q18 -64 0 -66Q10 -50 8 -30z', '#74502a') +
  l('M-15 -38H16', '#33272d', 3) +
  o(0, -78, 14, 15, '#e3b590') +
  p('M-15 -78Q-20 -98 2 -98Q20 -96 16 -74Q12 -88 2 -88Q-8 -90 -15 -78z', '#e0b860') +
  p('M8 -97Q20 -92 16 -74Q14 -84 8 -87z', '#b3873a') +
  o(-8, -79, 1.9, 2.4, '#22312f') +
  o(2, -79, 1.9, 2.4, '#22312f') +
  l('M-7 -70L-48 -60', '#b8694a', 5) +
  l('M12 -58Q0 -48 -24 -62M-10 -58Q-26 -50 -37 -60', '#a8773a', 6) +
  o(-24, -64, 4, 4, '#e3b590') +
  o(-37, -61, 4, 4, '#e3b590');
const CANDLE =
  p('M-2 0V-14H2V0z', '#f3ead2') +
  o(0, -19, 7, 9, GLOW, 'opacity=".25"') +
  p('M0 -26Q4 -19 0 -15Q-4 -19 0 -26z', '#ffcf70');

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
  campfireGround() +
  `<g class="fire">${put(160, 66, 0, 1.15, flame(1))}</g>` +
  // A bedroll with a spade on it
  p('M206 68Q208 58 222 58H246Q256 60 256 68z', '#8b6039') +
  p('M232 58H246Q256 60 256 68H240Q242 62 232 58z', '#5f4028') +
  l('M214 67Q216 60 224 59M222 67Q224 61 231 59', '#6a4728', 1.2) +
  l('M209 66Q211 60 220 59.500', lighter('#8b6039', 0.35), 1.2) +
  put(226, 62, 20, 0.5, SPADE) +
  l('M206 70H262', WOOD_DARK, 5) +
  l('M207 69H258', WOOD, 1.2);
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
  p(`M${-w} 0V${-h}H${w}V0z`, light) +
  p(`M${w * 0.4} 0V${-h}H${w}V0z`, dark) +
  l(
    `M${-w + 1} ${-h * 0.3}h3M${-w + 4} ${-h * 0.7}h3M${-w * 0.2} ${-h * 0.82}h3M${w * 0.7} ${-h * 0.2}h3M${w * 0.5} ${-h * 0.75}h3`,
    darker(dark, 0.15),
    0.8,
    'opacity=".7"',
  );
const roof = (w: number, y: number, h: number) =>
  p(`M${-w - 4} ${-y}L${-w * 0.6} ${-y - h}H${w * 0.6}L${w + 4} ${-y}z`, '#6b5440') +
  l(
    [-0.8, -0.5, -0.2, 0.1]
      .map((share) => `M${w * share} ${-y - 1}L${w * (share * 0.6 + 0.02)} ${-y - h + 1}`)
      .join(''),
    '#8a7055',
    0.9,
  ) +
  p(`M${w * 0.6} ${-y - h}L${w + 4} ${-y}H${w * 0.3}z`, '#453528') +
  l(`M${-w * 0.6} ${-y - h}H${w * 0.6}`, '#9a8060', 1.6) +
  l(`M${-w - 3} ${-y}H${w + 3}`, '#3a2b20', 1);
const pane = (x: number, y: number) =>
  p(`M${x - 0.7} ${-y - 0.7}h7.400v7.400h-7.400z`, '#efe6cc') +
  p(`M${x} ${-y}h6v6h-6z`, GLOW) +
  l(`M${x + 3} ${-y}v6M${x} ${-y + 3}h6`, '#efe6cc', 0.8);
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
      p('M12 -26H15V-38H12z', '#3d413d') +
      p('M7 -39H16V-37H7z', '#7c7f78') +
      l('M12 -42q-5 -4 0 -8t0 -7', '#dfe6e2', 2.4, 'opacity=".5"') +
      l('M8 -30h3M9 -34h3', '#3d413d', 0.8) +
      // The open forge, a hammer on the wall and the anvil on its block
      p('M-13 0V-13Q-5 -17 3 -13V0z', '#8d9791') +
      p('M-12 0V-12Q-5 -15 2 -12V0z', '#2b2019') +
      p('M-11 0Q-12 -8 -5 -11Q2 -7 1 0z', '#c94f2c') +
      p('M-9 0Q-10 -6 -5 -9Q0 -5 -1 0z', '#ff9a4a') +
      p('M-6.500 0Q-7 -3 -5 -5Q-3 -3 -3.500 0z', '#ffe1a0') +
      l('M9 -4V-10M6.500 -10.500H11.500', '#2b2019', 1.5) +
      p('M23 0V-4H31V0z', WOOD_DARK) +
      p('M20 -9H34L31 -6H29V-4H24V-6Q20 -6 20 -9z', STEEL_DARK) +
      l('M21 -8.800H32', '#e6eeec', 0.9),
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
      p('M-15 0V-28H-11V0z', '#b9beb4') +
      l('M-23 -6h3M-22 -24h3M-20 -3h3M-14 -12h2', '#b9beb4', 0.8) +
      p('M-27 -27L-17.500 -48 -8 -27z', '#47626a') +
      p('M-17.500 -48L-8 -27H-14z', '#33474b') +
      l('M-24.500 -29H-11M-22 -34H-13.500M-20 -39H-15.500', '#33474b', 0.8) +
      l('M-17.500 -48V-55M-20.500 -52H-14.500', '#d8a850', 1.6) +
      // The bell in its opening, a window and the door
      p('M-20.500 -19V-22Q-17.500 -26.500 -14.500 -22V-19z', '#22312f') +
      p('M-19 -19Q-18.500 -23 -17.500 -23Q-16.500 -23 -16 -19z', '#d8a850') +
      p('M-20 -11.500Q-17.500 -17 -15 -11.500V-7H-20z', GLOW) +
      l('M-17.500 -14V-7M-20 -10H-15', '#8d9791', 0.7) +
      p('M-5 0V-8Q-2 -11 1 -8V0z', '#2f5a5c') +
      o(-0.2, -4, 0.6, 0.6, GLOW) +
      p('M5 -5V-9Q7.500 -13 10 -9V-5z', GLOW) +
      l('M7.500 -11V-5', '#8d9791', 0.7),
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
      p('M1 -12H8L7.500 -21H1z', '#932c1b') +
      p('M-6.700 -29H6.700L6.300 -34H-6.300z', '#c9402a') +
      p('M1 -29H6.700L6.300 -34H1z', '#932c1b') +
      p('M-2.500 0V-6Q0 -8.500 2.500 -6V0z', '#2f5a5c') +
      p('M-1.300 -23.500h2.600v4h-2.600z', GLOW) +
      p('M-5 -40H5V-52H-5z', GLOW) +
      o(0, -46, 2.2, 3.6, '#fff8e0') +
      l('M-5 -40V-52M5 -40V-52M-2 -52V-50M2 -52V-50', '#33474b', 0.9) +
      p('M-8 -51L0 -60 8 -51zM-9 -41H9V-37H-9z', '#33474b') +
      l('M-9 -44H9M-9 -44V-41M-4.500 -44V-41M4.500 -44V-41M9 -44V-41M0 -60V-63', '#33474b', 0.9) +
      l('M-7 -51.500L-0.500 -59', '#7f9a9c', 1),
  },
  sluice: {
    x: 586,
    half: 19,
    drawing:
      p('M-19 2V-19H-9V2zM9 2V-19H19V2z', '#8d9791') +
      p('M-12 2V-19H-9V2zM15 2V-19H19V2z', '#626f6c') +
      l('M-18 -5h4M-17 -12h4M10 -8h4M11 -15h3M-16 -16h3', '#626f6c', 0.9) +
      p('M-19 2V-2Q-14 -4 -9 -1V2zM9 2V-1Q14 -4 19 -2V2z', '#5f8a62') +
      p('M-9 2V-12H9V2z', WOOD) +
      l('M-5 -12V2M0 -12V2M5 -12V2', '#5d3d25', 0.8) +
      l('M-9 -9H9M-9 -3H9', WOOD_DARK, 1.8) +
      l('M-20 -20H20M0 -20V-12', '#33474b', 3) +
      l('M-19 -21H19', '#7f9a9c', 0.9) +
      `<circle cx="0" cy="-24" r="3.400" fill="none" stroke="#33474b" stroke-width="1.400"/>` +
      l('M-3 -24H3M0 -27V-21', '#33474b', 0.9),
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
    l('M52 92Q130 66 210 58T320 49H390Q450 50 510 60', lighter(GRASS, 0.3), 1.2) +
    // Path, grass and sheep
    p('M304 51H312Q322 66 296 82L278 94H262Q304 72 304 51z', '#b8a47c', 'opacity=".8"') +
    l(
      scatter(70, 17, (random) => {
        const x = Math.round(90 + random() * 460);
        const y = Math.round(groundAt(x) + 7 + random() * 22);
        return y < 92 ? `M${x} ${y}l-1.500 -3M${x} ${y}l1.500 -3.500` : '';
      }),
      GRASS_DARK,
      0.9,
    ) +
    [
      [338, 64],
      [352, 72],
      [210, 74],
    ]
      .map(([x = 0, y = 0]) =>
        put(
          x,
          y,
          0,
          1,
          l('M-2.500 -1V1.500M2.500 -1V1.500', '#33322e', 1) +
            p('M-5 -3Q-5 -7 -1 -6.500Q3 -8 5 -5Q6 -1 2 -1H-2Q-5 0 -5 -3z', '#eeeade') +
            o(-5.5, -4.5, 1.8, 1.5, '#33322e'),
        ),
      )
      .join('') +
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
