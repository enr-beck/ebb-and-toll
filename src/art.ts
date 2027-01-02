/* All drawings, as SVG: the figures come from sprites.ts and heroes.ts, icons are here, landscapes in landscapes.ts. */
import type { HeroId } from './content.ts';
import { p } from './draw.ts';
import { HEROES } from './heroes.ts';
import { type SpriteId, SPRITES, TOPS } from './sprites.ts';

export { l, o, p } from './draw.ts';

const figure = (drawing: string) =>
  `<svg viewBox="0 -8 200 202" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${drawing}</svg>`;
export const sprite = (id: SpriteId, [light, dark]: readonly [string, string]) =>
  figure(SPRITES[id](light, dark));
/* How tall a sprite is, as a share of its picture */
export const spriteHeight = (id: SpriteId) => (194 - TOPS[id]) / 202;
/* Only what is in the picture, for larger pictures */
export const spriteDrawing = (id: SpriteId, [light, dark]: readonly [string, string]) =>
  SPRITES[id](light, dark);
export const heroDrawing = (id: HeroId) => HEROES[id]();
export const hero = (id: HeroId) => figure(HEROES[id]());

/* Icons for cards, relics and places, 32 x 32, in the colour of the text */
const ICONS = {
  blade: 'M25 3l4 4-15 16-5-5zM8 18l6 6-2 2-2-2-4 5-3-3 5-4-2-2z',
  shield: 'M16 3l11 4v8c0 8-6 12-11 14C11 27 5 23 5 15V7z',
  spade: 'M14 3h4v13h5v5c0 5-4 7-7 9-3-2-7-4-7-9v-5h5zM11 2h10v3H11z',
  dyke: 'M2 25L10 12h12l8 13zM3 27h26v2H3zM12 10l1-5 2 5 2-6 1 6 2-4v4z',
  stakes: 'M5 10l3-7 3 7v19H5zM13 10l3-7 3 7v19h-6zM21 10l3-7 3 7v19h-6z',
  hammer: 'M4 6h17v10H4zM21 8h5v6h-5zM11 16h4v13h-4z',
  stone: 'M8 9l9-4 9 6 2 10-7 7H9l-6-8z',
  eye: 'M2 16Q16 1 30 16 16 31 2 16zM16 10a6 6 0 100 12 6 6 0 000-12zm0 3a3 3 0 110 6 3 3 0 010-6z',
  wave: 'M2 27C2 12 10 5 19 5c6 0 10 4 10 9-3-4-8-4-9 0 0 5 5 7 10 7v6z',
  hand: 'M8 15V7q2-3 4 0V4q2-3 4 0v2q2-3 4 0v3q2-2 4 1v9c0 7-4 10-8 10-5 0-7-3-11-10 0-3 2-3 3-4z',
  lantern:
    'M13 2h6v3h-6zM10 6h12l2 4H8zM9 11h3v13H9zM20 11h3v13h-3zM16 12q5 6 0 11-5-5 0-11zM8 25h16v4H8z',
  storm:
    'M3 9h16q4 0 4-3t-4-2V1q8 0 8 5t-8 6H3zM3 15h24q3 1 3 5t-6 5v-3q3 0 3-2t-3-2H3zM3 21h12q4 1 3 5t-7 3v-3q3 0 3-1t-2-1H3z',
  hook: 'M13 2h6v5h-2v11q6-1 6-7l-3 2 4-7 5 6h-3q0 13-11 14Q5 26 5 16h4q0 7 6 7V7h-2z',
  salt: 'M16 2l7 9-7 9-7-9zM7 16l5 6-5 7-5-7zM25 16l5 6-5 7-5-7z',
  coin: 'M16 3a13 13 0 100 26 13 13 0 000-26zm0 4a9 9 0 110 18 9 9 0 010-18zm-2 3h4v12h-4z',
  sack: 'M11 3h10l-2 6q9 6 9 14 0 6-6 6H10q-6 0-6-6 0-8 9-14z',
  bell: 'M14 2h4v3q7 1 7 10 0 6 4 9H3q4-3 4-9 0-9 7-10zM12 25h8q-1 5-4 5t-4-5z',
  note: 'M11 4l16-3v20q0 5-5 5t-5-4 6-4V9l-8 2v14q0 5-5 5t-5-4 6-4z',
  fire: 'M17 2q10 9 9 18-1 9-10 9T6 20q0-6 6-11 0 5 3 5 4-5 2-12z',
  ghost: 'M6 30Q3 3 16 2q13 1 10 28l-4-4-3 4-3-4-3 4-3-4zM11 11v5h3v-5zM18 11v5h3v-5z',
  bottle: 'M13 2h6v8q6 3 6 9v10H7V19q0-6 6-9z',
  boot: 'M11 2h9v15q8 2 9 7v4H8V20q3-4 3-9z',
  boat: 'M15 2h2v17h11l-5 9H8L3 19h12zM18 4l9 13h-9zM14 6v11H6z',
  bird: 'M2 10q8-3 13 5Q20 6 30 6q-6 4-7 11-2 8-10 9l-4 4 1-6q-3-6-8-14z',
  fight:
    'M6 3l8 9-2 3L3 6V3zM26 3l-9 10 3 3 9-10V3zM9 17l7-4 7 4 4 4-3 3 4 4-2 2-4-4-3 3-3-4h-4l-3 4-3-3-4 4-2-2 4-4-3-3z',
  event: 'M10 11q0-8 7-8t7 7q0 4-4 6-2 1-2 4h-4q0-6 4-8 2-1 2-3 0-2-3-2t-3 4zM14 23h4v5h-4z',
  monster:
    'M3 3q3 6 7 6 6-3 12 0 4 0 7-6 2 11-3 14-1 10-10 12Q7 27 6 17 1 14 3 3zM10 15l4 3v2h-4zM22 15l-4 3v2h4z',
  merchant: 'M4 4h24l2 8H2zM5 14h22v15H5zM9 17v8h6v-8z',
  campfire:
    'M17 2q9 7 8 14-1 7-9 7T8 16q0-5 5-8 0 4 2 4 4-4 2-10zM3 27l24-4v3L3 30zM29 27L5 23v3l24 4z',
  chest: 'M4 12q0-8 12-8t12 8v2H4zM4 16h9v3h6v-3h9v12H4z',
  boss: 'M14 2h4v3q7 1 7 10 0 6 4 9H3q4-3 4-9 0-9 7-10zM12 25h8q-1 5-4 5t-4-5z',
  heart: 'M16 28Q2 18 3 10q1-6 6-6 5 0 7 5 2-5 7-5 5 0 6 6 1 8-13 18z',
  wood: 'M3 8l22-4 2 5L5 13zM5 16l22-3 1 5-22 4zM3 25l23-3 1 5-22 3z',
  cards: 'M4 7l13-4 7 20-13 5zM19 3l8 2-1 18z',
  soundOn: 'M3 11h6l8-7v24l-8-7H3zM20 10q6 6 0 12zM24 6q10 10 0 20z',
  soundOff: 'M3 11h6l8-7v24l-8-7H3zM20 12l2-2 8 8-2 2zM28 10l2 2-8 8-2-2z',
  isle: 'M1 25q8-8 15-8t15 8q-3 2-7 0-4 3-8 0-4 3-8 0-4 2-7 0zM9 15V9h14v6q-7-2-14 0zM6 10l5-7h10l5 7zM3 28q4-2 7 0 4-2 6 0 4-2 6 0 4-2 7 0v2q-4-2-7 0-3-2-6 0-3-2-6 0-4-2-7 0z',
  /* What a decision brings. Cards with an arrow, a minus, a plus */
  maxLife:
    'M16 28Q2 18 3 10q1-6 6-6 5 0 7 5 2-5 7-5 5 0 6 6 1 8-13 18zM14 10v4h-4v4h4v4h4v-4h4v-4h-4v-4z',
  card: 'M7 2h18v28H7zM10 5v11h12V5zM10 20h12v2H10zM10 24h8v2h-8z',
  upgrade: 'M7 2h18v28H7zM16 7l-7 9h4v9h6v-9h4z',
  remove: 'M7 2h18v28H7zM11 14v4h10v-4z',
  double: 'M3 2h16v5h-3V5H6v17h4v3H3zM12 8h17v22H12z',
  relic: 'M10 3h12l8 9-14 18L2 12zM11 6l-4 5h6zM19 11h6l-4-5zM13 14H8l7 10zM19 14l-2 10 7-10z',
  shard: 'M12 3q9-2 12 8l-5 4 4 5-6 4 2 6H4q5-5 5-14 0-8 3-13z',
  level:
    'M14 2h4l6 7h-5v6h-6V9H8zM2 19q4-4 7 0 4-4 7 0 3-4 7 0 3-4 7 0v4q-4-3-7 0-4-3-7 0-3-3-7 0-3-3-7 0zM2 26q4-4 7 0 4-4 7 0 3-4 7 0 3-4 7 0v4q-4-3-7 0-4-3-7 0-3-3-7 0-3-3-7 0z',
  undertow:
    'M16 2a14 14 0 1014 14h-5a9 9 0 11-9-9 7 7 0 017 7 5 5 0 01-5 5 3.500 3.500 0 01-3-5.500l-4-2.500a8 8 0 007 12.500 9.500 9.500 0 009.500-9.500A12 12 0 0016 2z',
  gallop: 'M4 3h8v5q-4 5-4 9 0 6 8 6t8-6q0-4-4-9V3h8v5q3 5 3 9 0 13-15 13T1 17q0-4 3-9z',
  dice: 'M4 4h24v24H4zM10 7a3 3 0 100 6 3 3 0 000-6zM22 7a3 3 0 100 6 3 3 0 000-6zM16 13a3 3 0 100 6 3 3 0 000-6zM10 19a3 3 0 100 6 3 3 0 000-6zM22 19a3 3 0 100 6 3 3 0 000-6z',
  /* Statuses */
  strength: 'M13 2h6l1 14h5v4h-5v6h-2v4h-4v-4h-2v-6H7v-4h5zM26 3l5 6h-3v5h-4V9h-3z',
  breach: 'M16 3l11 4v8c0 8-6 12-11 14C11 27 5 23 5 15V7zM17 5l-5 8 5 4-4 9 9-11-5-3z',
  numb: 'M14 1h4v5l4-3 2 3-6 4v3l3-2V4h4v5l4-1 1 4-5 1 5 3-2 3-7-3-3 2 3 2 7-3 2 3-5 3 5 1-1 4-4-1v2h-4v-5l-3-2v3l6 4-2 3-4-3v5h-4v-5l-4 3-2-3 6-4v-3l-3 2v5H7v-2l-4 1-1-4 5-1-5-3 2-3 7 3 3-2-3-2-7 3-2-3 5-3-5-1 1-4 4 1V4h4v7l3 2v-3L8 6l2-3 4 3z',
  brittle: 'M11 2h11v5q6 5 5 12-1 9-8 11l-3-7 4-4-6-5 2-6-5 7 5 5-4 4 2 7q-9-3-9-12 0-7 6-12z',
  ward: 'M16 2l4 9 10 1-8 6 3 11-9-6-9 6 3-11-8-6 10-1zM16 12a4 4 0 100 8 4 4 0 000-8z',
  mending: 'M12 3h8v9h9v8h-9v9h-8v-9H3v-8h9z',
  turf: 'M2 20Q3 11 1 7q6 4 7 12Q9 9 7 2q7 6 7 17 1-9 5-14 1 7-1 14 3-7 8-10-2 6-2 11 2-4 7-6-3 4-3 6zM2 22h28v7H2z',
  ring: 'M16 8a11 11 0 100 22 11 11 0 000-22zm0 4a7 7 0 110 14 7 7 0 010-14zM11 1h10l3 4-8 5-8-5z',
  energy: 'M19 1L5 18h9l-3 13 16-19H17z',
  echo: 'M3 12h5v8H3zM10 9q5 7 0 14l3 2q7-9 0-18zM16 6q7 10 0 20l3 2q9-12 0-24zM22 3q10 13 0 26l3 2q12-15 0-30z',
  endless:
    'M9 8q4 0 7 5 3-5 7-5 7 0 7 8t-7 8q-4 0-7-5-3 5-7 5-7 0-7-8t7-8zm0 4q-3 0-3 4t3 4 5-4-5-4zm14 0q-3 0-5 4t5 4 3-4-3-4z',
  moon: 'M20 2Q8 5 8 16t12 14Q3 32 3 16T20 2zM22 9l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z',
  compass:
    'M16 1a15 15 0 100 30 15 15 0 000-30zm0 4a11 11 0 110 22 11 11 0 010-22zM23 9l-4 10-10 4 4-10zM16 14a2 2 0 100 4 2 2 0 000-4z',
  steps:
    'M9 3q5 0 4 8l-1 5H6Q3 3 9 3zM6 18h6q1 6-3 6t-3-6zM23 8q6 0 3 13h-6l-1-5q-1-8 4-8zM20 23h6q0 6-3 6t-3-6z',
  anchor:
    'M16 1a5 5 0 00-3 9v2H7v4h6v10q-6-1-7-7l3 1-5-7-3 8 2-1q2 10 13 11 11-1 13-11l2 1-3-8-5 7 3-1q-1 6-7 7V16h6v-4h-6v-2a5 5 0 00-3-9zm0 3a2 2 0 110 4 2 2 0 010-4z',
  /* Other terms */
  stack: 'M8 2h20v22h-3V5H8zM4 7h19v23H4z',
  fades:
    'M6 2h20v12l-5 3-4-3-5 4-6-3zM7 20l4 1-2 4-4-1zM15 20h4v4h-4zM22 21l4-2 1 4-4 1zM11 27h3v3h-3zM19 27h4v3h-4z',
  house: 'M16 3L1 16h4v13h8v-9h6v9h8V16h4z',
  book: 'M2 6q8-3 13 1v20q-5-4-13-1zM30 6q-8-3-13 1v20q5-4 13-1z',
  menu: 'M3 6h26v4H3zM3 14h26v4H3zM3 22h26v4H3z',
  help: 'M10 11q0-8 7-8t7 7q0 4-4 6-2 1-2 4h-4q0-6 4-8 2-1 2-3 0-2-3-2t-3 4zM14 23h4v5h-4z',
};
export type IconId = keyof typeof ICONS;
export const icon = (id: IconId, classes = '') =>
  `<svg class="icon ${classes}" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${ICONS[id]}"/></svg>`;

/* Where something is hit: a jagged star */
export const impact = () =>
  `<svg viewBox="-50 -50 100 100" aria-hidden="true">${p('M0 -48L9 -16 34 -34 18 -8 48 0 18 9 32 34 8 17 0 48 -9 17 -34 33 -17 8 -48 0 -18 -9 -32 -33 -8 -17z', '#fff3cf')}${p('M0 -26L5 -8 19 -18 10 -4 27 0 10 5 17 19 5 9 0 27 -5 9 -19 18 -9 5 -27 0 -10 -5 -18 -18 -5 -9z', '#ff8468')}</svg>`;
