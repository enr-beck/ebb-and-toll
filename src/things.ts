/* What the pictures of cards and places have in common: colours, skies, grounds and things. The skies and
   grounds are 160 x 80. */
import { darker, dots, l, lighter, o, p } from './draw.ts';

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
  p('M0 0H160V80H0z', top) +
  p('M0 34Q40 24 84 32T160 26V80H0z', low) +
  p('M0 46Q50 38 96 45T160 40V80H0z', lighter(low, 0.16)) +
  // Clouds, flat below
  p(
    'M8 21Q9 16 15 17Q19 10 26 14Q32 11 35 16Q42 15 44 21zM104 15Q106 10 112 11Q117 5 124 9Q131 7 134 12Q140 11 142 15z',
    '#fff',
    'opacity=".13"',
  ) +
  p('M58 27Q66 24 76 26Q86 24 92 27zM128 30Q138 27 156 30z', '#fff', 'opacity=".12"');
export const disc = (x: number, y: number, r: number, fill = '#fff3d2') =>
  o(x, y, r * 2.5, r * 2.5, fill, 'opacity=".1"') +
  o(x, y, r * 1.8, r * 1.8, fill, 'opacity=".2"') +
  o(x, y, r, r, fill) +
  p(
    `M${x + r * 0.25} ${y - r * 0.95}A${r} ${r} 0 0 1 ${x - r * 0.2} ${y + r * 0.97}A${r * 1.3} ${r * 1.3} 0 0 0 ${x + r * 0.25} ${y - r * 0.95}z`,
    '#e9c98f',
    'opacity=".4"',
  );
export const mud = (y = 56) =>
  p(`M0 ${y}Q40 ${y - 6} 84 ${y - 1}T160 ${y - 3}V80H0z`, EARTH) +
  p(`M0 ${y + 14}Q46 ${y + 8} 90 ${y + 13}T160 ${y + 11}V80H0z`, darker(EARTH, 0.14)) +
  l(`M0 ${y}Q40 ${y - 6} 84 ${y - 1}T160 ${y - 3}`, lighter(EARTH, 0.25), 1, 'opacity=".8"') +
  l(
    `M10 ${y + 8}Q34 ${y + 4} 56 ${y + 8}M98 ${y + 9}Q124 ${y + 5} 150 ${y + 8}M62 ${y + 17}Q78 ${y + 14} 92 ${y + 17}M20 ${y + 19}Q30 ${y + 17} 40 ${y + 19}`,
    EARTH_DARK,
    1.6,
  ) +
  l(
    `M12 ${y + 9.5}Q34 ${y + 5.5} 54 ${y + 9.5}M100 ${y + 10.5}Q124 ${y + 6.5} 148 ${y + 9.5}`,
    lighter(EARTH, 0.25),
    0.7,
    'opacity=".7"',
  ) +
  dots(
    [
      [22, y + 3, 1.2],
      [70, y + 5, 1],
      [112, y + 2, 1.1],
      [138, y + 14, 1.3],
      [48, y + 14, 1.2],
    ],
    '#a58c78',
  );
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
  ) +
  l(
    `M12 ${y + 6}q5 -2 10 0M66 ${y + 7}q5 -2 10 0M118 ${y + 5}q5 -2 10 0M38 ${y + 18}q5 -2 10 0M92 ${y + 19}q5 -2 10 0M140 ${y + 18}q5 -2 10 0`,
    lighter(light, 0.35),
    1,
    'opacity=".7"',
  );
