/* The pictures on the cards of the rider, like those in src/card-art.ts. */
import { heroDrawing, l, o, p } from './art.ts';
import type { CardId } from './content.ts';
import { horse } from './horse.ts';
import {
  DAY,
  disc,
  dyke,
  EARTH,
  EARTH_DARK,
  EVENING,
  facing,
  figure,
  FOAM,
  GLOW,
  GRASS,
  GRASS_DARK,
  house,
  LANTERN,
  mirrored,
  mud,
  NIGHT,
  put,
  rain,
  sailor,
  SEA,
  sea,
  SEA_DARK,
  sky,
  speed,
  splash,
  STEEL,
  STEEL_DARK,
  STORM,
  storm,
  tufts,
  WOOD,
  WOOD_DARK,
} from './things.ts';

const RIDER = heroDrawing('rider');
const LIGHT = '#e9efee';
const SHADE = '#aebfc2';
const LEATHER = '#5a3d2a';
/* Without its rider, to the left like in src/horse.ts */
const HORSE = horse(LIGHT, SHADE, o(32, 54, 3.4, 3.8, '#10201f') + o(31, 53, 1, 1, '#fff'));
const MAN = sailor('#5d6f78', '#39474f');
/* Ground that flies past below */
const grass = (y: number) =>
  p(`M0 ${y}Q50 ${y - 8} 160 ${y - 2}V80H0z`, GRASS) +
  p(`M0 ${y + 10}Q70 ${y + 2} 160 ${y + 8}V80H0z`, GRASS_DARK);
const star = (x: number, y: number, size = 1) =>
  put(
    x,
    y,
    0,
    size,
    p('M0 -20L5 -7 18 -12 9 0 20 8 6 8 2 21 -4 8 -18 12 -9 1 -20 -7 -6 -7z', '#fff3cf') +
      p('M0 -10L3 -3 9 -5 5 1 9 5 2 4 0 10 -3 4 -9 5 -4 0 -9 -4 -3 -3z', '#ffb35c'),
  );
/* A leg from above the picture, with the hoof at x y */
const hoof = (x: number, y: number, lean: number, size = 1) =>
  put(
    x,
    y,
    lean,
    size,
    p('M-9 -70H9L8 -18H-8z', LIGHT) +
      p('M2 -70H9L8 -18H3z', SHADE) +
      p('M-8 -22Q-14 -12 -13 -6H13Q14 -12 8 -22z', '#f4f7f4') +
      l('M-7 -18L-9 -7M0 -18V-7M7 -18L9 -7', '#c5d2d0', 2) +
      p('M-12 -8H12L15 6H-15z', '#3a4447') +
      p('M3 -8H12L15 6H4z', '#1c2526') +
      l('M-10 -5H2', '#6d7b7f', 2),
  );
const shoe = (x: number, y: number, turn: number, size = 1) =>
  put(
    x,
    y,
    turn,
    size,
    l('M-11 14Q-22 -18 0 -19T11 14', STEEL_DARK, 8) + l('M-12 13Q-22 -17 -1 -19', STEEL, 3),
  );
const crop = (x: number, y: number, turn: number, size = 1) =>
  put(
    x,
    y,
    turn,
    size,
    l('M-50 0H-22', LEATHER, 8) +
      l('M-50 -2H-24', '#a8774a', 2.4) +
      l('M-26 0Q10 -6 48 2', '#3f291b', 4.4) +
      p('M46 -3Q60 -6 66 4Q56 10 46 6z', '#a8774a') +
      l('M-22 -5V5M-46 -5V5', '#e8b84a', 3),
  );
const curl = (x: number, y: number, size: number) =>
  put(
    x,
    y,
    0,
    size,
    p('M-60 40Q-58 -12 -14 -28Q22 -38 32 -14Q12 -22 2 -8Q-2 10 24 40z', SEA) +
      p('M2 -8Q-2 10 24 40H-20Q-26 10 2 -8z', SEA_DARK) +
      l('M-60 30Q-54 -12 -14 -28Q22 -38 32 -14Q12 -22 2 -8', FOAM, 4.5) +
      l('M-44 30Q-38 0 -12 -14', '#a6d8d8', 2.6),
  );

