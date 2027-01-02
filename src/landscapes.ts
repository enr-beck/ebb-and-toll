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
  p('M690 545V250l10-10h100l10 10v295z', c[2]) +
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
/* A rise far away. It fades into the land at its foot, or it would seem to float. */
const rise = (d: string, colour: string, id: string) =>
  `<defs><linearGradient id="rise-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="${colour}"/><stop offset=".95" stop-color="${colour}" stop-opacity="0"/></linearGradient></defs>` +
  p(d, `url(#rise-${id})`);
const wattHorizon = (c: Colours) =>
  // Three halligen with their houses, sheep and a windmill
  rise('M610 492Q700 458 800 456Q900 458 990 492z', '#7c8a80', 'a') +
  rise('M-60 496Q20 458 140 458Q260 458 360 496z', '#7c8a80', 'b') +
  rise('M1290 498Q1400 458 1530 456H1600V498z', '#7c8a80', 'c') +
  all(
    [
      [740, 462, 0.62],
      [792, 459, 0.8],
      [852, 462, 0.55],
      [90, 463, 0.9],
      [160, 459, 1.05],
      [216, 465, 0.7],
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
  p(
    'M0 512Q300 500 620 514T1600 508V532Q1240 536 880 526Q700 518 500 520Q200 524 0 534z',
    '#5f6650',
    'opacity=".6"',
  ) +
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
  p('M-170 10Q-110 -50 -66 -52H66Q120 -48 170 10z', c[3]) +
  p('M10 -52H66Q120 -48 170 10H96Q70 -34 10 -52z', '#3f5345', 'opacity=".55"') +
  l('M-152 0Q-112 -42 -74 -47', '#8aa37f', 3, 'opacity=".7"') +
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
  p('M78 -40q-4-66 18-80 24 16 18 80z', '#4c6350') +
  p('M96 -120q24 16 18 80h-14q8 -40 -4 -80z', '#37493b') +
  l('M-118 -18V-32M-104 -24V-38M-90 -30V-44M-122 -26L-86 -42', '#6b5a45', 2.5);
const halligHorizon = (c: Colours) =>
  at([180, 520, 1], mound(c)) +
  at([620, 516, 0.6], mound(c)) +
  at([1230, 524, 1.15], mound(c)) +
  rise('M730 496Q790 462 855 462Q920 462 980 496z', '#7d9484', 'a') +
  all(
    [
      [838, 470, 0.5],
      [872, 469, 0.62],
    ],
    HOUSE,
  ) +
  at([344, 519, 0.9], HAYSTACK) +
  at([1030, 530, 1.1], HAYSTACK) +
  at([1068, 531, 0.8], HAYSTACK) +
  at([470, 519, 0.9], WIND_TREE) +
  at([1468, 530, 1.2], WIND_TREE);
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
  rise('M370 494Q410 470 445 470Q480 470 520 494z', '#6d5a62', 'a') +
  rise('M910 494Q950 470 985 470Q1020 470 1060 494z', '#6d5a62', 'b') +
  rise('M1470 494Q1510 468 1545 468Q1580 468 1620 494z', '#6d5a62', 'c') +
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
/* The sunken forest of the fourth chapter */
const STUMP =
  o(0, 1, 28, 5, '#141c17', 'opacity=".45"') +
  p('M-18 0Q-10 -10 -12 -26H12Q10 -10 20 0z', '#4b4132') +
  p('M4 -26H12Q10 -10 20 0H8Q2 -12 4 -26z', '#332b20') +
  o(0, -26, 12, 4, '#a08a64') +
  o(0, -26, 6, 2, '#6f5d40') +
  p('M-16 -4Q-26 -6 -26 -12Q-18 -16 -12 -10z', '#c98a5a');
const TOADSTOOLS =
  l('M-6 0V-9M6 0V-14', '#d9d2bf', 3) +
  p('M-14 -8Q-12 -18 -6 -18Q0 -18 2 -8zM-3 -12Q-1 -25 6 -25Q14 -25 15 -12z', '#a5533c') +
  o(-8, -13, 1.5, 1.2, '#f0dcc4') +
  o(4, -19, 1.8, 1.4, '#f0dcc4') +
  o(10, -16, 1.5, 1.2, '#f0dcc4');
const FERN = l(
  'M0 0Q-10 -20 -26 -24M0 0Q-4 -26 -12 -38M0 0Q4 -26 14 -38M0 0Q10 -20 28 -22M-8 -14l-8 2M-14 -19l-6 5M-5 -22l-9 -2M-8 -30l-9 0M6 -22l9 -2M10 -30l8 1M9 -14l8 3M16 -18l6 5',
  '#5d7a4c',
  2.4,
);
const LIGHT_IN_THE_BOG =
  o(0, 0, 22, 22, '#c9f0d8', 'opacity=".12"') +
  o(0, 0, 10, 10, '#c9f0d8', 'opacity=".25"') +
  p('M0 -9Q7 -1 4 5Q0 9 -4 5Q-7 0 0 -9z', '#dcfbe8');
const forestSky = () =>
  cloudColours('#c3d1b4', '#7a947f') +
  cloud([260, 210, 1.3], 0.35, '#4d6a5a') +
  cloud([1300, 190, 1.2], 0.35, '#4d6a5a') +
  cloud([820, 330, 0.9], 0.3, '#4d6a5a') +
  // Trees so far away that the mist swallows them
  l(
    'M20 520V300M110 520V270M170 520V330M270 520V290M390 520V310M450 520V350M600 520V330M680 520V370M780 520V360M860 520V340M960 520V370M1030 520V320M1150 520V300M1210 520V350M1310 520V290M1380 520V330M1470 520V300M1580 520V280',
    '#7f9a80',
    11,
    'opacity=".4"',
  ) +
  l(
    'M110 350L80 320M110 380L140 340M270 360L300 330M270 390L238 360M390 380L364 356M600 400L628 372M860 400L832 376M1030 390L1060 362M1150 380L1120 350M1310 370L1342 336M1310 400L1280 372M1470 380L1500 350M1580 360L1552 332',
    '#7f9a80',
    6,
    'opacity=".4"',
  );
const forestHorizon = (c: Colours) =>
  [60, 190, 330, 520, 900, 1090, 1250, 1400, 1540]
    .map((x, i) => {
      const high = 210 + ((i * 73) % 170);
      const near = i % 2;
      const top = 540 - high;
      const trunk = `M${x} 540Q${x + 14} ${540 - high / 2} ${x - 4} ${top}`;
      const boughs = `M${x + 4} ${540 - high * 0.55}L${x + 60} ${540 - high * 0.85}M${x + 2} ${540 - high * 0.7}L${x - 50} ${540 - high * 0.95}`;
      const twigs = `M${x + 60} ${540 - high * 0.85}l18 -6M${x + 60} ${540 - high * 0.85}l4 -20M${x - 50} ${540 - high * 0.95}l-16 -2M${x - 50} ${540 - high * 0.95}l-4 -18M${x - 4} ${top}l-12 -18M${x - 4} ${top}l10 -20M${x + 34} ${540 - high * 0.71}l16 2M${x - 26} ${540 - high * 0.83}l-14 6`;
      return (
        l(trunk + boughs, near ? c[3] : c[2], near ? 24 : 15) +
        l(twigs, near ? c[3] : c[2], near ? 7 : 5) +
        // Roots, a light edge, and moss that hangs down
        l(
          `M${x - 4} 536Q${x - 20} 538 ${x - 34} 548M${x + 4} 536Q${x + 22} 538 ${x + 36} 547`,
          near ? c[3] : c[2],
          near ? 11 : 7,
        ) +
        l(
          `M${x - (near ? 9 : 5)} 530Q${x + (near ? 4 : 8)} ${540 - high / 2} ${x - (near ? 12 : 9)} ${top + 6}`,
          near ? '#587363' : '#82998a',
          near ? 3 : 2.4,
          'opacity=".8"',
        ) +
        l(
          `M${x + 26} ${552 - high * 0.67}v26M${x + 44} ${552 - high * 0.77}v34M${x - 20} ${552 - high * 0.79}v28M${x - 36} ${552 - high * 0.87}v20`,
          near ? '#6b8a5c' : '#6f8d74',
          near ? 4 : 3,
          'opacity=".75"',
        ) +
        (near ? o(x + 2, 540 - high * 0.4, 5, 8, '#1d2c25') : '')
      );
    })
    .join('') +
  // A fallen trunk
  l('M640 516L830 508', c[3], 20) +
  l('M644 510L826 502', '#587363', 3, 'opacity=".8"') +
  l('M700 510L690 478M760 508L776 476', c[3], 7) +
  o(834, 508, 6, 10, '#8a7a5c');
const forestGround = (c: Colours) =>
  // Dark pools with duckweed
  p(
    'M180 574Q270 560 370 566Q420 576 360 586Q250 594 180 574zM1180 640Q1290 622 1420 632Q1480 644 1400 658Q1270 668 1180 640z',
    '#1f2f2a',
    'opacity=".8"',
  ) +
  l('M200 573Q280 563 360 568M1204 638Q1300 626 1410 634', '#a9bf9f', 2, 'opacity=".6"') +
  scatter(34, 61, (random, i) => {
    const [x, y, width] = i % 2 ? [290, 576, 130] : [1310, 645, 190];
    return o(
      Math.round(x + (random() - 0.5) * width),
      Math.round(y + (random() - 0.5) * 12),
      4,
      1.8,
      '#7d9a5c',
    );
  }) +
  l(
    scatter(100, 67, (random) => {
      const y = Math.round(536 + random() * 300);
      const x = Math.round(random() * 1580);
      const size = Math.round(6 + (y - 530) * 0.06);
      return isWet(x, y)
        ? ''
        : `M${x} ${y}q${-size / 2} ${-size * 0.6} ${-size * 0.8} ${-size}M${x} ${y}v${-size * 1.3}M${x} ${y}q${size / 2} ${-size * 0.6} ${size * 0.9} ${-size * 0.9}`;
    }),
    c[5],
    2.2,
    'opacity=".9"',
  ) +
  // Roots across the ground
  l(
    'M0 650Q80 630 160 648T320 640M1090 560Q1160 548 1240 562T1390 556M1440 720Q1500 700 1600 712',
    '#332b20',
    7,
    'opacity=".7"',
  ) +
  l(
    'M0 647Q80 627 160 645T320 637M1090 557Q1160 545 1240 559T1390 553',
    '#75664a',
    1.8,
    'opacity=".8"',
  ) +
  all(
    [
      [130, 600, 1],
      [450, 584, 0.75],
      [1130, 600, 0.85],
      [1500, 620, 1.2],
    ],
    STUMP,
  ) +
  all(
    [
      [186, 612, 0.9],
      [420, 694, 1.1],
      [1164, 612, 0.8],
      [1450, 690, 1.2],
    ],
    TOADSTOOLS,
  ) +
  all(
    [
      [60, 590, 1],
      [350, 612, 1.1],
      [1090, 586, 0.8],
      [1240, 606, 1],
      [1560, 600, 1.2],
      [250, 700, 1.3],
      [1350, 712, 1.3],
    ],
    FERN,
  ) +
  all(
    [
      [300, 540, 0.8],
      [1290, 600, 0.9],
      [690, 556, 0.6],
      [1470, 560, 0.7],
    ],
    LIGHT_IN_THE_BOG,
  );
/* Roots and ferns in both corners */
const forestFront = () =>
  p('M0 900V760Q110 744 200 800T370 900zM1600 900V752Q1490 738 1400 796T1220 900z', '#18221c') +
  l('M0 740Q60 720 110 770T230 830M1600 730Q1540 712 1480 768T1360 830', '#211d16', 20) +
  l('M0 733Q60 713 112 762M1600 723Q1540 705 1484 758', '#57503a', 2.6) +
  grass(-10, 810, 210, 90, 9) +
  grass(1400, 810, 210, 90, 15) +
  all(
    [
      [150, 790, 2.2],
      [1450, 786, 2.3],
    ],
    FERN,
  );

/* Rungholt at night, in the fifth chapter and on the start screen */
const stars = (seed: number, left: number) =>
  scatter(46, seed, (random) => {
    const x = Math.round(left + random() * (1590 - left));
    const y = Math.round(10 + random() * 300);
    const r = random() > 0.8 ? 2.2 : 1.3;
    return o(x, y, r, r, '#f4f1dc', `opacity="${random() > 0.5 ? 0.75 : 0.4}"`);
  });
const craters = (x: number, y: number) =>
  p(
    `M${x - 24} ${y - 22}q12 -12 22 -2q4 12 -8 16q-14 0 -14 -14zM${x + 6} ${y + 6}q14 -6 22 4q2 14 -12 16q-14 -6 -10 -20zM${x - 30} ${y + 12}q8 -4 12 4q-2 10 -10 8q-6 -6 -2 -12z`,
    '#d9cfae',
    'opacity=".5"',
  ) + p(`M${x + 10} ${y - 32}q8 -2 10 6q-4 6 -10 2z`, '#d9cfae', 'opacity=".4"');
/* Gabled houses, narrow and tall as in an old trading town, whose feet are hidden behind the edge of the ground */
const TOWN_HOUSES = ['#264d5a', '#2c5866', '#214552'] as const;
/* The same houses while people still lived in them: brick in the last light, and somebody at home everywhere */
const BRICK_HOUSES = ['#6b4a48', '#7a5650', '#5c444a'] as const;
const townHouse = (x: number, width: number, high: number, i: number, awake = false) => {
  const wall = (awake ? BRICK_HOUSES : TOWN_HOUSES)[i % 3] ?? '#264d5a';
  const edge = awake ? '#c08c78' : '#5d8f96';
  const top = 520 - high;
  const middle = x + width / 2;
  const windows = Array.from({ length: Math.max(1, Math.floor((high - 30) / 34)) }, (_, row) =>
    [0.3, 0.7]
      .map((share, side) => {
        const lit = (i * 3 + row * 2 + side) % 4 === 0 || (awake && (i + row + side) % 5 > 0);
        const at = Math.round(x + width * share - 5);
        return p(
          `M${at} ${top + 16 + row * 34}h10v15h-10z`,
          lit ? '#ffe1a0' : awake ? '#33272d' : '#15323d',
        );
      })
      .join(''),
  ).join('');
  // Every other house has a stepped gable
  const step = width / 8;
  const gable =
    i % 2
      ? `M${x} ${top}v-14h${step}v-14h${step}v-14h${step}v-12h${step * 2}v12h${step}v14h${step}v14h${step}v14z`
      : `M${x - 4} ${top}L${middle} ${top - width * 0.72}L${x + width + 4} ${top}z`;
  return (
    p(`M${x} 545V${top}H${x + width}V545z`, wall) +
    p(gable, i % 2 ? wall : awake ? '#3d2f38' : '#1a3a46') +
    l(
      i % 2 ? `M${x} ${top - 14}V545` : `M${x - 4} ${top}L${middle} ${top - width * 0.72}`,
      edge,
      2,
      'opacity=".7"',
    ) +
    p(
      `M${x + width * 0.72} 545V${top}H${x + width}V545z`,
      awake ? '#2b2029' : '#122b35',
      'opacity=".4"',
    ) +
    windows +
    o(middle, top - 14, 4, 4, i % 3 ? '#15323d' : '#ffe1a0')
  );
};
const town = (
  houses: readonly (readonly [x: number, width: number, high: number])[],
  awake = false,
) => houses.map(([x, width, high], i) => townHouse(x, width, high, i, awake)).join('');
/* The bell tower with its stones, its clock and the bell */
const tower = (c: Colours) =>
  belfry(c) +
  p('M782 520V250l18 0l10 10v285z', '#264d5a', 'opacity=".55"') +
  l('M690 380H810M690 440H810M686 262H814', '#6ea3a0', 3, 'opacity=".55"') +
  l(
    'M698 400h16M730 412h18M764 400h16M702 424h14M744 430h16M700 460h18M736 472h16M772 458h16M704 490h14M752 496h18M700 340h12M790 344h12M702 362h16',
    '#2f5f6b',
    3,
  ) +
  p('M741 545V478Q750 466 759 478V545z', '#15323d') +
  o(750, 404, 15, 15, '#15323d') +
  o(750, 404, 12, 12, '#d9cfae') +
  l('M750 404V395M750 404L756 408', '#15323d', 2) +
  p('M704 452h9v16h-9zM788 404h9v16h-9z', '#ffe1a0') +
  l('M694 244L748 100', '#6ea3a0', 2.6, 'opacity=".7"') +
  l('M724 184L770 178M712 214L790 208', '#1a3a46', 3) +
  l('M750 90V58M741 68H759', '#d8a850', 4) +
  o(750, 326, 44, 48, '#ffd98a', 'opacity=".12"') +
  p('M743 300q-9 5 -11 20l4 1q2 -14 7 -21z', '#ffe9b8');
const rungholtSky = () =>
  cloudColours('#7ba3a6', '#2f5360') +
  stars(71, 0) +
  cloud([230, 320, 1.1], 0.4, '#1f3d49') +
  cloud([560, 180, 0.9], 0.35, '#1f3d49') +
  cloud([1180, 180, 1.2], 0.4, '#1f3d49') +
  cloud([1480, 300, 1], 0.4, '#1f3d49');
const BATS = l(
  'M0 0q4 -6 8 -1q4 -5 8 1M30 -16q3 -5 6 -1q3 -4 6 1M44 8q3 -5 6 -1q3 -4 6 1',
  '#122b35',
  3,
);
const rungholtHorizon = (c: Colours) =>
  // Roofs far behind, then the houses on both sides of the tower
  p(
    'M0 545V410l40-34 40 34v-26l50-40 46 40v40l60-44 50 44v-30l56-44 60 44v40l60-40 56 40v117zM980 545v-121l50-40 50 40v-36l60-46 54 46v36l60-42 60 42v-44l50-38 56 38v44l60-44 60 44v121z',
    c[2],
    'opacity=".55"',
  ) +
  town([
    [6, 62, 108],
    [74, 54, 132],
    [134, 66, 96],
    [206, 56, 146],
    [268, 64, 112],
    [338, 54, 128],
    [398, 68, 92],
    [472, 52, 118],
  ]) +
  town([
    [1004, 58, 104],
    [1068, 66, 134],
    [1140, 54, 98],
    [1200, 64, 150],
    [1270, 58, 116],
    [1334, 68, 138],
    [1408, 54, 100],
    [1468, 62, 128],
    [1536, 60, 110],
  ]) +
  // The town wall and its gate
  p(
    'M0 545V500H14V492H28V500H42V492H56V500H70V492H84V500H98V492H112V500H126V492H140V500H640V545z',
    '#1a3a46',
    'opacity=".8"',
  ) +
  p('M560 545V470Q590 440 620 470V545z', '#2c5866') +
  p('M574 545V482Q590 466 606 482V545z', '#122b35') +
  tower(c) +
  at([850, 210, 1.2], BATS) +
  at([600, 260, 1], BATS);
const PLANKED_BOAT =
  o(0, 2, 60, 7, '#0d1f22', 'opacity=".4"') +
  p('M-58 -18Q-40 2 -20 2H26Q46 0 60 -22Q20 -14 -58 -18z', '#33454a') +
  p('M26 2Q46 0 60 -22Q40 -17 20 -16Q34 -8 26 2z', '#22343a') +
  l('M-56 -18Q0 -13 58 -22M-44 -8Q0 -4 46 -10', '#6ea3a0', 2, 'opacity=".7"') +
  l('M-14 -15V-52L10 -15', '#33454a', 4);
/* Cobbles of a street that leads into the mud */
const cobbles = (count: number, seed: number) =>
  scatter(count, seed, (random) => {
    const y = Math.round(536 + random() * 260);
    const x = Math.round(random() * 1590);
    const size = 5 + (y - 530) * 0.035;
    return isWet(x, y)
      ? ''
      : o(x, y + 2, Math.round(size * 1.2), Math.round(size * 0.5), '#1d2c2d', 'opacity=".6"') +
          o(
            x,
            y,
            Math.round(size * 1.1),
            Math.round(size * 0.5),
            random() > 0.5 ? '#5f7473' : '#526665',
          );
  });
const moonlight = (middle: number, seed: number) =>
  l(
    scatter(26, seed, (random) => {
      const y = Math.round(534 + random() * 220);
      return `M${Math.round(middle + (random() - 0.5) * (60 + (y - 530) * 0.7))} ${y}h${Math.round(10 + random() * 36)}`;
    }),
    '#dfeee0',
    2.2,
    'opacity=".4"',
  );
const LAMP_POST =
  o(0, 0, 12, 3, '#0d1f22', 'opacity=".5"') +
  l('M0 0V-64', '#1a2c31', 5) +
  o(0, -74, 30, 30, '#ffd98a', 'opacity=".14"') +
  p('M-8 -66H8L10 -84H-10z', '#1a2c31') +
  p('M-5 -68H5L7 -82H-7z', '#ffe1a0') +
  p('M-12 -84H12L0 -94z', '#1a2c31');
const ruin =
  o(24, 1, 32, 5, '#0d1f22', 'opacity=".4"') +
  p('M0 0V-60L12 -54L20 -66L34 -48L48 -52V0z', '#3f5557') +
  p('M34 -48L48 -52V0H34z', '#2c4043') +
  p('M12 0V-26Q20 -36 28 -26V0z', '#1b2c2f') +
  l('M2 -20H10M30 -18H46M4 -38H18M30 -36H46', '#2c4043', 2) +
  l('M1 -2V-58', '#6ea3a0', 2, 'opacity=".6"');
const rungholtGround = (c: Colours) =>
  cobbles(70, 83) +
  ripples(70, 31, c[5]) +
  puddle('M1120 640Q1230 624 1330 634Q1380 646 1300 656Q1190 664 1120 640z') +
  puddle('M110 742Q200 728 300 736Q330 748 260 758Q150 764 110 742z') +
  moonlight(420, 47) +
  all(
    [
      [330, 556, 0.8],
      [1180, 560, 0.85],
      [1565, 634, 1.25],
      [90, 590, 1.1],
    ],
    LAMP_POST,
  ) +
  at([1230, 598, 1], ruin) +
  at([190, 590, 1.1], ruin) +
  at([1430, 690, 1.1], PLANKED_BOAT) +
  p('M980 590L1040 580L1043 587L983 597zM440 690L500 704L497 711L437 697z', '#4b4a44') +
  all(
    [
      [400, 720, 1],
      [1140, 700, 0.9],
      [1360, 742, 1],
    ],
    SHELL,
  );
/* Broken walls in both corners */
const rungholtFront = () =>
  p(
    'M0 900V728H46V744H84V724H120V764H158V782H206V820Q260 836 320 900zM1600 900V716H1560V738H1516V720H1478V762H1438V784H1396V824Q1330 840 1260 900z',
    '#14262b',
  ) +
  l(
    'M0 760H84M0 796H120M40 728V760M84 760V796M30 796V830M0 830H180M120 796V830M1600 752H1516M1600 790H1478M1552 752V790M1516 790V826M1600 826H1420',
    '#243d43',
    3,
  ) +
  l('M2 728H46M84 724H120M1560 716H1598M1478 720H1516', '#4f7478', 2.4) +
  grass(0, 830, 200, 60, 19) +
  grass(1410, 830, 190, 60, 27);
/* The title of the game is on the left, so most of what there is to see is on the right. */
const startSky = () =>
  cloudColours('#7ba3a6', '#2f5360') +
  stars(73, 0) +
  cloud([1000, 300, 0.8], 0.35, '#1f3d49') +
  cloud([1380, 200, 1.1], 0.4, '#1f3d49') +
  cloud([820, 130, 0.9], 0.3, '#1f3d49');
const startHorizon = (c: Colours) =>
  p(
    'M830 545v-95l48-38 50 38v-26l40-30 40 30v121zM1170 545v-115l52-40 52 40v-50l46-38 50 38v46l60-44 58 44v-30l56-42 56 42v129z',
    c[2],
    'opacity=".5"',
  ) +
  town([
    [852, 54, 82],
    [912, 62, 104],
    [1196, 60, 112],
    [1262, 56, 136],
    [1324, 66, 104],
    [1396, 54, 142],
    [1456, 64, 116],
    [1526, 58, 130],
  ]) +
  p('M980 545V500H1400V545z', '#1a3a46', 'opacity=".7"') +
  `<g transform="translate(330 0)">${tower(c)}</g>` +
  at([1180, 220, 1.2], BATS) +
  at([1330, 270, 1], BATS);
const startGround = (c: Colours) =>
  cobbles(50, 89) +
  ripples(80, 37, c[5]) +
  puddle('M1120 640Q1230 624 1330 634Q1380 646 1300 656Q1190 664 1120 640z') +
  all(
    [
      [1180, 560, 0.85],
      [1565, 634, 1.25],
      [900, 548, 0.7],
    ],
    LAMP_POST,
  ) +
  at([1230, 598, 1], ruin) +
  at([1400, 690, 1.1], PLANKED_BOAT) +
  all(
    [
      [400, 720, 1],
      [1140, 700, 0.9],
    ],
    SHELL,
  );

/* Rungholt in its last night, when it still stood on dry land. The water is at the dyke (0), in the alleys (1) or at
   the church (2). */
type Level = 0 | 1 | 2;
const gusts = (count: number, seed: number) =>
  l(
    scatter(count, seed, (random) => {
      const x = Math.round(random() * 1680);
      const y = Math.round(random() * 860);
      return `M${x} ${y}l-${Math.round(9 + random() * 8)} ${Math.round(34 + random() * 26)}`;
    }),
    '#dfe8ea',
    1.8,
    'opacity=".28"',
  );
const nightSky = (level: Level) => () =>
  cloudColours('#a58d8c', '#3a3f50') +
  cloud([200, 130, 1.5], 0.75, '#2b3040') +
  cloud([640, 90, 1.3], 0.7, '#2b3040') +
  cloud([1160, 120, 1.6], 0.75, '#2b3040') +
  cloud([1500, 250, 1.2], 0.6, '#2b3040') +
  cloud([520, 265, 1], 0.92, '#2b3040') +
  (level === 2 ? p('M1290 60L1254 150H1276L1240 262L1306 136H1282L1318 60z', '#fff3cf') : '') +
  gusts(40 + level * 50, 91);
/* The nave of the great church, with tall windows and a round apse */
const NAVE =
  p('M808 545V404H936Q976 404 976 452V545z', '#6b4a48') +
  p('M896 545V404H936Q976 404 976 452V545z', '#4a363c') +
  p('M800 408L826 332H920L940 408z', '#3d2f38') +
  p('M900 408V332H920L940 408z', '#2b2029') +
  p('M932 408Q940 366 952 366Q980 380 984 420z', '#33272f') +
  l('M802 407H938M826 333H918', '#a07a70', 2.4, 'opacity=".7"') +
  [826, 858, 890]
    .map(
      (x) =>
        p(`M${x - 11} 500V446Q${x} 420 ${x + 11} 446V500z`, '#2b2029') +
        p(`M${x - 8} 497V447Q${x} 427 ${x + 8} 447V497z`, '#ffd98a') +
        l(`M${x} 434V497M${x - 8} 462H${x + 8}M${x - 8} 480H${x + 8}`, '#6b4a48', 1.8),
    )
    .join('') +
  p('M944 496V456Q952 442 960 456V496z', '#ffd98a') +
  l('M842 408V545M874 408V545', '#4a363c', 6) +
  l('M932 404V384M926 391H938', '#d8a850', 3);
/* The dyke at the edge of the town, and the sea behind it, higher than it should be */
const brink = (level: Level) =>
  p(
    level === 2
      ? 'M1340 545V438Q1380 396 1420 420T1500 404 1600 380V545z'
      : 'M1380 545V462Q1420 436 1460 452T1540 440 1600 428V545z',
    '#3f6a70',
  ) +
  l(
    level === 2
      ? 'M1340 438Q1380 396 1420 420T1500 404 1600 380'
      : 'M1380 462Q1420 436 1460 452T1540 440 1600 428',
    '#eef7f2',
    6,
  ) +
  p(
    level === 2
      ? 'M1300 545L1356 482H1420L1440 520L1478 524L1500 480H1600V545z'
      : 'M1300 545L1356 476H1600V545z',
    '#55613f',
  ) +
  l(level === 2 ? 'M1356 482H1420M1500 480H1600' : 'M1356 476H1600', '#93a06a', 4) +
  (level
    ? p('M1424 484Q1450 470 1496 482L1486 545H1434z', '#5f8f94') +
      l('M1440 486Q1436 516 1444 545M1462 482V545M1480 486Q1486 516 1478 545', '#eef7f2', 4)
    : '');
const nightHorizon = (level: Level) => (c: Colours) =>
  p(
    'M0 545V410l40-34 40 34v-26l50-40 46 40v40l60-44 50 44v-30l56-44 60 44v40l60-40 56 40v117zM980 545v-121l50-40 50 40v-36l60-46 54 46v36l60-42 60 42V545z',
    c[2],
    'opacity=".6"',
  ) +
  brink(level) +
  town(
    [
      [6, 62, 108],
      [74, 54, 132],
      [134, 66, 96],
      [206, 56, 146],
      [268, 64, 112],
      [338, 54, 128],
      [398, 68, 92],
      [472, 52, 118],
      [536, 60, 100],
      [604, 64, 124],
    ],
    true,
  ) +
  town(
    [
      [1004, 58, 104],
      [1068, 66, 134],
      [1140, 54, 98],
      [1200, 64, 128],
      [1270, 58, 96],
    ],
    true,
  ) +
  NAVE +
  tower(c);
const TAVERN_SIGN =
  l('M0 0V-92M0 -84H34', '#2b2029', 5) +
  p('M10 -78H38V-52H10z', '#7a5650') +
  p('M17 -72H29L28 -58H18z', '#ffd98a') +
  l('M29 -70Q35 -68 29 -61M14 -84V-78M34 -84V-78', '#2b2029', 2);
const STALL =
  o(0, 1, 48, 6, '#1a1a20', 'opacity=".4"') +
  l('M-40 0V-62M40 0V-62', '#3a2a24', 5) +
  p('M-44 -26H44V-16H-44z', '#7d5738') +
  p('M-40 -16H40V-2H-40z', '#4f3628') +
  [0, 1, 2, 3, 4, 5]
    .map((i) =>
      p(`M${-50 + i * 17} -74h13l4 20q-8 9 -17 0z`, ['#a8452f', '#dccfa8'][i % 2] ?? '#a8452f'),
    )
    .join('') +
  o(-24, -31, 9, 6, '#c98a4a') +
  o(-8, -31, 9, 6, '#b8773a') +
  p('M8 -26V-38H20V-26z', '#5f7f86') +
  o(30, -31, 5, 5, '#a8452f');
const CASK =
  o(0, 1, 18, 4, '#1a1a20', 'opacity=".4"') +
  p('M-13 0Q-18 -16 -13 -32H13Q18 -16 13 0z', '#7d5738') +
  p('M5 0Q10 -16 5 -32H13Q18 -16 13 0z', '#4f3628') +
  l('M-15 -9H15M-15 -23H15', '#2b2029', 3);
/* Water over the cobbles, with lights in it and what floats on it */
const flooded = (level: Level) => {
  if (!level) return puddle('M110 742Q200 728 300 736Q330 748 260 758Q150 764 110 742z');
  const low = level === 2 ? 720 : 618;
  return (
    p(
      `M0 ${low + 10}Q190 ${low - 4} 380 ${low - 4}T760 ${low + 6} 1180 ${low} 1600 ${low - 14}V518Q1220 542 820 522T0 530z`,
      '#3f6a70',
      'opacity=".82"',
    ) +
    l(
      `M0 ${low + 10}Q190 ${low - 4} 380 ${low - 4}T760 ${low + 6} 1180 ${low} 1600 ${low - 14}`,
      '#eef7f2',
      3.4,
      'opacity=".7"',
    ) +
    l(
      scatter(level === 2 ? 70 : 34, 57, (random) => {
        const y = Math.round(534 + random() * (low - 552));
        const size = 8 + (y - 530) * 0.12;
        const x = Math.round(random() * 1540);
        return `M${x} ${y}q${Math.round(size)} ${Math.round(-size * 0.5)} ${Math.round(size * 2)} 0t${Math.round(size * 2)} 0`;
      }),
      '#cfe2e0',
      2,
      'opacity=".45"',
    ) +
    l(
      scatter(30, 63, (random) => {
        const x = Math.round(20 + random() * 1300);
        const y = Math.round(534 + random() * 40);
        return `M${x} ${y}h${Math.round(8 + random() * 16)}`;
      }),
      '#ffd98a',
      2.6,
      'opacity=".6"',
    )
  );
};
const nightGround = (level: Level) => () =>
  cobbles(level ? 40 : 90, 83) +
  flooded(level) +
  at([1060, level ? 566 : 556, 1.05], TAVERN_SIGN) +
  all(
    [
      [330, 556, 0.8],
      [1180, 560, 0.85],
      [90, 590, 1.1],
    ],
    LAMP_POST,
  ) +
  (level < 2
    ? at([210, 604, 1.05], STALL) + at([1330, 606, 1.1], STALL) + at([1420, 612, 1], CASK)
    : at([250, 634, 1.1], `<g transform="rotate(64)">${CASK}</g>`) +
      at([1350, 640, 1.2], PLANKED_BOAT) +
      at([1180, 606, 0.9], `<g transform="rotate(-70)">${CASK}</g>`)) +
  (level === 1 ? at([470, 592, 0.9], `<g transform="rotate(72)">${CASK}</g>`) : '');
/* Barrels and bollards of the quay, dark and close by */
const nightFront = (level: Level) => () =>
  p(
    'M0 900V806Q70 794 130 812T250 838 330 900zM1600 900V798Q1520 786 1470 806T1340 842 1262 900z',
    '#1f1a22',
  ) +
  at([54, 812, 2.5], CASK) +
  at([122, 828, 2], CASK) +
  at([1548, 806, 2.5], CASK) +
  p('M1462 820V754Q1462 744 1476 744T1490 754V820z', '#2b2029') +
  p('M1452 760H1500V770H1452z', '#3d2f38') +
  l('M1476 772Q1420 800 1384 838', '#8d7557', 5) +
  gusts(24 + level * 26, 97) +
  (level === 2
    ? p(
        'M0 900V850q40 -26 80 0t80 0 80 0Q300 838 360 900zM1600 900V846q-40 -26 -80 0t-80 0 -80 0Q1300 840 1240 900z',
        '#2f555c',
      ) +
      l(
        'M0 850q40 -26 80 0t80 0 80 0Q300 838 360 900M1600 846q-40 -26 -80 0t-80 0 -80 0Q1300 840 1240 900',
        '#cfe2e0',
        4,
        'opacity=".7"',
      )
    : '');
const lastNight = (level: Level): Landscape => ({
  colours: ['#262d3f', '#b58a78', '#5f5f6c', '#433f4e', '#5a524c', '#3a3536'],
  horizon: nightHorizon(level),
  sky: nightSky(level),
  ground: nightGround(level),
  front: nightFront(level),
});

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
    horizon: forestHorizon,
    sky: forestSky,
    ground: forestGround,
    front: forestFront,
  },
  {
    colours: NIGHT_COLOURS,
    horizon: rungholtHorizon,
    sky: rungholtSky,
    ground: rungholtGround,
    front: rungholtFront,
  },
  /* The start screen: Rungholt again, but with the title on the left, so the tower is on the right */
  {
    colours: NIGHT_COLOURS,
    horizon: startHorizon,
    sky: startSky,
    ground: startGround,
    front: rungholtFront,
  },
  lastNight(0),
  lastNight(1),
  lastNight(2),
];
/* Where the sun or the moon stands, on a picture of 1600 x 900 */
const LIGHTS: readonly (readonly [x: number, y: number, r: number])[] = [
  [1010, 210, 54],
  [1010, 210, 54],
  [1010, 440, 90],
  [1010, 210, 54],
  [420, 210, 54],
  [620, 190, 54],
  [420, 210, 54],
  [420, 210, 54],
  [420, 210, 54],
];
export const START_SCENE = 6;
/* The first of the last night, which has one for each level of the water */
export const NIGHT_SCENE = 7;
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
    o(x, y, r, r, light, `opacity="${strength * 0.9}"`) +
    // From the fourth chapter on, this is the moon
    (chapter > 3 ? craters(x, y) : '');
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
    p('M0 545V462Q180 436 420 452T880 440 1300 456 1600 444V545z', c[2], 'opacity=".45"') +
    p('M0 545V476Q300 456 640 474T1200 462 1600 480V545z', c[2]) +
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
