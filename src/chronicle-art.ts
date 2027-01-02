/* Pictures of the chronicle and the choice of hero. Scenes are 160 x 80, medals 64 x 64. */
import { horse } from './horse.ts';
import { heroDrawing, l, o, p } from './art.ts';
import type { AchievementId, EndingId, HeroId } from './content.ts';
import {
  bag,
  bell,
  coin,
  crate,
  DAY,
  disc,
  dyke,
  EVENING,
  figure,
  FOAM,
  GLOW,
  GRASS,
  GRASS_DARK,
  house,
  hull,
  LANTERN,
  leaf,
  medal,
  book,
  mud,
  NIGHT,
  put,
  rain,
  sea,
  SHIP,
  sky,
  SPADE,
  stake,
  STEEL,
  STEEL_DARK,
  STORM,
  storm,
  tufts,
  WOOD,
  WOOD_DARK,
} from './things.ts';

const scene = (drawing: string) =>
  `<svg class="view" viewBox="0 0 160 80" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${drawing}</svg>`;
const stars = [
  [14, 12],
  [44, 14],
  [62, 9],
  [92, 18],
  [148, 26],
]
  .map(([x = 0, y = 0]) => o(x, y, 0.8, 0.8, '#fff'))
  .join('');

/* ---------- Where the heroes come from ---------- */

const HOMES: Record<HeroId, string> = {
  warden:
    sky(EVENING) +
    disc(124, 20, 9) +
    sea(54) +
    dyke(56) +
    house(33, 68, 0.7) +
    put(120, 78, 0, 1, stake(26, 8)) +
    put(134, 80, 0, 1, stake(24, 8)) +
    put(148, 82, 0, 1, stake(22, 8)) +
    tufts([46, 66], [104, 64]),
  wrecker:
    sky(STORM) +
    sea(50) +
    put(122, 60, -9, 0.62, hull(0, 0, 1) + l('M4 -22L14 -74M-8 -56L30 -50', '#452e1f', 4)) +
    mud(64) +
    crate(30, 74, 0.6) +
    coin(46, 74) +
    coin(53, 72) +
    coin(50, 76),
  ringer:
    sky(NIGHT) +
    stars +
    disc(28, 24, 8) +
    p('M0 62Q60 54 160 62V80H0z', '#22444a') +
    house(18, 66, 0.7) +
    l('M106 72V24M146 72V24', WOOD_DARK, 5) +
    l('M100 24H152', WOOD, 6) +
    p('M98 22L126 6 154 22z', '#37291f') +
    l('M126 26V32', '#22312f', 3) +
    bell(126, 56, 0.6),
  pilot:
    sky(EVENING) +
    disc(132, 22, 10) +
    sea(44) +
    put(30, 50, -3, 0.7, SHIP) +
    p('M44 80Q50 64 74 62H160V80z', WOOD_DARK) +
    p('M44 80Q50 64 74 62H160V66H78Q56 68 50 80z', WOOD) +
    l('M96 66V80M122 66V80M148 66V80', '#452e1f', 2) +
    l('M142 62V44', WOOD_DARK, 6) +
    l('M142 48Q120 58 104 56', '#d8c8a0', 2.4),
  rider:
    sky(NIGHT) +
    stars +
    disc(30, 22, 10) +
    sea(50) +
    dyke(58) +
    house(134, 71, 0.5) +
    tufts([24, 72], [124, 70]),
};
const STANDS: Record<HeroId, number> = {
  warden: 78,
  wrecker: 78,
  ringer: 66,
  pilot: 88,
  rider: 78,
};
export const heroPicture = (id: HeroId) =>
  scene(
    `${HOMES[id]}${o(STANDS[id], 76, 20, 2.4, '#10201f', 'opacity=".35"')}<g class="who">${figure(STANDS[id], 76, 0.36, heroDrawing(id))}</g>`,
  );
