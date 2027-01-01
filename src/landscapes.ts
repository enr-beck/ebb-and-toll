/* The landscapes behind everything, 1600 x 900, and the water that rises in front of them */
import { l, o, p, scatter } from './draw.ts';

/* Landscapes of the chapters: top and bottom of the sky, far, middle, ground and its shadow */
type Colours = readonly [
  top: string,
  bottom: string,
  far: string,
  middle: string,
  ground: string,
  shadow: string,
];
const NIGHT_COLOURS: Colours = ['#172b38', '#6ea3a0', '#447480', '#264d5a', '#415452', '#2a3b3b'];
/* The bell tower of Rungholt */
const belfry = (c: Colours) =>
  p('M690 520V250l10-10h100l10 10v270z', c[2]) +
  p('M684 250L750 90l66 160z', c[3]) +
  p('M750 90l66 160h-50z', '#173a46') +
  p('M722 300q28-44 56 0v56h-56z', '#0f2a33') +
  p('M750 300q14 4 15 24 1 14 8 20h-46q7-6 8-20 1-20 15-24z', '#d8a850');
/* What stands around in a landscape, each around its foot and at a size */
type Place = readonly [x: number, y: number, size: number];
const at = ([x, y, size]: Place, drawing: string) =>
  `<g transform="translate(${x} ${y}) scale(${size})">${drawing}</g>`;
const all = (places: readonly Place[], drawing: string) =>
  places.map((place) => at(place, drawing)).join('');

const HOUSE =
  p('M-26 0V-18H26V0z', '#7d7a72') +
  p('M-32 -16L-20 -40H20L32 -16z', '#565c58') +
  p('M20 -40L32 -16H6z', '#454c4a') +
  p('M-16 -12h7v7h-7zM8 -12h7v7H8z', '#ffe1a0') +
  p('M-12 -46h6v8h-6z', '#454c4a');
const BUSH = p('M-10 0Q-14 -24 0 -30Q16 -22 12 0z', '#66766c');
const FLYING_GULL = l('M0 0q6 -7 12 0q6 -7 12 0', '#38474a', 1.8);
const STANDING_GULL =
  l('M-3 0V-10M4 0V-10', '#d98a3a', 2) +
  p('M-18 -14Q-4 -30 12 -26Q16 -40 24 -36L32 -33L24 -31Q24 -12 4 -9Q-10 -8 -26 -12z', '#f4f1e6') +
  p('M-26 -12Q-8 -26 10 -20Q2 -10 -10 -11z', '#8ea0a2');
/* Sand that a lugworm has left behind */
const CAST =
  o(2, 5, 20, 4, '#3f342d', 'opacity=".4"') +
  p('M-16 4Q-10 -10 0 -11Q11 -9 17 4Q0 9 -16 4z', '#6b594c') +
  l('M-11 2Q0 7 11 1M-8 -3Q0 2 8 -4M-4 -8Q1 -4 5 -8', '#b29a85', 2.6);
const SHELL =
  o(1, 3, 11, 3, '#3f342d', 'opacity=".4"') +
  p('M-10 2Q-9 -9 0 -10Q9 -9 10 2Q0 6 -10 2z', '#eadfce') +
  l('M0 2V-8M-5 2L-3 -7M5 2L3 -7', '#a8957f', 1);
/* A small tree that marks the channel */
const WITHY =
  o(0, 0, 12, 2.5, '#3f342d', 'opacity=".5"') +
  l('M0 0L2 -74', '#4a403a', 4) +
  l('M2 -70l-9 -20M2 -72l-2 -26M2 -72l6 -24M2 -66l13 -18M1 -62l-13 -14', '#4a403a', 2);
const cloud = (place: Place, opacity: number, shade = '#7f9493') =>
  `<g opacity="${opacity}">${at(
    place,
    p(
      'M-190 24Q-180 2 -140 4Q-130 -30 -86 -24Q-60 -62 -10 -44Q30 -70 66 -34Q112 -42 126 -6Q176 -8 190 24Q80 34 -190 24z',
      'url(#cloud)',
    ) +
      p('M-190 24Q-120 10 -60 16Q20 2 90 14Q150 8 190 24Q80 34 -190 24z', shade, 'opacity=".55"') +
      p(
        'M-82 -20Q-56 -52 -12 -38Q-40 -34 -52 -12Q-64 -22 -82 -20zM10 -46Q40 -60 62 -28Q40 -36 24 -24z',
        '#fff8ea',
        'opacity=".8"',
      ),
  )}</g>`;
const cloudColours = (light: string, dark: string) =>
  `<defs><linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>`;
