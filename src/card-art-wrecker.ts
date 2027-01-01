/* The pictures on the cards of the wrecker, like those in src/card-art.ts. */
import { heroDrawing, l, o, p, spriteDrawing } from './art.ts';
import type { CardId } from './content.ts';
import {
  barrel,
  bottle,
  coin,
  crate,
  DAY,
  disc,
  EARTH_DARK,
  EVENING,
  facing,
  figure,
  flame,
  FOAM,
  GLOW,
  GRASS_DARK,
  house,
  hull,
  LANTERN,
  leaf,
  mud,
  NIGHT,
  put,
  sailor,
  SEA,
  sea,
  SEA_DARK,
  SHIP,
  sky,
  speed,
  STEEL,
  STEEL_DARK,
  STORM,
  WOOD,
  WOOD_DARK,
} from './things.ts';

const SALT = '#f4f6f0';
const SALT_DARK = '#b5c9ca';
const GOLD = '#e8b84a';
const GOLD_DARK = '#a3731f';
const ROPE = '#d8c8a0';
const SAND = '#e0c48e';
const SKIN = '#d6a07c';

/* Stands on 0 0 */
const crystals = (x: number, y: number, size = 1) =>
  put(
    x,
    y,
    0,
    size,
    p('M-20 0L-25 -13 -17 -22 -9 -12 -8 0z', SALT) +
      p('M-17 -22L-9 -12 -8 0H-15z', SALT_DARK) +
      p('M8 0L9 -15 18 -26 25 -14 21 0z', SALT) +
      p('M18 -26L25 -14 21 0H15z', SALT_DARK) +
      p('M-11 0L-13 -24 -1 -42 11 -23 9 0z', SALT) +
      p('M-1 -42L11 -23 9 0H0z', SALT_DARK),
  );
const grains = (...places: (readonly [x: number, y: number, r?: number])[]) =>
  places
    .map(([x, y, r = 2]) => p(`M${x - r} ${y}L${x} ${y - r}L${x + r} ${y}L${x} ${y + r}z`, SALT))
    .join('');
/* Points up, the hand is at 0 0 */
const KNIFE =
  p('M-5 -8L-6 -42Q-3 -56 7 -62L6 -8z', STEEL) +
  p('M1 -8L2 -56 7 -62 6 -8z', STEEL_DARK) +
  p('M-10 -9H11V-4H-10z', '#d0a34d') +
  l('M0 -3V12', '#3a2c33', 7);
/* The rope is at 0 0, the prongs point up again at the bottom */
const GRAPNEL =
  l('M0 2V32', STEEL_DARK, 5) +
  l('M0 32Q-20 32 -22 14M0 32Q20 32 22 14', STEEL, 5.5) +
  p('M-29 18L-23 3 -16 17zM29 18L23 3 16 17z', STEEL) +
  `<circle cx="0" cy="-3" r="5" fill="none" stroke="${STEEL}" stroke-width="3"/>`;
const CHEST =
  p('M-30 -23L-26 -44H26L30 -23z', WOOD_DARK) +
  p('M-27 -21Q-16 -35 -2 -31Q14 -38 27 -21z', GOLD) +
  p('M4 -33Q16 -36 27 -21H12z', GOLD_DARK) +
  p('M-30 -23H30V0H-30z', WOOD) +
  p('M14 -23H30V0H14z', '#875c38') +
  l('M-20 -23V0M20 -23V0', STEEL_DARK, 4) +
  p('M-5 -25H5V-13H-5z', STEEL_DARK) +
  o(0, -19, 1.8, 1.8, '#22312f');
const PURSE =
  p('M-6 -20Q-22 -12 -17 0Q0 7 17 0Q22 -12 6 -20z', '#8a6446') +
  p('M6 -20Q22 -12 17 0Q9 4 4 3Q12 -8 2 -20z', '#5f432e') +
  p('M-10 -29L-5 -20H5L10 -29 3 -26 0 -30 -3 -26z', '#8a6446') +
  l('M-7 -20H7', GOLD, 3);
const coins = (...places: (readonly [x: number, y: number])[]) =>
  places.map(([x, y]) => coin(x, y)).join('');
const slash = (d: string, strength: number) => p(d, '#f6d3b0', `opacity="${strength}"`);
const BLOOD = p('M0 0H160V80H0z', '#4d2f30') + p('M0 80Q50 62 84 26T146 0H160V80z', '#73403a');
const WRECKER = heroDrawing('wrecker');

