/* Pictures for what is true behind the game, as SVG of 320 x 176: originals, drawn again in the style of the
   game. Their titles are in src/lang/, where they come from is in planning/phase-004 and phase-005. */
import type { OriginalId } from './content.ts';
import { darker, dots, l, lighter, o, p, scatter } from './draw.ts';
import { bell, EARTH_DARK, FOAM, GLOW, house, SEA, SEA_DARK, WOOD, WOOD_DARK } from './things.ts';

const INK = '#4a3526';
const at = (x: number, y: number, size: number, drawing: string, turn = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${drawing}</g>`;

/* ---------- Joan Blaeu's map, with Rungholt in the water between Pellworm and Strand ---------- */

const ISLANDS: readonly (readonly [outline: string, fill: string])[] = [
  /* Strand */
  [
    'M182 78Q205 58 245 56Q268 42 284 60L316 64 350 72Q362 92 400 98L432 124 480 140Q500 152 512 184L498 190Q522 204 546 236 560 264 545 290L522 300Q512 330 470 360L450 344 420 334 386 336 362 324 376 300 384 284Q360 258 354 236L372 216 350 196 318 184Q298 190 286 206L262 200 240 232Q212 204 178 196V176L146 172 134 150 140 126 164 116 162 94z',
    '#dd9c8c',
  ],
  /* Pellworm, Hooge, Nordmarsch, Südfall */
  [
    'M128 204Q156 190 182 194 214 202 240 232L240 254 226 290 186 320 156 314 134 280 120 250z',
    '#e6b3a2',
  ],
  ['M4 126L40 114 74 130 90 158 80 190 60 202 36 180 8 164z', '#8fb59a'],
  ['M44 72L60 46 100 42 136 42 148 48 138 58 96 66z', '#e6b3a2'],
  ['M228 322L254 308 276 318 302 334 306 350 290 362 264 346 242 336z', '#8fb59a'],
  ['M82 344L98 336 114 346 108 362 90 366z', '#e0b04c'],
  ['M0 232L16 230 26 246 14 262 0 260z', '#e0b04c'],
  /* The mainland */
  ['M498 30Q530 50 548 70 574 84 588 104V30z', '#e0b04c'],
  ['M588 112L544 120 534 138 552 160 588 166z', '#e0b04c'],
  ['M588 336L566 344 560 372 588 380z', '#e0b04c'],
];
const CHANNELS =
  'M-4 88Q60 84 106 92 128 104 122 130 112 180 84 214 40 262 24 318L6 384M106 92Q150 58 212 46 300 30 400 46 470 62 500 96 540 120 520 190 548 220 588 224M588 272Q560 292 552 330L544 384M184 384Q186 350 214 318 250 290 266 252 280 224 312 192';
const CREEKS =
  'M312 192Q316 150 308 130 292 100 276 62M310 120Q352 112 384 118 420 116 432 124M318 182Q400 196 440 198 500 214 520 250M206 312Q216 290 212 262M450 344Q440 320 410 318M134 180Q170 172 236 186';
const church = (x: number, y: number) =>
  o(x, y, 4.6, 4.6, '#f5ead0', `stroke="${INK}" stroke-width="2"`) +
  o(x, y, 1.4, 1.4, INK) +
  l(`M${x} ${y - 5}V${y - 16}M${x - 4} ${y - 12}H${x + 4}`, INK, 2);
/* Names as the map has them, the same in every language */
const name = (x: number, y: number, size: number, text: string, more = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-style="italic" font-weight="700" fill="${INK}" ${more}>${text}</text>`;
const MAP =
  p('M0 0H320V176H0z', '#e8d9b4') +
  `<g transform="translate(0 -21) scale(.544)">${
    /* The mudflats are hatched, as in the engraving */
    scatter(420, 7, (random) => {
      const [x, y, length] = [random() * 590, 40 + random() * 330, 10 + random() * 26];
      return l(`M${x.toFixed(0)} ${y.toFixed(0)}h${length.toFixed(0)}`, '#b39a6d', 1.3);
    }) +
    l(CHANNELS, '#6d8f8a', 15) +
    l(CHANNELS, '#a9c4b4', 10) +
    ISLANDS.map(
      ([d, fill]) =>
        p(d, '#8a7650', 'transform="translate(3 5)" opacity=".55"') +
        p(d, lighter(fill, 0.34)) +
        /* Coloured along the edge, as it was done by hand */
        l(d, fill, 13, 'opacity=".75"') +
        l(d, darker(fill, 0.4), 3.5),
    ).join('') +
    l(CREEKS, '#6d8f8a', 5) +
    [
      [270, 84],
      [188, 102],
      [342, 104],
      [222, 142],
      [336, 142],
      [466, 186],
      [358, 192],
      [402, 222],
      [494, 246],
      [448, 268],
      [506, 298],
      [382, 318],
      [474, 328],
      [156, 246],
      [60, 156],
      [122, 56],
      [264, 336],
    ]
      .map(([x = 0, y = 0]) => church(x, y))
      .join('') +
    name(176, 172, 23, 'NORTSTRANDT', 'textLength="242" font-style="normal"') +
    name(130, 280, 21, 'Pilworm') +
    name(30, 184, 17, 'Hoge') +
    name(312, 346, 19, 'Sudfall') +
    /* What everybody looks for */
    o(314, 260, 62, 22, GLOW, 'opacity=".55"') +
    name(272, 267, 24, 'Rungholt')
  }</g>` +
  p('M0 0H320V176H0zM5 5V171H315V5z', INK, 'fill-rule="evenodd" opacity=".85"') +
  l('M9 9H311V167H9z', INK, 1);

/* ---------- The Klabautermann from "Zur See", on the bowsprit above the windlass ---------- */

const rope = (d: string, width = 1.6) => l(d, '#0c1a20', width + 1) + l(d, '#8d7a5c', width * 0.6);
const KLABAUTERMANN =
  p('M0 0H320V176H0z', '#22444e') +
  p('M0 60Q70 30 160 44T320 30V176H0z', '#2f5b64') +
  p('M0 96Q90 72 180 84T320 70V176H0z', '#3d6f74') +
  o(190, 44, 66, 62, GLOW, 'opacity=".1"') +
  o(190, 44, 44, 42, GLOW, 'opacity=".14"') +
  /* Ropes up to the mast and the bowsprit */
  rope('M104 62L186 -4M108 74L190 20M116 84L196 34M66 -2L152 78', 1.3) +
  rope('M214 -4L320 48M236 -4L320 22M244 20L282 108M258 -4L300 104', 1.3) +
  /* The furled sail on the bowsprit */
  p('M196 86L214 84 262 -6H232z', '#4f3420') +
  p('M196 86L204 85 246 -6H232z', '#7b5533') +
  p('M176 50Q170 22 188 8 190 -6 206 -8H252Q246 14 226 24 222 44 200 46z', '#b9ad92') +
  p('M176 50Q170 22 188 8 190 -6 206 -8H226Q204 8 200 24 192 36 190 50z', '#ddd2b8') +
  l('M184 16Q204 24 226 22M178 34Q196 42 214 36M206 -2Q218 6 244 4', '#8d7a5c', 2) +
  rope('M178 8L222 92M166 -4L206 50', 3) +
  /* Mast and deckhouse */
  p('M14 -2H52V62H14z', '#3b2a1e') +
  p('M14 -2H26V62H14z', '#5d4129') +
  l('M8 16H56M8 20H56', '#8d7a5c', 2.4) +
  rope('M58 -2V62M64 -2L62 62M4 -2V62') +
  p('M0 56H70Q98 58 100 48 104 62 92 70H0z', '#57402b') +
  p('M0 56H70Q98 58 100 48 100 56 88 62H0z', '#7b5a3a') +
  p('M0 70H104V176H0z', '#3b2a1e') +
  p('M0 70H56V176H0z', '#4f3a28') +
  p('M6 82H46V176H6zM66 84H94V176H66z', '#33241a') +
  l('M0 70H104', '#8a6642', 3) +
  l('M56 72V176M104 72V176', '#6b4d32', 3) +
  /* The planks at the bow */
  p('M100 128Q190 92 320 104V176H100z', '#4a3323') +
  p('M214 104Q270 92 320 104V118Q260 108 206 118z', '#8a6642') +
  l('M104 138Q200 112 320 122M104 150Q200 126 320 136', '#2f2118', 2) +
  p('M100 156Q200 146 320 152V176H100z', '#a98a62') +
  l('M132 154L120 176M176 151L172 176M226 150L232 176M276 151L292 176', '#7d6142', 1.4) +
  /* The long beam that he sits behind */
  p('M104 86L158 92 276 140 274 146 156 99 104 93z', '#6b4d32') +
  l('M104 86.500L158 92.500 276 140.500', '#b18a5c', 1.4) +
  /* Ship's bell */
  l('M113 92V98', '#1c2c30', 2.4) +
  at(113, 112, 0.2, bell(0, 0, 1)) +
  /* Windlass and its bitts */
  p('M124 102H142V160H124z', '#57402b') +
  p('M124 102H131V160H124z', '#7b5a3a') +
  p('M102 138H246V164H102z', '#3b2a1e') +
  p('M102 138H246V147H102z', '#8a6642') +
  l('M102 151H246M102 157H246', '#57402b', 1.6) +
  p('M134 133H150V168H134z', '#2c3d42') +
  p('M134 133H139V168H134z', '#5f757a') +
  l('M134 139H150M134 145H150M134 151H150M134 157H150M134 163H150', '#1a282c', 1.4) +
  p('M272 108L284 104 298 108V168H272z', '#57402b') +
  p('M272 108L284 104V168H272z', '#8a6642') +
  /* Chain around the windlass */
  [0, 1, 2, 3]
    .map((i) =>
      [0, 1, 2, 3, 4]
        .map((k) =>
          o(
            236 + i * 7 + (k % 2) * 2,
            137 + k * 8,
            3.6,
            4.8,
            'none',
            `stroke="${i % 2 ? '#93a5a4' : '#5f757a'}" stroke-width="2.2"`,
          ),
        )
        .join(''),
    )
    .join('') +
  /* Himself: helmet, white beard, hands on his knees, glowing eyes */
  `<g class="who">${
    p('M164 92Q158 76 168 66 176 54 192 54T216 66Q226 78 218 94z', '#7a3a2a') +
    p('M164 92Q158 76 168 66 176 54 190 54 178 70 180 92z', '#a8543a') +
    p('M170 88Q166 104 176 112L188 110 190 92zM214 88Q220 102 210 112L198 110 194 92z', '#35505a') +
    p('M174 110Q164 112 164 118H188V109zM212 110Q222 112 222 118H198V109z', '#241811') +
    p('M178 45Q192 38 206 45 208 58 192 62 176 58 178 45z', '#d9a982') +
    p('M177 50Q174 72 184 82 192 92 200 82 210 72 207 50 200 58 192 57T177 50z', '#efe9d8') +
    l('M184 62Q184 74 188 82M192 61V86M200 62Q200 74 196 82', '#bdb49c', 1.4) +
    l('M187 58.500Q192 62 197 58.500', '#6b2d20', 1.8) +
    o(192, 53, 2.8, 3.4, '#c98e68') +
    o(185.5, 48.5, 3, 2.6, GLOW) +
    o(198.5, 48.5, 3, 2.6, GLOW) +
    o(185.8, 48.6, 1, 1.4, '#10201f') +
    o(198.2, 48.6, 1, 1.4, '#10201f') +
    l('M181 45L188 46.500M203 45L196 46.500', '#efe9d8', 2) +
    p('M172 46Q174 28 192 25 210 28 212 46 192 36 172 46z', '#5f757a') +
    p('M172 46Q174 28 192 25 182 32 181 41.500z', '#a9bab8') +
    p('M168 47Q192 34 216 47L212 50Q192 40 172 50z', '#3a4c56') +
    p(
      'M166 74Q156 84 168 94L182 96 184 88 174 84 176 76zM218 74Q228 84 216 94L202 96 200 88 210 84 208 76z',
      '#a8543a',
    ) +
    o(183, 92, 5, 3.6, '#d9a982') +
    o(201, 92, 5, 3.6, '#d9a982') +
    l('M180 92v3.500M183 92v4M186 92v3.500M198 92v3.500M201 92v4M204 92v3.500', '#a87550', 1)
  }</g>` +
  /* Two rats come to look, in the original there is a whole crowd of them */
  [
    [148, 170, 1],
    [262, 172, -1],
    [204, 173, 1],
  ]
    .map(
      ([x = 0, y = 0, side = 1]) =>
        `<g transform="translate(${x} ${y}) scale(${side * 0.9} .9)">${
          l('M-9 0Q-18 2 -22 -4', '#1f1712', 1.8) +
          p('M-11 2Q-10 -8 0 -8 8 -8 14 0L12 2z', '#2b211b') +
          p('M-9 -2Q-6 -8 0 -8 6 -8 10 -4 0 -6 -9 -2z', '#57473b') +
          o(5, -7.5, 2.4, 2.6, '#57473b') +
          o(9.5, -3, 0.9, 0.9, GLOW)
        }</g>`,
    )
    .join('');

/* ---------- The flood of 1634, after the engraving "Die erschreckliche Wasser-Fluth" ---------- */

const waves = (y: number, width: number, height: number, fill: string, crest: string) => {
  let line = `M-4 ${y}`;
  for (let x = -4; x < 324; x += width)
    line += `q${width * 0.35} ${-height} ${width * 0.72} ${-height * 0.9}q${-width * 0.1} ${height * 0.7} ${width * 0.28} ${height * 0.9}`;
  return p(`${line}V180H-4z`, fill) + l(line, crest, 1.1, 'opacity=".8"');
};
/* A roof that still looks out of the water */
const roof = (x: number, y: number, size: number, tone = '#a8543a') =>
  at(
    x,
    y,
    size,
    p('M-16 0L-8 -14H14L20 0z', tone) +
      p('M-16 0L-8 -14 0 0z', lighter(tone, 0.45)) +
      l('M-8 -14L0 0M-8 -14H14', darker(tone, 0.4), 1.2) +
      l('M3 -4H17M0 -9H16', darker(tone, 0.2), 1) +
      l('M-19 0.500H23', FOAM, 1.8),
  );
const bare = (x: number, y: number, size: number) =>
  at(
    x,
    y,
    size,
    l(
      'M0 0V-18M0 -8L-9 -20M0 -11L9 -22M0 -18L-4 -28M0 -18L5 -29M-5 -15L-12 -16M5 -17L12 -18M-7 -18L-8 -26M7 -20L9 -28',
      '#2f2118',
      2,
    ) + l('M-7 0.500H7', FOAM, 1.6),
  );
const tower = (x: number, y: number, size: number) =>
  at(
    x,
    y,
    size,
    p('M-7 0V-34H7V0z', '#8a5440') +
      p('M1 0V-34H7V0z', '#6a3d30') +
      p('M-9 -33H9L7 -37Q11 -45 0 -52 -11 -45 -7 -37z', '#3b5a60') +
      p('M0 -52Q11 -45 7 -37L9 -33H2z', '#27434a') +
      l('M0 -52V-62M-3 -58H3', '#1f2f33', 1.6) +
      p('M-4 -30h3v6h-3zM2 -30h3v6h-3zM-3 -18h3v6h-3z', GLOW) +
      p('M7 0V-14L14 -24H38L46 0z', '#a8543a') +
      p('M7 0V-14L14 -24 22 0z', '#c98e68') +
      l('M14 -24H38M14 -24L22 0', '#5d2c20', 1.2) +
      l('M-11 0.500H50', FOAM, 2),
  );
const ship = (x: number, y: number, size: number, turn: number) =>
  at(
    x,
    y,
    size,
    p('M-16 -6H14L20 -10 14 4H-10z', '#4f3420') +
      l('M-16 -6H14L20 -10', '#a8774a', 1.6) +
      l('M-4 -6V-32M8 -6V-26', '#2f2118', 1.8) +
      p('M-3 -31Q8 -24 -3 -11zM9 -25Q17 -19 9 -10z', '#e6dcc0') +
      p('M-4 -32L-12 -30 -4 -28z', '#e2492f'),
    turn,
  );
const person = (x: number, y: number, coat: string, hat = true) =>
  p(`M${x - 4.5} ${y + 11}Q${x - 5} ${y + 1} ${x} ${y}T${x + 4.5} ${y + 11}z`, coat) +
  o(x, y - 2.5, 2.7, 3, '#e2b48e') +
  (hat
    ? p(
        `M${x - 5} ${y - 4}H${x + 5}L${x + 2.6} ${y - 4.8} ${x + 2} ${y - 8.5}H${x - 2}L${x - 2.6} ${y - 4.8}z`,
        '#1f1712',
      )
    : p(
        `M${x - 3} ${y - 1.5}Q${x - 3.6} ${y - 7} ${x} ${y - 6.6}T${x + 3} ${y - 1.5}L${x + 1.8} ${y - 4}H${x - 1.8}z`,
        '#6a3d2a',
      ));
/* Somebody in the water, with an arm up */
const swimmer = (x: number, y: number) =>
  l(`M${x + 3} ${y}L${x + 6} ${y - 7}`, '#e2b48e', 1.8) +
  o(x, y - 2.6, 2.4, 2.7, '#e2b48e') +
  p(
    `M${x - 2.6} ${y - 3}Q${x - 2} ${y - 6.6} ${x + 0.6} ${y - 5.6}L${x + 2.5} ${y - 3.4}z`,
    '#4a2f20',
  ) +
  l(`M${x - 6} ${y}H${x + 7}`, FOAM, 1.4);
const cloud = (x: number, y: number, size: number, fill: string) =>
  at(
    x,
    y,
    size,
    p('M-30 0Q-38 -12 -24 -15 -22 -29 -6 -26 4 -38 17 -27 33 -28 31 -14 42 -8 32 0z', fill) +
      p('M-30 0Q-38 -12 -24 -15 -22 -29 -6 -26 -14 -14 -10 0z', lighter(fill, 0.22)),
  );
const FLOOD =
  p('M0 0H320V176H0z', '#64787a') +
  p('M0 22Q90 10 170 20T320 14V70H0z', '#8b9a92') +
  p('M0 40Q90 32 170 38T320 34V70H0z', '#b9b89f') +
  p('M196 12L150 52H186L204 14zM208 14L204 52H236L216 14z', '#f3e3b4', 'opacity=".3"') +
  cloud(52, 26, 0.9, '#4c5f66') +
  cloud(176, 22, 0.98, '#55686d') +
  cloud(270, 22, 0.8, '#6c7d7e') +
  waves(54, 22, 5, '#4f8083', FOAM) +
  ship(26, 56, 0.72, -4) +
  ship(138, 58, 0.74, 24) +
  ship(208, 58, 0.72, -32) +
  ship(296, 60, 0.6, 40) +
  waves(63, 26, 6, '#3f7377', FOAM) +
  /* What is left of the dyke, with the sea pouring over it */
  p('M0 76Q40 68 86 70L150 71 156 78 90 80 0 84zM236 76L320 70V80L240 82z', '#6f8048') +
  l('M0 76Q40 68 86 70L150 71M236 76L320 70', '#a5b06c', 1.4) +
  p('M150 71Q190 66 236 76L246 90Q190 84 140 88z', '#8fbcb8') +
  l('M160 73l-6 12M174 72l-4 13M190 72v13M206 73l3 13M222 75l7 12', FOAM, 1.3) +
  /* The windmill on the dyke */
  p('M105 71L107 58H113L115 71z', '#4f3420') +
  l('M101 50L119 64M119 50L101 64', '#2f2118', 1.6) +
  waves(88, 30, 3.5, SEA, '#a9d0cb') +
  roof(70, 88, 0.52, '#8a5440') +
  roof(136, 92, 0.5) +
  roof(182, 90, 0.44, '#7b5a3a') +
  roof(262, 90, 0.5, '#8a5440') +
  tower(24, 112, 0.92) +
  /* A tower with a pointed roof, right, and a round one in front of it */
  p('M297 106V76H309V106z', '#8a5440') +
  p('M303 76V106H309V76z', '#6a3d30') +
  p('M295 77L303 46 311 77z', '#3b5a60') +
  l('M292 106.500H314', FOAM, 1.8) +
  waves(106, 34, 4, '#37858a', '#a9d0cb') +
  roof(98, 110, 0.72) +
  roof(146, 108, 0.66, '#7b5a3a') +
  bare(80, 112, 0.66) +
  bare(280, 110, 0.6) +
  roof(208, 116, 0.6, '#8a5440') +
  p('M244 122V100H264V122z', '#c9b48c') +
  p('M254 100H264V122H254z', '#a08a66') +
  p('M241 101L254 80 267 101z', '#8a5440') +
  p('M254 80L267 101H256z', '#6a3d30') +
  p('M249 106h4v6h-4z', '#2c3d42') +
  l('M239 122.500H270', FOAM, 1.8) +
  waves(124, 38, 4.5, '#2d6f78', '#a9d0cb') +
  /* The house with the step gable, people at its windows and on the roof next to it */
  at(36, 142, 0.9, house(0, 0, 1)) +
  l('M6 142.500H68', FOAM, 2.2) +
  p('M158 140V116L164 110V104H170V99H178V104H184V110L190 116V140z', '#c98e68') +
  p('M178 99L222 101 234 118V140H190V116L184 110V104H178z', '#a8543a') +
  p('M190 117H234V140H190z', '#b9775a') +
  l('M184 104H223M187 110H229', '#7a3a2a', 1.2) +
  p(
    'M164 120h7v8h-7zM176 120h7v8h-7zM197 123h7v9h-7zM210 123h7v9h-7zM223 123h6v9h-6zM170 107h8v6h-8z',
    GLOW,
  ) +
  p(
    'M166 128Q167.500 121 169 128zM178 128Q179.500 121 181 128zM199 132Q200.500 125 202 132z',
    '#3b2a1e',
  ) +
  l('M153 140.500H239', FOAM, 2.2) +
  roof(106, 140, 1.15) +
  at(106, 113, 0.8, person(0, 0, '#3f6269') + person(10, 0, '#8a5440', false)) +
  bare(284, 142, 1.15) +
  swimmer(128, 124) +
  swimmer(78, 148) +
  waves(152, 44, 5, SEA_DARK, '#8fbcb8') +
  swimmer(92, 158) +
  swimmer(236, 160) +
  /* The boat in front, rowing to whoever is still afloat */
  l('M130 146L100 157M196 148L226 158', WOOD, 2.2) +
  person(134, 142, '#57433a') +
  person(145, 140, '#a8543a', false) +
  person(156, 139, '#3a4c56') +
  person(167, 138, '#7a6a45') +
  person(178, 140, '#5d5794', false) +
  person(189, 142, '#57433a') +
  p('M116 147Q160 156 206 146 202 166 186 168H138Q122 166 116 147z', WOOD_DARK) +
  p('M116 147Q160 156 206 146L204.500 151Q160 161 118 152z', WOOD) +
  l('M122 158Q160 165 200 157', EARTH_DARK, 1.3) +
  /* Two on a horse that swims */
  p('M262 168Q264 156 274 156H300Q312 158 312 172H262z', '#4a2f20') +
  p(
    'M268 162Q256 156 250 146L244 152 240 150Q244 140 254 138L257 133 260 139Q270 146 276 156z',
    '#6a4630',
  ) +
  l('M258 139Q268 146 273 156', '#2b1b12', 2.6) +
  o(250.5, 143, 1, 1, '#10201f') +
  at(282, 142, 1.3, person(0, 0, '#35505a')) +
  at(296, 143, 1.3, person(0, 0, '#a8452f', false)) +
  waves(171, 40, 4, '#1b4a53', '#8fbcb8') +
  dots(
    [
      [20, 160, 1.4],
      [58, 164, 1.2],
      [110, 168, 1.3],
      [220, 168, 1.2],
      [30, 168, 1],
    ],
    FOAM,
    'opacity=".7"',
  );

/* ---------- Johannes Mejer's map of the old North Frisia, around Rungholt ---------- */

const OLD_LAND = [
  'M75 10L110 -9H664L668 40Q640 90 596 140 560 140 520 130 330 108 290 122 190 124 130 95 80 95 45 82 50 40 75 10z',
  'M50 112Q110 102 150 108 190 160 190 192 120 204 80 222 20 228 -10 240V150Q20 130 50 112z',
  'M290 137Q420 120 520 144 552 165 544 215 562 290 552 340 566 390 538 430 490 490 470 470 440 520 400 494 350 534 280 510 190 544 90 555 40 520 20 480 L-10 440V256Q80 238 150 226 210 222 258 210 262 160 290 137z',
  'M604 228Q680 206 740 217 800 250 785 290 770 330 748 366 700 384 680 404 620 380 582 378 570 330 578 290 590 250 604 228z',
  'M672 10Q720 0 770 10 820 60 808 100 790 170 740 192 680 210 634 200 606 170 604 148 646 90 672 50z',
  'M806 -9H1000Q1010 40 960 58 890 90 834 74z',
  'M884 96Q960 58 1040 66 1108 54 1112 130 1060 174 1000 170 950 190 900 210 870 246 824 260 788 215 804 162 820 138 884 96z',
  'M986 190Q1060 184 1130 138 1190 150 1246 245 1200 288 1130 300 1000 280 978 240z',
  'M838 274Q870 246 930 260 1000 274 1004 304 1012 360 1002 450L1000 526Q900 536 840 512 780 518 722 480 726 450 708 418 754 388 766 352 800 356 838 274z',
  'M1034 334Q1150 326 1190 310 1250 314 1290 370V470Q1230 480 1190 518 1130 542 1046 508 1018 440 1032 390z',
  'M1110 -9H1290V84Q1200 104 1122 84z',
  'M1262 165H1290V286L1258 240z',
  'M-10 650Q60 612 150 626 190 670 182 720H-10z',
  'M208 720Q230 652 290 632 390 645 414 720z',
  'M430 666Q480 634 520 592 570 632 650 607 710 622 712 720H440z',
  'M752 602Q800 562 850 572 930 590 940 640 958 680 942 720H756z',
  'M958 602Q1000 552 1060 562 1108 600 1102 720H966z',
  'M1118 612Q1180 582 1250 622L1290 640V720H1118z',
];
/* The one that everybody looks for */
const RUNGHOLT =
  'M584 388Q630 390 684 416 708 450 704 484 650 482 612 532 560 528 514 522 540 470 562 430z';
const spire = (x: number, y: number) =>
  p(`M${x - 5} ${y}V${y - 26}L${x} ${y - 52} ${x + 5} ${y - 26}V${y}z`, INK) +
  p(`M${x + 4} ${y}V${y - 14}L${x + 12} ${y - 22} ${x + 24} ${y - 14}V${y}z`, INK) +
  o(x - 8, y - 2, 9, 9, '#f5ead0', `stroke="${INK}" stroke-width="4"`);
const tree = (x: number, y: number) =>
  l(`M${x - 10} ${y}H${x + 14}M${x} ${y}V${y - 12}`, INK, 3) +
  p(
    `M${x} ${y - 34}Q${x + 13} ${y - 20} ${x} ${y - 8} ${x - 13} ${y - 20} ${x} ${y - 34}z`,
    '#7d9468',
  ) +
  l(`M${x} ${y - 34}Q${x + 13} ${y - 20} ${x} ${y - 8}`, INK, 3);
const coast = (d: string, fill: string) =>
  p(d, '#5d7f84', 'transform="translate(4 9)"') + p(d, fill) + l(d, INK, 6);
const OLD_MAP =
  `<g transform="scale(.25)">${
    p('M0 0H1280V704H0z', '#a9c4bf') +
    /* Water is hatched here, and the land is left empty */
    scatter(520, 11, (random) => {
      const [x, y, length] = [random() * 1260, random() * 704, 20 + random() * 60];
      return l(`M${x.toFixed(0)} ${y.toFixed(0)}h${length.toFixed(0)}`, '#5d7f84', 3);
    }) +
    OLD_LAND.map((d) => coast(d, '#f1e6c8')).join('') +
    coast(RUNGHOLT, '#ffd98a') +
    l('M250 300Q262 360 292 402L350 368M292 402Q262 440 270 470M706 420L758 378', INK, 6) +
    /* The dotted line is the way for ships */
    l('M30 590Q300 556 520 570 700 530 980 545L1290 560', INK, 6, 'stroke-dasharray=".1 15"') +
    [
      [140, 42],
      [300, 124],
      [556, 128],
      [256, 268],
      [94, 318],
      [176, 448],
      [20, 470],
      [784, 134],
      [854, 322],
      [1118, 288],
      [1064, 468],
      [1188, 84],
      [604, 424],
      [468, 660],
      [996, 650],
    ]
      .map(([x = 0, y = 0]) => spire(x, y))
      .join('') +
    [
      [256, 92],
      [420, 60],
      [700, 50],
      [640, 160],
      [350, 200],
      [430, 340],
      [516, 300],
      [190, 400],
      [90, 530],
      [350, 480],
      [470, 440],
      [676, 368],
      [650, 250],
      [960, 350],
      [930, 490],
      [850, 236],
      [1170, 470],
      [1230, 420],
      [850, 640],
      [100, 690],
      [320, 690],
      [660, 680],
      [1190, 660],
      [676, 466],
    ]
      .map(([x = 0, y = 0]) => tree(x, y))
      .join('') +
    name(36, 180, 46, 'Hoge') +
    name(304, 272, 50, 'Pelworm') +
    name(588, 318, 46, 'EDOM', 'textLength="172" font-style="normal"') +
    name(772, 424, 46, 'HERDE', 'textLength="216" font-style="normal"') +
    name(1000, 236, 42, 'HERDE', 'textLength="186" font-style="normal"') +
    name(858, 148, 40, 'BELTRING', 'textLength="222" font-style="normal"') +
    /* Set into the water below it, because its island is too small for larger letters */
    `<g stroke="#f5ead0" stroke-width="12" paint-order="stroke" stroke-linejoin="round">${name(470, 590, 62, 'Rungholt')}</g>`
  }</g>` +
  p('M0 0H320V176H0zM5 5V171H315V5z', INK, 'fill-rule="evenodd" opacity=".85"') +
  l('M9 9H311V167H9z', INK, 1);

/* ---------- The back of a will from 1345, with Rungholt in its address ---------- */

const written = (x: number, y: number, text: string, more = '') =>
  `<text x="${x}" y="${y}" font-size="27" fill="#2a1c14" font-family="var(--title-font)" ${more}>${text}</text>`;
const WILL =
  p('M0 0H320V176H0z', '#2b1d14') +
  p(
    'M6 8L40 5 92 9 150 5 214 8 262 4 314 9 311 50 315 92 310 132 314 170 268 167 206 172 150 167 84 171 38 167 7 171 10 120 5 74z',
    '#d9a866',
  ) +
  p('M30 14Q120 8 214 14 226 60 214 130 120 150 34 150 22 80 30 14z', '#e6bd7e') +
  /* Stains, darkest at the right as in the original */
  scatter(420, 5, (random) => {
    const [x, y, size] = [222 + random() * 84, 12 + random() * 150, 0.6 + random() * 2.6];
    return o(
      +x.toFixed(0),
      +y.toFixed(0),
      +size.toFixed(1),
      +(size * 0.8).toFixed(1),
      '#7a4e2c',
      'opacity=".4"',
    );
  }) +
  scatter(170, 9, (random) => {
    const [x, y, size] = [10 + random() * 24, 12 + random() * 150, 0.5 + random() * 2.2];
    return o(
      +x.toFixed(0),
      +y.toFixed(0),
      +size.toFixed(1),
      +(size * 0.8).toFixed(1),
      '#8a5a34',
      'opacity=".35"',
    );
  }) +
  p('M228 88Q236 82 246 88 250 104 242 112 230 114 226 104z', '#3a2418', 'opacity=".6"') +
  p('M262 116Q272 110 280 120 280 134 268 136 258 130 262 116z', '#3a2418', 'opacity=".55"') +
  l('M216 8Q219 90 215 170M8 92Q160 96 312 91', '#a87640', 1.2, 'opacity=".7"') +
  o(176, 64, 70, 17, GLOW, 'opacity=".6"') +
  `<g transform="rotate(-1.5 160 88)">${
    written(28, 42, 'Edemisherde') +
    written(28, 73, 'parrochia Rungheholte') +
    written(28, 104, 'judices consiliarij iurati') +
    written(18, 135, 'Thedo bonisß') +
    written(28, 162, 'cum heredibus')
  }</g>`;

/* ---------- Where the terps of Rungholt lie today, around Hallig Südfall ---------- */

const TODAY = [
  'M140 160Q170 152 200 148 205 130 215 128 245 125 262 108L287 106 284 128 288 142 270 170 265 200 250 235Q220 248 185 248 160 235 145 205 135 190 140 160z',
  'M455 205Q475 180 490 168 540 165 585 160L610 165V225L590 235 580 270Q545 295 520 302 490 305 428 290L426 280 440 250 425 222z',
  'M392 102L420 98 440 102 545 64 548 68 465 104 445 124 410 118z',
  'M500 40L545 65Q565 100 610 115V40z',
  'M30 62Q50 75 85 60 95 65 92 80 112 95 100 106L82 104 60 82 32 76z',
  'M27 176Q36 164 49 172 46 182 32 182z',
  'M296 292Q314 281 332 290 324 302 310 304z',
  'M-4 335Q20 345 22 375L30 400H-4z',
  'M530 400Q560 360 610 350V400z',
];
const sunkenTerps = (x: number, y: number) =>
  [
    [0, -7],
    [-9, 6],
    [9, 6],
  ]
    .map(([dx = 0, dy = 0]) =>
      o(x + dx, y + dy, 5.4, 4.4, GLOW, 'stroke="#7a3a2a" stroke-width="2"'),
    )
    .join('');
const place = (x: number, y: number, text: string, size = 23) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="#f4f8f2" stroke="#1b4a53" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${text}</text>`;
const SITE =
  p('M0 0H320V176H0z', '#37858a') +
  `<g transform="translate(0 -30) scale(.5334)">${
    /* The mudflats, and the deeper water between them */
    p('M0 56H600V390H0z', '#a09874') +
    l('M-10 280Q90 250 130 300 200 345 260 356 340 372 400 345 470 340 610 340', '#37858a', 34) +
    l(
      'M-10 130Q70 140 110 190 130 240 150 310M350 340Q330 250 360 190 380 140 340 50',
      '#37858a',
      22,
    ) +
    l('M260 270Q280 240 340 230M400 320Q410 220 380 180', '#4f9a9c', 8) +
    TODAY.map(
      (d) => p(d, '#4f6b38', 'transform="translate(2 5)"') + p(d, '#8fa356') + l(d, '#c9cf8f', 2.5),
    ).join('') +
    o(304, 292, 56, 38, GLOW, 'opacity=".28"') +
    sunkenTerps(284, 272) +
    sunkenTerps(280, 308) +
    sunkenTerps(326, 316) +
    place(156, 204, 'Pellworm', 25) +
    place(456, 240, 'Nordstrand', 25) +
    place(34, 134, 'Hooge') +
    place(342, 290, 'Südfall') +
    place(96, 276, 'Grote Rungholt') +
    place(92, 320, 'Lütke Rungholt') +
    place(346, 330, 'Niedam')
  }</g>`;

const PICTURES: Record<OriginalId, string> = {
  rungholt: MAP,
  strand: FLOOD,
  klabautermann: KLABAUTERMANN,
  mejerMap: OLD_MAP,
  will: WILL,
  busch: SITE,
};
export const truthPicture = (id: OriginalId) =>
  `<svg viewBox="0 0 320 176" aria-hidden="true">${PICTURES[id]}</svg>`;
