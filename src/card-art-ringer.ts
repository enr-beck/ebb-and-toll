/* The pictures on the cards of the ringer, like those in src/card-art.ts. */
import { heroDrawing, l, o, p, spriteDrawing } from './art.ts';
import type { CardId } from './content.ts';
import {
  bell,
  book,
  DAY,
  disc,
  EVENING,
  figure,
  flame,
  FOAM,
  GLOW,
  mud,
  NIGHT,
  put,
  rain,
  SEA,
  sea,
  SEA_DARK,
  SHIP,
  sky,
  speed,
  STEEL_DARK,
  STORM,
  storm,
  WOOD,
  WOOD_DARK,
} from './things.ts';

const BRONZE = '#d0a34d';
const BRONZE_DARK = '#93702c';
const TONE = '#fff3cf';
const DUSK = ['#47426c', '#6f6896'] as const;
const DEEP = ['#2a2745', '#3f3a63'] as const;
const RINGER = heroDrawing('ringer');

/* Sound to both sides of something at x y */
const sound = (x: number, y: number, from: number, count = 2, tone = TONE) =>
  Array.from({ length: count }, (_, i) => {
    const far = from + i * 12;
    const high = 10 + i * 6;
    return l(
      `M${x - far} ${y - high}Q${x - far - 8} ${y} ${x - far} ${y + high}M${x + far} ${y - high}Q${x + far + 8} ${y} ${x + far} ${y + high}`,
      tone,
      3,
      `opacity="${1 - i * 0.25}"`,
    );
  }).join('');
/* The head of the note is at x y */
const note = (x: number, y: number, size = 1, tone = TONE) =>
  put(
    x,
    y,
    0,
    size,
    o(0, 0, 6, 4.4, tone, 'transform="rotate(-20)"') +
      l('M5 -2V-27', tone, 2.6) +
      p('M4 -28Q8 -20 15 -17Q17 -12 13 -6Q13 -14 4 -17z', tone),
  );
const beam = (y: number, from = 30, to = 130) =>
  p(`M${from} ${y}H${to}V${y + 7}H${from}z`, WOOD_DARK) +
  p(`M${from} ${y}H${to}V${y + 2.5}H${from}z`, WOOD);
const ghost = (x: number, y: number, size: number) =>
  figure(x, y, size, spriteDrawing('ghost', ['#c6d2e2', '#8590b0']));
const candle = (x: number, y: number, height: number) =>
  o(x, y - height - 5, 12, 12, GLOW, 'opacity=".2"') +
  p(`M${x - 3} ${y}V${y - height}H${x + 3}V${y}z`, '#efe6cc') +
  `<g transform="translate(${x} ${y - height})">${flame(0.2)}</g>`;
const clock = (x: number, y: number, r: number) =>
  o(x, y, r, r, BRONZE_DARK) +
  o(x, y, r * 0.86, r * 0.86, '#f2ead2') +
  Array.from({ length: 12 }, (_, i) =>
    put(x, y, i * 30, r / 30, l('M0 -23V-19', '#6b5a3a', i % 3 ? 1.8 : 3.4)),
  ).join('');