/* A fence of brushwood that catches the silt, from left to right */
function fence(x: number, y: number, count: number, stepX: number, stepY: number, size: number) {
  const posts = Array.from({ length: count }, (_, i): Place => [
    x + i * stepX,
    y + i * stepY,
    size * (1 + i * 0.08),
  ]);
  const rails = (height: number) =>
    posts.map(([a, b, s], i) => `${i ? 'L' : 'M'}${a} ${b - height * s}`).join('');
  return (
    l(posts.map(([a, b, s]) => `M${a + 7 * s} ${b + 3 * s}v${-25 * s}`).join(''), '#4a3d34', 4) +
    l(rails(8) + rails(18), '#5b4a3e', 3.6) +
    l(rails(13), '#7b6350', 3.6) +
    l(posts.map(([a, b, s]) => `M${a} ${b}v${-26 * s}`).join(''), '#4a3d34', 4) +
    l(posts.map(([a, b, s]) => `M${a - 1.2} ${b}v${-25 * s}`).join(''), '#8d735e', 1.2)
  );
}
/* Blades in one shape for each of both colours, because there are so many */
const grass = (x: number, y: number, width: number, height: number, seed: number) =>
  ['#24322c', '#4f5f45']
    .map((colour, i) =>
      p(
        scatter(i ? 15 : 31, seed + i, (random) => {
          const foot = x + random() * width;
          const top = foot + (random() - 0.35) * 40;
          const high = height * (0.5 + random() * 0.6);
          return `M${foot - 3} ${y}Q${foot} ${y - high * 0.6} ${top} ${y - high}Q${foot + 5} ${y - high * 0.5} ${foot + 4} ${y}z`;
        }).replace(/\d+\.\d+/g, (value) => String(Math.round(Number(value)))),
        colour,
      ),
    )
    .join('');
/* The creeks, where there are no ripples in the sand */
const isWet = (x: number, y: number) =>
  (x > 560 && x < 1090 && y > 560) || (x < 600 && y > 595 && y < 680);
/* Ripples in the sand, larger the nearer they are: one shape each for far, middle and near */
const ripples = (count: number, seed: number, shadow: string) =>
  [0, 1, 2]
    .map((band) => {
      const lines = scatter(Math.round(count / 3), seed + band, (random) => {
        const y = Math.round(540 + (band + random()) * 105);
        const x = Math.round(random() * 1560);
        const width = Math.round(14 + (y - 530) * 0.28 * (0.6 + random()));
        const half = width / 2;
        return isWet(x, y)
          ? ''
          : `M${x} ${y}q${width / 4} ${Math.round(-width * 0.07)} ${half} 0t${half} 0`;
      });
      return (
        l(lines, shadow, 1.4 + band, 'opacity=".6"') +
        l(lines, '#fff', 1 + band * 0.4, `opacity=".2" transform="translate(0 ${-2 - band * 0.6})"`)
      );
    })
    .join('');
const puddle = (d: string) => p(d, 'url(#wet)', 'opacity=".75"');

interface Landscape {
  colours: Colours;
  /* Far away, on the horizon */
  horizon: (c: Colours) => string;
  /* Behind the haze of the clouds, on the ground, and dark in front of everything */
  sky?: () => string;
  ground?: (c: Colours) => string;
  front?: () => string;
}
/* The mud flats of the first chapter */
const wattSky = () =>
  `<defs><linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d0" stop-opacity=".26"/><stop offset="1" stop-color="#fff3d0" stop-opacity="0"/></linearGradient></defs>` +
  cloudColours('#fdeedd', '#b9b3a6') +
  p(
    'M977 232L449 560H629L983 232zM993 232L721 560H826L999 232zM1014 232L1078 560H1168L1020 232zM1029 232L1333 560H1498L1035 232z',
    'url(#ray)',
  ) +
  cloud([250, 300, 1], 0.75) +
  cloud([1370, 250, 0.85], 0.7) +
  cloud([620, 205, 0.55], 0.55) +
  cloud([1080, 380, 0.6], 0.6) +
  cloud([40, 180, 1.1], 0.5) +
  cloud([820, 372, 0.7], 0.6) +
  cloud([1560, 360, 0.8], 0.6) +
  cloud([480, 400, 0.5], 0.55) +
  all(
    [
      [700, 260, 1.1],
      [742, 238, 0.8],
      [770, 268, 0.9],
      [1240, 330, 0.8],
      [1276, 318, 0.6],
      [330, 200, 1],
    ],
    FLYING_GULL,
  );
const wattHorizon = (c: Colours) =>
  // Three halligen with their houses, sheep and a windmill
  p(
    'M640 474Q700 458 800 456Q900 458 960 476zM0 480Q120 448 260 462L330 480zM1330 482Q1440 452 1600 456V486z',
    '#7c8a80',
  ) +
  all(
    [
      [740, 462, 0.62],
      [792, 459, 0.8],
      [852, 462, 0.55],
      [90, 463, 0.9],
      [160, 459, 1.05],
      [216, 463, 0.7],
      [1450, 466, 0.8],
      [1510, 463, 1],
    ],
    HOUSE,
  ) +
  all(
    [
      [700, 466, 0.9],
      [40, 468, 1.15],
    ],
    BUSH,
  ) +
  l('M1400 470V440M1390 446L1410 434M1390 434L1410 446', '#566460', 2.5) +
  scatter(16, 31, (random) =>
    o(Math.round(20 + random() * 300), Math.round(472 + random() * 8), 3, 2, '#f1ead9'),
  ) +
  // The beacon
  p('M1180 470V340h-14l20-34 20 34h-14v130zM1172 360h28v10h-28z', c[2]) +
  l('M1167 372L1193 410M1193 372L1167 410M1167 410L1193 450M1193 410L1167 450', '#6f7f7d', 2.5) +
  l('M1163 470H1197', '#6f7f7d', 5) +
  p('M1120 306L1186 318 1120 330z', '#fff3c4', 'opacity=".35"') +
  // A boat
  p('M548 478L556 486H590L598 478z', '#4f5854') +
  p('M570 476V436L592 472z', '#d9cbb4') +
  p('M567 476V444L552 472z', '#b9ac98') +
  [80, 150, 232, 300, 390, 470]
    .map((x, i) => p(`M${x} ${560 - i * 9}l6-${70 - i * 6} 5 ${70 - i * 6}z`, c[3]))
    .join('') +
  l('M84 500L238 478 396 462', c[3], 2);
