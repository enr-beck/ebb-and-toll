/* The pictures on the cards of the pilot, like those in src/card-art.ts. */
import { heroDrawing, l, o, p } from './art.ts';
import type { CardId } from './content.ts';
import {
  ANCHOR,
  coin,
  DAY,
  disc,
  EVENING,
  figure,
  FOAM,
  GLOW,
  GRASS,
  GRASS_DARK,
  house,
  LANTERN,
  mud,
  NIGHT,
  put,
  rain,
  SEA,
  sea,
  SEA_DARK,
  SHIP,
  sky,
  speed,
  STEEL,
  STEEL_DARK,
  STORM,
  storm,
  WOOD,
  WOOD_DARK,
} from './things.ts';

const PILOT = heroDrawing('pilot');
const DEEP = ['#163a52', '#245a78'] as const;
const PALE = '#a6d8d8';
/* A curved arrow around x y, which says that the tide turns */
const turn = (x: number, y: number, r: number, tone = FOAM) =>
  l(`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r * 0.7} ${y - r * 0.7}`, tone, 4) +
  p(
    `M${x + r * 0.7 - 7} ${y - r * 0.7 - 7}L${x + r * 0.7 + 8} ${y - r * 0.7 + 4}L${x + r * 0.7 - 8} ${y - r * 0.7 + 8}z`,
    tone,
  ) +
  l(`M${x + r} ${y}A${r} ${r} 0 0 1 ${x - r * 0.7} ${y + r * 0.7}`, tone, 4) +
  p(
    `M${x - r * 0.7 + 7} ${y + r * 0.7 + 7}L${x - r * 0.7 - 8} ${y + r * 0.7 - 4}L${x - r * 0.7 + 8} ${y + r * 0.7 - 8}z`,
    tone,
  );
/* A whirl seen from the side, with its eye at x y */
const whirl = (x: number, y: number, size: number) =>
  put(
    x,
    y,
    0,
    size,
    o(0, 0, 62, 24, SEA_DARK) +
      o(2, 1, 48, 18, '#1b4c55') +
      o(3, 2, 33, 12, '#143b44') +
      o(4, 3, 16, 6, '#0b262c') +
      l('M-62 0Q-56 -24 2 -24T62 2M-46 4Q-44 -14 6 -15T50 4M-28 5Q-24 -7 8 -7T34 6', FOAM, 2.6) +
      l('M58 10Q40 26 0 25M42 12Q24 20 -2 19', PALE, 2),
  );
/* Oar with its blade at the far end */
const oar = (x: number, y: number, angle: number, size = 1) =>
  put(
    x,
    y,
    angle,
    size,
    l('M-58 0H26', WOOD_DARK, 7) +
      l('M-56 -1.500H26', WOOD, 3) +
      p('M22 -5Q34 -13 60 -11Q66 0 60 11Q34 13 22 5z', WOOD) +
      p('M22 1Q40 4 64 2Q64 7 60 11Q34 13 22 5z', WOOD_DARK) +
      l('M52 -10V10', '#e2492f', 4),
  );
/* A withy: a young birch stuck in the mud to mark the channel */
const withy = (x: number, y: number, size: number, lean = 0) =>
  put(
    x,
    y,
    lean,
    size,
    l('M0 0V-52', '#57433a', 4) +
      l(
        'M0 -46L-9 -62M0 -46L8 -64M0 -40L-15 -52M0 -40L14 -54M0 -34L-14 -42M0 -34L15 -42M0 -48V-68',
        '#6d5646',
        2.6,
      ) +
      o(0, 0, 9, 2, '#22312f', 'opacity=".35"'),
  );
const buoy = (x: number, y: number, lean: number, size = 1) =>
  put(
    x,
    y,
    lean,
    size,
    p('M-13 0L-5 -30H5L13 0z', '#c9402a') +
      p('M4 0L1 -30H5L13 0z', '#8c2a1a') +
      l('M-10 -10H10', '#f3ecd8', 5) +
      l('M0 -30V-42', STEEL_DARK, 3) +
      o(0, -44, 5, 5, GLOW) +
      o(0, 0, 17, 4, SEA_DARK),
  );
const wind = l('M8 16H40M20 26H58M4 38H30', '#fff', 2.4, 'opacity=".5"');
const moon = (x: number, y: number, r: number, phase: number) =>
  o(x, y, r, r, '#f4ecd0') + o(x + phase, y - 1, r * 0.98, r * 0.98, NIGHT[0]);