export const dyke = (top = 40) =>
  p(`M0 80V${top + 18}Q34 ${top} 70 ${top}H96Q130 ${top + 2} 160 ${top + 24}V80z`, GRASS) +
  p(`M96 ${top}Q130 ${top + 2} 160 ${top + 24}V80H112Q116 ${top + 18} 96 ${top}z`, GRASS_DARK) +
  l(`M1 ${top + 18}Q34 ${top + 0.8} 70 ${top + 0.8}H95`, lighter(GRASS, 0.3), 1.2) +
  // Blades of grass
  l(
    [
      [18, 20],
      [34, 12],
      [46, 24],
      [62, 10],
      [78, 20],
      [88, 9],
      [30, 32],
      [66, 32],
      [100, 30],
    ]
      .map(([x = 0, y = 0]) => `M${x} ${top + y}l-1.500 -3M${x} ${top + y}l1.500 -3.500`)
      .join(''),
    GRASS_DARK,
    0.9,
  ) +
  l(
    [
      [116, 18],
      [130, 14],
      [142, 28],
      [124, 32],
    ]
      .map(([x = 0, y = 0]) => `M${x} ${top + y}l-1.500 -3M${x} ${top + y}l1.500 -3.500`)
      .join(''),
    GRASS,
    0.9,
  );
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
    ) +
    l(
      `M${-w * 0.4} -3V${-height * 0.55}M${w * 0.5} -5V${-height * 0.45}`,
      darker(WOOD_DARK, 0.15),
      w * 0.14,
      'opacity=".7"',
    ) +
    l(`M${-w * 0.82} -2V${-height + w * 2}`, lighter(WOOD, 0.3), w * 0.14)
  );
};
export const SPADE =
  l('M0 -24V-62', WOOD_DARK, 4.5) +
  l('M-1 -28V-60', WOOD, 1.4) +
  l('M-7 -63H7', WOOD, 5) +
  l('M-6 -64H6', lighter(WOOD, 0.35), 1.2) +
  p('M-3.500 -36H3.500L4.500 -26H-4.500z', '#5d6f6e') +
  p('M-11 -27H11V-12Q9 -3 0 0Q-9 -3 -11 -12z', STEEL) +
  p('M2 -27H11V-12Q9 -3 0 0Q4 -12 2 -27z', STEEL_DARK) +
  l('M-8.500 -24V-13', '#fff', 1.6) +
  p('M-10 -10Q-5 -7 -2 -9T6 -8 10 -10Q8 -3 0 0Q-8 -3 -10 -10z', EARTH_DARK, 'opacity=".75"') +
  dots([[0, -32, 1]], '#22312f');
export const LANTERN =
  o(0, 0, 30, 30, GLOW, 'opacity=".16"') +
  o(0, 0, 20, 20, GLOW, 'opacity=".28"') +
  l('M-6 -13Q0 -22 6 -13', '#22312f', 2) +
  p('M-9 -10L-6 -14H6L9 -10z', '#22312f') +
  l('M-7 -11.500H5', '#6f8583', 1) +
  p('M-8 -10H8V11H-8z', GLOW) +
  o(0, 3, 6, 7, '#fff0bd') +
  p('M0 -7Q7 2 0 9Q-7 2 0 -7z', '#f0963f') +
  p('M0 -2Q4 4 0 8Q-4 4 0 -2z', '#fff8e0') +
  l('M-5.500 -7V3', '#fff', 1.4, 'opacity=".8"') +
  l('M-8 -10V11M8 -10V11M-8 0H-5M8 0H5', '#22312f', 2) +
  p('M-10 10H10V14H-10z', '#22312f') +
  l('M-8 11.500H6', '#6f8583', 1);
export const SOD =
  p('M-16 -5H16V9H-16z', EARTH) +
  p('M4 -5H16V9H8z', EARTH_DARK) +
  l('M-12 0l3 2M-4 4l3 -1M-10 6h4M1 0l2 1M10 2l3 2', EARTH_DARK, 1.2) +
  dots(
    [
      [-6, 1, 1.2],
      [2, 6, 1.2],
      [12, 6, 1.1],
    ],
    '#a58c78',
  ) +
  p('M-17 -4L-14 -12 -11 -6 -7 -13 -4 -6 0 -13 3 -6 7 -13 10 -6 14 -12 17 -4z', GRASS) +
  l('M-13 -9L-12 -5M-6 -10L-5 -5M1 -10L2 -5M8 -10L9 -5', lighter(GRASS, 0.35), 1) +
  l('M-9 9V12M-2 9V13M6 9V12', '#a58c78', 0.9);