const wattGround = (c: Colours) =>
  p('M0 512Q300 500 620 514T1600 508V524Q800 530 0 524z', '#5f6650', 'opacity=".6"') +
  ripples(150, 13, c[5]) +
  puddle('M930 612Q1010 598 1120 604Q1190 614 1150 628Q1040 640 960 630z') +
  puddle('M210 560Q270 551 340 556Q380 563 340 570Q260 574 210 560z') +
  puddle('M1330 690Q1420 676 1510 684Q1550 696 1490 706Q1380 712 1330 690z') +
  puddle('M90 742Q170 728 280 736Q310 748 250 758Q130 764 90 742z') +
  // The sun on the creek
  l(
    scatter(26, 41, (random) => {
      const y = Math.round(536 + random() * 250);
      const [middle, width] = y < 600 ? [640, 90] : y < 680 ? [870, 200] : [700, 260];
      return `M${Math.round(middle + (random() - 0.5) * width)} ${y}h${Math.round(8 + random() * 34)}`;
    }),
    '#fff4d9',
    2,
    'opacity=".5"',
  ) +
  all(
    [
      [706, 540, 0.5],
      [780, 566, 0.7],
      [1290, 552, 0.5],
      [1400, 586, 0.65],
    ],
    WITHY,
  ) +
  all(
    [
      [470, 600, 0.6],
      [300, 690, 1],
      [348, 704, 0.8],
      [1190, 600, 0.6],
      [1240, 720, 1.05],
      [1500, 650, 0.9],
      [110, 700, 0.9],
    ],
    CAST,
  ) +
  all(
    [
      [420, 720, 1],
      [1130, 700, 0.9],
      [200, 610, 0.6],
      [1420, 740, 1.1],
      [1330, 640, 0.7],
    ],
    SHELL,
  ) +
  fence(40, 560, 9, 44, 4, 0.9) +
  fence(1250, 566, 8, 50, 6, 0.95) +
  all(
    [
      [1230, 596, 0.6],
      [270, 640, 0.8],
    ],
    STANDING_GULL,
  );
/* The salt marsh in both corners */
const marsh = () =>
  p('M0 900V770Q90 748 190 790T360 900zM1600 900V764Q1500 744 1410 792T1230 900z', '#26332e') +
  grass(-10, 800, 210, 120, 3) +
  grass(1400, 800, 210, 130, 5) +
  [40, 78, 120, 1470, 1520, 1566]
    .map((x, i) => {
      const y = 692 + ((i * 17) % 38);
      return (
        l(`M${x} ${y}Q${x + 4} ${y + 50} ${x - 2} 800`, '#4f5f45', 2) +
        o(x, y, 5, 7, '#9a86a8') +
        o(x + 6, y + 8, 4, 5, '#7f6c90')
      );
    })
    .join('');

/* The halligen of the second chapter: dwelling mounds in pale light */
const SHEEP =
  o(0, 1, 10, 2, '#2e3a2c', 'opacity=".35"') +
  l('M-5 -2V1M5 -2V1', '#2b2b28', 1.8) +
  p('M-9 -5Q-11 -12 -4 -12Q0 -16 5 -12Q11 -12 9 -5Q6 -1 0 -2Q-6 -1 -9 -5Z', '#eeeade') +
  p('M9 -5Q11 -11 6 -12Q7 -6 0 -2Q6 -1 9 -5Z', '#bdb9a9') +
  p('M-9 -12Q-15 -13 -15 -8Q-12 -5 -8 -8Z', '#33322e');
const HAYSTACK =
  p('M-22 0Q-22 -34 0 -44Q22 -34 22 0Z', '#b59a58') +
  p('M0 -44Q22 -34 22 0H6Q14 -26 0 -44Z', '#8a7340') +
  l('M-14 -8L-12 -18M-4 -10L-3 -24M-12 -26L-7 -34M8 -8L8 -20', '#6f5b30', 1.6) +
  l('M0 -44V-54', '#5b4a39', 2.5);
