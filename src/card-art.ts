/* Pictures for cards, as SVG of 160 x 80. The edge at the bottom is cut off by the shape of the card's type,
   so nothing important is below 66. Cards without a picture here show their icon. */
import { heroDrawing, l, o, p, spriteDrawing } from './art.ts';
import type { CardId } from './content.ts';

const STEEL = '#dbe4e2';
const STEEL_DARK = '#93a5a4';
const WOOD = '#a8774a';
const WOOD_DARK = '#6f4a2d';
const GRASS = '#7f9a4e';
const GRASS_DARK = '#58723a';
const EARTH = '#7d6250';
const EARTH_DARK = '#57433a';
const SEA = '#3f8f92';
const SEA_DARK = '#225c64';
const FOAM = '#eaf6f1';
const GLOW = '#ffd98a';

/* ---------- Skies and grounds ---------- */

type Sky = readonly [top: string, low: string];
const EVENING: Sky = ['#c97f63', '#eab48d'];
const DAY: Sky = ['#7fa6a6', '#bfd2c5'];
const NIGHT: Sky = ['#1b3742', '#2d5863'];
const STORM: Sky = ['#3a4c56', '#5f757a'];
const sky = ([top, low]: Sky) =>
  p('M0 0H160V80H0z', top) + p('M0 34Q40 24 84 32T160 26V80H0z', low);
const disc = (x: number, y: number, r: number, fill = '#fff3d2') =>
  o(x, y, r * 1.8, r * 1.8, fill, 'opacity=".22"') + o(x, y, r, r, fill);
const mud = (y = 56) =>
  p(`M0 ${y}Q40 ${y - 6} 84 ${y - 1}T160 ${y - 3}V80H0z`, EARTH) +
  l(`M10 ${y + 8}Q34 ${y + 4} 56 ${y + 8}M98 ${y + 9}Q124 ${y + 5} 150 ${y + 8}`, EARTH_DARK, 2);
const sea = (y: number, light = SEA, dark = SEA_DARK) =>
  p(
    `M0 ${y}Q10 ${y - 5} 20 ${y}T40 ${y} 60 ${y} 80 ${y} 100 ${y} 120 ${y} 140 ${y} 160 ${y}V80H0z`,
    light,
  ) +
  p(
    `M0 ${y + 11}Q16 ${y + 6} 32 ${y + 11}T64 ${y + 11} 96 ${y + 11} 128 ${y + 11} 160 ${y + 11}V80H0z`,
    dark,
  ) +
  l(
    `M0 ${y}Q10 ${y - 5} 20 ${y}T40 ${y} 60 ${y} 80 ${y} 100 ${y} 120 ${y} 140 ${y} 160 ${y}`,
    FOAM,
    1.6,
  );
const dyke = (top = 40) =>
  p(`M0 80V${top + 18}Q34 ${top} 70 ${top}H96Q130 ${top + 2} 160 ${top + 24}V80z`, GRASS) +
  p(`M96 ${top}Q130 ${top + 2} 160 ${top + 24}V80H112Q116 ${top + 18} 96 ${top}z`, GRASS_DARK);
const tufts = (...places: (readonly [x: number, y: number])[]) =>
  places
    .map(([x, y]) => l(`M${x} ${y}l-3 -7M${x} ${y}v-9M${x} ${y}l4 -7`, GRASS_DARK, 1.8))
    .join('');
const rain = () =>
  l(
    'M14 6l-5 13M40 2l-5 13M66 10l-5 13M96 3l-5 13M124 9l-5 13M150 4l-5 13M26 30l-4 11M138 32l-4 11M108 28l-4 11',
    '#c3d6d6',
    1.3,
    'opacity=".6"',
  );

/* ---------- Things ---------- */

