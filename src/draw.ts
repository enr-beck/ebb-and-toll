/* Tools for all drawings, as SVG. The light comes from the top left. */
export const p = (d: string, fill: string, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
export const o = (x: number, y: number, rx: number, ry: number, fill: string, more = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
export const l = (d: string, stroke: string, width: number, more = '') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const SHINE = 'rgba(255,255,255,.28)';
export const DARK = '#10201f';
export const eye = (x: number, y: number, r = 5, white = '#fbf6dc') =>
  o(x, y, r, r, white) +
  o(x - r * 0.25, y + r * 0.1, r * 0.5, r * 0.55, DARK) +
  o(x - r * 0.42, y - r * 0.18, r * 0.16, r * 0.16, '#fff');
export const glow = (x: number, y: number, r = 4, fill = '#ffd9a0') =>
  o(x, y, r * 2, r * 2, fill, 'opacity=".25"') + o(x, y, r, r, fill);

/* A colour like #a8543a, moved towards another one */
const mix = (colour: string, to: number, share: number) =>
  '#' +
  [1, 3, 5]
    .map((i) => {
      const value = parseInt(colour.slice(i, i + 2), 16);
      return Math.round(value + (to - value) * share)
        .toString(16)
        .padStart(2, '0');
    })
    .join('');
export const lighter = (colour: string, share = 0.25) => mix(colour, 255, share);
export const darker = (colour: string, share = 0.3) => mix(colour, 0, share);

/* The same small thing at several places */
export const dots = (places: readonly (readonly number[])[], fill: string, more = '') =>
  places.map(([x = 0, y = 0, r = 2]) => o(x, y, r, r * 0.8, fill, more)).join('');
/* Scattered, but the same every time */
export function scatter(
  count: number,
  seed: number,
  draw: (random: () => number, i: number) => string,
) {
  let state = seed;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: count }, (_, i) => draw(random, i)).join('');
}