export const WRECKER_ART = {
  grapplingHook:
    sky(DAY) +
    sea(58) +
    p('M118 22H160V80H126z', WOOD) +
    p('M116 16H160V24H116z', WOOD_DARK) +
    l('M122 38H160M124 52H160', WOOD_DARK, 2) +
    l('M0 62Q44 60 84 38', ROPE, 3) +
    put(88, 36, -114, 1.05, GRAPNEL) +
    speed('M24 34L52 24M38 46L62 37'),
  throwSalt:
    sky(EVENING) +
    mud(60) +
    figure(36, 68, 0.3, WRECKER) +
    p('M62 30Q98 2 150 12Q128 24 122 48Q96 32 62 30z', SALT, 'opacity=".35"') +
    grains(
      [74, 26],
      [86, 20],
      [90, 30, 3],
      [102, 14],
      [104, 26, 3],
      [112, 36],
      [118, 16, 3],
      [124, 28],
      [134, 18],
      [140, 34, 3],
      [132, 46],
      [146, 24],
    ),
  shortKnife:
    BLOOD + slash('M24 62Q92 58 132 10Q112 70 24 62z', 0.75) + put(54, 62, 50, 1.05, KNIFE),
  doubleCut:
    BLOOD +
    slash('M18 48Q72 44 108 2Q92 54 18 48z', 0.85) +
    slash('M52 68Q108 62 146 16Q128 74 52 68z', 0.85) +
    put(34, 66, 42, 0.7, KNIFE) +
    put(118, 70, 42, 0.7, KNIFE),
  plunder:
    p('M0 0H160V80H0z', '#33272b') +
    p('M0 58H160V80H0z', '#4f3a35') +
    o(80, 34, 56, 32, GLOW, 'opacity=".16"') +
    put(80, 64, 0, 1.2, CHEST) +
    l('M126 58L112 24Q108 10 96 14Q90 18 94 26', STEEL, 5) +
    coins([30, 62], [40, 65], [122, 65], [134, 62], [66, 8], [108, 8]),
  brine:
    sky(DAY) +
    p('M0 62H160V80H0z', EARTH_DARK) +
    p('M52 20Q84 12 96 36Q106 56 160 58V80H46z', '#9ccdc6') +
    p('M62 34Q82 34 92 52Q102 66 160 68V80H52z', SEA) +
    barrel(44, 68, 1.7) +
    o(44, 21, 20, 4.5, '#9ccdc6') +
    crystals(108, 66, 0.5) +
    crystals(138, 68, 0.65) +
    grains([78, 12], [94, 22], [110, 34], [70, 6]),
  duckAway:
    sky(NIGHT) +
    disc(136, 16, 8) +
    p('M0 62H160V80H0z', '#223a34') +
    figure(82, 80, 0.3, WRECKER) +
    barrel(62, 72, 1.15) +
    barrel(100, 72, 1.15) +
    l('M22 14H112', WOOD_DARK, 3) +
    p('M110 7L130 14 110 21z', STEEL) +
    speed('M4 8H18M0 20H22'),
  falseLight:
    sky(NIGHT) +
    sea(50, '#2b6a70', '#1d4a52') +
    p('M0 80V36Q22 26 46 36L58 60 54 80z', '#33403c') +
    p('M46 36L58 60 54 80H42Q46 56 34 31z', '#222d2b') +
    l('M26 32V14', WOOD_DARK, 4) +
    put(26, 14, 0, 1, LANTERN) +
    put(124, 50, 8, 0.85, SHIP) +
    p('M66 70L74 50 82 60 90 46 98 70z', '#1a2424') +
    l('M62 66Q72 62 82 66T102 66', FOAM, 2),
  saltInTheWound:
    p('M0 0H160V80H0z', '#6b3a35') +
    p('M0 30Q60 14 160 24V80H0z', '#84483f') +
    p('M18 54Q76 30 144 40Q112 62 18 54z', '#3d1a1c') +
    p('M30 53Q78 38 130 42Q100 56 30 53z', '#c9372a') +
    put(112, 16, -128, 0.95, PURSE) +
    grains(
      [92, 24, 2.5],
      [84, 32, 3],
      [94, 36],
      [76, 42, 3],
      [88, 46, 2.5],
      [66, 48],
      [100, 47],
      [78, 24],
    ) +
    crystals(80, 54, 0.3),
  kitbag:
    sky(EVENING) +
    mud(60) +
    leaf(64, 15, -20, '#a8452f') +
    leaf(80, 10, 0) +
    leaf(96, 15, 20, '#5d5794') +
    p('M60 24H100Q94 32 104 40Q114 54 104 68H56Q46 54 56 40Q66 32 60 24z', '#c9b48a') +
    p('M88 24H100Q94 32 104 40Q114 54 104 68H86Q98 54 90 40Q84 32 88 24z', '#98835c') +
    l('M62 32Q80 37 98 32', WOOD_DARK, 3) +
    l('M96 33L106 42M96 33L110 36', WOOD_DARK, 2) +
    p('M64 46H80V60H64z', '#a8452f') +
    l('M62 46l4 2M78 46l4 -2M62 60l4 -2M78 60l4 2', '#efe6cc', 1.6),
  fence:
    p('M0 0H160V80H0z', '#3a2f33') +
    p('M0 0H160V12H0z', '#2a2126') +
    o(122, 24, 44, 34, GLOW, 'opacity=".12"') +
    put(122, 22, 0, 0.9, LANTERN) +
    l('M122 0V8', WOOD_DARK, 2) +
    figure(74, 76, 0.34, sailor('#6d5a78', '#43364f')) +
    p('M14 52H146V58H14z', WOOD) +
    p('M14 58H146V80H14z', WOOD_DARK) +
    bottle(108, 52, '#4f8a72') +
    put(36, 50, 0, 0.75, PURSE) +
    coins([56, 49], [62, 50], [59, 45]),
  flotsam:
    sky(DAY) +
    sea(38) +
    p('M0 56Q50 42 96 52T160 54V80H0z', SAND) +
    l('M0 56Q50 42 96 52T160 54', FOAM, 3) +
    crate(42, 64, 0.9) +
    put(108, 64, 76, 0.95, barrel(0, 0)) +
    put(82, 64, 24, 1.2, bottle(0, 0, '#4f8a72')) +
    coins([72, 67], [126, 67]),
  smugglersPath:
    sky(NIGHT) +
    disc(126, 15, 8) +
    p('M0 36Q40 20 78 40L60 80H0z', '#3c5046') +
    p('M160 32Q118 22 92 42L112 80H160z', '#2e4038') +
    p('M58 80Q96 66 78 54T88 38H94Q90 48 102 56T104 80z', '#b59a70') +
    figure(90, 58, 0.19, WRECKER) +
    o(84, 50, 15, 12, GLOW, 'opacity=".25"') +
    l('M22 46l-3 -8M22 46v-10M22 46l4 -8M132 48l-3 -8M132 48v-10M132 48l4 -8', '#6f8a68', 1.8),
  payday:
    p('M0 0H160V80H0z', '#5a3a2c') +
    p('M0 50H160V80H0z', WOOD) +
    l('M0 60H160', WOOD_DARK, 2) +
    o(80, 34, 54, 30, GLOW, 'opacity=".14"') +
    p('M44 62Q56 44 80 46Q104 42 118 62Q80 70 44 62z', GOLD) +
    p('M92 44Q108 46 118 62Q100 67 84 66Q100 58 92 44z', GOLD_DARK) +
    put(80, -2, 180, 0.85, KNIFE) +
    coins(
      [58, 54],
      [68, 60],
      [98, 56],
      [90, 62],
      [50, 30],
      [110, 28],
      [124, 42],
      [36, 44],
      [62, 18],
    ),
  pickle:
    p('M0 0H160V80H0z', '#4a3a30') +
    p('M0 60H160V80H0z', WOOD) +
    p('M52 18H108V56Q108 64 100 64H60Q52 64 52 56z', '#a9d0c6') +
    p('M52 26H108V56Q108 64 100 64H60Q52 64 52 56z', '#6fae9f') +
    p('M62 46Q72 34 88 40L98 33V53L88 47Q72 54 62 46z', '#d9e2dc') +
    o(70, 44, 1.5, 1.5, '#10201f') +
    p('M48 10H112V19H48z', '#8b6039') +
    l('M58 28V52', '#fff', 3, 'opacity=".5"') +
    grains([76, 30], [92, 58], [68, 58], [84, 55]) +
    crystals(28, 62, 0.6) +
    crystals(134, 62, 0.7),
  causticSurf:
    sky(STORM) +
    p('M0 26Q24 10 44 26T88 24 128 22 160 20V80H0z', '#a3c97f') +
    p('M0 44Q24 30 48 44T96 42 160 40V80H0z', '#5f9a6c') +
    p('M0 62Q24 52 48 62T96 60 160 60V80H0z', '#3a6e58') +
    l('M0 26Q24 10 44 26T88 24 128 22 160 20', FOAM, 3.5) +
    crystals(44, 46, 0.55) +
    crystals(112, 46, 0.7) +
    [
      [22, 14, 3],
      [70, 12, 4],
      [80, 5, 2.4],
      [136, 10, 3.4],
      [74, 54, 3],
      [26, 54, 2.4],
    ]
      .map(([x = 0, y = 0, r = 0]) => o(x, y, r, r, '#d5ecb4', 'opacity=".8"'))
      .join(''),
  fogBank:
    p('M0 0H160V80H0z', '#71868a') +
    disc(122, 18, 10, '#dfe6dc') +
    put(66, 52, 0, 1, SHIP) +
    p(
      'M0 36Q16 24 34 32Q50 18 70 32Q86 42 100 34Q120 22 136 34Q150 28 160 34V80H0z',
      '#c3d0cf',
      'opacity=".72"',
    ) +
    p(
      'M0 54Q20 42 42 52Q62 42 84 52Q108 42 128 54Q146 46 160 52V80H0z',
      '#e2eae6',
      'opacity=".9"',
    ) +
    l('M12 18H44M98 50H148M20 44H50', '#e2eae6', 4, 'opacity=".6"'),
  ambush:
    sky(EVENING) +
    mud(56) +
    figure(80, 72, 0.33, WRECKER) +
    [10, 22, 34, 46, 58, 70, 84, 96, 110, 122, 134, 148]
      .map((x, i) => {
        const top = 40 - ((i * 7) % 13) - (x > 66 && x < 92 ? -12 : 10);
        return (
          l(
            `M${x} 80Q${x - 2} 56 ${x + (i % 2 ? 5 : -5)} ${top}`,
            i % 2 ? '#3f5630' : GRASS_DARK,
            3.4,
          ) + o(x + (i % 2 ? 5 : -5), top, 2.8, 7, '#6b4a33')
        );
      })
      .join(''),
  nimbleFingers:
    p('M0 0H160V80H0z', '#3d3348') +
    p('M0 50Q60 34 160 44V80H0z', '#4f4260') +
    put(46, 34, -26, 1.35, leaf(0, 0, 0, '#a8452f')) +
    put(78, 25, 0, 1.35, leaf(0, 0, 0)) +
    put(110, 34, 26, 1.35, leaf(0, 0, 0, '#5d5794')) +
    l('M62 74L58 46M74 72L72 40M86 72L88 40M98 74L102 48', SKIN, 9) +
    p('M56 62H104V80H56z', SKIN) +
    p('M92 62H104V80H88z', '#b07d5c') +
    speed('M18 20Q24 10 34 8M142 20Q136 10 126 8'),
  keelhaul:
    p('M0 0H160V80H0z', SEA_DARK) +
    p('M0 0H160V34Q80 48 0 34z', SEA) +
    p('M14 0H146Q132 26 80 28Q28 26 14 0z', WOOD) +
    p('M100 0H146Q132 26 80 28Q100 18 100 0z', WOOD_DARK) +
    p('M76 24H84V34H76z', WOOD_DARK) +
    l('M22 0Q20 54 58 56M102 56Q140 54 138 0', ROPE, 3) +
    figure(58, 58, 0.24, spriteDrawing('human', ['#5d7d72', '#33474b']), 90) +
    [
      [44, 44],
      [50, 36],
      [112, 42],
      [118, 32],
    ]
      .map(([x = 0, y = 0]) => o(x, y, 2.4, 2.4, FOAM, 'opacity=".6"'))
      .join(''),
  bribe:
    sky(NIGHT) +
    mud(58) +
    figure(36, 68, 0.31, WRECKER) +
    facing(128, 68, 0.31, spriteDrawing('human', ['#4d6f7a', '#2c4650'])) +
    o(84, 36, 22, 20, GLOW, 'opacity=".2"') +
    put(84, 46, 0, 0.9, PURSE) +
    coins([78, 14], [90, 10], [84, 58]),
  rightOfWreck:
    sky(EVENING) +
    disc(30, 20, 10) +
    sea(46) +
    p('M0 62Q60 48 160 58V80H0z', SAND) +
    put(74, 62, -8, 0.85, hull(0, 0, 1) + l('M-10 -22V-58M-26 -46H8', WOOD_DARK, 4)) +
    l('M126 68V8', WOOD_DARK, 4) +
    p('M126 8H156L148 18 156 28H126z', '#e2492f') +
    o(138, 18, 5, 5, GOLD) +
    coins([112, 68], [102, 66]),
  saltDesert:
    p('M0 0H160V80H0z', '#d79a7c') +
    p('M0 26Q60 16 160 24V80H0z', '#efcba8') +
    disc(80, 24, 15) +
    p('M0 42H160V80H0z', SALT) +
    l(
      'M0 56L22 50 46 57 70 50 96 57 122 50 160 57M22 50L28 42M70 50L66 42M122 50L128 42M46 57L38 80M96 57L104 80',
      SALT_DARK,
      1.8,
    ) +
    crystals(34, 60, 0.95) +
    crystals(128, 62, 1.1) +
    crystals(86, 54, 0.4),
  lastRaid:
    sky(['#3a2030', '#8f4230']) +
    p('M0 56Q60 48 160 54V80H0z', '#241c22') +
    o(108, 40, 50, 34, '#ffb35c', 'opacity=".25"') +
    house(94, 58, 1) +
    house(132, 58, 0.9) +
    `<g transform="translate(92 38)">${flame(0.7)}</g>` +
    `<g transform="translate(136 40)">${flame(0.8)}</g>` +
    `<g transform="translate(114 60)">${flame(0.45)}</g>` +
    figure(36, 70, 0.34, WRECKER),
  boardAndSeize:
    sky(DAY) +
    sea(54) +
    put(18, 56, 0, 1.1, SHIP) +
    put(146, 56, 0, 1.1, SHIP) +
    l('M96 0L90 30', ROPE, 2.6) +
    figure(74, 60, 0.26, WRECKER, 24) +
    speed('M46 22Q56 34 66 38M42 34Q50 44 62 50'),
  blackSails:
    sky(EVENING) +
    disc(84, 32, 24, '#ffe7b8') +
    sea(60) +
    l('M62 56V4M98 56V8', WOOD_DARK, 3.4) +
    p('M42 8H80Q88 20 80 32H42Q50 20 42 8z', '#22272e') +
    p('M82 12H112Q119 22 112 32H82Q89 22 82 12z', '#343b45') +
    p('M44 35H78Q84 42 78 50H44Q50 42 44 35z', '#343b45') +
    p('M84 35H110Q116 42 110 50H84Q90 42 84 35z', '#22272e') +
    p('M62 4L50 0 62 -2z', '#e2492f') +
    p('M26 48L36 54H116L134 44Q130 66 112 68H52Q34 66 26 48z', '#4a3222') +
    p('M134 44Q130 66 112 68H90Q112 62 116 54z', '#2f1f15'),
  goldFever:
    p('M0 0H160V80H0z', '#33272b') +
    o(80, 46, 78, 46, GLOW, 'opacity=".14"') +
    o(80, 46, 54, 34, GLOW, 'opacity=".14"') +
    p('M4 80Q36 44 60 40Q80 18 102 38Q130 46 156 80z', GOLD) +
    p('M102 38Q130 46 156 80H112Q118 56 92 31z', GOLD_DARK) +
    coins(
      [40, 62],
      [54, 50],
      [66, 58],
      [72, 40],
      [84, 32],
      [84, 50],
      [96, 62],
      [50, 68],
      [76, 68],
      [98, 46],
      [22, 30],
      [134, 24],
      [116, 16],
      [44, 18],
    ) +
    p('M66 24L62 6 72 14 80 2 88 14 98 6 94 24z', GOLD) +
    p('M88 14L98 6 94 24H84z', GOLD_DARK) +
    o(80, 18, 3, 3, '#c9372a'),
  saltCrystal:
    p('M0 0H160V80H0z', SEA_DARK) +
    p('M0 40Q60 24 160 36V80H0z', SEA) +
    o(80, 38, 56, 36, '#fff', 'opacity=".12"') +
    crystals(80, 66, 1.35) +
    l('M30 18V30M24 24H36M128 12V26M121 19H135M118 44V52M114 48H122', '#fff', 2.4),
} satisfies Partial<Record<CardId, string>>;