const WIND_TREE =
  l('M0 0Q4 -24 -4 -44M0 -22Q10 -34 22 -38', '#4a4034', 5) +
  p('M-10 -40Q-14 -66 14 -66Q44 -72 62 -52Q50 -46 40 -46Q28 -32 10 -36Q0 -32 -10 -40Z', '#4c6350') +
  p('M62 -52Q50 -46 40 -46Q28 -32 10 -36Q34 -42 40 -60Q54 -60 62 -52Z', '#37493b');
const halligSky = () =>
  cloudColours('#f0f1e6', '#a9b5aa') +
  cloud([210, 250, 1.2], 0.7, '#7d9089') +
  cloud([1320, 210, 1.1], 0.65, '#7d9089') +
  cloud([760, 190, 0.8], 0.55, '#7d9089') +
  cloud([1560, 340, 0.9], 0.6, '#7d9089') +
  cloud([960, 360, 0.7], 0.55, '#7d9089') +
  cloud([470, 380, 0.6], 0.55, '#7d9089') +
  // Geese on their way
  l(
    'M1120 292l7 -4 7 4M1138 282l7 -4 7 4M1156 272l7 -4 7 4M1174 262l7 -4 7 4M1192 272l7 -4 7 4M1210 282l7 -4 7 4M1228 292l7 -4 7 4',
    '#33443f',
    2.2,
  );
const mound = (c: Colours) =>
  p('M-170 10Q-90 -50 0 -52 90 -50 170 10z', c[3]) +
  p('M10 -52Q90 -50 170 10H96Q70 -34 10 -52z', '#3f5345', 'opacity=".55"') +
  l('M-150 2Q-84 -42 -66 -46', '#8aa37f', 3, 'opacity=".7"') +
  // Path and garden fence
  p('M-22 -48Q-30 -24 -58 10H-30Q-10 -20 -8 -48z', '#a99a78', 'opacity=".75"') +
  // House with a thatched roof
  p('M-62 -48V-88H52V-48z', '#a9543c') +
  p('M20 -48V-88H52V-48z', '#7c3a29') +
  l('M-60 -58H18M-60 -68H18M-60 -78H18', '#8a4230', 1.2) +
  p('M-74 -84L-46 -134H36L64 -84z', '#5b4a39') +
  p('M36 -134L64 -84H10z', '#42352a') +
  l(
    'M-62 -90L-44 -124M-48 -90L-34 -126M-32 -90L-22 -128M-16 -90L-10 -128M0 -90L4 -128M14 -90L18 -126',
    '#7a6650',
    2,
  ) +
  l('M-48 -134H38', '#8a7558', 5) +
  p('M-8 -150H6V-132H-8z', '#8a4230') +
  p(
    'M0 -152Q-10 -166 4 -176Q18 -188 10 -204Q30 -192 20 -176Q8 -166 8 -152z',
    '#e9ece2',
    'opacity=".4"',
  ) +
  // Windows, door
  p('M-42 -78h20v20h-20zM20 -78h18v20H20z', '#e9e4d2') +
  p('M-40 -76h16v16h-16zM22 -76h14v16H22z', '#ffe1a0') +
  l('M-32 -76v16M-40 -68h16M29 -76v16M22 -68h14', '#e9e4d2', 1.5) +
  p('M-14 -48V-76Q-6 -82 2 -76V-48z', '#2f5a5c') +
  l('M-1 -60v2', '#d8b27a', 2) +
  // Tree, bent by the wind
  p('M78 -46q-4-60 18-74 24 16 18 74z', '#4c6350') +
  p('M96 -120q24 16 18 74h-14q8 -40 -4 -74z', '#37493b') +
  l('M-118 -18V-32M-104 -24V-38M-90 -30V-44M-122 -26L-86 -42', '#6b5a45', 2.5);
const halligHorizon = (c: Colours) =>
  at([180, 486, 1], mound(c)) +
  at([620, 486, 0.6], mound(c)) +
  at([1230, 486, 1.15], mound(c)) +
  p('M760 482Q850 458 960 480z', '#7d9484') +
  all(
    [
      [838, 470, 0.5],
      [872, 469, 0.62],
    ],
    HOUSE,
  ) +
  at([330, 498, 0.9], HAYSTACK) +
  at([1040, 500, 1.1], HAYSTACK) +
  at([1078, 502, 0.8], HAYSTACK) +
  at([470, 500, 0.9], WIND_TREE) +
  at([1468, 500, 1.2], WIND_TREE);