const put = (x: number, y: number, turn: number, size: number, drawing: string) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${drawing}</g>`;
/* Points up, its foot is at 0 0 */
const stake = (height: number, width = 12) => {
  const w = width / 2;
  return (
    p(`M${-w} 0V${-height + w * 1.8}L0 ${-height}L${w} ${-height + w * 1.8}V0z`, WOOD) +
    p(`M${w * 0.2} 0V${-height + w * 0.5}L${w} ${-height + w * 1.8}V0z`, WOOD_DARK) +
    p(
      `M${-w} ${-height + w * 1.8}L0 ${-height}L${w * 0.2} ${-height + w * 0.5}V${-height + w * 1.8}z`,
      '#d9ae7c',
    )
  );
};
/* The blade points down and ends at 0 0 */
const SPADE =
  l('M0 -24V-62', WOOD_DARK, 4.5) +
  l('M-7 -63H7', WOOD, 5) +
  p('M-11 -27H11V-12Q9 -3 0 0Q-9 -3 -11 -12z', STEEL) +
  p('M2 -27H11V-12Q9 -3 0 0Q4 -12 2 -27z', STEEL_DARK);
const LANTERN =
  o(0, 0, 30, 30, GLOW, 'opacity=".16"') +
  o(0, 0, 20, 20, GLOW, 'opacity=".28"') +
  l('M-6 -13Q0 -22 6 -13', '#22312f', 2) +
  p('M-9 -10L-6 -14H6L9 -10z', '#22312f') +
  p('M-8 -10H8V11H-8z', GLOW) +
  p('M0 -6Q6 2 0 8Q-6 2 0 -6z', '#fff8e0') +
  l('M-8 -10V11M8 -10V11', '#22312f', 2) +
  p('M-10 10H10V14H-10z', '#22312f');
const SOD =
  p('M-16 -5H16V9H-16z', EARTH) +
  p('M4 -5H16V9H8z', EARTH_DARK) +
  p('M-17 -4L-14 -12 -11 -6 -7 -13 -4 -6 0 -13 3 -6 7 -13 10 -6 14 -12 17 -4z', GRASS);
const bag = (x: number, y: number) =>
  p(
    `M${x - 17} ${y}Q${x - 20} ${y - 13} ${x - 9} ${y - 14}H${x + 9}Q${x + 20} ${y - 13} ${x + 17} ${y}z`,
    '#d3b98c',
  ) +
  p(
    `M${x + 2} ${y}Q${x + 11} ${y - 6} ${x + 7} ${y - 14}H${x + 9}Q${x + 20} ${y - 13} ${x + 17} ${y}z`,
    '#a58a5f',
  ) +
  l(`M${x - 11} ${y - 9}l5 4M${x - 6} ${y - 9}l-5 4`, '#7b6443', 1.5);
const house = (x: number, y: number, size: number) =>
  put(
    x,
    y,
    0,
    size,
    p('M-14 0V-12H14V0z', '#a9543c') +
      p('M-18 -11L-9 -25H9L18 -11z', '#4d3b2e') +
      p('M9 -25L18 -11H6z', '#37291f') +
      p('M-9 -9h6v6h-6zM3 -9h6v6h-6z', GLOW),
  );
/* Figures are 200 high, with their feet at 190. */
const figure = (x: number, y: number, size: number, drawing: string, turn = 0) =>
  put(x, y, turn, size, `<g transform="translate(-100 -190)">${drawing}</g>`);
const splash = (x: number, y: number, size = 1) =>
  put(
    x,
    y,
    0,
    size,
    p(
      'M-20 4Q-22 -12 -30 -18Q-16 -16 -11 -6Q-12 -22 -17 -31Q-3 -22 -1 -8Q4 -24 14 -31Q9 -17 11 -7Q18 -17 31 -18Q22 -10 20 4z',
      FOAM,
    ) +
      o(-24, -27, 2.5, 2.5, FOAM) +
      o(3, -35, 3, 3, FOAM) +
      o(25, -28, 2, 2, FOAM),
  );
const speed = (d: string) => l(d, '#fff', 2.2, 'opacity=".55"');

/* ---------- Cards ---------- */

export const CARD_ART: Partial<Record<CardId, string>> = {
  strike:
    p('M0 0H160V80H0z', '#4d2f30') +
    p('M0 80Q50 62 84 26T146 0H160V80z', '#73403a') +
    p('M26 66Q96 58 130 8Q112 74 26 66z', '#f6d3b0', 'opacity=".75"') +
    put(
      56,
      62,
      42,
      1.05,
      p('M-6 -10L-5 -56 2 -68 7 -54 6 -10z', STEEL) +
        p('M1 -10L2 -68 7 -54 6 -10z', STEEL_DARK) +
        p('M-13 -11H13V-6H-13z', '#d0a34d') +
        l('M0 -4V9', WOOD_DARK, 6),
    ),
  guard:
    p('M0 0H160V80H0z', '#2b4c58') +
    p('M0 46Q50 26 90 40T160 30V80H0z', '#3c6876') +
    o(80, 36, 31, 31, WOOD_DARK) +
    o(79, 35, 28, 28, WOOD) +
    p('M79 7A28 28 0 0179 63Q98 36 79 7z', '#875c38') +
    l('M62 14V56M79 8V62M96 14V56', WOOD_DARK, 1.6) +
    `<circle cx="79" cy="35" r="28" fill="none" stroke="${STEEL_DARK}" stroke-width="4"/>` +
    o(79, 35, 9, 9, STEEL_DARK) +
    o(77, 33, 6, 6, STEEL) +
    speed('M26 20L38 26M22 38H36M28 56L40 50M134 20L122 26M138 38H124M132 56L120 50'),
  spadeThrust:
    sky(EVENING) +
    mud(50) +
    put(82, 62, 14, 1, SPADE) +
    p('M58 60Q66 50 76 54Q84 48 92 55Q102 52 108 62z', EARTH_DARK) +
    p(
      'M50 40l8 -3 2 7 -7 3zM112 34l7 2 -3 7 -6 -3zM42 52l6 -2 1 5 -5 2zM122 48l5 1 -2 5 -4 -2z',
      EARTH_DARK,
    ),
  laySod:
    sky(DAY) +
    p('M0 58H160V80H0z', EARTH_DARK) +
    put(28, 52, 0, 1, SOD) +
    put(62, 52, 0, 1, SOD) +
    put(132, 52, 0, 1, SOD) +
    put(99, 29, -9, 1, SOD) +
    speed('M86 45V51M98 44V52M110 43V49'),
  sandbags:
    sky(STORM) +
    sea(46) +
    bag(44, 68) +
    bag(80, 68) +
    bag(116, 68) +
    bag(62, 54) +
    bag(98, 54) +
    bag(80, 40),
  stakeThrust:
    sky(EVENING) +
    mud(60) +
    put(10, 38, 84, 1, stake(112, 17)) +
    speed('M10 18H56M4 54H64M28 10H84') +
    p('M128 27L136 10 137 24 148 18 139 31 148 42 135 37z', '#fff3cf'),
  shoulderCharge:
    sky(DAY) +
    mud(58) +
    figure(78, 70, 0.36, heroDrawing('warden'), 17) +
    speed('M8 22H52M2 36H46M14 50H56') +
    p('M122 20L128 4 132 18 146 12 137 25 148 36 132 33 128 46z', '#fff3cf'),
  clodOfClay:
    sky(DAY) +
    mud(62) +
    speed('M18 58Q44 24 76 24M30 62Q52 38 74 36') +
    p('M78 26Q82 8 102 10Q122 8 128 26Q134 42 118 50Q98 58 84 46Q74 38 78 26z', EARTH) +
    p('M128 26Q134 42 118 50Q98 58 84 46Q112 46 114 11Q124 14 128 26z', EARTH_DARK) +
    o(94, 22, 7, 4, '#a98b74', 'transform="rotate(-20 94 22)"') +
    o(66, 44, 4, 4, EARTH_DARK) +
    o(58, 52, 2.6, 2.6, EARTH_DARK) +
    o(134, 54, 3, 3, EARTH_DARK),
  pileDriver:
    sky(STORM) +
    mud(56) +
    l('M52 64L76 0M108 64L84 0', WOOD_DARK, 5) +
    l('M80 0V12', '#d8c8a0', 2.4) +
    put(80, 66, 0, 1, stake(27, 14)) +
    p('M63 10H97V33H63z', STEEL_DARK) +
    p('M63 10H74V33H63z', STEEL) +
    p('M60 31H100V36H60z', '#6d7f7f') +
    speed('M56 12V26M104 12V26'),
  dykeInspection:
    sky(EVENING) +
    disc(124, 22, 11) +
    sea(50) +
    dyke(44) +
    tufts([24, 62], [44, 54], [118, 56]) +
    figure(74, 46, 0.2, heroDrawing('warden')),
  floodWall:
    sky(STORM) +
    p('M70 62Q72 16 108 10Q138 6 146 24Q128 18 124 32Q124 44 160 44V80H70z', SEA) +
    p('M108 10Q138 6 146 24Q128 18 124 32Q116 20 96 16z', FOAM) +
    p('M36 24H84V80H36z', '#8b9692') +
    p('M70 24H84V80H70z', '#64716f') +
    l(
      'M36 38H84M36 52H84M36 66H84M52 24V38M68 24V38M44 38V52M62 38V52M78 38V52M52 52V66M70 52V66',
      '#4d5a59',
      2,
    ) +
    p('M32 20H88V27H32z', '#a9b3ae'),
  sweepingBlow:
    sky(DAY) +
    mud(62) +
    p('M18 50Q40 2 92 6Q142 12 148 54Q128 24 88 22Q46 22 18 50z', '#fff', 'opacity=".6"') +
    p('M30 48Q52 16 92 15Q128 18 142 44Q120 28 88 28Q52 28 30 48z', '#fff3cf', 'opacity=".8"') +
    put(138, 52, -52, 1, SPADE),
  dykeBreach:
    sky(STORM) +
    sea(30) +
    p('M0 80V40Q26 26 56 28L66 44 60 56 70 80z', GRASS) +
    p('M56 28L66 44 60 56 70 80H54Q50 50 44 28z', EARTH_DARK) +
    p('M160 80V42Q138 28 112 28L100 42 108 58 96 80z', GRASS_DARK) +
    p('M112 28L100 42 108 58 96 80H110Q118 50 122 29z', EARTH_DARK) +
    p('M62 32H106L104 42 108 58 124 80H44L60 56 66 44z', SEA) +
    l('M74 34Q76 52 64 74M86 34V74M96 34Q96 54 106 74', FOAM, 2.4) +
    splash(85, 72, 0.7),
  palisade:
    sky(EVENING) +
    disc(80, 30, 14) +
    mud(60) +
    [22, 41, 60, 79, 98, 117, 136]
      .map((x, i) => put(x, 72, (i % 3) - 1, 1, stake(50 + ((i * 7) % 11), 15)))
      .join('') +
    l('M12 46Q80 52 148 45M12 50Q80 56 148 49', '#d8c8a0', 2.4),
  turf:
    sky(DAY) +
    disc(128, 18, 9) +
    p('M0 46Q40 36 80 42T160 38V80H0z', GRASS) +
    p('M0 58Q40 50 80 55T160 52V80H0z', EARTH) +
    l('M22 56q3 9 -3 15M54 54q-4 8 2 16M88 56q4 7 -1 15M122 54q-3 8 3 16', EARTH_DARK, 2) +
    [14, 32, 50, 68, 86, 104, 122, 140]
      .map((x, i) =>
        l(
          `M${x} 44q-2 -${12 + ((i * 5) % 9)} -7 -${17 + ((i * 5) % 9)}M${x + 2} 44V${22 - ((i * 7) % 8)}M${x + 4} 44q2 -10 8 -${15 + ((i * 3) % 7)}`,
          i % 2 ? GRASS_DARK : '#a3b866',
          2.4,
        ),
      )
      .join('') +
    o(43, 22, 3.4, 3.4, '#f4e6a6') +
    o(99, 20, 3.4, 3.4, '#f0c9d6') +
    o(70, 27, 3, 3, '#fff'),
  lawOfTheSpade:
    sky(EVENING) +
    disc(80, 30, 21, '#ffe7b8') +
    dyke(48) +
    put(80, 62, 0, 0.98, SPADE) +
    p('M62 62Q72 50 80 54Q90 49 98 62z', GRASS_DARK) +
    tufts([34, 62], [122, 60]),
  dykeOrDepart:
    sky(EVENING) +
    mud(58) +
    p('M0 80V40Q30 36 52 44T92 80z', GRASS) +
    figure(38, 50, 0.23, heroDrawing('warden')) +
    figure(112, 64, 0.17, spriteDrawing('human', ['#4b4a4d', '#333438'])) +
    figure(138, 62, 0.13, spriteDrawing('human', ['#5d5a5a', '#434347'])) +
    l('M62 26H84M77 20L85 26 77 32', '#fff3cf', 3),
  raiseTheTerp:
    sky(DAY) +
    sea(56) +
    p('M14 68Q40 50 54 48H106Q122 50 146 68z', EARTH) +
    p('M28 58Q46 44 58 42H102Q118 44 132 58z', GRASS_DARK) +
    p('M42 48Q56 34 66 33H94Q106 35 118 48z', GRASS) +
    house(80, 34, 0.95) +
    speed('M22 42V26M17 31L22 25 27 31M138 42V26M133 31L138 25 143 31'),
  mudTrench:
    sky(EVENING) +
    p('M0 30Q60 24 160 28V80H0z', EARTH) +
    p('M70 28H92L126 80H34z', EARTH_DARK) +
    p('M74 38H88L110 80H50z', SEA) +
    p('M74 38H81L78 80H50z', '#6fb5b1') +
    l('M72 50H92M66 62H100', FOAM, 1.8) +
    p('M44 32Q54 20 66 30zM98 30Q110 18 122 31z', '#927462') +
    put(132, 52, 12, 0.72, SPADE),
  stormWatch:
    sky(STORM) +
    rain() +
    p('M0 62Q40 54 90 58T160 54V80H0z', '#31443a') +
    l('M52 72V10H82', WOOD_DARK, 5) +
    l('M54 24L68 11', WOOD_DARK, 3) +
    put(82, 34, 6, 1.1, LANTERN),
  counterPressure:
    sky(STORM) +
    p('M160 80V12Q128 8 112 28Q104 42 86 46Q98 62 92 80z', SEA) +
    p('M160 12Q128 8 112 28Q104 42 86 46Q106 50 120 36Q134 22 160 26z', FOAM) +
    mud(66) +
    put(20, 74, 52, 1, stake(74, 14)) +
    put(48, 78, 52, 1, stake(66, 14)) +
    put(4, 56, 52, 1, stake(70, 14)),
  offshoreWind:
    sky(DAY) +
    p('M0 60Q50 46 100 54T160 50V80H0z', GRASS) +
    l(
      'M12 24H84Q100 22 98 12Q92 4 84 10M4 36H122Q142 36 140 22Q134 10 122 18M24 48H96Q110 50 106 60',
      '#fff',
      4,
      'opacity=".85"',
    ) +
    l(
      'M30 64q8 -10 20 -10M36 65q8 -6 18 -5M120 62q8 -10 20 -10M126 63q8 -6 18 -5',
      GRASS_DARK,
      2.4,
    ),
  theGoldenRing:
    p('M0 0H160V80H0z', SEA_DARK) +
    p('M0 30Q40 20 80 28T160 22V80H0z', SEA) +
    o(80, 38, 62, 29, GLOW, 'opacity=".25"') +
    o(80, 40, 54, 25, '#a3731f') +
    o(80, 36, 54, 25, '#e8b84a') +
    o(80, 36, 43, 18, GRASS_DARK) +
    o(80, 38, 43, 16, GRASS) +
    l('M34 26Q52 13 80 13', '#fff1c4', 3) +
    house(68, 42, 0.62) +
    house(94, 46, 0.72),
  whiteHorseRide:
    sky(NIGHT) +
    disc(116, 26, 17) +
    p('M0 62Q60 48 160 58V80H0z', '#223a34') +
    `<g transform="translate(160 0) scale(-1 1)">${figure(86, 66, 0.36, spriteDrawing('rider', ['#e4ebe8', '#a9b9b6']))}</g>` +
    speed('M6 30H32M2 44H26M12 56H34'),
  dykeOfTheCentury:
    sky(EVENING) +
    sea(58) +
    p('M0 80L44 22H112L160 80z', GRASS) +
    p('M112 22L160 80H118L98 22z', GRASS_DARK) +
    l('M30 42H124M16 60H142', '#a3b866', 2.2) +
    p('M40 18H116V25H40z', '#9aa6a1') +
    l('M56 18V25M72 18V25M88 18V25M104 18V25', '#6c7977', 1.8) +
    house(66, 18, 0.5) +
    l('M96 18V2', WOOD_DARK, 2) +
    p('M96 2L112 6 96 11z', '#e2492f'),
  dykeSacrifice:
    sky(NIGHT) +
    disc(34, 20, 9) +
    dyke(48) +
    p(
      'M68 64L70 36 64 24Q66 18 71 23L75 30 74 12Q78 7 81 12L82 28 85 10Q89 6 91 11L90 30 95 17Q99 14 100 19L96 40 90 50 92 64z',
      '#c8d3c4',
    ) +
    p('M84 64L86 40 90 30 95 17Q99 14 100 19L96 40 90 50 92 64z', '#8fa093') +
    p('M52 68Q64 54 80 60Q96 53 110 68z', EARTH_DARK),
  solidGround:
    sky(DAY) +
    sea(52) +
    p('M30 64L40 34 58 26H108L126 38 134 66z', '#8d9791') +
    p('M108 26L126 38 134 66H100L96 40z', '#626f6c') +
    l('M58 42L66 54 60 64M84 38L80 52', '#626f6c', 2.2) +
    p('M36 36Q50 20 80 20T130 38Q106 32 80 34T36 36z', GRASS) +
    tufts([62, 24], [84, 22], [104, 25]),
  oakStakes:
    sky(EVENING) +
    mud(60) +
    put(40, 74, -7, 1, stake(62, 22)) +
    put(80, 76, 0, 1, stake(72, 25)) +
    put(120, 74, 7, 1, stake(62, 22)) +
    l('M76 34V62M84 40V66M38 38L42 62M118 38L114 62', WOOD_DARK, 1.8) +
    p('M132 24q-3 -6 3 -8 0 -6 6 -5 3 -5 7 -1 6 0 4 6 4 4 -1 7 -1 5 -7 4 -5 5 -12 -3z', GRASS_DARK),
  nightWatch:
    sky(NIGHT) +
    o(30, 14, 1.4, 1.4, '#fff') +
    o(58, 22, 1.1, 1.1, '#fff') +
    o(136, 12, 1.4, 1.4, '#fff') +
    o(106, 9, 1.1, 1.1, '#fff') +
    p('M0 60Q60 48 160 56V80H0z', '#223a34') +
    figure(62, 64, 0.29, heroDrawing('warden')) +
    put(108, 46, 0, 0.95, LANTERN),
};
