/* The map of a chapter as a sea chart: water with its depths, sandbanks under the places, and small drawings
   where there is no place. All drawings of marks are 100 x 80. */
import { l, o, p } from './art.ts';

const INK = '#4a3b2e';
const ink = (d: string, width = 3) => l(d, INK, width);

const MARKS = {
  waves: ink('M16 34q9 -10 18 0t18 0 18 0M32 50q9 -10 18 0t18 0 18 0'),
  ship:
    p('M52 12Q78 26 78 48H52z', '#f3ead2') +
    p('M46 18V48H26z', '#c9614a') +
    p('M16 53H86Q82 68 70 70H32Q20 66 16 53z', '#a8774a') +
    ink('M49 8V53M16 53H86Q82 68 70 70H32Q20 66 16 53zM52 12Q78 26 78 48H52M46 18V48H26z', 2.4),
  fish:
    p('M14 42Q36 20 64 38L82 26Q78 42 84 56L64 46Q36 64 14 42z', '#8fa9a6') +
    ink('M14 42Q36 20 64 38L82 26Q78 42 84 56L64 46Q36 64 14 42zM34 32Q40 42 34 51', 2.4) +
    o(25, 40, 2.4, 2.4, INK),
  serpent:
    l('M8 62Q18 26 34 60M42 62Q54 20 68 60', '#6f9a8b', 9) +
    l('M76 62Q72 30 84 24', '#6f9a8b', 9) +
    p('M78 26Q78 12 92 14L98 22 88 30z', '#6f9a8b') +
    o(89, 20, 2, 2, INK) +
    ink('M2 64q8 -7 16 0t16 0 16 0 16 0 16 0 12 0', 2.4),
  seal:
    p('M12 64Q40 46 70 56L88 64Q50 74 12 64z', '#e0c48e') +
    p('M26 58Q26 34 42 34Q52 30 56 42Q72 46 78 40L80 50Q70 62 50 60z', '#7c8b8c') +
    ink('M26 58Q26 34 42 34Q52 30 56 42Q72 46 78 40L80 50Q70 62 50 60z', 2.4) +
    o(38, 42, 2, 2, INK),
  lighthouse:
    p('M30 70Q50 58 72 70z', '#b9a070') +
    p('M43 64L46 26H56L59 64z', '#f3ead2') +
    p('M44.500 50H57.500L58 58H44zM45.500 34H56.500L57 42H45z', '#c9614a') +
    p('M44 26V16H58V26z', '#ffd98a') +
    ink(
      'M43 64L46 26H56L59 64M44 26V16H58V26zM42 16L51 8 60 16M66 18L82 13M66 23L82 27M36 18L20 13M36 23L20 27',
      2.4,
    ),
  stakes: ink('M18 66V34M34 64V30M50 66V33M66 64V29M82 66V35M14 42Q50 48 86 41', 4),
  terp:
    p('M8 66Q50 30 92 66z', '#8fa05e') +
    p('M36 46H64V30H36z', '#b9614a') +
    p('M30 32L40 16H60L70 32z', '#6b5440') +
    ink('M8 66Q50 30 92 66M36 46V32M64 46V32M30 32L40 16H60L70 32zM46 46V37H54V46', 2.4),
  mill:
    p('M26 70Q50 58 74 70z', '#8fa05e') +
    p('M40 66L44 34H56L60 66z', '#f3ead2') +
    p('M42 36Q50 22 58 36z', '#6b5440') +
    ink(
      'M40 66L44 34H56L60 66M42 36Q50 22 58 36zM50 34L28 14M50 34L74 16M50 34L30 54M50 34L72 54',
      2.4,
    ),
  sheep:
    ink('M36 58V68M60 58V68', 3) +
    p(
      'M26 48Q20 36 32 34Q38 24 48 30Q60 24 66 34Q78 38 70 50Q66 62 52 58Q34 64 26 48z',
      '#f6f0de',
    ) +
    ink('M26 48Q20 36 32 34Q38 24 48 30Q60 24 66 34Q78 38 70 50Q66 62 52 58Q34 64 26 48z', 2.4) +
    p('M14 44Q16 34 26 38L28 50Q18 54 14 44z', INK),
  wreck:
    p('M8 44Q20 68 50 68Q78 68 92 34Q70 48 48 48 24 48 8 44z', '#8b6a4a') +
    ink(
      'M8 44Q20 68 50 68Q78 68 92 34Q70 48 48 48 24 48 8 44zM44 48L36 10M26 20L52 14M62 47L66 24M28 50L32 64M46 50V67M66 48L62 65',
      2.6,
    ),
  anchor:
    `<circle cx="50" cy="16" r="6" fill="none" stroke="${INK}" stroke-width="3.500"/>` +
    ink('M50 22V66M36 32H64M24 48Q28 66 50 67Q72 66 76 48M18 54L24 46 32 53M68 53L76 46 82 54', 4),
  barrel:
    p('M28 26Q50 18 72 26Q78 44 72 62Q50 70 28 62Q22 44 28 26z', '#a8774a') +
    ink(
      'M28 26Q50 18 72 26Q78 44 72 62Q50 70 28 62Q22 44 28 26zM26 36Q50 42 74 36M26 52Q50 58 74 52',
      2.6,
    ),
  tree: l(
    'M50 70Q46 46 52 12M50 44L28 24M51 36L72 18M38 33L26 36M63 25L76 30M50 56L66 46',
    '#5b5a3f',
    5,
  ),
  stump:
    p('M30 66Q38 52 36 36H64Q62 52 72 66z', '#7d6b4c') +
    o(50, 36, 14, 5, '#c8b48a') +
    ink('M30 66Q38 52 36 36M64 36Q62 52 72 66M44 46V58M56 44V56', 2.4) +
    `<ellipse cx="50" cy="36" rx="14" ry="5" fill="none" stroke="${INK}" stroke-width="2.400"/>`,
  church:
    p('M40 66V34H60V66zM60 46H84V66H60z', '#8a9a9a') +
    p('M37 35L50 4 63 35z', '#47626a') +
    p('M58 47L64 36H80L87 47z', '#47626a') +
    p('M46 52Q50 42 54 52V58H46z', '#e0b25a') +
    ink('M40 66V34H60V66M60 46H84V66M37 35L50 4 63 35zM12 68q8 -7 16 0t16 0 16 0 16 0 14 0', 2.4),
  roofs:
    p('M12 58L26 36 40 58zM38 56L54 28 70 56zM66 58L78 40 90 58z', '#47626a') +
    ink(
      'M12 58L26 36 40 58M38 56L54 28 70 56M66 58L78 40 90 58M6 62q8 -7 16 0t16 0 16 0 16 0 16 0',
      2.4,
    ),
};
type Mark = keyof typeof MARKS;