export const bag = (x: number, y: number) =>
  p(
    `M${x - 17} ${y}Q${x - 20} ${y - 13} ${x - 9} ${y - 14}H${x + 9}Q${x + 20} ${y - 13} ${x + 17} ${y}z`,
    '#d3b98c',
  ) +
  p(
    `M${x + 2} ${y}Q${x + 11} ${y - 6} ${x + 7} ${y - 14}H${x + 9}Q${x + 20} ${y - 13} ${x + 17} ${y}z`,
    '#a58a5f',
  ) +
  p(
    `M${x - 6} ${y - 13}L${x - 9} ${y - 19}Q${x} ${y - 17} ${x + 9} ${y - 19}L${x + 6} ${y - 13}z`,
    '#bfa476',
  ) +
  l(`M${x - 6.5} ${y - 13.5}H${x + 6.5}`, '#7b4a2c', 2) +
  l(`M${x - 11} ${y - 9}l5 4M${x - 6} ${y - 9}l-5 4`, '#7b6443', 1.5) +
  l(`M${x - 15.5} ${y - 3}Q${x - 16} ${y - 10} ${x - 10} ${y - 12}`, '#efdcb4', 1.2) +
  l(`M${x + 6} ${y - 3}l3 -4M${x - 1} ${y - 2}l2 -5`, '#8f7650', 1);