export const RIDER_ART = {
  cropStroke:
    sky(EVENING) +
    grass(66) +
    speed('M20 20Q66 2 116 20M26 30Q66 14 104 28') +
    crop(74, 34, 22, 1.05) +
    star(132, 52, 0.8),
  trotOn:
    sky(DAY) +
    dyke(54) +
    tufts([24, 68], [132, 70]) +
    figure(84, 70, 0.33, RIDER) +
    l('M36 30H52M30 40H48', '#fff', 2.4, 'opacity=".6"'),
  rideUp:
    sky(DAY) +
    disc(130, 20, 9) +
    grass(62) +
    house(140, 60, 0.45) +
    figure(58, 72, 0.36, RIDER, -5) +
    speed('M2 34H18M0 46H16M4 58H20') +
    l('M100 40H122M114 32L124 40 114 48', '#fff3cf', 4),
  hoofbeat:
    sky(STORM) +
    mud(58) +
    hoof(56, 54, 14, 0.95) +
    hoof(108, 60, -6, 0.95) +
    star(56, 64, 0.55) +
    star(108, 68, 0.6) +
    p('M28 58L34 50 38 60zM76 60L82 48 86 60zM130 62L138 52 140 64z', EARTH_DARK),
  stayInTheSaddle:
    p('M0 0H160V80H0z', '#33566a') +
    p('M0 46Q40 22 84 30T160 20V80H0z', LIGHT) +
    p('M0 64Q60 44 160 56V80H0z', SHADE) +
    p('M42 36Q44 12 58 14Q62 24 82 26Q104 26 112 8Q126 8 122 32Q118 48 84 48T42 36z', '#8a5f3d') +
    p('M58 14Q62 24 82 26Q104 26 112 8Q118 8 120 14Q112 34 84 36Q60 34 52 18z', '#b3814f') +
    l('M50 38Q84 48 116 34', '#3f291b', 2.2) +
    l('M80 46V60', LEATHER, 6) +
    l('M71 60H89V72H71z', STEEL, 4),
  dykeCrest:
    sky(EVENING) +
    disc(28, 22, 9) +
    sea(50) +
    p('M0 80L36 44H124L160 80z', GRASS) +
    p('M124 44L160 80H116L104 44z', GRASS_DARK) +
    l('M36 44H124', '#a3b866', 3) +
    figure(82, 46, 0.2, RIDER) +
    l('M22 62H138M10 74H150', '#6d8742', 1.8),
  flankRide:
    sky(DAY) +
    grass(56) +
    facing(118, 62, 0.16, MAN) +
    facing(136, 66, 0.18, MAN) +
    facing(102, 58, 0.14, MAN) +
    figure(58, 72, 0.33, RIDER, 4) +
    l('M70 72Q112 82 150 60', '#fff3cf', 4) +
    p('M144 54L156 56 150 67z', '#fff3cf'),
  callOut:
    p('M0 0H160V80H0z', '#33566a') +
    o(50, 44, 66, 46, '#4a7288') +
    put(
      56,
      44,
      0,
      1,
      mirrored(20, put(0, 0, 0, 0.86, `<g transform="translate(-36 -62)">${HORSE}</g>`)),
    ) +
    l('M112 30Q120 40 112 50M124 22Q138 40 124 58M136 14Q156 40 136 66', GLOW, 4),
  glancingBlow:
    p('M0 0H160V80H0z', '#4d2f30') +
    p('M0 80Q50 62 84 26T146 0H160V80z', '#73403a') +
    p('M12 62Q70 50 148 12Q92 62 12 62z', '#f6d3b0', 'opacity=".8"') +
    crop(86, 36, -24, 1) +
    l('M58 18L64 26M76 10L78 20M104 56L112 64M88 62L90 72', GLOW, 3),
  swerve:
    p('M0 0H160V80H0z', GRASS) +
    p('M30 80Q34 46 74 38T122 0H156Q150 46 104 58T76 80z', '#a98a62') +
    l('M52 76Q56 54 88 46T138 6', '#fff3cf', 3.4, 'stroke-dasharray="9 6"') +
    p('M130 12L142 -2 146 16z', '#fff3cf') +
    p('M18 30L30 8 44 30z', '#5b6a6b') +
    p('M30 8L44 30H32z', '#3d4a4c') +
    shoe(58, 66, 20, 0.36) +
    shoe(84, 47, 62, 0.36) +
    shoe(112, 34, 44, 0.36),
  pursue:
    sky(NIGHT) +
    disc(80, 18, 10) +
    grass(64) +
    figure(50, 74, 0.33, RIDER, 6) +
    figure(128, 70, 0.19, MAN, 10) +
    speed('M2 30H20M0 42H16M6 54H18M98 44H110M96 54H108'),
  drawRein:
    p('M0 0H160V80H0z', '#6b4a3a') +
    p('M0 20Q60 0 160 14V80H0z', '#8a6248') +
    l('M0 26Q40 30 72 42M160 20Q120 28 90 42', LEATHER, 7) +
    l('M0 24Q40 28 72 40M160 18Q120 26 90 40', '#a8774a', 2) +
    p('M62 32Q84 24 100 34Q106 48 98 60Q80 68 64 58Q56 46 62 32z', '#dba483') +
    p('M84 28Q96 30 100 34Q106 48 98 60Q90 64 82 64Q94 48 84 28z', '#b07a59') +
    l('M64 40H92M63 48H94M66 56H92', '#a87355', 2.4) +
    l('M72 62Q70 72 74 80M88 62Q92 72 88 80', LEATHER, 6),
  whipCrack:
    sky(STORM) +
    storm(12, '#25343c') +
    l('M6 72L40 50', LEATHER, 8) +
    l('M38 52Q70 20 92 40Q108 58 120 38Q124 30 122 24', '#3f291b', 4) +
    l('M38 50Q70 18 92 38', '#a8774a', 1.5) +
    star(122, 24, 1.05) +
    l('M148 12Q156 24 148 38M96 10Q90 18 94 26', GLOW, 3),
  rideDown:
    sky(STORM) +
    rain() +
    mud(64) +
    put(66, 62, -24, 0.4, `<g transform="translate(-100 -160)">${RIDER}</g>`) +
    figure(128, 64, 0.2, MAN, 62) +
    p('M96 68L104 56 108 70zM112 72L122 62 124 74z', EARTH) +
    star(106, 46, 0.6),
  catchBreath:
    sky(EVENING) +
    disc(126, 24, 12) +
    sea(50) +
    dyke(58) +
    mirrored(70, figure(70, 72, 0.32, HORSE)) +
    l('M108 30q8 -5 14 0t12 -2M110 40q8 -5 14 0', '#fff', 3, 'opacity=".75"') +
    tufts([24, 72], [130, 74]),
  overTheDitch:
    sky(DAY) +
    p('M0 54H58L70 80H0z', GRASS) +
    p('M160 54H104L92 80H160z', GRASS) +
    p('M50 54H58L70 80H58zM104 54H112L104 80H92z', GRASS_DARK) +
    p('M64 68H98L92 80H70z', SEA) +
    l('M64 68H98', FOAM, 2.4) +
    figure(80, 52, 0.25, RIDER, -12) +
    l('M30 46Q50 8 84 4', '#fff', 2.4, 'opacity=".5" stroke-dasharray="6 5"'),
  aboutTurn:
    p('M0 0H160V80H0z', GRASS_DARK) +
    o(80, 44, 66, 32, GRASS) +
    l('M30 54Q30 20 80 20T130 50', '#a98a62', 15) +
    p('M114 44H146L130 68z', '#a98a62') +
    figure(80, 72, 0.25, RIDER) +
    shoe(38, 38, 20, 0.34) +
    shoe(60, 22, 60, 0.34) +
    shoe(104, 22, 110, 0.34),
  thunderingHooves:
    sky(STORM) +
    storm(16, '#1f2d35') +
    p('M78 8L64 32H74L66 54L92 26H81L92 8z', GLOW) +
    mud(60) +
    hoof(24, 60, 8, 0.66) +
    hoof(52, 66, -6, 0.66) +
    hoof(108, 66, 6, 0.66) +
    hoof(138, 60, -8, 0.66) +
    l('M10 70H38M40 76H64M94 76H122M124 70H152', '#a58c78', 3),
  firmSeat:
    p('M0 0H160V80H0z', '#2d5863') +
    p('M0 54Q80 30 160 54V80H0z', LIGHT) +
    p('M0 68Q80 48 160 68V80H0z', SHADE) +
    p('M44 8H98L96 46Q112 54 114 68H76Q72 50 58 42z', '#3d4f58') +
    p('M78 8H98L96 46Q112 54 114 68H98Q92 46 76 40z', '#2a3840') +
    p('M74 64H114L124 78H74z', LEATHER) +
    l('M70 79H126', STEEL, 5) +
    l('M97 40V78', '#a8774a', 3) +
    p('M22 14L36 9 50 14V28Q48 38 36 44Q24 38 22 28z', STEEL) +
    p('M36 9L50 14V28Q48 38 36 44z', STEEL_DARK),
  spray:
    sky(DAY) +
    p('M0 58Q40 50 80 56T160 54V80H0z', SEA) +
    figure(76, 70, 0.33, RIDER) +
    splash(44, 70, 0.9) +
    splash(82, 72, 1) +
    splash(122, 70, 0.9) +
    p('M0 70Q40 62 80 70T160 68V80H0z', SEA_DARK) +
    l('M0 70Q40 62 80 70T160 68', FOAM, 3),
  digInTheSpurs:
    p('M0 0H160V80H0z', '#8d9fa3') +
    p('M0 0H160V60Q80 84 0 60z', LIGHT) +
    p('M0 46Q80 72 160 44V60Q80 84 0 60z', SHADE) +
    p('M84 0H116L112 40L142 54Q148 64 140 68H80z', LEATHER) +
    p('M104 0H116L112 40L142 54Q148 64 140 68H112Q96 40 104 0z', '#3f291b') +
    l('M84 52H64', STEEL_DARK, 7) +
    l('M84 50H66', STEEL, 3) +
    put(
      54,
      52,
      0,
      0.95,
      p(
        'M0 -17L4 -6 14 -11 8 -2 18 3 7 5 9 16 0 9 -9 16 -7 5 -18 3 -8 -2 -14 -11 -4 -6z',
        '#e8b84a',
      ) + o(0, 0, 3.4, 3.4, '#8a5f1e'),
    ) +
    l('M30 36L22 30M26 52H16M32 66L24 74', '#c9402a', 3.4),
  overTheDyke:
    sky(NIGHT) +
    disc(104, 30, 24) +
    sea(62) +
    p('M0 80L34 58H84L118 80z', GRASS) +
    p('M84 58L118 80H80L70 58z', GRASS_DARK) +
    figure(98, 54, 0.27, RIDER, -14) +
    l('M34 52Q50 30 72 24', '#fff', 2.4, 'opacity=".5"'),
  oneWithTheHorse:
    sky(EVENING) +
    o(80, 42, 46, 40, GLOW, 'opacity=".35"') +
    o(80, 42, 32, 29, GLOW, 'opacity=".5"') +
    figure(80, 74, 0.38, RIDER) +
    l('M18 20L30 28M12 42H26M18 64L30 56M142 20L130 28M148 42H134M142 64L130 56', '#fff3cf', 3.4),
  tireless:
    sky(NIGHT) +
    p('M0 46Q40 40 80 44T160 42V80H0z', '#223a34') +
    disc(132, 20, 9) +
    l('M0 74Q50 74 76 60T160 48', '#a98a62', 7) +
    figure(84, 64, 0.24, RIDER) +
    shoe(20, 74, 80, 0.28) +
    shoe(40, 71, 76, 0.28) +
    shoe(132, 52, 72, 0.28) +
    put(150, 44, 0, 0.4, LANTERN),
  raceTheFlood:
    sky(STORM) +
    rain() +
    mud(64) +
    curl(42, 42, 1.05) +
    figure(114, 74, 0.31, RIDER, 4) +
    p('M0 80V68Q40 60 78 72L92 80z', FOAM),
  intoTheBreach:
    sky(NIGHT) +
    storm(12, '#142630') +
    p('M0 80V34H44L60 54 54 80z', GRASS_DARK) +
    p('M160 80V34H122L108 56 114 80z', GRASS_DARK) +
    p('M0 34H44L50 42H0zM160 34H122L117 42H160z', GRASS) +
    p('M50 80Q46 44 84 40Q118 44 118 80z', SEA) +
    p('M60 80Q66 58 84 56Q104 58 110 80z', SEA_DARK) +
    l('M50 76Q48 46 84 40Q116 44 118 76M66 74Q72 60 84 58', FOAM, 4) +
    figure(80, 56, 0.25, RIDER, 16) +
    splash(92, 74, 0.8),
  lastOnTheDyke:
    sky(STORM) +
    storm(12, '#25343c') +
    rain() +
    p('M0 44Q12 36 24 44T48 44 72 44 96 44 120 44 160 44V80H0z', SEA_DARK) +
    l('M0 44Q12 36 24 44T48 44 72 44 96 44 120 44 160 44', FOAM, 3) +
    p('M26 80Q40 56 62 54H104Q126 56 138 80z', GRASS) +
    p('M104 54Q126 56 138 80H108Q114 64 104 54z', GRASS_DARK) +
    figure(82, 57, 0.25, RIDER) +
    l('M124 62V38', WOOD_DARK, 4) +
    l('M123 62V39', WOOD, 1.5) +
    put(124, 40, 0, 0.42, LANTERN),
} satisfies Partial<Record<CardId, string>>;