export const portrait = (id: HeroId) =>
  medal(
    {
      warden: '#c98e68',
      wrecker: '#5f757a',
      ringer: '#2d5863',
      pilot: '#d99a76',
      rider: '#33566a',
    }[id],
    `<g class="who" transform="translate(-34 -2) scale(.64)">${heroDrawing(id)}</g>`,
  );

/* ---------- Endings ---------- */

const ENDINGS: Record<EndingId, string> = {
  dyke:
    sky(DAY) +
    disc(34, 20, 9) +
    sea(48) +
    dyke(44) +
    house(66, 46, 0.62) +
    house(88, 46, 0.72) +
    l('M52 44V22', WOOD_DARK, 2.4) +
    p('M53 22L68 26 53 31z', '#e2492f') +
    tufts([30, 58], [122, 58]),
  sea:
    sky(EVENING) +
    disc(80, 34, 13) +
    sea(44) +
    put(38, 52, -4, 0.62, SHIP) +
    put(122, 58, 5, 0.8, SHIP) +
    p('M58 62Q80 48 104 62z', GRASS) +
    p('M84 54Q98 56 104 62H84z', GRASS_DARK) +
    house(80, 57, 0.55),
  watch:
    sky(NIGHT) +
    stars +
    p('M104 46Q106 22 124 20Q144 22 148 46z', '#31606b') +
    o(119, 34, 1.6, 2, FOAM) +
    o(130, 34, 1.6, 2, FOAM) +
    sea(46) +
    p('M22 80L26 34H54L58 80z', '#3b3530') +
    p('M42 34H54L58 80H46z', '#2a2521') +
    p('M20 34L40 12 60 34z', '#1f1b18') +
    put(40, 46, 0, 0.62, LANTERN),
  voice:
    sky(['#8fb0ac', '#f0cfa4']) +
    disc(80, 44, 12) +
    mud(58) +
    [20, 30, 41]
      .map((r) => l(`M${80 - r} 40A${r} ${r} 0 0 1 ${80 + r} 40`, '#fff8e0', 2))
      .join('') +
    put(70, 64, -14, 0.7, bell(0, 0, 1)) +
    l('M66 38L72 48 65 54 70 64', '#4f3420', 2) +
    tufts([24, 70], [136, 70]),
};
/* The same for all that have not been told yet, so that it gives nothing away */
const UNTOLD =
  sky(STORM) + disc(116, 24, 9) + sea(52) + o(40, 46, 60, 9, '#9fb0b1', 'opacity=".4"');
export const endingPicture = (id: EndingId | null) => scene(id ? ENDINGS[id] : UNTOLD);

/* ---------- Achievements ---------- */