const halligGround = (c: Colours) =>
  // Grass in two greens, with the dark edge of a ditch
  p('M0 540Q240 526 470 542T900 548Q760 566 520 562T0 566z', '#8a9868', 'opacity=".5"') +
  p('M1100 560Q1300 546 1600 558V580Q1380 590 1100 560z', '#8a9868', 'opacity=".45"') +
  p('M0 690Q200 676 420 700Q340 720 160 716T0 722z', '#8a9868', 'opacity=".35"') +
  // Tufts
  l(
    scatter(110, 23, (random) => {
      const y = Math.round(536 + random() * 300);
      const x = Math.round(random() * 1580);
      const size = Math.round(5 + (y - 530) * 0.05);
      return isWet(x, y)
        ? ''
        : `M${x} ${y}q${-size / 2} ${-size * 0.6} ${-size * 0.8} ${-size}M${x} ${y}v${-size * 1.3}M${x} ${y}q${size / 2} ${-size * 0.6} ${size * 0.9} ${-size * 0.9}`;
    }),
    c[5],
    2,
    'opacity=".8"',
  ) +
  ['#a58bb4', '#e6dcae']
    .map((colour, i) =>
      scatter(26, 51 + i, (random) => {
        const y = Math.round(550 + random() * 230);
        const x = Math.round(random() * 1590);
        return isWet(x, y) ? '' : o(x, y, 2.4, 1.9, colour);
      }),
    )
    .join('') +
  all(
    [
      [250, 560, 0.9],
      [290, 572, 1.05],
      [200, 580, 1.1],
      [1290, 560, 0.9],
      [1350, 574, 1.1],
      [1450, 566, 1],
      [1110, 574, 1],
    ],
    SHEEP,
  ) +
  // Meadow fence and a footbridge over the ditch
  l(
    'M60 596V570M120 600V573M180 606V578M240 612V584M1380 640V610M1440 646V616M1500 650V620M1560 652V622',
    '#5b4a39',
    5,
  ) +
  l('M52 580L248 594M52 590L248 604M1372 622L1572 632M1372 632L1572 642', '#7a6650', 3.4) +
  p('M700 568L790 586L782 600L690 582z', '#8a6f52') +
  l('M716 571L708 585M734 575L726 589M752 579L744 593M770 583L762 597', '#5b4a39', 2) +
  puddle('M1180 660Q1270 648 1340 656Q1380 666 1320 676Q1220 680 1180 660z') +
  puddle('M120 660Q200 650 280 658Q310 668 240 674Q160 678 120 660z');

/* The field of wrecks of the third chapter */
const CRATE =
  o(0, 1, 26, 4, '#2a1f1c', 'opacity=".45"') +
  p('M-20 0V-28H20V0z', '#8a6444') +
  p('M8 0V-28H20V0z', '#5f432d') +
  l('M-20 -19H20M-20 -9H20', '#4a3324', 2) +
  l('M-16 0V-28M16 0V-28', '#a87f58', 3);
const BARREL =
  o(0, 1, 20, 4, '#2a1f1c', 'opacity=".45"') +
  p('M-14 0Q-20 -18 -14 -36H14Q20 -18 14 0z', '#7d5638') +
  p('M4 -36H14Q20 -18 14 0H4Q10 -18 4 -36z', '#553823') +
  l('M-17 -9H17M-17 -27H17', '#3b3634', 3) +
  l('M-6 -34V-2', '#a87f58', 1.6);
const ANCHOR =
  o(0, 2, 34, 5, '#2a1f1c', 'opacity=".4"') +
  `<g transform="rotate(24)">${l('M0 -4V-62M-16 -50H16M-26 -24Q-22 -2 0 -2Q22 -2 26 -24', '#3a3f42', 7)}${l('M-2 -8V-58M-14 -52H6M-24 -22Q-20 -6 -6 -4', '#7a8485', 1.8)}<circle cx="0" cy="-69" r="7" fill="none" stroke="#3a3f42" stroke-width="5"/></g>`;
const CROW =
  p('M-12 0Q-4 -12 6 -12Q8 -18 14 -16L20 -14L14 -12Q12 0 -2 1L-14 5z', '#1f1a1d') +
  l('M0 1V7M4 0V6', '#1f1a1d', 1.6);
const wreck = (c: Colours) =>
  p('M-190 -60Q-120 20 0 20 130 20 190 -90 120 -60 0 -58 -110 -56 -190 -60z', c[3]) +
  // A hole with the ribs showing
  p('M-110 -50Q-96 -20 -60 -4L-20 -8Q-30 -34 -24 -56z', '#1f191d') +
  l('M-96 -52Q-88 -24 -66 -6M-74 -54Q-68 -28 -50 -6M-50 -56Q-46 -30 -32 -8', '#8a7a72', 4) +
  l(
    'M-176 -46Q-130 -30 -106 -28M-22 -36Q90 -36 176 -66M-150 -26Q-120 -14 -90 -8M-16 -18Q90 -16 156 -40M-110 -4Q0 10 110 -6',
    '#2f282d',
    2.6,
  ) +
  l('M-186 -58Q-110 -53 0 -55T186 -86', '#8a7a72', 3.4) +
  [20, 62, 104, 146].map((x, i) => o(x, -26 - i * 5, 5, 5, '#1f191d')).join('') +
  // Masts and yards with torn sails and ropes
  l('M-60 -56V-250M50 -58V-210', c[3], 9) +
  l('M-63 -60V-246M47 -62V-206', '#8a7a72', 2) +
  l('M-120 -200H-4M0 -160H100M-104 -232H-20', c[3], 6) +
  p('M-118 -198Q-90 -150 -112 -104L-98 -116L-90 -98L-80 -116L-66 -120V-198z', c[2]) +
  p('M-84 -198Q-70 -160 -78 -118L-66 -120V-198z', '#5d4f56', 'opacity=".7"') +
  p('M54 -158Q84 -130 74 -96L84 -106L90 -92L98 -158z', c[2]) +
  l('M-60 -248L-178 -62M-60 -248L50 -208L176 -84M50 -208L0 -60M-60 -248L-10 -58', '#3b3237', 1.8) +
  l('M-60 -250V-262', c[3], 4) +
  p('M-60 -262Q-44 -268 -34 -258Q-46 -254 -60 -250z', '#a8442f') +
  l('M-130 -30L-120 6M0 -42V16M70 -46L64 12', c[2], 4, 'opacity=".6"') +
  p('M-60 20Q-54 2 -30 8Q-10 0 10 12L16 20z', '#54443a');