interface Chart {
  sea: string;
  deep: string;
  bank: string;
  marks: readonly Mark[];
}
const CHARTS: readonly [Chart, ...Chart[]] = [
  {
    sea: '#a9c8bd',
    deep: '#8fb5ac',
    bank: '#e6d2a4',
    marks: ['waves', 'seal', 'ship', 'lighthouse', 'waves', 'stakes', 'fish'],
  },
  {
    sea: '#aecbb9',
    deep: '#93b8a5',
    bank: '#c5cc94',
    marks: ['terp', 'waves', 'mill', 'sheep', 'fish', 'waves', 'ship'],
  },
  {
    sea: '#c3b9a2',
    deep: '#a9a58f',
    bank: '#e2c193',
    marks: ['wreck', 'waves', 'anchor', 'barrel', 'serpent', 'waves', 'wreck'],
  },
  {
    sea: '#a3b89f',
    deep: '#88a189',
    bank: '#bfb98a',
    marks: ['tree', 'stump', 'waves', 'tree', 'serpent', 'tree', 'fish'],
  },
  {
    sea: '#8fb0b0',
    deep: '#769b9f',
    bank: '#c3c6b0',
    marks: ['roofs', 'church', 'waves', 'serpent', 'roofs', 'ship', 'anchor'],
  },
  /* Rungholt in its last night, still on dry land */
  {
    sea: '#8b9fa8',
    deep: '#71868f',
    bank: '#b4bd8c',
    marks: ['terp', 'sheep', 'church', 'waves', 'ship', 'terp', 'barrel'],
  },
];
export const NIGHT_CHART = CHARTS.length;
const chartOf = (chapter: number) => CHARTS[chapter - 1] ?? CHARTS[0];
const mark = (id: Mark, x: number, y: number) =>
  `<svg class="mark" viewBox="0 0 100 80" style="left:${x}%;top:${y}%" aria-hidden="true">${MARKS[id]}</svg>`;

