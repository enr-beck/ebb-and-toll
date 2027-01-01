/* What the pictures of cards and places have in common: colours, skies, grounds and things. The skies and
   grounds are 160 x 80. */
import { l, o, p } from './art.ts';

export const STEEL = '#dbe4e2';
export const STEEL_DARK = '#93a5a4';
export const WOOD = '#a8774a';
export const WOOD_DARK = '#6f4a2d';
export const GRASS = '#7f9a4e';
export const GRASS_DARK = '#58723a';
export const EARTH = '#7d6250';
export const EARTH_DARK = '#57433a';
export const SEA = '#3f8f92';
export const SEA_DARK = '#225c64';
export const FOAM = '#eaf6f1';
export const GLOW = '#ffd98a';

/* ---------- Skies and grounds ---------- */

type Sky = readonly [top: string, low: string];
export const EVENING: Sky = ['#c97f63', '#eab48d'];
export const DAY: Sky = ['#7fa6a6', '#bfd2c5'];
export const NIGHT: Sky = ['#1b3742', '#2d5863'];
export const STORM: Sky = ['#3a4c56', '#5f757a'];
export const sky = ([top, low]: Sky) =>
  p('M0 0H160V80H0z', top) + p('M0 34Q40 24 84 32T160 26V80H0z', low);
export const disc = (x: number, y: number, r: number, fill = '#fff3d2') =>
  o(x, y, r * 1.8, r * 1.8, fill, 'opacity=".22"') + o(x, y, r, r, fill);
export const mud = (y = 56) =>
  p(`M0 ${y}Q40 ${y - 6} 84 ${y - 1}T160 ${y - 3}V80H0z`, EARTH) +
  l(`M10 ${y + 8}Q34 ${y + 4} 56 ${y + 8}M98 ${y + 9}Q124 ${y + 5} 150 ${y + 8}`, EARTH_DARK, 2);
export const sea = (y: number, light = SEA, dark = SEA_DARK) =>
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
export const dyke = (top = 40) =>
  p(`M0 80V${top + 18}Q34 ${top} 70 ${top}H96Q130 ${top + 2} 160 ${top + 24}V80z`, GRASS) +
  p(`M96 ${top}Q130 ${top + 2} 160 ${top + 24}V80H112Q116 ${top + 18} 96 ${top}z`, GRASS_DARK);
export const tufts = (...places: (readonly [x: number, y: number])[]) =>
  places
    .map(([x, y]) => l(`M${x} ${y}l-3 -7M${x} ${y}v-9M${x} ${y}l4 -7`, GRASS_DARK, 1.8))
    .join('');
export const rain = () =>
  l(
    'M14 6l-5 13M40 2l-5 13M66 10l-5 13M96 3l-5 13M124 9l-5 13M150 4l-5 13M26 30l-4 11M138 32l-4 11M108 28l-4 11',
    '#c3d6d6',
    1.3,
    'opacity=".6"',
  );

/* ---------- Things ---------- */