const ground = (fill: string) => p('M0 48Q32 42 64 48V64H0z', fill);
const wave = (y: number) => `<g transform="translate(-20 0)">${sea(y)}</g>`;
const MEDALS: Record<AchievementId, string> = {
  bellFounder: medal(
    '#5c444a',
    o(32, 34, 24, 24, '#ff9a4a', 'opacity=".25"') +
      l('M14 12L50 50', '#5f4028', 5) +
      p('M8 16L22 4L30 12L16 24z', STEEL) +
      p('M15 20L28 9L30 12L16 24z', STEEL_DARK) +
      bell(36, 50, 0.8),
  ),
  mudPrince: medal(
    '#d99a76',
    ground('#7d6250') +
      p('M14 50V22L24 33 32 16 40 33 50 22V50z', '#e8b84a') +
      p('M32 16L40 33 50 22V50H34z', '#b17f24') +
      o(32, 43, 3.4, 3.4, '#e2492f'),
  ),
  wrecks: medal(
    '#5f757a',
    put(30, 44, -10, 0.46, hull(0, 0, 1) + l('M0 -22V-76', '#452e1f', 5)) + wave(50),
  ),
  win: medal(
    '#bfd2c5',
    ground(GRASS) +
      p('M15 14H29V38Q40 39 42 48H15z', '#3a4c56') +
      p('M33 18H46V40Q55 41 57 50H33z', '#2a3a42') +
      p('M14 46H43V50H14zM32 49H58V53H32z', '#1a2529'),
  ),
  winWarden: medal('#2f6f62', ground('#57433a') + put(32, 56, 14, 0.76, SPADE)),
  winWrecker: medal(
    '#a8452f',
    l('M26 56L34 26Q40 10 27 9Q17 10 20 21', STEEL_DARK, 7) +
      l('M25 56L33 26Q39 10 27 9Q17 10 20 21', STEEL, 4) +
      coin(44, 50) +
      coin(50, 46) +
      coin(51, 53),
  ),
  winRinger: medal('#5d5794', l('M32 6V16', WOOD_DARK, 4) + bell(32, 46, 0.82)),
  winPilot: medal(
    '#2f5f96',
    wave(44) + put(32, 42, -6, 0.92, SHIP) + l('M6 52q5 -4 10 0t10 0 10 0 10 0 10 0', FOAM, 2.4),
  ),
  winRider: medal(
    '#8a5f1e',
    l('M21 50Q8 12 32 11T43 50', '#5d6b6f', 11) +
      l('M20 49Q9 13 31 12.500', STEEL, 4) +
      coin(14, 30) +
      coin(50, 30) +
      coin(32, 13),
  ),
  whiteHorse: medal(
    '#33566a',
    ground(GRASS_DARK) +
      `<g transform="translate(5 4) scale(.5)">${horse('#e4ebe8', '#a9b9b6', o(32, 54, 4, 4, '#10201f'))}</g>`,
  ),
  allEndings: medal('#2d5863', book(32, 40, 1)),
  allLanterns: medal(
    '#1b3742',
    put(15, 38, 0, 0.72, LANTERN) + put(49, 38, 0, 0.72, LANTERN) + put(32, 28, 0, 0.9, LANTERN),
  ),
  smallDeck: medal('#7fa6a6', ground('#7d6250') + leaf(38, 28, 12) + bag(30, 54)),
  largeDeck: medal(
    '#eab48d',
    leaf(14, 30, -28) +
      leaf(24, 24, -12, '#a8452f') +
      leaf(38, 24, 10, '#5d5794') +
      leaf(50, 30, 28) +
      crate(32, 62, 0.95),
  ),
  unscathed: medal(
    '#eab48d',
    p('M32 10Q42 17 52 16Q53 44 32 55Q11 44 12 16Q22 17 32 10z', STEEL) +
      p('M32 10Q42 17 52 16Q53 44 32 55z', STEEL_DARK) +
      l('M22 32L30 40 43 24', '#2f6f62', 5),
  ),
  groundSwell: medal(
    '#3a4c56',
    p('M0 64V44Q8 10 36 12Q54 15 52 29Q44 21 37 27Q30 38 46 46Q56 49 64 46V64z', '#3f8f92') +
      l('M1 42Q10 10 36 12Q54 15 52 29', FOAM, 3) +
      wave(54),
  ),
  village: medal(
    '#bfd2c5',
    ground(GRASS) + house(18, 50, 0.72) + house(47, 50, 0.72) + house(32, 55, 0.95),
  ),
  storm4: medal(
    '#5f757a',
    storm(18, '#2c3a42') + `<g transform="translate(-60 16)">${rain()}</g>` + wave(50),
  ),
  storm8: medal(
    '#1b2a33',
    storm(16, '#0f1a20') +
      p('M34 12L22 32H31L26 46 44 25H34L41 12z', GLOW) +
      wave(46) +
      put(46, 62, 0, 0.8, stake(30, 8)) +
      put(56, 62, 0, 0.8, stake(26, 8)),
  ),
  allIsles: medal(
    '#eab48d',
    wave(38) + p('M8 48Q18 36 32 36T56 48Q32 54 8 48z', GRASS) + house(32, 41, 0.9),
  ),
};
export const achievementPicture = (id: AchievementId) => MEDALS[id];