/* Water with its depths, and a compass rose in the corner where no place can be */
export function chartBackground(chapter: number) {
  const { sea, deep } = chartOf(chapter);
  const depth = (d: string) => p(d, deep, 'opacity=".55"') + l(d, '#fff', 2, 'opacity=".25"');
  const rose =
    `<svg class="rose" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="36" fill="none" stroke="${INK}" stroke-width="1.500"/><circle r="31" fill="none" stroke="${INK}" stroke-width=".8"/>` +
    [45, 135, 225, 315]
      .map(
        (turn) =>
          `<path d="M0 -28L5 -5H-5z" fill="#b9a070" stroke="${INK}" transform="rotate(${turn})"/>`,
      )
      .join('') +
    [0, 90, 180, 270]
      .map(
        (turn) =>
          `<g transform="rotate(${turn})">${p('M0 -46L8 -8 0 0z', INK)}${p('M0 -46L-8 -8 0 0z', turn ? '#f3ead2' : '#c9402a')}</g>`,
      )
      .join('') +
    '</svg>';
  return (
    `<svg class="sea" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H1000V640H0z" fill="${sea}"/>` +
    depth('M0 0H380Q350 70 230 78T60 150 0 190z') +
    depth('M1000 640H560Q600 560 720 560T880 470 1000 430z') +
    depth('M420 250Q520 190 620 240T700 360 560 420 420 380 420 250z') +
    depth('M80 470Q160 420 250 470T280 590 140 600 80 470z') +
    depth('M740 60Q840 30 900 90T860 200 750 170 740 60z') +
    '</svg>' +
    rose
  );
}
export const bank = (chapter: number, x: number, y: number, seed: number) =>
  `<i class="bank" style="left:${x}%;top:${y}%;--sand:${chartOf(chapter).bank};--turn:${((seed * 47) % 50) - 25}deg"></i>`;
/* Not everywhere, otherwise the chart gets crowded */
export function chartMark(chapter: number, x: number, y: number, seed: number) {
  const { marks } = chartOf(chapter);
  const id = marks[seed % marks.length];
  return id && seed % 3 ? mark(id, x, y) : '';
}
/* A hidden hallig: green land with a house on its terp, where the chart showed only water */
export const hallig = (x: number, y: number, isNew: boolean) =>
  `<svg class="hallig ${isNew ? 'new' : ''}" viewBox="0 0 150 110" style="left:${x}%;top:${y}%" aria-hidden="true">` +
  p(
    'M6 62Q0 30 40 18T112 14Q148 28 145 60T104 100Q50 110 24 92 8 80 6 62z',
    '#fff',
    'opacity=".35"',
  ) +
  p('M14 62Q10 36 44 25T108 22Q138 34 136 60T100 92Q54 100 32 85 16 76 14 62z', '#e6d2a4') +
  p('M21 60Q20 40 48 31T106 28Q130 38 128 59T98 84Q56 92 36 78 23 71 21 60z', '#8fa05e') +
  ink('M21 60Q20 40 48 31T106 28Q130 38 128 59T98 84Q56 92 36 78 23 71 21 60z', 2) +
  ink(
    'M34 66l-2 -6M37 66v-7M40 66l2 -6M108 70l-2 -6M111 70v-7M114 70l2 -6M44 42l-2 -6M47 42v-7M50 42l2 -6',
    1.8,
  ) +
  '</svg>';