/* With a thatched roof, a chimney and a door between the windows */
export const house = (x: number, y: number, size: number) =>
  put(
    x,
    y,
    0,
    size,
    p('M5 -24V-31H10V-22z', '#7c3a29') +
      p('M4 -32H11V-30H4z', '#5b4a39') +
      p('M-14 0V-12H14V0z', '#a9543c') +
      p('M6 0V-12H14V0z', '#7c3a29') +
      l('M-13 -3H-10M-12 -10H-10M-2 -10H2M10 -2H13M10 -10H13', '#7c3a29', 0.7, 'opacity=".8"') +
      p('M-18 -11L-9 -25H9L18 -11z', '#5b4a39') +
      p('M9 -25L18 -11H6z', '#37291f') +
      l(
        'M-14 -12.500L-7 -23.500M-9 -12.500L-4 -23.500M-4 -12.500L-1 -23.500M1 -12.500L3 -23.500',
        '#7a6650',
        0.9,
      ) +
      l('M-9 -25H9', '#8a7558', 1.6) +
      l('M-17 -11.300H17', '#37291f', 1) +
      p('M-10.500 -9.500h6v6h-6zM4.500 -9.500h6v6h-6z', '#e9e4d2') +
      p('M-10 -9h5v5h-5zM5 -9h5v5H5z', GLOW) +
      l('M-7.500 -9v5M7.500 -9v5M-10 -6.500h5M5 -6.500h5', '#e9e4d2', 0.7) +
      p('M-2.800 0V-7.500Q0 -9.500 2.800 -7.500V0z', '#2f5a5c') +
      o(1.5, -4, 0.5, 0.5, GLOW),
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

export const sailor = (light: string, dark: string) =>
  p('M70 190L76 128H126L132 190H108L101 154L92 190Z', '#2c3a40') +
  p('M67 180H93V192H63zM107 180H133L139 192H107z', '#1d2526') +
  l('M68 182H90M109 182H130', '#4d5f63', 2.5) +
  p('M56 142Q52 78 100 74Q148 78 144 142Z', light) +
  p('M144 142H106Q126 110 110 75Q148 80 144 142Z', dark) +
  l('M62 96Q42 112 48 138', light, 15) +
  l('M138 96Q160 110 154 138', dark, 15) +
  o(48, 143, 7.5, 7, '#e3b590') +
  o(154, 143, 7.5, 7, '#c9946e') +
  l('M41 134H56M147 134H162', lighter(light, 0.3), 4) +
  // Buttons, belt and a pocket
  l('M102 84V140', darker(dark, 0.25), 2.5) +
  dots(
    [
      [96, 96, 2.6],
      [96, 110, 2.6],
      [96, 124, 2.6],
    ],
    GLOW,
  ) +
  p('M56 134H144V143H56z', '#4a3526') +
  p('M94 132H108V145H94z', '#c9a24a') +
  p('M97 135H105V142H97z', '#4a3526') +
  p('M66 112H84V126H66z', darker(light, 0.15)) +
  l('M60 124Q58 96 78 84', lighter(light, 0.4), 3) +
  // Scarf
  p('M80 72Q100 88 124 72L126 82Q102 96 78 82z', '#b8452f') +
  o(102, 52, 22, 24, '#e3b590') +
  p('M110 29Q124 34 124 52Q123 68 112 75Q118 52 110 29z', '#c9946e') +
  p('M80 56Q84 84 104 82Q122 80 124 54Q112 66 102 64Q90 64 80 56Z', '#8a6a4a') +
  l('M88 68L91 76M98 70L99 79M108 70L108 78M116 66L114 74', '#6b4f35', 2) +
  l('M98 67Q104 70 110 67', '#5b3326', 2.4) +
  p('M76 46Q76 18 102 18Q130 18 128 46Q102 36 76 46Z', dark) +
  p('M76 46Q102 36 134 48L132 54Q102 42 76 52Z', light) +
  l('M84 38Q88 25 102 23', lighter(dark, 0.3), 2.6) +
  l('M93 48L102 47M109 47L117 49', '#6b4f35', 2.4) +
  p('M104 54L109 62L102 62z', '#c9946e') +
  o(112, 53, 3, 3.6, '#10201f') +
  o(98, 53, 3, 3.6, '#10201f') +
  dots(
    [
      [111, 52, 1],
      [97, 52, 1],
    ],
    '#fff',
  );
export const woman = (light: string, dark: string, hair: string) =>
  p('M52 190Q58 120 80 78H122Q146 120 152 190Z', light) +
  p('M152 190H108Q126 130 112 78H122Q146 120 152 190Z', dark) +
  // Folds, apron and a hem
  l('M70 176Q74 150 82 132M132 178Q130 152 124 136', darker(dark, 0.2), 2.6, 'opacity=".7"') +
  p('M78 128H120L128 182Q100 188 72 182z', '#e9e0c8', 'opacity=".85"') +
  p('M108 128H120L128 182Q120 184 112 184.500z', '#bfb596', 'opacity=".8"') +
  l('M74 126H126', '#8d5d3a', 5) +
  l('M54 184Q102 192 150 184', lighter(light, 0.35), 3, 'stroke-dasharray="6 4"') +
  p('M74 96Q62 20 102 16Q142 20 130 96Q102 110 74 96Z', hair) +
  l('M74 88Q70 40 96 23M128 84Q134 50 120 28', lighter(hair, 0.25), 2.4) +
  l('M76 96Q58 116 72 138', light, 14) +
  l('M128 96Q148 112 140 136', dark, 14) +
  o(74, 143, 7, 6.5, '#e3b590') +
  o(138, 142, 7, 6.5, '#c9946e') +
  l('M66 110Q62 118 65 126', lighter(light, 0.4), 2.6) +
  // Shawl with a brooch
  p('M76 88Q102 76 128 88L122 104Q102 112 82 104z', lighter(light, 0.2)) +
  p('M128 88L122 104Q112 108 104 109L112 84Q122 85 128 88z', light) +
  o(102, 104, 4, 4, GLOW) +
  o(104, 54, 20, 23, '#e3b590') +
  p('M113 33Q124 40 124 56Q122 70 110 76Q118 54 113 33z', '#c9946e', 'opacity=".8"') +
  p('M80 50Q84 28 106 28Q126 30 126 50Q106 36 80 50Z', hair) +
  l('M94 50L102 49M110 49L117 51', darker(hair, 0.2), 2) +
  dots(
    [
      [94, 64, 3.2],
      [117, 64, 2.8],
    ],
    '#d98a72',
    'opacity=".6"',
  ) +
  p('M105 56L109 63L103 63z', '#c9946e') +
  l('M100 69Q106 72 111 68', '#9a4a3a', 2.4) +
  o(112, 56, 2.8, 3.4, '#10201f') +
  o(99, 56, 2.8, 3.4, '#10201f') +
  dots(
    [
      [111, 55, 0.9],
      [98, 55, 0.9],
    ],
    '#fff',
  );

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

export const SHIP =
  l('M0 -8V-50', WOOD_DARK, 3) +
  l('M0 -49L-30 -9M0 -49L34 -10', '#4a3526', 0.7) +
  p('M3 -48Q28 -34 30 -12H3z', '#f0e8d4') +
  p('M17 -38Q28 -28 30 -12H18z', '#cdbf9f') +
  l('M3 -36Q14 -33 22 -33M3 -24Q16 -21 28 -22', '#b5a784', 0.9) +
  p('M8 -20h6v5h-6z', '#d8c8a0') +
  p('M-3 -44V-12H-22z', '#e2492f') +
  p('M-3 -30V-12H-10z', '#b8341f') +
  p('M0 -50L9 -53 0 -56z', '#e2492f') +
  p('M-32 -9H36Q32 6 20 8H-18Q-29 4 -32 -9z', WOOD) +
  p('M10 -9H36Q32 6 20 8H4z', WOOD_DARK) +
  l('M-30 -4H33M-27 1H31', '#5d3d25', 1) +
  l('M-31 -8.500H34', lighter(WOOD, 0.4), 1.6) +
  dots(
    [
      [-18, -1.5, 1.3],
      [-6, -1.5, 1.3],
      [6, -1.5, 1.3],
    ],
    '#2f2018',
  );
export const ANCHOR =
  `<circle cx="0" cy="-27" r="6" fill="none" stroke="${STEEL}" stroke-width="4"/>` +
  l('M0 -20V24M-12 -12H12', STEEL, 5) +
  l('M-24 4Q-20 24 0 25Q20 24 24 4', STEEL, 6) +
  p('M-31 8L-25 -5 -16 6zM31 8L25 -5 16 6z', STEEL) +
  l('M2 -20V24Q20 24 24 6', STEEL_DARK, 2) +
  dots(
    [
      [-12, -12, 3],
      [12, -12, 3],
    ],
    STEEL_DARK,
  ) +
  l('M-1.500 -17V20M-22 9Q-17 21 -4 23', '#fff', 1.1, 'opacity=".8"') +
  p('M-9 22l4 1 -2 3zM15 18l4 -2 0 4zM-2 2l3 1 -2 4z', '#a8643f', 'opacity=".8"');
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
      '#c94f2c',
    ) +
      p(
        'M0 -1Q-14 -4 -12 -18Q-11 -24 -8 -27Q-7 -20 -1 -20Q8 -27 4 -38Q17 -28 13 -13Q11 -2 0 -1z',
        '#ee8a3c',
      ) +
      p('M0 -1Q-10 -4 -8 -13Q-6 -19 -1 -21Q0 -15 4 -19Q10 -10 7 -5Q5 -1 0 -1z', '#ffcf70') +
      p('M0 -1Q-5 -3 -4 -8Q-2 -12 1 -13Q1 -9 3 -10Q5 -5 3 -3Q2 -1 0 -1z', '#fff3c9') +
      dots(
        [
          [-12, -37, 1.1],
          [9, -45, 1.2],
          [14, -36, 0.9],
          [-5, -46, 0.9],
        ],
        '#ffcf70',
      ),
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
      l('M-20 -14.500H20M-20 -7.500H20', '#4f3420', 1.2) +
      l('M-9 -18H-3M-2 -11H4M-10 -4H-5', darker(WOOD, 0.2), 0.9) +
      l('M-15 -20L3 -2', lighter(WOOD, 0.18), 3) +
      p('M-20 -22H-16V0H-20zM4 -22H8V0H4z', lighter(WOOD, 0.14)) +
      p('M16 -22H20V0H16z', darker(WOOD_DARK, 0.15)) +
      dots(
        [
          [-18, -19, 0.8],
          [-18, -3, 0.8],
          [6, -19, 0.8],
          [6, -3, 0.8],
        ],
        '#3a2820',
      ) +
      p('M-22 -22L-16 -36H24L20 -22z', '#8b6039') +
      l('M-19.500 -27H21.500M-18 -31.500H23', '#6a4728', 1) +
      l('M-15.500 -35.200H23', lighter('#8b6039', 0.35), 1.2) +
      l('M-20 -21.500H19', '#4f3420', 1.2),
  );
