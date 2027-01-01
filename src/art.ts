/* All drawings, as SVG. The light comes from the top left. In sprites, a is the light colour and b the dark one. */
import type { HeroId } from './content.ts';

export const p = (d: string, fill: string, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
export const o = (x: number, y: number, rx: number, ry: number, fill: string, more = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
export const l = (d: string, stroke: string, width: number, more = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const SHINE = 'rgba(255,255,255,.28)';
const DARK = '#10201f';
const eye = (x: number, y: number, r = 5, white = '#fbf6dc') =>
  o(x, y, r, r, white) + o(x - r * 0.25, y + r * 0.1, r * 0.5, r * 0.55, DARK);
const glow = (x: number, y: number, r = 4, fill = '#ffd9a0') =>
  o(x, y, r * 2, r * 2, fill, 'opacity=".25"') + o(x, y, r, r, fill);

const SPRITES = {
  crab: (a: string, b: string) =>
    l(
      'M48 150L26 186M66 158L50 190M152 150L174 186M134 158L150 190M40 138L12 168M160 138L188 168',
      b,
      8,
    ) +
    l('M52 124Q24 112 26 88M148 124Q176 112 174 88', b, 11) +
    p('M26 92Q2 80 10 50Q18 62 28 62Q28 46 40 38Q54 62 40 88Z', a) +
    p('M174 92Q198 80 190 50Q182 62 172 62Q172 46 160 38Q146 62 160 88Z', b) +
    o(100, 136, 62, 40, a) +
    p('M100 176Q162 172 162 134Q150 152 100 156Q66 156 46 148Q60 174 100 176Z', b) +
    o(78, 116, 22, 8, SHINE, 'transform="rotate(-12 78 116)"') +
    l('M84 102L80 82M116 102L120 82', b, 6) +
    eye(80, 78, 9) +
    eye(120, 78, 9) +
    l('M84 150Q100 158 116 150', DARK, 4),
  worm: (a: string, b: string) =>
    p(
      'M30 190Q24 130 60 120Q86 112 82 78Q78 26 118 24Q158 26 154 78Q150 140 112 152Q84 160 90 190Z',
      a,
    ) +
    p(
      'M154 78Q150 140 112 152Q84 160 90 190L64 190Q62 148 96 138Q134 124 130 74Q130 40 118 24Q158 26 154 78Z',
      b,
    ) +
    l(
      'M84 62Q104 72 130 66M84 88Q104 98 132 92M76 112Q96 124 124 118M52 130Q62 146 84 146',
      DARK,
      3,
      'opacity=".35"',
    ) +
    o(108, 46, 20, 15, DARK) +
    p('M92 40L97 50L102 38L108 50L114 38L119 50L124 40Q118 32 108 32Q98 32 92 40Z', '#f3e6cf') +
    o(60, 190, 52, 8, b),
  bird: (a: string, b: string) =>
    p('M100 96Q50 40 4 62Q40 74 52 92Q34 90 22 98Q62 116 96 124Z', a) +
    p('M104 96Q150 40 196 62Q160 74 148 92Q166 90 178 98Q138 116 104 124Z', b) +
    p('M70 112Q78 78 104 76Q132 78 134 110Q130 150 100 172Q72 150 70 112Z', a) +
    p('M134 110Q130 150 100 172Q92 166 86 158Q118 142 116 80Q134 88 134 110Z', b, 'opacity=".55"') +
    p('M78 94L44 106L80 112Z', '#e2703a') +
    p('M44 106L80 112L76 104Z', '#9c4420') +
    eye(90, 96, 7) +
    l('M82 86L96 88', DARK, 4) +
    l('M92 170L88 188M108 168L112 188', '#e2703a', 5),
  jellyfish: (a: string, b: string) =>
    l(
      'M62 104Q46 136 64 156T56 190M84 108Q76 140 88 160T80 192M110 108Q122 140 108 164T118 192M136 104Q154 132 138 156T148 188',
      a,
      7,
      'opacity=".75"',
    ) +
    p(
      'M34 104Q34 30 100 28Q166 30 166 104Q154 116 142 104Q130 118 118 106Q106 120 94 106Q80 118 68 104Q50 116 34 104Z',
      a,
    ) +
    p(
      'M166 104Q154 116 142 104Q130 118 118 106Q112 114 106 114Q146 90 128 36Q166 52 166 104Z',
      b,
      'opacity=".6"',
    ) +
    o(72, 58, 20, 11, SHINE, 'transform="rotate(-35 72 58)"') +
    eye(82, 82, 7) +
    eye(116, 82, 7) +
    l('M94 94Q100 90 106 94', DARK, 3),
  ghost: (a: string, b: string) =>
    p(
      'M48 190Q36 60 100 22Q164 60 152 190Q140 172 126 188Q114 172 100 190Q86 172 74 188Q60 172 48 190Z',
      a,
      'opacity=".92"',
    ) +
    p(
      'M152 190Q140 172 126 188Q118 176 110 180Q140 100 100 22Q164 60 152 190Z',
      b,
      'opacity=".7"',
    ) +
    p('M68 92Q70 54 100 50Q130 54 132 92Q128 122 100 126Q72 122 68 92Z', DARK, 'opacity=".72"') +
    glow(86, 84, 5, '#eafff6') +
    glow(114, 84, 5, '#eafff6') +
    o(100, 106, 7, 10, '#eafff6', 'opacity=".5"') +
    l('M52 120Q20 118 16 88M148 120Q180 118 184 88', a, 9) +
    l('M16 88L8 78M16 88L18 74M184 88L192 78M184 88L182 74', a, 5),
  human: (a: string, b: string) =>
    p('M66 190L74 128H126L134 190H108L100 152L92 190Z', b) +
    p('M58 140Q54 78 100 74Q146 78 142 140Z', a) +
    p('M142 140H104Q124 110 108 74Q146 80 142 140Z', b) +
    l('M62 94Q34 110 40 138', a, 15) +
    l('M138 94Q166 104 160 132', b, 15) +
    l('M34 156L52 62', '#4a3a2c', 6) +
    p('M52 66L40 20L66 44Z', '#c9d4d2') +
    p('M52 66L40 20L48 46Z', '#8fa09e') +
    o(100, 54, 23, 25, '#9fb3a2') +
    p('M100 79Q123 78 123 54Q122 40 114 34Q116 62 92 76Q96 79 100 79Z', '#6b8273') +
    p('M68 44Q70 14 100 14Q130 14 132 44Q116 36 100 38Q84 36 68 44Z', b) +
    p('M58 46Q100 30 142 46L138 52Q100 38 62 52Z', a) +
    glow(90, 56, 3.5, '#f6f0c0') +
    glow(111, 56, 3.5, '#f6f0c0') +
    l('M90 68Q100 64 110 68', DARK, 3) +
    l('M60 128H140', '#3a2c20', 7),
  mud: (a: string, b: string) =>
    p(
      'M8 190Q14 142 44 128Q34 78 72 60Q84 22 118 36Q156 40 152 84Q186 104 172 138Q194 156 194 190Z',
      a,
    ) +
    p(
      'M194 190H92Q150 176 142 128Q140 92 118 36Q156 40 152 84Q186 104 172 138Q194 156 194 190Z',
      b,
    ) +
    p(
      'M52 190Q48 164 56 150Q62 166 64 190ZM120 190Q118 158 128 140Q136 164 134 190Z',
      DARK,
      'opacity=".25"',
    ) +
    p('M62 116Q100 150 142 112Q136 152 102 156Q70 152 62 116Z', DARK) +
    p(
      'M70 122L78 136L86 130L94 142L102 132L112 142L118 130L128 134L134 120Q102 142 70 122Z',
      '#e8dcc2',
    ) +
    eye(82, 86, 12, '#ffe6a8') +
    eye(124, 82, 9, '#ffe6a8') +
    p('M80 40L84 12L98 30L110 4L120 28L138 12L136 46Q108 30 80 40Z', '#c8b48a') +
    p('M120 28L138 12L136 46L118 38Z', '#8d7a55') +
    l('M34 150Q8 140 10 112M170 146Q194 132 188 104', a, 14),
  rat: (a: string, b: string) =>
    l('M150 166Q194 168 188 132Q184 112 196 100', '#b98b84', 7) +
    p('M26 132Q40 96 76 98Q110 74 146 104Q172 130 162 178H60Q52 158 26 132Z', a) +
    p('M162 178H84Q140 164 132 94Q172 110 162 178Z', b) +
    o(70, 92, 15, 17, a) +
    o(70, 93, 8, 10, '#b98b84') +
    o(94, 90, 11, 14, b) +
    eye(58, 120, 6, '#ffce8a') +
    o(24, 132, 6, 5, '#e6a29a') +
    l('M34 136L8 128M34 140L6 142', DARK, 2) +
    p('M36 142L42 156L48 145Z', '#f4ecd6') +
    l('M70 176L62 190M96 178L92 190M140 176L146 190', b, 8),
  ox: (a: string, b: string) =>
    p(
      'M40 92Q90 64 150 78Q184 92 180 140L176 190H154L150 152H88L80 190H58L54 148Q34 130 40 92Z',
      a,
    ) +
    p('M180 140L176 190H154L150 152H110Q160 138 150 78Q184 92 180 140Z', b) +
    p('M20 86Q24 60 54 62Q84 66 80 102Q74 142 48 146Q24 138 20 86Z', a) +
    p('M48 146Q74 142 80 102Q82 84 72 72Q72 112 38 140Z', b) +
    l('M26 74Q0 66 6 38M74 72Q98 58 88 32', '#e5dcc3', 9) +
    glow(38, 96, 4, '#bfece4') +
    glow(64, 98, 4, '#bfece4') +
    o(46, 130, 14, 9, '#3d322d') +
    l('M46 138L42 156M54 138L58 152', '#4f8a72', 4) +
    l('M100 78Q98 108 106 126M128 76Q132 98 126 116', '#4f8a72', 6, 'opacity=".8"'),
  eel: (a: string, b: string) =>
    l('M182 186Q116 196 120 152Q126 112 78 120Q26 126 40 78Q46 54 72 50', b, 34) +
    l('M180 180Q112 188 116 148Q122 108 76 114Q34 118 44 78Q50 56 72 52', a, 24) +
    p('M62 30Q102 20 124 46Q130 58 114 64Q88 74 62 72Q46 52 62 30Z', a) +
    p('M124 46Q130 58 114 64Q88 74 62 72L60 64Q96 62 124 46Z', b) +
    p('M112 54L104 64L98 56L90 66L84 58L76 66Z', '#f4ecd6') +
    eye(88, 42, 7, '#ffe27a') +
    l('M46 92L30 86M58 120L50 136M98 116L104 100M122 150L140 142', a, 6),
  rider: (a: string, b: string) =>
    l('M58 138L42 190M80 142L84 190M132 140L126 190M150 134L170 186', b, 11) +
    p('M40 120Q60 96 104 100Q146 92 166 112Q172 146 140 148H66Q40 146 40 120Z', a) +
    p('M166 112Q172 146 140 148H66Q56 148 50 142Q130 140 140 98Q158 102 166 112Z', b) +
    p('M52 126Q30 90 36 64L10 74Q0 64 14 52L44 34Q66 40 72 74L80 112Z', a) +
    p('M72 74L80 112L60 122Q62 80 44 34Q66 40 72 74Z', b) +
    p('M46 34Q86 40 84 84Q92 88 88 106Q70 66 46 34Z', '#f4f7f4') +
    l('M166 112Q196 120 188 158', '#f4f7f4', 9) +
    glow(32, 54, 4, '#ff8a66') +
    p('M88 112Q80 60 106 44Q140 52 136 116Z', '#22363b') +
    p('M106 44Q150 50 178 98Q150 92 134 108Z', '#16262a') +
    o(106, 34, 15, 16, '#a9bab2') +
    p('M84 28Q106 -6 128 28Z', '#16262a') +
    p('M78 30H134L130 24H84Z', '#22363b') +
    glow(100, 36, 3, '#ff8a66') +
    glow(111, 36, 3, '#ff8a66'),
  wave: (a: string, b: string) =>
    p(
      'M6 190Q2 90 60 42Q118 2 170 40Q194 62 178 92Q162 66 134 74Q160 96 156 128Q196 144 194 190Z',
      a,
    ) +
    p('M194 190H70Q138 170 134 120Q128 88 134 74Q160 96 156 128Q196 144 194 190Z', b) +
    p('M60 42Q118 2 170 40Q194 62 178 92Q176 54 136 48Q100 42 60 42Z', '#eef7f2') +
    o(182, 104, 6, 6, '#eef7f2') +
    o(190, 120, 4, 4, '#eef7f2') +
    l('M30 176Q24 118 62 84M52 182Q48 140 76 116', '#eef7f2', 4, 'opacity=".5"') +
    p('M70 92L98 100L92 110Q78 108 70 92ZM146 90L120 100L126 110Q140 106 146 90Z', '#fff3c4') +
    o(88, 103, 4, 5, DARK) +
    o(128, 103, 4, 5, DARK) +
    p('M74 134Q108 122 142 132Q134 168 106 168Q80 166 74 134Z', '#0f2f36') +
    p('M80 134L88 146L96 131L106 145L116 130L126 145L136 132Q108 122 80 134Z', '#eef7f2') +
    l('M70 84L96 92M146 82L122 92', '#eef7f2', 6),
  clam: (a: string, b: string) =>
    p('M14 150Q30 190 100 190Q170 190 186 150Q150 164 100 164Q50 164 14 150Z', b) +
    p('M26 148Q100 168 174 148Q168 132 100 130Q32 132 26 148Z', '#2a1e33') +
    o(100, 146, 17, 15, '#f4eef6') +
    o(95, 141, 6, 5, '#fff') +
    p(
      'M10 128Q16 36 100 30Q184 36 190 128Q176 120 166 134Q150 120 136 132Q118 120 100 132Q82 120 64 132Q50 120 34 134Q24 120 10 128Z',
      a,
    ) +
    p(
      'M190 128Q176 120 166 134Q150 120 136 132Q128 126 120 126Q150 80 116 31Q184 42 190 128Z',
      b,
      'opacity=".65"',
    ) +
    l('M100 34V118M76 38L50 118M124 38L150 118M56 50L26 108M144 50L174 108', b, 4, 'opacity=".6"') +
    glow(60, 148, 4, '#ffe6a8') +
    glow(140, 148, 4, '#ffe6a8'),
  ray: (a: string, b: string) =>
    l('M116 136Q160 160 150 186Q170 184 194 170', b, 8) +
    p('M194 170L178 166L184 182Z', '#e8dcc2') +
    p(
      'M4 104Q56 92 82 56Q100 40 118 56Q144 92 196 104Q150 126 118 156Q100 168 82 156Q50 126 4 104Z',
      a,
    ) +
    p('M196 104Q150 126 118 156Q100 168 88 160Q128 120 112 51Q118 52 120 60Q148 94 196 104Z', b) +
    eye(84, 82, 7) +
    eye(114, 82, 7) +
    l('M90 108Q100 114 110 108', DARK, 4) +
    o(56, 104, 6, 4, SHINE) +
    o(72, 122, 5, 4, SHINE) +
    o(140, 106, 6, 4, a) +
    o(122, 128, 5, 4, a),
  kraken: (a: string, b: string) =>
    l(
      'M58 122Q14 128 20 176Q26 192 42 182M72 138Q50 170 66 190M128 138Q150 170 134 190M142 122Q186 128 180 176Q174 192 158 182M90 142Q84 172 96 190',
      b,
      15,
    ) +
    l('M56 118Q12 122 16 172M72 136Q48 166 62 186', a, 9) +
    p('M44 92Q42 22 100 18Q158 22 156 92Q156 142 100 146Q44 142 44 92Z', a) +
    p('M156 92Q156 142 100 146Q80 144 66 138Q140 128 120 21Q158 32 156 92Z', b) +
    o(76, 46, 18, 11, SHINE, 'transform="rotate(-32 76 46)"') +
    eye(78, 98, 12, '#ffe6a8') +
    eye(122, 98, 12, '#ffe6a8') +
    l('M64 82L90 90M136 82L110 90', DARK, 5) +
    p('M92 122L100 134L108 122Z', DARK),
  figurehead: (a: string, b: string) =>
    p('M20 190L84 128L150 120L196 190Z', '#4a3526') +
    p('M196 190L150 120L122 124L140 190Z', '#2e2018') +
    l('M60 168L170 158M44 182L182 176', '#2e2018', 4) +
    p('M70 148Q66 92 92 76H114Q140 94 134 142Q100 160 70 148Z', a) +
    p('M134 142Q118 152 100 153Q122 120 108 76H114Q140 94 134 142Z', b) +
    l('M78 92Q40 80 26 50M126 92Q156 74 160 40', a, 12) +
    o(102, 54, 20, 23, '#d8b27a') +
    p('M102 77Q122 76 122 54Q122 42 116 36Q116 64 94 76Z', '#9c7643') +
    p(
      'M78 62Q74 24 104 24Q136 26 134 70Q146 92 136 106Q124 92 122 58Q112 42 92 42Q84 54 78 62Z',
      b,
    ) +
    glow(94, 54, 3.5, '#b6fff0') +
    glow(111, 54, 3.5, '#b6fff0') +
    o(103, 67, 5, 4, DARK) +
    l('M66 124L78 130M128 118L120 126', DARK, 3),
  diver: (a: string, b: string) =>
    p('M58 190L64 140H136L142 190H112L100 158L88 190Z', '#3f4a48') +
    p('M48 190H92V176H52ZM108 190H152L148 176H108Z', '#23302f') +
    p('M50 148Q46 92 100 92Q154 92 150 148Z', '#63716c') +
    p('M150 148H110Q132 124 116 93Q154 96 150 148Z', '#3f4a48') +
    l('M54 110Q26 122 32 150', '#63716c', 17) +
    l('M146 110Q172 120 166 146', '#3f4a48', 17) +
    l('M178 190L162 64', '#c9d4d2', 5) +
    p('M162 72L150 42L164 50L172 38L172 70Z', '#c9d4d2') +
    o(100, 60, 42, 42, a) +
    p('M100 102Q142 100 142 60Q142 40 128 28Q132 82 76 94Q86 102 100 102Z', b) +
    o(96, 62, 24, 24, b) +
    o(96, 62, 18, 18, '#122c2f') +
    glow(90, 60, 4, '#a8f0dc') +
    glow(104, 60, 4, '#a8f0dc') +
    o(136, 60, 7, 12, '#122c2f') +
    o(74, 30, 12, 6, SHINE, 'transform="rotate(-30 74 30)"') +
    p('M60 92H140V104H60Z', b) +
    l('M126 26Q160 10 168 -6', '#23302f', 8),
  tree: (a: string, b: string) =>
    l(
      'M84 84Q40 66 26 26M40 52L12 54M116 80Q160 60 172 18M156 48L188 44M100 70Q96 30 110 2M104 36L126 22',
      b,
      12,
    ) +
    p(
      'M58 190Q74 160 66 120Q60 84 84 70Q104 60 122 72Q142 90 134 124Q130 162 148 190Q124 182 116 190Q100 178 88 190Q76 182 58 190Z',
      a,
    ) +
    p(
      'M134 124Q130 162 148 190Q124 182 116 190Q110 184 104 184Q124 130 110 66Q118 68 122 72Q142 90 134 124Z',
      b,
    ) +
    l('M34 190Q50 180 64 176M168 190Q152 180 138 174', a, 10) +
    p('M76 102L94 108L88 118Q78 114 76 102ZM124 102L108 108L112 118Q122 114 124 102Z', '#ffd28a') +
    p('M80 138Q100 126 122 138Q116 160 100 160Q86 158 80 138Z', DARK) +
    l('M84 82Q90 92 84 98M72 150Q76 164 70 176', DARK, 3, 'opacity=".4"') +
    l('M40 50L36 72M168 44L172 66', '#5f8a62', 5),
  wisp: (a: string, b: string) =>
    o(100, 100, 76, 76, a, 'opacity=".14"') +
    o(100, 104, 52, 54, a, 'opacity=".25"') +
    p(
      'M100 22Q150 74 144 116Q138 154 100 156Q62 154 56 116Q54 84 84 66Q80 90 94 92Q112 66 100 22Z',
      b,
    ) +
    p(
      'M102 64Q130 92 126 118Q122 142 100 142Q78 140 74 118Q76 98 90 92Q92 104 100 102Q108 88 102 64Z',
      a,
    ) +
    o(90, 118, 5, 7, DARK) +
    o(111, 118, 5, 7, DARK) +
    l('M92 132Q100 138 109 132', DARK, 3) +
    o(100, 186, 30, 5, a, 'opacity=".3"'),
  stag: (a: string, b: string) =>
    l('M70 140L64 190M90 146L92 190M138 142L136 190M156 134L164 190', b, 9) +
    p('M60 116Q84 96 130 100Q172 102 168 136Q150 156 84 152Q58 146 60 116Z', a) +
    p('M168 136Q150 156 84 152Q72 150 66 142Q146 142 146 101Q172 106 168 136Z', b) +
    p('M62 138Q44 104 50 82L26 84Q18 74 30 66L56 52Q78 60 80 84L96 112Z', a) +
    p('M80 84L96 112L76 130Q74 84 56 52Q78 60 80 84Z', b) +
    l(
      'M52 54Q30 36 34 8M36 34L14 30M34 20L22 6M64 52Q72 26 98 16M76 34L72 10M88 22L104 32',
      '#e8e2cb',
      6,
    ) +
    glow(46, 70, 4, '#d6ffe6') +
    l(
      'M104 108Q108 124 102 142M122 108Q126 124 120 142M140 110Q144 124 138 140',
      '#e8e2cb',
      4,
      'opacity=".55"',
    ),
  wolf: (a: string, b: string) =>
    l('M60 148L50 190M84 152L84 190M138 148L136 190M156 142L168 190', b, 13) +
    p('M50 120Q84 86 138 98Q182 90 192 54Q200 112 166 140Q130 164 76 156Q48 148 50 120Z', a) +
    p('M192 54Q200 112 166 140Q130 164 76 156Q66 152 60 148Q150 140 146 98Q182 88 192 54Z', b) +
    p('M8 104L40 78L44 46L62 64L82 44L90 88Q96 120 68 130Q52 120 36 124Q12 122 8 104Z', a) +
    p('M82 44L90 88Q96 120 68 130L56 122Q80 100 70 58Z', b) +
    p('M12 108L44 106L40 116L34 109L30 118L24 110L20 117Z', '#f4ecd6') +
    glow(50, 88, 4.5, '#ffb35c') +
    l('M40 78L56 84', DARK, 4) +
    o(10, 102, 5, 4, DARK) +
    l('M96 96L104 84M114 94L122 82M132 96L140 84', b, 7),
  monk: (a: string, b: string) =>
    p('M38 190Q44 96 72 70H128Q156 96 162 190Z', a) +
    p('M162 190H104Q126 130 110 70H128Q156 96 162 190Z', b) +
    p('M58 74Q56 16 100 10Q144 16 142 74Q122 100 100 100Q78 100 58 74Z', a) +
    p('M142 74Q122 100 100 100Q92 100 84 97Q132 80 108 11Q144 18 142 74Z', b) +
    p('M72 66Q72 32 100 30Q128 32 128 66Q118 88 100 88Q82 88 72 66Z', '#0c1213') +
    glow(88, 62, 4.5, '#ffb066') +
    glow(112, 62, 4.5, '#ffb066') +
    l('M66 110Q50 130 78 142M134 110Q150 130 122 142', b, 16) +
    l('M174 190L160 40', '#4a3a2c', 7) +
    p('M142 46Q160 10 190 30Q176 36 180 58Q164 44 142 46Z', '#c9d4d2') +
    l('M76 142H124', '#d8b27a', 5) +
    l('M100 142V172M92 158H108', '#d8b27a', 5),
  organ: (a: string, b: string) =>
    [0, 1, 2, 3, 4, 5, 6]
      .map((i) => {
        const h = 140 - 23 * Math.abs(3 - i),
          x = 22 + i * 23;
        return (
          p(`M${x} 138V${146 - h}Q${x + 9} ${136 - h} ${x + 18} ${146 - h}V138Z`, a) +
          p(`M${x + 11} 138V${141 - h}L${x + 18} ${146 - h}V138Z`, b) +
          p(`M${x + 4} 124H${x + 14}L${x + 9} 112Z`, DARK)
        );
      })
      .join('') +
    p('M14 136H186V190H14Z', '#4a3526') +
    p('M120 136H186V190H120Z', '#2e2018') +
    p('M34 150H166V166H34Z', '#efe9da') +
    [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => p(`M${44 + i * 13} 150h6v9h-6Z`, DARK)).join('') +
    glow(72, 78, 5, '#a8f0dc') +
    glow(128, 78, 5, '#a8f0dc'),
  bell: (a: string, b: string) =>
    l('M40 26H160', '#4a3526', 14) +
    l('M100 24V46', '#2e2018', 12) +
    p('M100 36Q140 40 144 92Q148 140 178 160H22Q52 140 56 92Q60 40 100 36Z', a) +
    p('M100 36Q140 40 144 92Q148 140 178 160H96Q128 120 112 38Z', b) +
    p('M22 160H178V172H22Z', b) +
    l('M58 82H143M50 128H152', DARK, 4, 'opacity=".35"') +
    o(100, 180, 15, 12, '#2e2018') +
    o(74, 74, 7, 24, SHINE, 'transform="rotate(8 74 74)"') +
    p('M70 92L94 102L86 114Q72 110 70 92ZM130 92L106 102L114 114Q128 110 130 92Z', '#eafff6') +
    p('M78 134Q100 122 122 134Q116 156 100 156Q84 156 78 134Z', '#0c1213') +
    l('M128 40L120 62L132 76L124 92', '#eafff6', 3),
};
export type SpriteId = keyof typeof SPRITES;

/* The heroes look to the right. */
const HEROES: Record<HeroId, () => string> = {
  warden: () =>
    p('M62 190L72 132H124L134 190Z', '#274a44') +
    p('M52 148Q50 74 98 72Q146 74 146 148Z', '#e0b23c') +
    p('M146 148H104Q128 110 110 73Q146 80 146 148Z', '#ad7f1f') +
    l('M98 76V146', '#8a6418', 3) +
    l('M138 98Q166 104 164 132', '#ad7f1f', 15) +
    l('M60 98Q42 112 60 130', '#e0b23c', 15) +
    l('M172 186L154 36', '#6b4a30', 7) +
    p('M140 44L168 38L172 10Q154 -4 136 14Z', '#c9d4d2') +
    p('M156 40L168 38L172 10Q164 2 154 4Z', '#8fa09e') +
    o(102, 52, 21, 23, '#e3b590') +
    p('M66 52Q68 16 102 16Q132 18 134 50L150 58Q126 50 104 48Q84 48 66 60Z', '#e0b23c') +
    p('M134 50L150 58Q126 50 104 48Q122 38 112 18Q132 24 134 50Z', '#ad7f1f') +
    o(110, 56, 2.6, 3.4, DARK) +
    o(97, 56, 2.6, 3.4, DARK) +
    l('M99 66H110', '#8a4f3a', 3),
  wrecker: () =>
    p('M66 190L78 130H122L132 190H112L102 156L92 190Z', '#3a2c33') +
    p('M54 146Q52 80 100 76Q142 80 142 146Q120 136 98 146Q76 136 54 146Z', '#8f3626') +
    p('M142 146Q120 136 104 144Q126 110 108 77Q142 84 142 146Z', '#5d2016') +
    l('M134 98Q164 96 174 70', '#5d2016', 13) +
    l('M174 72L184 40Q196 18 176 12Q166 14 168 26', '#c9d4d2', 6) +
    l('M64 100Q36 110 32 134', '#8f3626', 13) +
    p('M20 136H46L42 166H24Z', '#3b4a48') +
    o(33, 150, 9, 10, '#ffcf70') +
    l('M24 136Q33 122 42 136', '#3b4a48', 3) +
    o(102, 54, 20, 23, '#d6a07c') +
    p('M78 58Q70 22 102 20Q132 20 128 46Q104 34 86 48Q92 84 70 96Q60 78 78 58Z', '#2b1c1c') +
    p('M80 44Q104 30 128 44L127 36Q104 22 82 36Z', '#e2492f') +
    o(110, 56, 2.6, 3.2, DARK) +
    o(97, 56, 2.6, 3.2, DARK) +
    l('M98 68Q106 72 112 66', '#7a3526', 3) +
    l('M68 128H134', '#d8b27a', 5),
  ringer: () =>
    p('M44 190Q52 92 82 76H120Q148 94 156 190Z', '#5d5794') +
    p('M156 190H106Q126 130 112 76H120Q148 94 156 190Z', '#3c3768') +
    l('M70 104Q54 126 82 138', '#5d5794', 15) +
    l('M134 104Q160 104 166 82', '#3c3768', 15) +
    p(
      'M168 92Q150 92 150 70Q150 46 168 42Q186 46 186 70Q188 88 194 94H142Q150 88 150 70Z',
      '#d0a34d',
    ) +
    p('M168 42Q186 46 186 70Q188 88 194 94H172Q180 66 168 42Z', '#93702c') +
    o(168, 98, 5, 5, '#5b4318') +
    o(102, 54, 20, 23, '#c99a7c') +
    p('M74 88Q64 16 102 14Q142 16 130 88Q128 40 102 34Q78 40 74 88Z', '#e6e3ee') +
    p('M130 88Q128 40 102 34Q114 24 108 14Q142 20 130 88Z', '#a9a4c4') +
    o(110, 56, 2.6, 3.2, DARK) +
    o(97, 56, 2.6, 3.2, DARK) +
    l('M100 68H109', '#7a4a3a', 3) +
    l('M66 150Q100 160 142 150', '#d0a34d', 4),
};
const figure = (drawing: string) =>
  `<svg viewBox="0 -8 200 202" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${drawing}</svg>`;
export const sprite = (id: SpriteId, [light, dark]: readonly [string, string]) =>
  figure(SPRITES[id](light, dark));
/* Where each sprite ends at the top, in the middle where its intent floats: between the claws of the crab, for example.
   Measured in the drawing, where the feet stand at 194. */
const TOPS: Record<SpriteId, number> = {
  crab: 69,
  worm: 24,
  bird: 57,
  jellyfish: 28,
  ghost: 22,
  human: 14,
  mud: 5,
  rat: 75,
  ox: 27,
  eel: 27,
  rider: 11,
  wave: 21,
  clam: 30,
  ray: 48,
  kraken: 18,
  figurehead: 24,
  diver: 8,
  tree: -4,
  wisp: 22,
  stag: 7,
  wolf: 44,
  monk: 10,
  organ: 1,
  bell: 18,
};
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
  menu: 'M3 6h26v4H3zM3 14h26v4H3zM3 22h26v4H3z',
  help: 'M10 11q0-8 7-8t7 7q0 4-4 6-2 1-2 4h-4q0-6 4-8 2-1 2-3 0-2-3-2t-3 4zM14 23h4v5h-4z',
};
export type IconId = keyof typeof ICONS;
export const icon = (id: IconId, classes = '') =>
  `<svg class="icon ${classes}" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${ICONS[id]}"/></svg>`;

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
const LANDSCAPES: { colours: Colours; horizon: (c: Colours) => string }[] = [
  {
    colours: ['#5d8792', '#f3c7a4', '#93a19d', '#6f736b', '#8a7463', '#6b594c'],
    horizon: (c) =>
      p('M1180 470V340h-14l20-34 20 34h-14v130zM1172 360h28v10h-28z', c[2]) +
      p('M1120 306L1186 318 1120 330z', '#fff3c4', 'opacity=".35"') +
      [80, 150, 232, 300, 390, 470]
        .map((x, i) => p(`M${x} ${560 - i * 9}l6-${70 - i * 6} 5 ${70 - i * 6}z`, c[3]))
        .join('') +
      l('M84 500L238 478 396 462', c[3], 2),
  },
  {
    colours: ['#4a6068', '#cfd6c6', '#8aa097', '#5a7160', '#6d7a55', '#4f5b3f'],
    horizon: (c) =>
      [
        [180, 1],
        [620, 0.6],
        [1230, 1.15],
      ]
        .map(
          ([x, s]) =>
            `<g transform="translate(${x} 486) scale(${s})">` +
            p('M-170 10Q-90 -50 0 -52 90 -50 170 10z', c[3]) +
            p('M-62 -48V-88H52V-48z', '#a9543c') +
            p('M-74 -84L-46 -134H36L64 -84z', '#5b4a39') +
            p('M36 -134L64 -84H10z', '#42352a') +
            p('M-40 -76h16v16h-16zM8 -76h16v16H8z', '#ffe1a0') +
            p('M78 -46q-4-60 18-74 24 16 18 74z', c[3]) +
            '</g>',
        )
        .join(''),
  },
  {
    colours: ['#2d4754', '#dd9470', '#7c6a70', '#4e434b', '#75604f', '#54443a'],
    horizon: (c) =>
      [
        [210, 1, -8],
        [1290, 1.25, 10],
        [760, 0.5, -5],
      ]
        .map(
          ([x, s, r]) =>
            `<g transform="translate(${x} 540) scale(${s}) rotate(${r})">` +
            p('M-190 -60Q-120 20 0 20 130 20 190 -90 120 -60 0 -58 -110 -56 -190 -60z', c[3]) +
            l('M-60 -56V-250M50 -58V-210', c[3], 9) +
            l('M-120 -200H-4M0 -160H100', c[3], 6) +
            p(
              'M-118 -198Q-90 -150 -112 -104L-66 -120V-198zM54 -158Q84 -130 74 -96L98 -158z',
              c[2],
            ) +
            l('M-130 -30L-120 6M-70 -40V14M0 -42V16M70 -46L64 12', c[2], 5) +
            '</g>',
        )
        .join(''),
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
  const { colours: c, horizon } = landscape;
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
    landscapeSvg(sky) + drifting('clouds', clouds) + landscapeSvg(land) + drifting('mist', mist)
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

/* Where something is hit: a jagged star */
export const impact = () =>
  `<svg viewBox="-50 -50 100 100" aria-hidden="true">${p('M0 -48L9 -16 34 -34 18 -8 48 0 18 9 32 34 8 17 0 48 -9 17 -34 33 -17 8 -48 0 -18 -9 -32 -33 -8 -17z', '#fff3cf')}${p('M0 -26L5 -8 19 -18 10 -4 27 0 10 5 17 19 5 9 0 27 -5 9 -19 18 -9 5 -27 0 -10 -5 -18 -18 -5 -9z', '#ff8468')}</svg>`;