export const RINGER_ART = {
  toll: sky(DUSK) + beam(2, 52, 108) + bell(80, 52, 1.02) + sound(80, 36, 40, 2),
  hum:
    sky(EVENING) +
    mud(60) +
    figure(46, 70, 0.33, RINGER) +
    note(90, 44, 0.8) +
    note(112, 34, 0.95) +
    note(138, 42, 0.75),
  clapperBlow:
    sky(DUSK) +
    p('M22 62Q52 16 110 8Q72 36 44 70z', TONE, 'opacity=".4"') +
    l('M40 68L96 32', BRONZE_DARK, 8) +
    l('M40 66L94 31', BRONZE, 3.5) +
    o(104, 27, 17, 17, BRONZE_DARK) +
    o(102, 25, 14.5, 14.5, BRONZE) +
    o(97, 19, 4, 3, '#fbe6ae') +
    p('M128 30L136 14 138 26 152 20 143 33 154 44 140 40 134 54z', TONE),
  ringOut:
    sky(DAY) +
    beam(0, 40, 120) +
    l('M62 7V18M98 7V18', WOOD_DARK, 5) +
    l('M110 6Q120 36 112 80', '#d8c8a0', 2.8) +
    put(80, 12, 24, 1, bell(0, 40, 0.95)) +
    note(24, 34, 0.85, '#fff') +
    note(142, 32, 0.85, '#fff'),
  bronzeShield:
    sky(DEEP) +
    o(80, 38, 34, 34, BRONZE_DARK) +
    o(79, 36, 31, 31, BRONZE) +
    p('M79 5A31 31 0 0179 67Q100 38 79 5z', BRONZE_DARK, 'opacity=".6"') +
    `<circle cx="79" cy="36" r="24" fill="none" stroke="${BRONZE_DARK}" stroke-width="2.4"/>` +
    put(79, 50, 0, 0.62, bell(0, 0, 1) + l('M-30 5H30', '#5b4318', 3)) +
    l('M54 22Q60 13 70 10', '#fbe6ae', 3.4) +
    sound(80, 36, 42, 2),
  dissonance:
    p('M0 0H160V80H0z', '#4a2a48') +
    p('M0 46L30 34 52 50 84 30 112 48 138 32 160 44V80H0z', '#6e3a58') +
    bell(80, 50, 0.85) +
    p('M80 16L86 26 79 32 87 42 82 54 84 42 76 33 82 26z', '#3a1f38') +
    l('M44 20L36 28 46 34 34 42 44 50M28 14L18 26 30 34 16 46 28 56', '#f08a6a', 3) +
    l('M116 20L124 28 114 34 126 42 116 50M132 14L142 26 130 34 144 46 132 56', '#f08a6a', 3),
  scale:
    sky(DUSK) +
    l('M0 52Q80 62 160 32M0 43Q80 53 160 23M0 34Q80 44 160 14M0 25Q80 35 160 5', '#a9a4c4', 1.6) +
    note(28, 55, 0.95) +
    note(64, 50, 0.95) +
    note(98, 42, 0.95) +
    note(130, 31, 0.95),
  calmBeforeTheStorm:
    sky(DAY) +
    p('M160 0H92Q84 12 98 18Q100 30 118 28Q130 38 146 30Q154 34 160 30z', '#46565f') +
    p('M160 0H116Q112 10 126 14Q136 24 160 18z', '#2f3d46') +
    p('M0 46H160V80H0z', '#5fa09f') +
    l('M14 56H56M76 62H124M104 53H146M30 66H62', '#a6d2cc', 2) +
    put(46, 46, 0, 0.75, SHIP) +
    l('M34 52H62M38 56H56', '#3a6f72', 2),
  echoOfTheFlood:
    sky(NIGHT) +
    [0, 1, 2]
      .map((i) => {
        const x = i * 36;
        return `<g opacity="${1 - i * 0.28}">${p(`M${112 - x} 80Q${104 - x} 20 ${134 - x} 14Q${158 - x} 12 ${156 - x} 34Q${144 - x} 24 ${136 - x} 36Q${134 - x} 56 ${160 - x} 80z`, i === 1 ? '#327a80' : SEA)}${p(`M${134 - x} 14Q${158 - x} 12 ${156 - x} 34Q${144 - x} 22 ${120 - x} 26Q${126 - x} 16 ${134 - x} 14z`, FOAM)}</g>`;
      })
      .reverse()
      .join('') +
    p('M0 64Q20 58 40 64T80 64 120 64 160 64V80H0z', SEA_DARK) +
    l('M0 64Q20 58 40 64T80 64 120 64 160 64', FOAM, 2),
  vespers:
    sky(EVENING) +
    disc(34, 40, 13) +
    p('M0 58Q60 46 160 56V80H0z', '#58723a') +
    p('M86 60V34H130V60z', '#e8e2d0') +
    p('M80 36L90 20H126L136 36z', '#4d3b2e') +
    p('M66 60V22H88V60z', '#f3eede') +
    p('M62 24L77 -2 92 24z', '#3f5561') +
    p('M77 -2L92 24H80z', '#2c3d47') +
    p('M73 40Q73 30 77 30T81 40zM98 50V42Q102 36 106 42V50zM114 50V42Q118 36 122 42V50z', GLOW) +
    o(77, 36, 15, 14, GLOW, 'opacity=".22"') +
    note(140, 24, 0.55) +
    note(48, 20, 0.55),
  deathKnell:
    sky(NIGHT) +
    disc(130, 18, 11) +
    p('M0 60Q60 48 160 58V80H0z', '#223a34') +
    l('M56 62V8M104 62V8', WOOD_DARK, 5) +
    beam(4, 48, 112) +
    bell(80, 46, 0.85) +
    p('M14 66V44Q14 34 25 34T36 44V66zM122 68V48Q122 40 131 40T140 48V68z', '#8d9791') +
    p('M28 34Q36 36 36 44V66H29zM134 40Q140 42 140 48V68H134z', '#626f6c') +
    l('M24 42V54M19 46H29M130 47V57M126 50H134', '#4d5a59', 2.4),
  reverberation:
    sky(DEEP) +
    `<g opacity=".25">${bell(126, 50, 1)}</g><g opacity=".5">${bell(98, 50, 1)}</g>` +
    bell(66, 50, 1.05) +
    l('M24 18Q14 34 24 52M10 10Q-4 34 10 60', TONE, 3),
  stormBells:
    sky(STORM) +
    storm(18, '#25343c') +
    rain() +
    put(50, 14, 22, 0.85, bell(0, 40, 1)) +
    put(112, 14, -22, 0.85, bell(0, 40, 1)) +
    p('M86 6L70 34H80L74 60 94 28H84L94 6z', GLOW) +
    sea(66),
  resonance:
    sky(DUSK) +
    [34, 26, 18]
      .map(
        (r, i) =>
          `<circle cx="80" cy="26" r="${r + 8}" fill="none" stroke="${TONE}" stroke-width="2.4" opacity="${0.25 + i * 0.2}"/>`,
      )
      .join('') +
    l('M70 6V30Q70 42 80 42T90 30V6', BRONZE, 7) +
    l('M90 6V30Q90 42 80 42', BRONZE_DARK, 7) +
    l('M80 42V68', BRONZE, 7) +
    speed('M60 8V26M100 8V26'),
  hourBell:
    p('M0 0H80V80H0z', DAY[1]) +
    p('M80 0H160V80H80z', NIGHT[0]) +
    disc(26, 24, 11) +
    o(134, 24, 10, 10, '#e8e2d0') +
    o(139, 21, 9, 9, NIGHT[0]) +
    o(116, 12, 1.3, 1.3, '#fff') +
    o(146, 46, 1.3, 1.3, '#fff') +
    p('M44 80V18Q80 -18 116 18V80H104V24Q80 0 56 24V80z', '#8d9791') +
    p('M80 0Q100 2 116 18V80H104V24Q94 12 80 11z', '#626f6c') +
    bell(80, 56, 0.9),
  canon:
    sky(EVENING) +
    mud(60) +
    `<g opacity=".45">${figure(116, 66, 0.27, RINGER)}</g><g opacity=".7">${figure(80, 68, 0.3, RINGER)}</g>` +
    figure(40, 70, 0.33, RINGER) +
    note(66, 20, 0.6) +
    note(102, 18, 0.55) +
    note(138, 20, 0.5),
  bronzeSkin:
    sky(DEEP) +
    p('M0 80V52L54 34 70 54 22 80z', '#5d5794') +
    l('M52 50L92 36', BRONZE_DARK, 23) +
    l('M52 47L92 33', BRONZE, 17) +
    p('M86 22Q98 12 112 18Q122 24 118 38Q114 50 100 50Q88 48 86 36z', BRONZE) +
    p('M112 18Q122 24 118 38Q114 50 100 50Q110 38 104 16z', BRONZE_DARK) +
    l('M92 26H108M92 34H110', BRONZE_DARK, 2) +
    l('M58 41L84 32', '#fbe6ae', 3) +
    p('M128 30L140 12 140 25 154 20 145 33 156 44 142 41 138 54z', TONE),
  wardingWords:
    sky(DEEP) +
    o(80, 30, 50, 32, '#9fd8d0', 'opacity=".16"') +
    `<circle cx="80" cy="27" r="24" fill="none" stroke="#9fd8d0" stroke-width="2.6"/>` +
    put(
      80,
      35,
      0,
      0.55,
      p('M0 -40Q20 -38 21 -14Q22 -2 30 4H-30Q-22 -2 -21 -14Q-20 -38 0 -40z', '#d9f4ee') +
        o(0, 9, 5, 5, '#d9f4ee'),
    ) +
    l('M48 14L38 8M44 28H32M112 14L122 8M116 28H128', '#9fd8d0', 2.6) +
    o(26, 16, 1.8, 1.8, '#d9f4ee') +
    o(20, 40, 1.4, 1.4, '#d9f4ee') +
    o(136, 18, 1.8, 1.8, '#d9f4ee') +
    o(140, 42, 1.4, 1.4, '#d9f4ee') +
    book(80, 64, 1.35),
  fallSilent:
    sky(NIGHT) +
    mud(58) +
    put(
      78,
      58,
      0,
      1.05,
      bell(0, 0, 1) +
        p('M-25 -14Q0 -4 25 -14L30 4H-30z', '#c9c3d8') +
        p('M25 -14L30 4H10Q18 -4 14 -10z', '#9b94b4') +
        l('M-23 -14Q0 -4 24 -14', '#7d76a0', 2.6),
    ) +
    `<g opacity=".3">${note(28, 38, 0.8)}${note(128, 38, 0.8)}</g>` +
    l('M22 46L46 14M122 46L146 14', '#c9372a', 3, 'opacity=".8"'),
  bellCasting:
    p('M0 0H160V80H0z', '#2a1c19') +
    p('M0 62H160V80H0z', '#463029') +
    o(92, 46, 58, 36, '#ff9a4a', 'opacity=".2"') +
    p('M64 66Q70 56 72 46Q74 26 96 26T120 46Q122 56 128 66z', '#6b5248') +
    p('M74 66Q80 54 81 46Q83 36 96 36T111 46Q112 54 118 66z', '#ffb648') +
    p('M10 2H54L48 24Q32 32 16 24z', STEEL_DARK) +
    p('M14 2H50L48 9H16z', '#ffcf70') +
    p('M48 6Q94 4 98 36H90Q86 14 48 14z', '#ffb648') +
    o(72, 30, 1.6, 1.6, GLOW) +
    o(110, 18, 1.6, 1.6, GLOW) +
    o(118, 30, 1.3, 1.3, GLOW) +
    o(82, 24, 1.3, 1.3, GLOW),
  ghostChoir:
    sky(DEEP) +
    ghost(38, 70, 0.27) +
    ghost(122, 70, 0.27) +
    ghost(80, 72, 0.33) +
    note(58, 20, 0.6) +
    note(104, 18, 0.6) +
    note(14, 26, 0.5) +
    note(142, 26, 0.5),
  tideSong:
    sky(NIGHT) +
    disc(132, 18, 11) +
    p(
      'M60 80Q76 56 96 50Q124 40 118 28Q112 20 104 28Q102 10 122 12Q144 18 138 44Q136 60 160 62V80z',
      SEA,
    ) +
    l(
      'M60 80Q76 56 96 50Q124 40 118 28Q112 20 104 28Q102 10 122 12Q144 18 138 44Q136 60 160 62',
      FOAM,
      2.4,
    ) +
    p('M0 62Q40 54 78 70V80H0z', '#a98a62') +
    figure(34, 68, 0.3, RINGER) +
    note(76, 40, 0.65) +
    note(90, 24, 0.6),
  hora:
    sky(EVENING) +
    disc(80, 34, 24, '#ffe7b8') +
    beam(2, 10, 150) +
    l('M16 8V80M144 8V80', WOOD_DARK, 5) +
    bell(44, 40, 0.62) +
    bell(116, 40, 0.62) +
    bell(80, 54, 0.95),
  requiem:
    sky(DEEP) +
    p('M0 62H160V80H0z', '#211e38') +
    o(80, 34, 60, 36, GLOW, 'opacity=".12"') +
    figure(80, 70, 0.36, spriteDrawing('organ', ['#8f7fb0', '#5d4f80'])) +
    candle(24, 64, 20) +
    candle(36, 66, 12) +
    candle(124, 66, 12) +
    candle(136, 64, 20),
  eternalTone:
    sky(DUSK) +
    o(80, 38, 66, 34, GLOW, 'opacity=".14"') +
    l('M80 38Q58 10 40 22T40 54 80 38Q102 10 120 22T120 54 80 38z', BRONZE_DARK, 10) +
    l('M80 36Q58 8 40 20T40 52 80 36Q102 8 120 20T120 52 80 36z', BRONZE, 6) +
    note(43, 42, 0.55) +
    note(115, 42, 0.55),
  twelveStrokes:
    sky(NIGHT) +
    Array.from({ length: 12 }, (_, i) => put(80, 36, i * 30, 1, l('M0 -36V-44', GLOW, 3.4))).join(
      '',
    ) +
    clock(80, 36, 32) +
    l('M80 36V14', '#22312f', 4) +
    l('M81 36V22', '#22312f', 5) +
    o(80, 36, 3.4, 3.4, '#22312f'),
  memento:
    sky(DEEP) +
    p('M0 60H160V80H0z', WOOD_DARK) +
    p('M0 60H160V63H0z', WOOD) +
    p('M36 42Q34 18 58 18T80 42Q80 48 74 50V60H42V50Q36 48 36 42z', '#ece6d2') +
    p('M64 19Q80 22 80 42Q80 48 74 50V60H64Q74 40 64 19z', '#bdb59a') +
    o(50, 41, 5.5, 6, '#2a2745') +
    o(66, 41, 5.5, 6, '#2a2745') +
    p('M58 47L61 53H55z', '#2a2745') +
    l('M50 56V60M58 56V60M66 56V60', '#8f876c', 1.6) +
    p('M96 12H126V17H96zM96 55H126V60H96z', BRONZE) +
    p(
      'M99 17H123Q123 30 113 36Q123 42 123 55H99Q99 42 109 36Q99 30 99 17z',
      '#c6dcdc',
      'opacity=".6"',
    ) +
    p('M102 25H120Q118 31 111 35Q104 31 102 25zM101 55Q103 46 111 45T121 55z', GLOW) +
    l('M111 35V46', GLOW, 1.6) +
    candle(142, 60, 16),
  note:
    sky(DUSK) +
    o(80, 36, 46, 34, GLOW, 'opacity=".14"') +
    note(72, 54, 1.65) +
    l('M20 30H48M14 42H40M116 30H144M122 42H148', '#a9a4c4', 2),
} satisfies Partial<Record<CardId, string>>;