export const barrel = (x: number, y: number, size = 1) =>
  put(
    x,
    y,
    0,
    size,
    p('M-12 0Q-17 -14 -12 -28H12Q17 -14 12 0z', WOOD) +
      p('M4 0Q9 -14 4 -28H12Q17 -14 12 0z', WOOD_DARK) +
      l('M-7 -1Q-10 -14 -7 -26M-1 -1Q-2 -14 -1 -26M5 -1Q8 -14 5 -26', '#5d3d25', 0.9) +
      l('M-11.500 -4Q-14 -14 -11.500 -24', lighter(WOOD, 0.35), 1.2) +
      l('M-14 -8H14M-14 -20H14', '#3c4a4a', 2.8) +
      l('M-13 -8.600H2M-13 -20.600H2', '#8fa09e', 0.9) +
      o(0, -28, 12, 2.6, '#8b6039') +
      o(0, -28, 9.5, 1.7, '#5d3d25'),
  );
export const coin = (x: number, y: number) =>
  o(x, y, 3.6, 3.6, '#a3731f') +
  o(x - 0.5, y - 0.5, 2.8, 2.8, '#e8b84a') +
  l(`M${x - 0.5} ${y - 2}V${y + 1}`, '#a3731f', 0.9) +
  l(`M${x - 2.6} ${y - 1}Q${x - 2} ${y - 2.6} ${x - 0.8} ${y - 2.8}`, '#fff0bd', 0.7);