export const PILOT_ART = {
  oarStroke:
    sky(DAY) +
    sea(50) +
    speed('M26 12Q70 4 112 24M20 24Q56 16 92 30') +
    oar(80, 34, 24, 1.05) +
    l('M118 58L112 42M130 58L134 40M142 62L152 48', FOAM, 3.4) +
    p('M104 66Q116 54 128 60Q142 54 154 66z', FOAM),
  turnOfTheStream:
    p('M0 0H160V80H0z', DEEP[1]) +
    p('M0 40Q40 30 80 40T160 40V80H0z', '#a98a62') +
    p('M0 40Q40 30 80 40T160 40V46Q120 56 80 46T0 46z', FOAM) +
    l('M10 18Q34 12 58 18M104 20Q128 14 150 20', PALE, 2.4) +
    l('M12 62Q36 56 60 62M102 64Q126 58 148 64', '#7d6250', 2.4) +
    o(80, 38, 30, 30, '#163a52', 'opacity=".75"') +
    turn(80, 38, 19),
  rapids:
    sky(DAY) +
    p('M0 22Q30 18 52 26T96 40 160 50V80H0z', SEA) +
    p('M0 46Q40 42 70 56T160 66V80H0z', SEA_DARK) +
    p('M50 44Q54 26 68 24Q80 26 84 46z', '#5b6a6b') +
    p('M70 24Q80 26 84 46H72z', '#3d4a4c') +
    p('M104 60Q108 46 120 46Q132 48 134 62z', '#5b6a6b') +
    p('M122 46Q132 48 134 62H122z', '#3d4a4c') +
    l(
      'M0 22Q30 18 46 28M40 46Q60 40 92 50T160 58M4 36Q24 32 40 40M96 42Q128 46 158 50',
      FOAM,
      3.4,
    ) +
    p('M40 48Q50 38 60 46Q72 40 90 50Q66 54 40 48zM96 64Q106 54 116 60Q128 56 140 66z', FOAM),
  risingWater:
    sky(EVENING) +
    mud(50) +
    withy(122, 52, 0.75, 4) +
    p('M0 80V40Q26 34 46 42Q66 48 78 42Q94 36 100 50Q104 62 126 66T160 70V80z', SEA) +
    l('M0 40Q26 34 46 42Q66 48 78 42Q94 36 100 50Q104 62 126 66T160 70', FOAM, 4) +
    l('M10 56H40M30 66H70M62 56H84', PALE, 2.2) +
    l('M58 28V8M48 17L58 6L68 17', FOAM, 4.5),
  fallingWater:
    sky(DAY) +
    mud(36) +
    p('M0 80V62Q30 54 52 60T96 72L104 80z', SEA) +
    l('M0 62Q30 54 52 60T96 72L104 80', FOAM, 3.4) +
    l('M34 46Q64 42 92 50M70 60Q100 54 136 62M108 42Q128 40 150 44', '#57433a', 2.4) +
    put(128, 52, 18, 0.55, SHIP) +
    o(132, 56, 24, 3, '#22312f', 'opacity=".3"') +
    l('M58 8V28M48 19L58 30L68 19', '#22505a', 4.5),
  soundingLine:
    p('M0 0H160V80H0z', DEEP[0]) +
    p('M0 0H160V16Q120 24 80 16T0 16z', DEEP[1]) +
    l('M0 16Q40 24 80 16T160 16', PALE, 2.4) +
    l('M80 0Q84 24 80 50', '#e6d8b0', 2.8) +
    l('M76 24H86M76 36H86', '#e2492f', 3.4) +
    p('M74 48H86L90 66Q80 72 70 66z', STEEL_DARK) +
    p('M74 48H79L77 69Q72 68 70 66z', STEEL) +
    l('M30 30q5 -4 10 0M112 40q6 -4 12 0M124 28q4 -3 8 0', PALE, 2) +
    p('M0 72Q40 64 80 72T160 70V80H0z', '#57433a'),
  withyStrike:
    sky(EVENING) +
    mud(58) +
    withy(28, 64, 0.7, -5) +
    withy(138, 62, 0.6, 5) +
    speed('M44 14Q84 2 122 24M50 28Q80 18 106 32') +
    put(64, 62, 48, 1.05, l('M0 4V-52', '#3f2d22', 6)) +
    withy(64, 62, 1.05, 48) +
    p('M118 22L128 8 130 20 144 16 134 28 146 38 131 36 126 48 122 34z', '#fff3cf'),
  heaveTo:
    sky(STORM) +
    storm(12, '#25343c') +
    wind +
    sea(52) +
    put(92, 56, -13, 1.05, SHIP) +
    p('M52 66Q66 52 86 60Q108 54 128 66z', FOAM),
  wake:
    p('M0 0H160V80H0z', SEA) +
    p('M134 20Q106 22 0 -4V80Q100 60 134 46z', SEA_DARK, 'opacity=".5"') +
    l('M124 28Q70 24 4 4M124 38Q70 46 4 74M112 33H20', FOAM, 4) +
    l('M96 24Q60 18 30 10M96 44Q60 52 30 64M84 33H48', PALE, 2.4) +
    p('M108 20Q140 20 154 33Q140 46 108 46Q104 33 108 20z', WOOD) +
    p('M108 36Q130 38 153 34Q140 46 108 46Q106 40 108 36z', WOOD_DARK) +
    p('M114 25Q132 25 142 33Q132 41 114 41Q111 33 114 25z', '#452e1f') +
    l('M124 25V41', WOOD, 4),
  castOff:
    sky(DAY) +
    sea(50) +
    put(116, 54, 0, 0.9, SHIP) +
    p('M0 54H54V80H0z', WOOD_DARK) +
    p('M0 54H54V58H0z', WOOD) +
    p('M26 54V32Q26 28 34 28T42 32V54z', '#3a4750') +
    p('M22 34H46V39H22z', '#22312f') +
    l('M34 42Q48 14 62 26Q70 36 60 40Q52 40 56 30Q66 18 84 34', '#e6d8b0', 3.4) +
    speed('M66 12H92M72 20H88'),
  makeFast:
    sky(EVENING) +
    sea(46) +
    p('M0 60H160V80H0z', WOOD_DARK) +
    p('M0 60H160V64H0z', WOOD) +
    p('M64 62V24Q64 16 80 16T96 24V62z', '#3a4750') +
    p('M84 16Q96 18 96 24V62H84z', '#22312f') +
    p('M56 20H104V30H56z', '#4f616c') +
    l('M64 40H96M63 47H97M64 54H96', '#e6d8b0', 5) +
    l('M64 42.500H96M64 49.500H96', '#a8916a', 1.6) +
    l('M97 41Q130 34 160 44', '#e6d8b0', 4.5),
  slackWater:
    sky(NIGHT) +
    disc(80, 18, 11) +
    p('M0 40H160V80H0z', '#1f5560') +
    l('M62 46H98M68 52H92M74 58H86', '#f4ecd0', 2.6) +
    l('M6 50H36M120 50H152M20 62H54M108 64H140', PALE, 2, 'opacity=".6"') +
    buoy(34, 48, 0, 0.8) +
    buoy(126, 48, 0, 0.8) +
    turn(80, 40, 18, GLOW),
  undercurrent:
    p('M0 0H160V80H0z', DEEP[0]) +
    p('M0 0H160V18Q140 26 120 18T80 18 40 18 0 18z', DAY[1]) +
    l('M0 18Q20 26 40 18T80 18 120 18 160 18', FOAM, 3) +
    put(80, 15, 0, 0.5, SHIP) +
    [34, 48, 62]
      .map(
        (y, i) =>
          l(`M${14 + i * 12} ${y}Q60 ${y - 8} 90 ${y}T${138 - i * 6} ${y}`, PALE, 4 - i * 0.6) +
          p(`M${136 - i * 6} ${y - 7}L${150 - i * 6} ${y + 1}L${136 - i * 6} ${y + 8}z`, PALE),
      )
      .join(''),
  crossSea:
    sky(STORM) +
    storm(14, '#25343c') +
    p('M0 80V34Q20 10 46 16Q64 22 54 38Q44 28 36 40Q40 62 80 62V80z', SEA) +
    p('M160 80V34Q140 10 114 16Q96 22 106 38Q116 28 124 40Q120 62 80 62V80z', SEA_DARK) +
    l(
      'M0 34Q20 10 46 16Q64 22 54 38Q44 28 36 40M160 34Q140 10 114 16Q96 22 106 38Q116 28 124 40',
      FOAM,
      4,
    ) +
    p('M56 66L66 46 74 54 80 22 87 54 96 44 104 66z', FOAM) +
    o(66, 30, 2.4, 2.4, FOAM) +
    o(94, 30, 2.4, 2.4, FOAM) +
    o(80, 12, 2.4, 2.4, FOAM),
  pentUpWater:
    sky(STORM) +
    mud(66) +
    p('M0 20H84V80H0z', SEA) +
    l('M0 20Q12 14 24 20T48 20 84 20', FOAM, 4) +
    l('M10 36H44M30 50H70M8 62H40', PALE, 2.4) +
    p('M82 10H100V80H82z', WOOD) +
    p('M92 10H100V80H92z', WOOD_DARK) +
    l('M82 26H100M82 42H100M82 58H100', '#452e1f', 2.4) +
    l('M100 32L134 72', WOOD_DARK, 7) +
    l('M100 24Q108 26 108 34M100 50Q110 52 110 62', FOAM, 3),
  shoal:
    p('M0 0H160V80H0z', SEA) +
    p('M0 30Q30 20 60 28T120 24 160 32V80H0z', SEA_DARK, 'opacity=".6"') +
    p('M34 62Q50 40 84 38T142 58Q120 72 84 70T34 62z', '#a98a62') +
    p('M34 62Q50 46 84 46T142 58Q120 72 84 70T34 62z', '#7d6250') +
    l('M26 62Q46 34 84 32T150 58', FOAM, 3) +
    put(78, 40, 20, 0.85, SHIP) +
    withy(138, 56, 0.6, 6) +
    l('M52 42L58 50 54 54 62 62', '#fff3cf', 3),
  pilotage:
    sky(EVENING) +
    p('M0 56H160V80H0z', WOOD_DARK) +
    p('M0 56H160V60H0z', WOOD) +
    p('M34 20H88V56H34z', '#f0e3c0') +
    p('M78 20H88V56H78z', '#cdbb8c') +
    l('M42 30H72M42 38H68M42 46H62', '#6b5a3a', 2.4) +
    o(74, 48, 6, 6, '#c9402a') +
    coin(104, 54) +
    coin(116, 54) +
    coin(128, 54) +
    coin(110, 48) +
    coin(122, 48) +
    coin(116, 42),
  counterCurrent:
    p('M0 0H160V80H0z', DEEP[1]) +
    l('M160 14H62M160 64H62', PALE, 6) +
    p('M66 3L46 14L66 25zM66 53L46 64L66 75z', PALE) +
    l('M0 39H98', FOAM, 11) +
    p('M94 20L132 39L94 58z', FOAM) +
    l('M6 36H92', '#fff', 2.4) +
    l('M138 26Q148 39 138 52M146 20Q160 39 146 58', '#fff3cf', 3.4),
  localWaters:
    p('M0 0H160V80H0z', '#e9dcb8') +
    p('M0 0H50Q60 14 46 26T30 50 0 54z', '#b9c489') +
    p('M160 80H104Q96 66 112 58T130 30 160 26z', '#b9c489') +
    l('M50 0Q60 14 46 26T30 50 0 54M104 80Q96 66 112 58T130 30 160 26', '#6b5a3a', 2) +
    l('M70 76Q60 56 78 44T96 8', '#c9402a', 3.4, 'stroke-dasharray="7 5"') +
    l('M92 4L101 12M101 4L92 12', '#c9402a', 3.4) +
    withy(60, 62, 0.3) +
    withy(92, 44, 0.3) +
    withy(74, 32, 0.3) +
    l('M30 64V78M23 71H37', '#6b5a3a', 2) +
    l('M118 10H142M124 16H148', '#7fa6a6', 2.4) +
    house(18, 26, 0.35),
  secondStream:
    p('M0 0H160V80H0z', GRASS) +
    p('M0 60Q60 50 160 64V80H0z', GRASS_DARK) +
    p('M0 12Q40 10 62 26T110 44 160 40V60Q120 62 92 52T44 38 0 34z', SEA) +
    p('M160 4Q124 2 106 18T88 46Q104 52 116 52Q120 28 160 24z', SEA_DARK) +
    l('M0 12Q40 10 62 26T88 40M0 34Q28 34 44 38T92 52 160 60M160 4Q124 2 106 18T90 38', FOAM, 2.8) +
    l('M14 24Q34 22 50 32M104 48Q130 54 150 50M142 14Q120 18 112 32', PALE, 2.4),
  breakers:
    sky(DAY) +
    p(
      'M0 80V44Q24 42 42 26Q66 4 98 10Q130 18 132 44Q118 30 104 38Q96 50 110 60Q130 68 160 64V80z',
      SEA,
    ) +
    p('M104 38Q96 50 110 60Q130 68 160 64V80H0V70Q70 76 84 50Q92 36 104 38z', SEA_DARK) +
    l('M0 44Q24 42 42 26Q66 4 98 10Q130 18 132 44Q118 30 104 38', FOAM, 5) +
    l('M18 56Q48 50 64 32Q76 22 92 24M34 64Q64 58 76 40', PALE, 2.8) +
    p('M92 72Q98 58 112 62Q122 50 134 60Q148 54 160 64V80H92z', FOAM) +
    o(140, 34, 2.6, 2.6, FOAM) +
    o(148, 46, 2, 2, FOAM) +
    o(144, 20, 2, 2, FOAM),
  maelstrom:
    sky(STORM) +
    p('M0 24H160V80H0z', SEA) +
    whirl(80, 48, 1.15) +
    put(118, 34, 24, 0.5, SHIP) +
    p('M24 0L16 16H23L19 28L32 11H25L30 0z', GLOW),
  neapTide:
    p('M0 0H80V80H0z', DAY[1]) +
    p('M80 0H160V80H80z', NIGHT[1]) +
    p('M0 52Q40 46 80 52V80H0z', '#a98a62') +
    p('M80 38Q100 32 120 38T160 38V80H80z', SEA) +
    l('M80 38Q100 32 120 38T160 38', FOAM, 3) +
    withy(28, 58, 0.62) +
    buoy(130, 44, 4, 0.72) +
    l('M80 0V80', '#f4ecd0', 2.4) +
    o(80, 24, 15, 15, '#f4ecd0') +
    p('M80 9A15 15 0 0180 39z', '#33566a') +
    l('M12 66H42M54 70H72', '#7d6250', 2.4),
  moonTurn:
    sky(NIGHT) +
    moon(26, 24, 10, 7) +
    moon(134, 24, 10, -7) +
    o(80, 24, 15, 15, '#f4ecd0') +
    o(75, 20, 3, 3, '#d5c9a2') +
    o(86, 29, 2.4, 2.4, '#d5c9a2') +
    l('M42 14Q50 8 58 12M102 12Q110 8 118 14', GLOW, 2.8) +
    sea(54) +
    l('M66 60H94M70 66H90', '#f4ecd0', 2.6),
  throughTheStorm:
    sky(STORM) +
    storm(20, '#1f2d35') +
    rain() +
    p('M128 0L112 24H122L114 46L138 18H128L138 0z', GLOW) +
    p('M0 80V56Q40 30 82 50T160 46V80z', SEA_DARK) +
    put(70, 46, -16, 1.15, SHIP) +
    p('M96 50Q112 28 130 40Q118 40 118 54Q132 60 160 54V80H60Q90 70 96 50z', SEA) +
    l('M96 50Q112 28 130 40Q118 40 118 54Q132 60 160 54', FOAM, 3.4),
  mistressOfTheTide:
    sky(NIGHT) +
    disc(80, 24, 20) +
    p('M0 80V36Q16 10 40 14Q54 20 46 32Q38 26 34 38Q40 62 66 66V80z', SEA) +
    p('M160 80V36Q144 10 120 14Q106 20 114 32Q122 26 126 38Q120 62 94 66V80z', SEA) +
    l(
      'M0 36Q16 10 40 14Q54 20 46 32Q38 26 34 38M160 36Q144 10 120 14Q106 20 114 32Q122 26 126 38',
      FOAM,
      3.4,
    ) +
    p('M0 68Q40 60 80 68T160 68V80H0z', SEA_DARK) +
    figure(78, 68, 0.31, PILOT),
  homePort:
    sky(EVENING) +
    p('M0 48Q50 30 104 40L120 52H0z', GRASS) +
    p('M0 52Q50 40 104 44L120 52V58H0z', GRASS_DARK) +
    house(30, 46, 0.62) +
    house(66, 44, 0.72) +
    sea(54) +
    p('M104 54H160V60H104z', WOOD) +
    l('M112 58V76M134 58V76M154 58V76', WOOD_DARK, 4.5) +
    l('M146 54V26', WOOD_DARK, 4) +
    put(146, 26, 0, 0.5, LANTERN) +
    put(88, 62, 0, 0.62, SHIP) +
    put(24, 72, 20, 0.35, ANCHOR),
} satisfies Partial<Record<CardId, string>>;