const wreckSky = () =>
  cloudColours('#f2b48c', '#8d6468') +
  cloud([240, 240, 1.3], 0.6, '#5b4a55') +
  cloud([1380, 200, 1.1], 0.6, '#5b4a55') +
  cloud([700, 170, 0.9], 0.5, '#5b4a55') +
  cloud([560, 350, 0.7], 0.55, '#5b4a55') +
  cloud([1500, 360, 0.9], 0.6, '#5b4a55') +
  // Thin clouds in front of the low sun
  p(
    'M820 404Q920 392 1010 400T1210 398Q1120 414 1000 412T820 404zM880 452Q960 442 1040 450T1240 446Q1140 464 1040 462T880 452z',
    '#a86a60',
    'opacity=".75"',
  ) +
  all(
    [
      [640, 290, 1.1],
      [684, 274, 0.9],
      [1180, 250, 1.1],
      [1222, 268, 0.8],
      [380, 320, 0.8],
    ],
    FLYING_GULL,
  );
const wreckHorizon = (c: Colours) =>
  // Masts far away
  l(
    'M420 480V392M404 410H438M470 482V418M960 480V400M944 418H978M1010 482V426M1540 480V380M1520 402H1562',
    '#6d5a62',
    4,
  ) +
  p('M396 480Q440 466 494 482zM936 480Q980 468 1034 482zM1500 480Q1550 462 1590 480z', '#6d5a62') +
  `<g transform="translate(760 540) scale(.5) rotate(-5)">${wreck(c)}</g>` +
  `<g transform="translate(210 540) rotate(-8)">${wreck(c)}</g>` +
  `<g transform="translate(1290 540) scale(1.25) rotate(10)">${wreck(c)}</g>`;
const wreckGround = (c: Colours) =>
  ripples(110, 29, c[5]) +
  puddle('M940 616Q1020 602 1110 608Q1170 618 1120 630Q1010 640 940 616z') +
  puddle('M1320 700Q1410 686 1500 694Q1540 706 1470 714Q1370 720 1320 700z') +
  puddle('M100 746Q180 732 280 740Q310 752 240 762Q140 768 100 746z') +
  // The low sun on the wet ground
  l(
    scatter(30, 43, (random) => {
      const y = Math.round(536 + random() * 200);
      return `M${Math.round(1010 + (random() - 0.5) * (70 + (y - 530) * 0.9))} ${y}h${Math.round(10 + random() * 40)}`;
    }),
    '#ffd9a8',
    2.4,
    'opacity=".45"',
  ) +
  all(
    [
      [420, 590, 0.9],
      [466, 596, 0.75],
      [1160, 590, 0.8],
      [1540, 640, 1.2],
    ],
    CRATE,
  ) +
  all(
    [
      [500, 602, 0.8],
      [1120, 596, 0.75],
      [70, 640, 1.1],
      [1490, 650, 1.05],
    ],
    BARREL,
  ) +
  at([330, 680, 1], ANCHOR) +
  at([1270, 690, 0.9], ANCHOR) +
  // Chain, planks and ribs in the mud
  l('M358 690q14 10 30 4t32 6 34 4', '#3a3f42', 5, 'stroke-dasharray="9 5"') +
  p(
    'M180 590L270 580L272 588L182 598zM1390 600L1500 612L1498 620L1388 608zM640 612L700 596L703 603L643 619z',
    '#7d5a40',
  ) +
  l('M186 595L266 586M1394 605L1492 616', '#4a3324', 1.6) +
  l(
    'M90 700Q84 650 110 622M124 708Q120 656 146 630M160 712Q158 666 182 640M1430 690Q1440 640 1420 610M1464 686Q1476 642 1456 612',
    '#4a3b35',
    8,
  ) +
  l('M87 696Q82 652 106 626M121 704Q118 660 142 634', '#8a7464', 2) +
  all(
    [
      [1158, 567, 0.8],
      [112, 618, 1],
    ],
    CROW,
  );
/* Beams of another wreck, close by */
const wreckFront = () =>
  p('M0 900V780Q120 760 220 812T380 900zM1600 900V772Q1480 756 1390 806T1220 900z', '#221b1d') +
  l(
    'M30 800Q20 700 62 650M90 800Q84 712 124 668M150 812Q150 736 186 700M1570 800Q1584 704 1540 650M1508 800Q1516 716 1476 672',
    '#2b2224',
    18,
  ) +
  l('M22 790Q14 704 54 654M82 792Q78 716 116 672M1562 790Q1574 706 1532 656', '#5b4743', 2.6) +
  l('M62 660Q100 690 124 674T186 706', '#3b3032', 5);