export const bottle = (x: number, y: number, tone: string) =>
  p(
    `M${x - 4} ${y}V${y - 10}L${x - 1.5} ${y - 14}V${y - 19}H${x + 1.5}V${y - 14}L${x + 4} ${y - 10}V${y}z`,
    tone,
  ) +
  p(`M${x + 1.5} ${y}V${y - 13}L${x + 4} ${y - 10}V${y}z`, darker(tone)) +
  p(`M${x - 1.7} ${y - 18}V${y - 21}H${x + 1.7}V${y - 18}z`, '#c9a877') +
  p(`M${x - 4} ${y - 7.5}H${x + 4}V${y - 3}H${x - 4}z`, '#efe6cc') +
  l(`M${x - 2.8} ${y - 9}V${y - 9.8}L${x - 0.8} ${y - 12.5}`, '#fff', 0.8, 'opacity=".7"');
export const book = (x: number, y: number, size = 1) =>
  put(
    x,
    y,
    0,
    size,
    p('M-26 2L-24 -14Q-10 -20 0 -12Q10 -20 24 -14L26 2Q10 -4 0 4Q-10 -4 -26 2z', '#7a3526') +
      p('M-22 0L-21 -15Q-9 -20 0 -12Q9 -20 21 -15L22 0Q9 -5 0 2.500Q-9 -5 -22 0z', '#cdbf9f') +
      p('M-22 -2L-21 -16Q-9 -21 0 -13Q9 -21 21 -16L22 -2Q9 -7 0 1Q-9 -7 -22 -2z', '#f1e8cf') +
      p('M0 -13Q9 -21 21 -16L22 -2Q9 -7 0 1z', '#dccfae', 'opacity=".55"') +
      l('M0 -13V1', '#7b6443', 1.3) +
      l(
        'M-17 -13.500Q-9 -15.500 -4 -12M-17 -10.500Q-9 -12.500 -4 -9M-17 -7.500Q-9 -9.500 -4 -6M5 -12Q10 -15 17 -13.500M5 -9Q10 -12 17 -10.500M5 -6Q10 -9 13 -8',
        '#7b6443',
        0.9,
      ) +
      p('M9 -17.500L12 -18V-4L10.500 -6L9 -4z', '#c9402a'),
  );