export const put = (x: number, y: number, turn: number, size: number, drawing: string) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${drawing}</g>`;
/* Points up, its foot is at 0 0 */
export const stake = (height: number, width = 12) => {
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
export const SPADE =
  l('M0 -24V-62', WOOD_DARK, 4.5) +
  l('M-7 -63H7', WOOD, 5) +
  p('M-11 -27H11V-12Q9 -3 0 0Q-9 -3 -11 -12z', STEEL) +
  p('M2 -27H11V-12Q9 -3 0 0Q4 -12 2 -27z', STEEL_DARK);
export const LANTERN =
  o(0, 0, 30, 30, GLOW, 'opacity=".16"') +
  o(0, 0, 20, 20, GLOW, 'opacity=".28"') +
  l('M-6 -13Q0 -22 6 -13', '#22312f', 2) +
  p('M-9 -10L-6 -14H6L9 -10z', '#22312f') +
  p('M-8 -10H8V11H-8z', GLOW) +
  p('M0 -6Q6 2 0 8Q-6 2 0 -6z', '#fff8e0') +
  l('M-8 -10V11M8 -10V11', '#22312f', 2) +
  p('M-10 10H10V14H-10z', '#22312f');
export const SOD =
  p('M-16 -5H16V9H-16z', EARTH) +
  p('M4 -5H16V9H8z', EARTH_DARK) +
  p('M-17 -4L-14 -12 -11 -6 -7 -13 -4 -6 0 -13 3 -6 7 -13 10 -6 14 -12 17 -4z', GRASS);
export const bag = (x: number, y: number) =>
  p(
    `M${x - 17} ${y}Q${x - 20} ${y - 13} ${x - 9} ${y - 14}H${x + 9}Q${x + 20} ${y - 13} ${x + 17} ${y}z`,
    '#d3b98c',
  ) +
  p(
    `M${x + 2} ${y}Q${x + 11} ${y - 6} ${x + 7} ${y - 14}H${x + 9}Q${x + 20} ${y - 13} ${x + 17} ${y}z`,
    '#a58a5f',
  ) +
  l(`M${x - 11} ${y - 9}l5 4M${x - 6} ${y - 9}l-5 4`, '#7b6443', 1.5);
export const house = (x: number, y: number, size: number) =>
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
export const figure = (x: number, y: number, size: number, drawing: string, turn = 0) =>
  put(x, y, turn, size, `<g transform="translate(-100 -190)">${drawing}</g>`);
export const splash = (x: number, y: number, size = 1) =>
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
export const speed = (d: string) => l(d, '#fff', 2.2, 'opacity=".55"');

/* Living people, unlike the drowned among the enemies */
export const sailor = (light: string, dark: string) =>
  p('M70 190L76 128H126L132 190H108L101 154L92 190Z', '#2c3a40') +
  p('M56 142Q52 78 100 74Q148 78 144 142Z', light) +
  p('M144 142H106Q126 110 110 75Q148 80 144 142Z', dark) +
  l('M62 96Q42 112 48 138', light, 15) +
  l('M138 96Q160 110 154 138', dark, 15) +
  o(102, 52, 22, 24, '#e3b590') +
  p('M80 56Q84 84 104 82Q122 80 124 54Q112 66 102 64Q90 64 80 56Z', '#8a6a4a') +
  p('M76 46Q76 18 102 18Q130 18 128 46Q102 36 76 46Z', dark) +
  p('M76 46Q102 36 134 48L132 54Q102 42 76 52Z', light) +
  o(112, 53, 3, 3.6, '#10201f') +
  o(98, 53, 3, 3.6, '#10201f');
export const woman = (light: string, dark: string, hair: string) =>
  p('M52 190Q58 120 80 78H122Q146 120 152 190Z', light) +
  p('M152 190H108Q126 130 112 78H122Q146 120 152 190Z', dark) +
  p('M74 96Q62 20 102 16Q142 20 130 96Q102 110 74 96Z', hair) +
  l('M76 96Q58 116 72 138', light, 14) +
  l('M128 96Q148 112 140 136', dark, 14) +
  o(104, 54, 20, 23, '#e3b590') +
  p('M80 50Q84 28 106 28Q126 30 126 50Q106 36 80 50Z', hair) +
  o(112, 56, 2.8, 3.4, '#10201f') +
  o(99, 56, 2.8, 3.4, '#10201f');

/* Called the stork of the halligen. Looks to the right */
export const OYSTERCATCHER =
  l('M92 150V188H108M112 150V188H128', '#e58f86', 6) +
  p('M34 126L8 142 52 146z', '#10201f') +
  p('M28 130Q40 84 92 84Q128 84 142 104Q148 140 112 156Q66 164 28 130z', '#22312f') +
  p('M48 142Q100 150 143 110Q147 142 112 156Q76 163 48 142z', '#f3f6f2') +
  l('M50 120Q80 130 108 118', '#f3f6f2', 6) +
  p('M100 104Q100 58 128 48Q156 44 158 66Q158 84 146 94Q142 112 126 116z', '#22312f') +
  p('M154 58L198 72 154 75z', '#f0642c') +
  p('M156 68L198 72 154 75z', '#b8431a') +
  o(140, 64, 6, 6, '#e2492f') +
  o(141, 64, 2.6, 2.6, '#10201f');

/* A small cutter, its waterline is at 0 0 */
export const SHIP =
  l('M0 -8V-50', WOOD_DARK, 3) +
  p('M3 -48Q28 -34 30 -12H3z', '#f0e8d4') +
  p('M17 -38Q28 -28 30 -12H18z', '#cdbf9f') +
  p('M-3 -44V-12H-22z', '#e2492f') +
  p('M-32 -9H36Q32 6 20 8H-18Q-29 4 -32 -9z', WOOD) +
  p('M10 -9H36Q32 6 20 8H4z', WOOD_DARK);
export const ANCHOR =
  `<circle cx="0" cy="-27" r="6" fill="none" stroke="${STEEL}" stroke-width="4"/>` +
  l('M0 -20V24M-12 -12H12', STEEL, 5) +
  l('M-24 4Q-20 24 0 25Q20 24 24 4', STEEL, 6) +
  p('M-31 8L-25 -5 -16 6zM31 8L25 -5 16 6z', STEEL) +
  l('M2 -20V24Q20 24 24 6', STEEL_DARK, 2);
/* A small card, for cards about cards */
export const leaf = (x: number, y: number, turn: number, tone = '#2f6f62') =>
  put(
    x,
    y,
    turn,
    1,
    p('M-11 -16H11V16H-11z', '#e9efe9') +
      p('M-8 -13H8V2H-8z', tone) +
      l('M-6 7H6M-4 11H4', '#8d9a9a', 1.6),
  );
export const flame = (size: number) =>
  put(
    0,
    0,
    0,
    size,
    p(
      'M0 0Q-18 -4 -15 -20Q-13 -28 -6 -32Q-7 -24 -2 -24Q6 -32 0 -46Q20 -32 16 -14Q14 -2 0 0z',
      '#e2703a',
    ) + p('M0 -1Q-10 -4 -8 -13Q-6 -19 -1 -21Q0 -15 4 -19Q10 -10 7 -5Q5 -1 0 -1z', '#ffcf70'),
  );
export const storm = (y: number, fill: string) =>
  p(
    `M0 0H160V${y - 6}Q146 ${y + 8} 130 ${y - 3}Q114 ${y + 10} 96 ${y - 2}Q78 ${y + 9} 60 ${y - 3}Q42 ${y + 8} 26 ${y - 2}Q12 ${y + 6} 0 ${y - 4}z`,
    fill,
  );

export const mirrored = (x: number, drawing: string) =>
  `<g transform="translate(${2 * x} 0) scale(-1 1)">${drawing}</g>`;
/* Looks to the left */
export const facing = (x: number, y: number, size: number, drawing: string) =>
  mirrored(x, figure(x, y, size, drawing));
export const crate = (x: number, y: number, size = 1) =>
  put(
    x,
    y,
    0,
    size,
    p('M-20 -22H20V0H-20z', WOOD) +
      p('M8 -22H20V0H8z', WOOD_DARK) +
      l('M-20 -11H20', '#4f3420', 2) +
      p('M-22 -22L-16 -36H24L20 -22z', '#8b6039'),
  );
export const barrel = (x: number, y: number, size = 1) =>
  put(
    x,
    y,
    0,
    size,
    p('M-12 0Q-17 -14 -12 -28H12Q17 -14 12 0z', WOOD) +
      p('M4 0Q9 -14 4 -28H12Q17 -14 12 0z', WOOD_DARK) +
      l('M-14 -8H14M-14 -20H14', '#3c4a4a', 2.4),
  );
export const coin = (x: number, y: number) =>
  o(x, y, 3.6, 3.6, '#a3731f') + o(x - 0.5, y - 0.5, 2.6, 2.6, '#e8b84a');
export const bottle = (x: number, y: number, tone: string) =>
  p(
    `M${x - 4} ${y}V${y - 10}L${x - 1.5} ${y - 14}V${y - 19}H${x + 1.5}V${y - 14}L${x + 4} ${y - 10}V${y}z`,
    tone,
  );
export const book = (x: number, y: number, size = 1) =>
  put(
    x,
    y,
    0,
    size,
    p('M-26 2L-24 -14Q-10 -20 0 -12Q10 -20 24 -14L26 2Q10 -4 0 4Q-10 -4 -26 2z', '#7a3526') +
      p('M-22 -2L-21 -16Q-9 -21 0 -13Q9 -21 21 -16L22 -2Q9 -7 0 1Q-9 -7 -22 -2z', '#f1e8cf') +
      l('M0 -13V1M-16 -12Q-9 -14 -5 -11M-16 -7Q-9 -9 -5 -6M5 -11Q10 -14 16 -12', '#7b6443', 1.3),
  );
export const bell = (x: number, y: number, size: number) =>
  put(
    x,
    y,
    0,
    size,
    p('M0 -40Q20 -38 21 -14Q22 -2 30 4H-30Q-22 -2 -21 -14Q-20 -38 0 -40z', '#d0a34d') +
      p('M0 -40Q20 -38 21 -14Q22 -2 30 4H4Q12 -14 0 -40z', '#93702c') +
      o(0, 8, 5, 5, '#5b4318'),
  );
export const hull = (x: number, y: number, size: number) =>
  put(
    x,
    y,
    0,
    size,
    p('M-60 -30Q-50 6 -10 8H30Q58 4 70 -38Q40 -22 0 -22 -40 -22 -60 -30z', '#6b4a33') +
      p('M70 -38Q58 4 30 8H10Q40 -4 44 -26Q58 -30 70 -38z', '#452e1f') +
      l('M-46 -16Q0 -6 52 -18M-34 -2Q0 4 40 -4', '#452e1f', 2),
  );
/* Round, 64 x 64, for the chronicle and the companions */
export const medal = (ground: string, drawing: string) =>
  `<svg class="medal" viewBox="0 0 64 64" aria-hidden="true">${p('M0 0H64V64H0z', ground)}${drawing}</svg>`;