const LANDSCAPES: Landscape[] = [
  {
    colours: ['#5d8792', '#f3c7a4', '#93a19d', '#6f736b', '#8a7463', '#6b594c'],
    horizon: wattHorizon,
    sky: wattSky,
    ground: wattGround,
    front: marsh,
  },
  {
    colours: ['#4a6068', '#cfd6c6', '#8aa097', '#5a7160', '#6d7a55', '#4f5b3f'],
    horizon: halligHorizon,
    sky: halligSky,
    ground: halligGround,
    front: marsh,
  },
  {
    colours: ['#2d4754', '#dd9470', '#7c6a70', '#4e434b', '#75604f', '#54443a'],
    horizon: wreckHorizon,
    sky: wreckSky,
    ground: wreckGround,
    front: wreckFront,
  },
  {
    colours: ['#21352f', '#a9bf9f', '#587363', '#31493d', '#424c37', '#2c3427'],
    horizon: (c) =>
      [60, 190, 330, 520, 900, 1090, 1250, 1400, 1540]
        .map((x, i) => {
          const height = 210 + ((i * 73) % 170);
          return l(
            `M${x} 540Q${x + 14} ${540 - height / 2} ${x - 4} ${540 - height}M${x + 4} ${540 - height * 0.55}L${x + 60} ${540 - height * 0.85}M${x + 2} ${540 - height * 0.7}L${x - 50} ${540 - height * 0.95}`,
            i % 2 ? c[3] : c[2],
            i % 2 ? 24 : 15,
          );
        })
        .join(''),
  },
  {
    colours: NIGHT_COLOURS,
    horizon: (c) =>
      p(
        'M0 520V430l60-46 60 46v-30l44-36 44 36v60l70-50 60 50v-70l50-40 50 40v50l40-30 60 30v110zM1000 520v-80l60-46 60 46v-40l52-40 52 40v50l60-46 70 46v-60l46-36 50 36v110l90-60h60v130z',
        c[3],
      ) +
      belfry(c) +
      [
        [90, 450],
        [300, 440],
        [1080, 446],
        [1330, 430],
        [1420, 452],
      ]
        .map(([x, y]) => p(`M${x} ${y}h14v20h-14z`, '#ffe1a0'))
        .join(''),
  },
  /* The start screen: Rungholt again, but with the title on the left, so the tower is on the right */
  {
    colours: NIGHT_COLOURS,
    horizon: (c) =>
      p(
        'M850 520v-56l44-34 44 34v-26l36-30 36 30v82zM1196 520V434l52-42 52 42v-54l46-38 46 38v60l54-44 60 48v-32l44-36 50 40v98z',
        c[3],
      ) +
      `<g transform="translate(330 0)">${belfry(c)}</g>` +
      [
        [888, 462],
        [966, 452],
        [1240, 446],
        [1338, 408],
        [1450, 458],
        [1546, 446],
      ]
        .map(([x, y]) => p(`M${x} ${y}h14v20h-14z`, '#ffe1a0'))
        .join(''),
  },
];
/* Where the sun or the moon stands, on a picture of 1600 x 900 */
const LIGHTS: readonly (readonly [x: number, y: number, r: number])[] = [
  [1010, 210, 54],
  [1010, 210, 54],
  [1010, 440, 90],
  [1010, 210, 54],
  [420, 210, 54],
  [620, 190, 54],
];
export const START_SCENE = LANDSCAPES.length;
/* A creek in the mud: a wet, shining band with a dark bank and a light edge */
const creek = (d: string) =>
  p(d, '#0d1f22', 'opacity=".38" transform="translate(0 -5)"') +
  p(d, 'url(#wet)') +
  l(d, '#fff', 1.5, 'opacity=".22"');
const landscapeSvg = (content: string, classes = '') =>
  `<svg class="${classes}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${content}</svg>`;
/* Drifts by half its width without a seam, so both halves are the same. */
const drifting = (classes: string, content: string) =>
  `<svg class="${classes}" viewBox="0 0 3200 900" preserveAspectRatio="none" aria-hidden="true">${content}<g transform="translate(1600 0)">${content}</g></svg>`;