export const bell = (x: number, y: number, size: number) =>
  put(
    x,
    y,
    0,
    size,
    p('M-5 -38Q-5 -47 0 -47Q5 -47 5 -38H2Q2 -43 0 -43Q-2 -43 -2 -38z', '#93702c') +
      p('M0 -40Q20 -38 21 -14Q22 -2 30 4H-30Q-22 -2 -21 -14Q-20 -38 0 -40z', '#d0a34d') +
      p('M0 -40Q20 -38 21 -14Q22 -2 30 4H4Q12 -14 0 -40z', '#93702c') +
      l('M-19 -24H19M-20 -20H20M-23.500 -3H23.500', '#6f5320', 1.4, 'opacity=".75"') +
      l('M-10 -12L-6 -16 -2 -12 2 -16 6 -12 10 -16', '#6f5320', 1.4, 'opacity=".75"') +
      l('M-16 -15Q-15 -32 -6 -36', '#f5dc9a', 2.6) +
      p('M-30 4H30V7H-30z', '#7a5c22') +
      l('M-28 4.300H8', '#f5dc9a', 1.1) +
      o(0, 10, 5, 4.6, '#5b4318') +
      o(-1.5, 8.8, 1.5, 1.1, '#a98438'),
  );
export const hull = (x: number, y: number, size: number) =>
  put(
    x,
    y,
    0,
    size,
    p('M-60 -30Q-50 6 -10 8H30Q58 4 70 -38Q40 -22 0 -22 -40 -22 -60 -30z', '#6b4a33') +
      p('M70 -38Q58 4 30 8H10Q40 -4 44 -26Q58 -30 70 -38z', '#452e1f') +
      l('M-54 -22Q0 -12 62 -28M-48 -12Q0 -3 55 -16M-38 -2Q0 4 44 -4', '#452e1f', 1.5) +
      l('M-46 -14Q-6 -6 28 -9M-52 -24Q-8 -15 36 -19', '#8d6748', 0.9) +
      l('M-59 -30Q-40 -22.500 0 -22.500 40 -22.500 69 -38', '#9a7350', 3) +
      l('M-22 -18L-20 -9M14 -18L15 -9M-4 -7L-3 2', '#452e1f', 1.3) +
      dots(
        [
          [-40, -17, 1],
          [-26, -14, 1],
          [-10, -13, 1],
          [8, -13, 1],
          [24, -15, 1],
          [-24, -4, 1],
          [-8, -2, 1],
          [10, -2, 1],
        ],
        '#2f2018',
      ) +
      p('M-34 2Q-20 -1 -6 3T24 2L30 8H-10Q-26 8 -34 2z', '#5f8a62', 'opacity=".6"'),
  );
/* Round, 64 x 64, for the chronicle and the companions */
export const medal = (ground: string, drawing: string) =>
  `<svg class="medal" viewBox="0 0 64 64" aria-hidden="true">${p('M0 0H64V64H0z', ground)}${drawing}</svg>`;
