/* The white horse, which looks to the left. The rider sits on it, as an enemy and as a hero. */
import { darker, dots, l, lighter, o, p } from './draw.ts';

export function horse(a: string, b: string, eye: string): string {
  const hi = lighter(a, 0.55);
  const lo = darker(b, 0.35);
  const mane = '#f4f7f4';
  return (
    // Horse: legs with hooves and wet fetlocks
    l('M166 112Q196 120 188 158', mane, 9) +
    l('M168 116Q188 126 181 162M172 112Q200 122 195 152', '#c5d2d0', 2.4) +
    l('M58 138L42 190M80 142L84 190M132 140L126 190M150 134L170 186', b, 11) +
    l('M56 142L44 180M130 144L124 180', a, 3, 'opacity=".7"') +
    p(
      'M36 176Q44 170 50 178L46 186L42 181L38 187ZM77 177Q84 171 90 178L89 187L84 181L79 187ZM119 177Q126 171 133 178L131 187L126 181L121 187ZM160 174Q166 167 174 173L175 183L169 178L165 185Z',
      mane,
    ) +
    p(
      'M36 187H48V193H34ZM78 187H90V193H77ZM120 187H132V193H118ZM164 184L176 182L179 191H165Z',
      '#1c2526',
    ) +
    // Body and neck
    p('M40 120Q60 96 104 100Q146 92 166 112Q172 146 140 148H66Q40 146 40 120Z', a) +
    p('M166 112Q172 146 140 148H66Q56 148 50 142Q130 140 140 98Q158 102 166 112Z', b) +
    l('M150 106Q160 122 150 138M58 120Q54 134 64 142', lo, 2.2, 'opacity=".5"') +
    dots(
      [
        [146, 114, 2.4],
        [154, 124, 2],
        [140, 124, 1.8],
        [150, 132, 1.8],
        [72, 126, 2],
        [64, 130, 1.6],
      ],
      hi,
      'opacity=".7"',
    ) +
    p('M52 126Q30 90 36 64L10 74Q0 64 14 52L44 34Q66 40 72 74L80 112Z', a) +
    p('M72 74L80 112L60 122Q62 80 44 34Q66 40 72 74Z', b) +
    p('M44 34L42 18L52 34ZM50 36L56 22L58 42Z', a) +
    p('M44.500 31L44 24L48 32Z', '#c98f86') +
    l('M40 66Q38 90 54 118', hi, 2.6) +
    // Mane in strands
    p('M46 34Q86 40 84 84Q92 88 88 106Q70 66 46 34Z', mane) +
    p(
      'M54 38Q62 50 60 66Q66 62 66 54Q74 68 70 86Q78 80 77 70Q84 82 80 100L88 106Q92 88 84 84Q86 40 54 38Z',
      mane,
    ) +
    l('M56 42Q72 54 76 78M64 46Q80 62 82 90', '#b6c5c3', 2) +
    // Face, bridle
    eye +
    l('M26 48L38 48', lo, 2.4) +
    o(10, 62, 2.2, 1.8, lo) +
    l('M10 70Q17 69 22 64', lo, 2.2) +
    l('M22 47L26 68M36 40L41 65M24 57L39 52', '#5b3a22', 3) +
    l('M26 67Q60 92 96 92', '#5b3a22', 2.6) +
    dots(
      [
        [24, 57, 2.4],
        [39, 52, 2.2],
      ],
      '#d0a34d',
    )
  );
}