/* From back to front: sky, clouds, land, mist. Only clouds and mist move. With lightX, the sun or the moon stands elsewhere. */
export function scene(chapter: number, lightX?: number) {
  const landscape = LANDSCAPES[chapter - 1];
  if (!landscape) return '';
  const { colours: c, horizon, ground, front } = landscape;
  const [usualX, y, r] = LIGHTS[chapter - 1] ?? [1010, 210, 54];
  const x = lightX ?? usualX;
  const light = chapter === 3 ? '#ffe0b8' : '#fff8e2';
  const strength = chapter === 2 ? 0.4 : 1;
  const sky =
    `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".58" stop-color="${c[1]}"/></linearGradient>` +
    `<radialGradient id="halo"><stop offset="0" stop-color="${light}" stop-opacity=".55"/><stop offset=".3" stop-color="${light}" stop-opacity=".2"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient></defs>` +
    '<rect width="1600" height="900" fill="url(#sky)"/>' +
    o(x, y, r * 6, r * 6, 'url(#halo)', `opacity="${strength}"`) +
    o(x, y, r, r, light, `opacity="${strength * 0.9}"`);
  const clouds =
    p(
      'M0 150Q200 96 420 138T860 128 1280 140 1600 150V196Q1400 176 1180 204T700 190 300 206 0 196z',
      '#fff',
      'opacity=".12"',
    ) +
    p('M240 300Q520 236 820 288T1420 300Q1180 322 900 318T240 300z', '#fff', 'opacity=".13"') +
    p('M60 392Q260 356 470 384T800 394Q620 410 430 406T60 392z', '#fff', 'opacity=".1"');
  const land =
    `<defs><linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[4]}"/><stop offset="1" stop-color="${c[5]}"/></linearGradient>` +
    `<linearGradient id="wet" gradientUnits="userSpaceOnUse" x1="0" y1="530" x2="0" y2="800"><stop offset="0" stop-color="${c[1]}" stop-opacity=".95"/><stop offset=".5" stop-color="${c[1]}" stop-opacity=".5"/><stop offset="1" stop-color="${c[0]}" stop-opacity=".35"/></linearGradient>` +
    `<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[1]}" stop-opacity="0"/><stop offset="1" stop-color="${c[1]}" stop-opacity=".5"/></linearGradient></defs>` +
    p('M0 520V462Q180 436 420 452T880 440 1300 456 1600 444V520z', c[2], 'opacity=".45"') +
    p('M0 520V476Q300 456 640 474T1200 462 1600 480V520z', c[2]) +
    horizon(c) +
    p('M0 400H1600V530H0z', 'url(#haze)') +
    p('M0 900V528Q400 500 820 520T1600 516V900z', 'url(#ground)') +
    creek(
      'M640 519Q700 530 620 540T560 566Q600 590 760 600T930 650Q920 700 700 740T420 900H640Q700 800 880 752T1080 650Q1060 592 860 572T690 552Q700 542 730 534T690 519z',
    ) +
    creek(
      'M1180 518Q1230 532 1300 538T1440 566Q1520 590 1600 594V616Q1480 608 1390 578T1270 546Q1190 536 1160 518z',
    ) +
    creek('M0 604Q130 596 210 620T400 652Q480 660 590 652 500 676 390 668T190 640Q110 626 0 634z') +
    l(
      'M60 560Q130 552 200 560M260 584Q350 574 440 584M980 556Q1060 548 1130 556M1040 604Q1130 594 1220 606M1240 660Q1350 648 1460 662M120 706Q240 692 350 708M1180 730Q1300 716 1430 732',
      c[5],
      5,
      'opacity=".6"',
    ) +
    l(
      'M60 557Q130 549 200 557M260 581Q350 571 440 581M980 553Q1060 545 1130 553M1040 601Q1130 591 1220 603M1240 657Q1350 645 1460 659M120 703Q240 689 350 705M1180 727Q1300 713 1430 729',
      '#fff',
      2,
      'opacity=".2"',
    );
  const mist =
    `<defs><radialGradient id="mist"><stop offset="0" stop-color="${c[1]}" stop-opacity=".5"/><stop offset="1" stop-color="${c[1]}" stop-opacity="0"/></radialGradient></defs>` +
    o(330, 520, 320, 44, 'url(#mist)') +
    o(900, 540, 420, 52, 'url(#mist)') +
    o(1330, 512, 260, 36, 'url(#mist)');
  return (
    landscapeSvg(sky + (landscape.sky?.() ?? '')) +
    drifting('clouds', clouds) +
    landscapeSvg(land + (ground?.(c) ?? '')) +
    drifting('mist', mist) +
    (front ? landscapeSvg(front()) : '')
  );
}
/* For the water: where the light is reflected, in parts of the picture's width from its middle, and the
   colour of the sky above it */
export const sceneLight = (chapter: number) => ({
  x: ((LIGHTS[chapter - 1]?.[0] ?? 800) - 800) / 1600,
  sky: LANDSCAPES[chapter - 1]?.colours[1] ?? '#6fb0ab',
});

/* Crests of waves, without a seam like the clouds */
const crest = (height: number, foam: string) => {
  const wave = `M0 ${height}Q50 0 100 ${height}${Array.from({ length: 31 }, (_, i) => `T${i * 100 + 200} ${height}`).join('')}`;
  return `<svg class="crest" viewBox="0 0 3200 60" preserveAspectRatio="none" aria-hidden="true">${p(`${wave}V60H0z`, 'currentColor')}<path d="${wave}" fill="none" stroke="${foam}" stroke-width="2.5"/></svg>`;
};
export const water = () =>
  crest(9, '#e8f7f1') +
  `<div class="glitter">${Array.from({ length: 9 }, () => '<i></i>').join('')}</div>` +
  crest(8, '#ffffff3d') +
  crest(10, '#ffffff26');
