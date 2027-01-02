/* Pictures for cards, as SVG of 160 x 80. The edge at the bottom is cut off by the shape of the card's type,
   so nothing important is below 66. The type check reports a card without a picture. */
import { heroDrawing, l, o, p, spriteDrawing } from './art.ts';
import { PILOT_ART } from './card-art-pilot.ts';
import { RIDER_ART } from './card-art-rider.ts';
import { RINGER_ART } from './card-art-ringer.ts';
import { WRECKER_ART } from './card-art-wrecker.ts';
import type { CardId } from './content.ts';
import {
  ANCHOR,
  bag,
  DAY,
  disc,
  dyke,
  EARTH,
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
  put,
  rain,
  sailor,
  SEA,
  sea,
  SEA_DARK,
  SHIP,
  sky,
  SOD,
  SPADE,
  speed,
  splash,
  stake,
  STEEL,
  STEEL_DARK,
  STORM,
  storm,
  tufts,
  WOOD,
  WOOD_DARK,
} from './things.ts';

/* ---------- Cards ---------- */

export const CARD_ART: Record<CardId, string> = {
  ...WRECKER_ART,
  ...RINGER_ART,
  ...PILOT_ART,
  ...RIDER_ART,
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

  /* ---------- For every hero ---------- */

  lanternLight:
    p('M0 0H160V80H0z', '#172f38') +
    o(80, 38, 66, 46, GLOW, 'opacity=".1"') +
    leaf(38, 42, -16) +
    leaf(122, 42, 16, '#a8452f') +
    put(80, 38, 0, 1.35, LANTERN),
  turnOfTheTide:
    sky(EVENING) +
    mud(50) +
    p('M80 0H160V80H64Q92 60 76 40T80 0z', SEA_DARK) +
    p('M79 32Q92 24 104 32T130 32 160 32V80H64Q88 62 78 44z', SEA) +
    l('M80 32Q92 24 104 32T130 32 160 32', FOAM, 2) +
    l('M54 24A28 28 0 01104 20M106 50A28 28 0 0156 54', '#fff3cf', 4) +
    p('M110 10L109 27 96 18zM50 64L51 47 64 56z', '#fff3cf'),
  sailorsYarn:
    sky(NIGHT) +
    p('M0 62H160V80H0z', WOOD_DARK) +
    figure(40, 66, 0.27, sailor('#4d6f7a', '#2c4650')) +
    p(
      'M66 34Q64 8 104 7Q146 8 146 31Q146 52 106 52Q92 52 84 49L66 56 72 46Q67 42 66 34z',
      '#e9efe9',
    ) +
    put(106, 42, 0, 0.58, SHIP) +
    l('M78 44Q88 39 97 44T116 44 136 43', SEA, 2.6),
  atAnchor:
    p('M0 0H160V80H0z', SEA_DARK) +
    p('M0 14Q20 6 40 14T80 14 120 14 160 14V0H0z', DAY[1]) +
    p('M0 14Q20 6 40 14T80 14 120 14 160 14V34Q80 26 0 36z', SEA) +
    l('M0 14Q20 6 40 14T80 14 120 14 160 14', FOAM, 1.6) +
    l('M80 8Q72 2 78 -4', '#d8c8a0', 3) +
    l('M80 10Q62 20 48 8', '#d8c8a0', 2.6) +
    put(80, 39, 8, 0.95, ANCHOR) +
    o(40, 50, 3, 3, FOAM, 'opacity=".5"') +
    o(48, 38, 2, 2, FOAM, 'opacity=".5"') +
    o(124, 46, 3, 3, FOAM, 'opacity=".5"'),
  stonesThrow:
    sky(EVENING) +
    sea(50) +
    l(
      'M12 46Q28 14 46 46M46 46Q62 22 78 46M78 46Q94 24 112 34',
      '#fff3cf',
      2,
      'stroke-dasharray="4 5"',
    ) +
    splash(46, 50, 0.45) +
    splash(78, 50, 0.45) +
    p('M110 34Q112 20 126 20Q142 22 142 34Q138 46 124 45Q112 44 110 34z', '#8d9791') +
    p('M142 34Q138 46 124 45Q118 44 114 41Q132 40 134 23Q142 27 142 34z', '#626f6c'),
  carawaySchnapps:
    p('M0 0H160V80H0z', '#5a3a2c') +
    p('M0 56H160V80H0z', WOOD) +
    l('M0 64H160', WOOD_DARK, 2) +
    o(70, 32, 46, 34, GLOW, 'opacity=".14"') +
    p('M52 62V30Q52 22 60 18V6H72V18Q80 22 80 30V62z', '#4f8a72') +
    p('M70 62Q74 40 68 18V6H72V18Q80 22 80 30V62z', '#356250') +
    p('M58 4H74V10H58z', '#d8b27a') +
    p('M52 34H80V52H52z', '#efe6cc') +
    l('M60 43Q66 36 72 43M66 39V49', GRASS_DARK, 2) +
    p('M94 38H116L112 62H98z', '#dfeeea', 'opacity=".85"') +
    p('M95.500 46H114.500L112 62H98z', '#f0cf7a'),
  squall:
    sky(STORM) +
    storm(20, '#25343c') +
    rain() +
    l(
      'M0 32H84Q104 30 100 18Q92 10 86 20M0 44H118Q138 46 136 60Q128 66 124 57M10 56H76Q90 58 86 68',
      '#dfe9e8',
      4.5,
      'opacity=".85"',
    ) +
    p('M116 20L104 40H113L106 58 126 34H116L124 20z', GLOW),
  compass:
    p('M0 0H160V80H0z', '#3d5a52') +
    l('M0 20Q50 8 100 22T160 16M0 60Q40 50 70 62T160 56', '#5d7d72', 2) +
    o(80, 38, 34, 34, '#a3731f') +
    o(79, 37, 31, 31, '#e8b84a') +
    o(79, 37, 25, 25, '#f2ead2') +
    l('M79 14V19M79 55V60M56 37H61M97 37H102', '#6b5a3a', 2.4) +
    put(79, 37, 32, 1, p('M0 -22L6 0H-6z', '#e2492f') + p('M0 22L6 0H-6z', '#33474b')) +
    o(79, 37, 3, 3, '#a3731f'),
  mudflatWalker:
    sky(EVENING) +
    disc(126, 20, 11) +
    mud(46) +
    l('M0 54Q40 48 84 53', '#eab48d', 3, 'opacity=".7"') +
    figure(84, 62, 0.28, sailor('#7d8a5a', '#525d3c')) +
    [18, 34, 50, 66].map((x, i) => o(x, 64 + (i % 2) * 5, 4.5, 2, EARTH_DARK)).join(''),
  seaLegs:
    sky(DAY) +
    put(
      80,
      64,
      -9,
      1,
      p('M-90 -12H90V30H-90z', WOOD) +
        l('M-90 -4H90M-90 6H90', WOOD_DARK, 2) +
        l('M-88 -32H88M-64 -32V-12M-22 -32V-12M22 -32V-12M64 -32V-12', WOOD_DARK, 4),
    ) +
    figure(78, 56, 0.27, sailor('#4d6f7a', '#2c4650'), 4) +
    splash(142, 50, 0.8),
  springTide:
    sky(NIGHT) +
    disc(38, 22, 14) +
    p('M0 80V56Q60 60 84 30Q104 2 140 10Q158 16 152 34Q138 22 126 32Q118 46 160 50V80z', SEA) +
    p('M84 30Q104 2 140 10Q158 16 152 34Q138 18 118 24Q100 28 84 30z', FOAM) +
    l('M30 62Q74 62 96 36M50 72Q96 68 110 42', FOAM, 2.4, 'opacity=".6"') +
    house(18, 62, 0.5) +
    house(38, 64, 0.42),
  furyOfTheSea:
    sky(STORM) +
    storm(16, '#22313a') +
    figure(84, 78, 0.36, spriteDrawing('wave', [SEA, SEA_DARK])) +
    splash(24, 66, 0.9) +
    splash(138, 66, 0.9) +
    p('M30 12L20 30H28L22 46 40 26H31L38 12z', GLOW),
  eyeOfTheStorm:
    p('M0 0H160V80H0z', '#25343c') +
    o(80, 38, 78, 40, '#3a4c56') +
    o(80, 38, 60, 31, '#53696f') +
    o(80, 38, 42, 22, '#7f9a9b') +
    o(80, 38, 26, 14, '#d9e6dc') +
    l(
      'M12 34Q30 4 80 5Q128 8 146 32M150 46Q128 72 80 71Q34 70 14 50M34 26Q50 14 80 14M126 50Q108 62 80 62',
      '#dfe9e8',
      2.6,
      'opacity=".6"',
    ) +
    put(80, 46, 0, 0.36, SHIP),
  driftNet:
    p('M0 0H160V80H0z', SEA_DARK) +
    p('M0 0H160V16Q80 28 0 16z', SEA) +
    leaf(62, 38, -18) +
    leaf(98, 42, 14, '#5d5794') +
    l(
      'M20 6Q28 62 80 68Q132 62 140 6M44 6Q50 58 80 68M80 6V68M116 6Q110 58 80 68M24 24Q80 38 136 24M32 42Q80 56 128 42M50 57Q80 66 110 57',
      '#d8c8a0',
      2,
    ) +
    l('M14 6H146', '#d8c8a0', 3) +
    [20, 50, 80, 110, 140].map((x) => o(x, 6, 5, 5, '#e2492f')).join(''),
  bowWave:
    sky(DAY) +
    sea(50) +
    put(70, 50, -7, 1.05, SHIP) +
    p(
      'M88 62Q100 52 104 34Q112 42 110 50Q122 36 134 36Q128 48 130 54Q142 50 152 54Q136 66 108 68z',
      FOAM,
    ) +
    o(122, 28, 2.6, 2.6, FOAM) +
    o(142, 42, 2.2, 2.2, FOAM),
  sandbank:
    sky(DAY) +
    disc(38, 18, 10) +
    sea(44) +
    p('M20 62Q46 42 84 42Q124 42 146 62Q84 72 20 62z', '#e0c48e') +
    p('M84 42Q124 42 146 62Q110 68 84 67Q116 56 84 42z', '#bd9c66') +
    p('M62 52Q64 40 76 41Q84 38 88 44L96 41 92 48Q92 54 82 54z', '#6d7f82') +
    o(67, 46, 1.3, 1.3, '#10201f') +
    l('M110 54q5 -4 10 0M44 56q5 -4 10 0', '#bd9c66', 2),
  dropBallast:
    sky(STORM) +
    p('M0 0H62V18Q60 34 44 38H0z', WOOD) +
    p('M0 12H62V18H0zM0 26H56L52 32H0z', WOOD_DARK) +
    sea(54) +
    put(94, 32, 18, 1, bag(0, 8)) +
    speed('M78 4L86 14M92 0L97 11M106 2L109 12') +
    splash(112, 58, 0.8),
  twoFaces:
    p('M0 0H80V80H0z', '#c98a5f') +
    p('M80 0H160V80H80z', SEA_DARK) +
    p('M80 6Q48 6 48 34Q48 60 80 70z', '#f0dcb8') +
    p('M80 6Q112 6 112 34Q112 60 80 70z', '#8fc4c0') +
    l('M56 26L70 30M104 24Q98 20 91 25', '#10201f', 3.4) +
    o(65, 35, 3.4, 3.4, '#10201f') +
    o(96, 34, 3.4, 3.4, '#10201f') +
    l('M64 54Q71 47 79 49M81 50Q90 58 99 49', '#10201f', 3) +
    l('M80 6V70', '#10201f', 1.6) +
    l('M12 24H34M8 38H38M14 52H34', '#f0dcb8', 2.4, 'opacity=".6"') +
    l(
      'M122 24q6 -5 12 0t12 0M120 40q6 -5 12 0t12 0M122 56q6 -5 12 0t12 0',
      '#8fc4c0',
      2.4,
      'opacity=".7"',
    ),
  driftwoodClub:
    sky(EVENING) +
    mud(62) +
    p('M22 64Q50 20 96 6Q66 38 40 68z', '#fff3cf', 'opacity=".55"') +
    put(
      52,
      64,
      52,
      1,
      p('M-5 0L-9 -46Q-14 -66 -4 -74Q10 -78 13 -62Q12 -52 6 -44L5 0z', '#b9a183') +
        p('M1 0L4 -46Q10 -60 4 -75Q12 -72 13 -62Q12 -52 6 -44L5 0z', '#8b7459') +
        l('M-4 -60Q0 -56 -2 -48M-3 -34V-16', '#8b7459', 2) +
        p('M-9 -50L-20 -58 -10 -60z', '#b9a183'),
    ) +
    p('M128 26L134 12 137 23 149 18 141 29 150 39 137 36 133 48z', '#fff3cf'),
  overboard:
    sky(DAY) +
    p('M0 0H50V26Q48 40 34 44H0z', WOOD) +
    p('M0 16H50V22H0z', WOOD_DARK) +
    sea(56) +
    l('M52 14Q80 4 100 28', '#fff', 2.4, 'stroke-dasharray="4 5" opacity=".8"') +
    leaf(106, 38, 38, '#a8452f') +
    splash(112, 62, 0.8),
  beachFire:
    sky(NIGHT) +
    sea(44, '#2b6a70', '#1d4a52') +
    p('M0 62Q60 50 160 58V80H0z', '#a98a62') +
    o(80, 46, 50, 32, '#ffb35c', 'opacity=".2"') +
    l('M62 64L98 56M64 56L98 64', WOOD_DARK, 6) +
    `<g transform="translate(80 60)">${flame(1.05)}</g>` +
    o(58, 24, 1.4, 1.4, GLOW) +
    o(104, 16, 1.4, 1.4, GLOW) +
    o(96, 6, 1, 1, GLOW),
  allHandsOnDeck:
    sky(DAY) +
    l('M132 62V0', WOOD_DARK, 5) +
    p('M128 4Q100 20 128 40z', '#f0e8d4') +
    p('M0 60H160V80H0z', WOOD) +
    l('M0 68H160', WOOD_DARK, 2) +
    figure(28, 63, 0.24, sailor('#a8543a', '#62301f')) +
    figure(62, 65, 0.27, sailor('#4d6f7a', '#2c4650')) +
    figure(98, 63, 0.24, sailor('#7d8a5a', '#525d3c')),
  callAcrossTheFlats:
    sky(EVENING) +
    mud(52) +
    figure(34, 64, 0.29, sailor('#7d8a5a', '#525d3c')) +
    l('M58 20Q66 30 58 40M70 13Q83 30 70 47M82 6Q101 30 82 54', '#fff3cf', 3.4) +
    figure(124, 54, 0.12, sailor('#4b4a4d', '#333438')) +
    figure(142, 53, 0.1, sailor('#4b4a4d', '#333438')),
  lastLight:
    p('M0 0H160V80H0z', '#0f2128') +
    p('M0 58Q60 50 160 56V80H0z', '#1a3138') +
    o(80, 40, 44, 32, GLOW, 'opacity=".12"') +
    o(80, 34, 22, 20, GLOW, 'opacity=".22"') +
    p('M70 42H90V66H70z', '#efe6cc') +
    p('M82 42H90V66H84z', '#c9bd9c') +
    l('M73 42V50M78 42V47', '#fff', 3) +
    l('M80 42V37', '#22312f', 2) +
    p('M80 14Q90 26 86 34Q80 41 74 34Q71 26 80 14z', '#ffcf70') +
    p('M80 24Q85 30 82 35Q80 38 77 35Q76 30 80 24z', '#fff8e0'),
  lunarPull:
    sky(NIGHT) +
    disc(80, 24, 19) +
    o(73, 19, 4, 3, '#e3d4ae') +
    o(87, 29, 5, 4, '#e3d4ae') +
    o(85, 15, 2.4, 2, '#e3d4ae') +
    p('M0 62Q50 62 64 50Q80 38 96 50Q110 62 160 62V80H0z', SEA) +
    l('M0 62Q50 62 64 50Q80 38 96 50Q110 62 160 62', FOAM, 2) +
    l('M36 52V34M30 40L36 33 42 40M124 52V34M118 40L124 33 130 40', '#fff3cf', 2.6, 'opacity=".8"'),

  /* ---------- Burdens ---------- */

  mud:
    p('M0 0H160V80H0z', EARTH_DARK) +
    p('M0 22Q24 10 50 20T104 18 160 24V80H0z', EARTH) +
    p(
      'M22 20Q24 46 30 46Q36 44 36 18zM76 20Q77 36 82 36Q87 34 88 18zM120 20Q122 56 128 56Q135 54 136 21z',
      EARTH_DARK,
    ) +
    o(58, 52, 13, 6, '#927462') +
    o(55, 49, 5, 2, '#c4a78f') +
    o(98, 58, 8, 4, '#927462'),
  wetBoots:
    p('M0 0H160V80H0z', '#4c5f63') +
    o(80, 62, 58, 9, SEA, 'opacity=".7"') +
    [0, 42]
      .map(
        (x) =>
          `<g transform="translate(${x} 0)">${p('M44 10H64V42Q84 46 84 62H44z', '#6b4a33') + p('M58 10H64V42Q84 46 84 62H70Q72 48 58 44z', '#4a3222') + p('M42 8H66V16H42z', '#8a6446')}</g>`,
      )
      .join('') +
    p(
      'M28 24q5 8 0 12 -5 -4 0 -12zM142 18q5 8 0 12 -5 -4 0 -12zM134 42q4 6 0 9 -4 -3 0 -9z',
      '#a6d6d4',
    ),
  regret:
    p('M0 0H160V80H0z', '#232a33') +
    o(80, 40, 50, 36, '#48566a', 'opacity=".5"') +
    figure(80, 74, 0.36, spriteDrawing('ghost', ['#b9c6d4', '#71809a'])),
  oldDebt:
    p('M0 0H160V80H0z', '#4a3526') +
    put(
      74,
      38,
      -7,
      1,
      p('M-36 -28H36V30H-36z', '#e6d7b0') +
        p('M20 -28H36V30H28z', '#c9b688') +
        l('M-26 -16H12M-26 -6H18M-26 4H6', '#7b6443', 2.6),
    ) +
    o(104, 50, 12, 12, '#a92d1a') +
    o(103, 49, 7, 7, '#c9452f') +
    o(34, 60, 9, 9, '#a3731f') +
    o(33, 59, 7, 7, '#e8b84a'),
  homesickness:
    sky(NIGHT) +
    p('M0 54Q40 40 84 50T160 46V80H0z', '#223a34') +
    o(112, 38, 26, 18, GLOW, 'opacity=".16"') +
    house(112, 48, 0.95) +
    l('M112 24q-4 -5 0 -9t0 -9', '#8fa9ad', 2.4, 'opacity=".7"') +
    figure(34, 68, 0.25, sailor('#3b4a50', '#28353a')),
};
