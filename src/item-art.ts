/* Pictures of relics, brews, loot and companions, 64 x 64 */
import { l, o, p } from './art.ts';
import { dots } from './draw.ts';
import { type BrewId, BREWS, type CompanionId, type RelicId } from './content.ts';
import {
  barrel,
  bell,
  FOAM,
  GLOW,
  GRASS,
  LANTERN,
  medal,
  OYSTERCATCHER,
  put,
  sailor,
  SEA,
  SEA_DARK,
  SPADE,
  STEEL,
  STEEL_DARK,
  WOOD,
  WOOD_DARK,
  woman,
} from './things.ts';

const picture = (drawing: string) =>
  `<svg class="thing" viewBox="0 0 64 64" aria-hidden="true">${drawing}</svg>`;
const ring = (x: number, y: number, r: number, stroke: string, width: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;

const INK = '#22312f';
const GOLD = '#e0ad45';
const GOLD_DARK = '#a3731f';
const SILVER = '#e4ebea';
const BONE = '#efe6cc';
const BONE_DARK = '#c4b48c';
const RED = '#e2492f';
const RED_DARK = '#a32d1b';

/* ---------- Relics ---------- */

const coinOf = (light: string, dark: string, inside: string) =>
  o(32, 33, 25, 25, dark) + o(31, 32, 22, 22, light) + inside;
const RELIC_ART: Record<RelicId, string> = {
  heirloomSpade: put(25, 60, 20, 0.88, SPADE) + l('M37 22l7 3', GOLD, 4),
  wreckersLamp: put(32, 34, 0, 1.45, LANTERN),
  tuningFork:
    l('M21 6V26Q21 36 32 36T43 26V6', STEEL_DARK, 7) +
    l('M20 6V26Q20 35 31 35', STEEL, 3) +
    l('M32 36V58', STEEL_DARK, 7) +
    l('M12 10q-5 8 0 16M52 10q5 8 0 16', GOLD, 2.6),
  soundingPole:
    l('M18 58L42 6', '#a8452f', 7) +
    l('M21 51L25 43M29 34L33 26M37 17L41 9', '#f3ecd8', 7) +
    l('M17 56L40 7', '#fff', 1.4, 'opacity=".5"') +
    p('M13 54L23 59 18 64 12 61z', STEEL_DARK) +
    l('M6 50q5 -5 10 0t10 0 10 0 10 0 10 0', '#3f8f92', 4) +
    l('M40 32l10 4M46 44l8 -3', GOLD, 2.6),
  silverSpur:
    l('M14 10Q8 36 30 40Q52 36 50 10', STEEL_DARK, 8) +
    l('M13 10Q8 34 29 38Q48 35 49 11', SILVER, 4) +
    l('M31 40V50', STEEL_DARK, 6) +
    p(
      'M31 42L34 48 41 46 38 52 44 56 37 57 37 64 31 60 25 64 25 57 18 56 24 52 21 46 28 48z',
      GOLD,
    ) +
    o(31, 54, 3, 3, GOLD_DARK) +
    l('M8 12H20M43 12H55', '#6b4a33', 6) +
    dots(
      [
        [14, 12, 1.8],
        [49, 12, 1.8],
      ],
      GOLD,
    ),
  amber:
    p('M14 40Q8 22 24 12Q44 6 53 24Q58 44 40 54Q20 58 14 40z', '#e39a2e') +
    p('M53 24Q58 44 40 54Q28 56 20 50Q46 46 53 24z', '#b56a17') +
    p('M19 32Q20 20 31 16Q26 24 25 34z', '#ffd98a') +
    l('M34 32l8 6M38 30v10M33 38l9-4', '#5d3210', 2),
  horseshoe:
    l('M20 52Q8 12 32 11T44 52', '#4c5a5f', 12) +
    l('M20 51Q9 13 32 12', '#8b9a9e', 4) +
    [
      [17, 42],
      [15, 29],
      [22, 17],
      [42, 17],
      [49, 29],
      [47, 42],
    ]
      .map(([x = 0, y = 0]) => o(x, y, 1.8, 1.8, '#1d2729'))
      .join(''),
  whalebone:
    l('M17 47L47 17', BONE_DARK, 11) +
    l('M16 45L45 16', BONE, 8) +
    o(12, 44, 7, 7, BONE) +
    o(20, 53, 7, 7, BONE_DARK) +
    o(43, 11, 7, 7, BONE) +
    o(53, 20, 7, 7, BONE_DARK),
  conch:
    p('M8 30Q10 10 32 12Q52 14 57 34Q44 30 38 42Q32 56 14 52Q24 44 8 30z', '#e7b79a') +
    p('M57 34Q44 30 38 42Q32 56 14 52Q36 50 36 34Q42 24 57 34z', '#b9735a') +
    l('M15 24Q26 24 30 36M22 16Q34 18 36 30M33 13Q42 18 43 27', '#fbe2cf', 3),
  potOfTar:
    l('M16 22Q32 -4 48 22', STEEL_DARK, 3) +
    p('M12 24H52Q56 54 32 56Q8 54 12 24z', '#465357') +
    p('M36 24H52Q56 54 32 56Q46 46 36 24z', '#2a3437') +
    o(32, 24, 21, 6, '#5f6e72') +
    o(32, 24, 17, 4, '#120f10') +
    p('M18 25Q20 42 24 25z', '#120f10'),
  seaChest:
    p('M8 30Q8 12 22 12H44Q56 12 56 30z', WOOD) +
    p('M44 12Q56 12 56 30H42Q44 18 36 12z', WOOD_DARK) +
    p('M8 30H56V52H8z', WOOD) +
    p('M42 30H56V52H42z', WOOD_DARK) +
    l('M7 31H57M18 13V52M46 13V52', '#3c4a4a', 4) +
    p('M27 26H37V39H27z', GOLD) +
    o(32, 32, 2, 2.6, INK),
  shipsBiscuit:
    p('M12 14H52V50H12z', '#d9b27a') +
    p('M52 14V50H12L20 44H45V14z', '#b0854e') +
    [22, 32, 42]
      .map((x) => [22, 32, 42].map((y) => o(x - 1, y - 1, 2, 2, '#7b5a32')).join(''))
      .join(''),
  tideClock:
    o(32, 34, 25, 25, GOLD_DARK) +
    o(32, 34, 20, 20, BONE) +
    p('M12 36Q18 30 25 36T38 36 52 36Q50 54 32 54T12 36z', SEA) +
    l('M32 34V19M32 34L42 28', INK, 3) +
    o(32, 34, 2.6, 2.6, INK) +
    p('M28 4H36V11H28z', GOLD),
  gullFeather:
    p('M12 56Q8 22 50 6Q58 34 22 48z', '#f4f6f1') +
    p('M12 56Q34 40 50 6Q58 34 22 48z', '#b7c4c5') +
    p('M50 6Q54 16 50 25L40 17z', '#33474b') +
    l('M10 60Q24 38 44 16', '#6f7f82', 2.2),
  rustyNail: put(
    32,
    32,
    38,
    1,
    p('M-4 -18H4L1 30H-1z', '#a8643a') +
      p('M1 -18H4L1 30H0z', '#6d3b20') +
      p('M-11 -25H11V-17H-11z', '#c07a48') +
      p('M3 -25H11V-17H3z', '#8a4f2c'),
  ),
  saltBarrel:
    barrel(32, 58, 1.5) +
    o(32, 17, 17, 6, WOOD_DARK) +
    p('M17 17Q24 4 32 7Q42 3 47 17Q32 24 17 17z', '#f6faf9') +
    p('M36 7Q44 6 47 17Q40 21 34 21z', '#c6d5d6'),
  ironHand:
    p(
      'M18 58V38L10 27Q9 21 16 23L21 29V12Q24 7 27 12V9Q30 4 33 9V11Q36 7 39 12V16Q43 13 45 18V42L42 58z',
      '#8b9a9e',
    ) +
    p('M39 16Q43 13 45 18V42L42 58H31Q40 42 39 16z', '#56666b') +
    l('M27 12V28M33 11V28M39 15V28', '#3f4d52', 2) +
    l('M17 46H45M18 52H43', GOLD, 3),
  foghorn:
    p('M8 27L40 20 56 8V54L40 42 8 37z', GOLD) +
    p('M8 33L40 32 56 32V54L40 42 8 37z', GOLD_DARK) +
    o(56, 31, 5, 23, '#5b4318') +
    p('M4 24H11V40H4z', INK),
  sandpiper:
    l('M27 42L24 58M35 42L37 58M20 58H28M33 58H42', '#8a5a2c', 2.6) +
    p('M10 34Q20 18 38 24Q42 8 50 14Q56 20 47 28Q46 44 30 44Q18 44 10 34z', '#a98a63') +
    p('M10 34Q24 46 46 30Q44 44 30 44Q18 44 10 34z', '#f1ebdc') +
    l('M52 18L63 23', INK, 2.6) +
    o(48, 17, 1.8, 1.8, INK),
  caulkingHammer: put(
    32,
    32,
    32,
    1,
    l('M0 -8V30', WOOD, 6) +
      p('M-25 -20H25V-6H-25z', WOOD_DARK) +
      p('M-25 -20H-17V-6H-25zM17 -20H25V-6H17z', STEEL) +
      p('M-17 -20H17V-14H-17z', WOOD),
  ),
  trainOilLamp:
    o(50, 20, 15, 15, GLOW, 'opacity=".3"') +
    p('M8 34H40L56 28Q54 48 36 50H22Q10 48 8 34z', '#b98a4a') +
    p('M40 34L56 28Q54 48 36 50H30Q42 46 40 34z', '#7d5626') +
    l('M10 36Q0 30 8 24T16 32', '#b98a4a', 4) +
    p('M18 50H38L42 57H14z', '#7d5626') +
    p('M53 28Q45 22 53 9Q61 22 53 28z', '#ffb347') +
    p('M53 27Q49 23 53 17Q57 23 53 27z', '#fff8e0'),
  coralComb:
    p('M9 30Q10 11 32 11T55 30z', '#ee7f6a') +
    p('M36 11Q54 13 55 30H42Q44 18 36 11z', '#bd4b3d') +
    l('M12 30V54M20 30V54M28 30V54M36 30V54M44 30V54M52 30V54', '#d9604e', 4.4) +
    l('M20 24Q24 15 32 18M40 25Q42 20 38 17', '#ffd0c2', 2.4),
  hagStone:
    `<path fill="#9aa5a3" fill-rule="evenodd" d="M10 36Q8 14 30 10Q54 10 55 32Q54 54 30 55Q12 53 10 36zM26 30a8 7 0 1016 0a8 7 0 10-16 0z"/>` +
    `<path fill="#6a7674" fill-rule="evenodd" d="M55 32Q54 54 30 55Q20 54 15 48Q46 50 50 20Q55 25 55 32z"/>` +
    l('M34 24Q32 8 42 2M34 24Q38 12 50 6', '#a8452f', 2.6),
  boneDice:
    put(
      23,
      38,
      -12,
      1,
      p('M-15 -15H15V15H-15z', BONE) +
        p('M8 -15H15V15H-15V9H8z', BONE_DARK) +
        o(-8, -8, 2.6, 2.6, INK) +
        o(-3, -3, 2.6, 2.6, INK) +
        o(2, 2, 2.6, 2.6, INK),
    ) +
    put(
      45,
      22,
      16,
      0.8,
      p('M-15 -15H15V15H-15z', BONE) +
        p('M8 -15H15V15H-15V9H8z', BONE_DARK) +
        o(-8, -8, 3, 3, INK) +
        o(2, 2, 3, 3, INK),
    ),
  dykeLedger:
    p('M14 12H50V52H14z', BONE) +
    p('M42 12H50V52H42z', BONE_DARK) +
    p('M10 7H54V15H10zM10 49H54V57H10z', WOOD) +
    p('M42 7H54V15H42zM42 49H54V57H42z', WOOD_DARK) +
    l('M20 22H36M20 28H40M20 34H33', '#7b6443', 2.2) +
    o(36, 42, 5, 5, RED),
  brassButton: coinOf(
    GOLD,
    GOLD_DARK,
    ring(31, 32, 16, GOLD_DARK, 2) +
      [26, 36].map((x) => o(x, 27, 2.6, 2.6, '#5b4318') + o(x, 37, 2.6, 2.6, '#5b4318')).join(''),
  ),
  deadMansLantern:
    o(32, 34, 27, 27, '#8fe0c8', 'opacity=".28"') +
    l('M23 16Q32 0 41 16', INK, 3) +
    p('M18 20L24 13H40L46 20zM16 50H48V57H16z', INK) +
    p('M20 20H44V50H20z', '#a8ead4') +
    p('M24 34Q24 24 32 24T40 34Q40 39 37 40V45H27V40Q24 39 24 34z', '#f6fff9') +
    o(29, 34, 2.4, 3, INK) +
    o(35, 34, 2.4, 3, INK) +
    l('M20 20V50M44 20V50', INK, 3),
  churchSilver:
    p('M16 8H48Q50 32 32 34Q14 32 16 8z', SILVER) +
    p('M38 8H48Q50 32 32 34Q42 26 38 8z', '#9fb0b1') +
    p('M29 33H35V48H29z', '#9fb0b1') +
    p('M18 56Q20 47 32 47T46 56z', SILVER) +
    l('M32 13V26M27 18H37', GOLD_DARK, 3),
  heartOfTheSea:
    p('M32 57Q4 36 8 20Q12 6 24 9Q31 11 32 19Q34 9 43 9Q56 9 56 22Q56 38 32 57z', '#3fa3a5') +
    p('M43 9Q56 9 56 22Q56 38 32 57Q50 30 43 9z', SEA_DARK) +
    l('M11 30Q18 23 25 30T39 30 54 29', FOAM, 3) +
    o(20, 18, 4, 3, '#c9f1ea'),
  parishBookOf1362:
    p('M12 8H48V56H12z', '#7a3526') +
    p('M48 8L54 12V58H18L12 56H48z', BONE_DARK) +
    p('M12 8H19V56H12z', '#4f1f16') +
    l('M34 18V42M26 26H42', GOLD, 4) +
    l('M48 20H54M48 44H54', GOLD, 4),
  stormGlass:
    p('M22 14H42V22Q50 30 48 46Q46 54 32 54T16 46Q14 30 22 22z', '#a9ccd0') +
    p('M16 38Q24 33 32 38T48 38V46Q46 54 32 54T16 46z', '#3c5660') +
    p('M35 28L26 41H32L28 51 40 37H33z', GLOW) +
    p('M24 5H40V14H24z', WOOD) +
    p('M12 54H52V59H12z', WOOD_DARK) +
    l('M22 26Q19 32 20 36', '#fff', 2.6),
  klabautermann:
    p('M16 58Q14 34 32 32Q50 34 48 58z', '#4d6f7a') +
    p('M48 58Q50 34 32 32Q42 42 40 58z', '#2c4650') +
    o(32, 28, 13, 14, '#e3b590') +
    p('M18 28Q20 52 32 52T46 28Q40 38 32 36Q24 38 18 28z', '#d8402c') +
    p('M14 22Q20 2 46 8Q42 12 50 22Q32 16 14 22z', GOLD) +
    p('M46 8Q42 12 50 22Q42 18 36 18Q42 12 38 7z', GOLD_DARK) +
    o(27, 27, 1.9, 2.3, INK) +
    o(37, 27, 1.9, 2.3, INK) +
    l('M36 41L48 45', WOOD_DARK, 3),
  crownOfMud:
    p('M10 50V20L22 32 32 12 42 32 54 20V50z', '#8d6f56') +
    p('M32 12L42 32 54 20V50H34z', '#5d4636') +
    p('M10 44H54V52H10z', '#6f5543') +
    o(32, 36, 4, 4, '#8fe0c8') +
    p('M14 52Q16 62 19 52zM34 52Q37 64 40 52z', '#5d4636'),
  shipsWheel:
    l('M32 3V61M3 32H61M11.500 11.500L52.500 52.500M52.500 11.500L11.500 52.500', WOOD_DARK, 4.4) +
    ring(32, 32, 18, WOOD, 7) +
    ring(32, 32, 21, WOOD_DARK, 1.6) +
    o(32, 32, 7, 7, GOLD) +
    o(32, 32, 3, 3, GOLD_DARK),
  shroud:
    p('M12 58Q10 10 32 8Q54 10 52 58L45 51 38 58 32 51 26 58 19 51z', '#dfe6e2') +
    p('M52 58Q54 10 32 8Q46 20 42 54L45 51z', '#a5b3b2') +
    p('M22 30Q22 18 32 18T42 30Q42 40 32 42Q22 40 22 30z', '#22312f') +
    o(28, 29, 2.2, 2.6, '#8fe0c8') +
    o(36, 29, 2.2, 2.6, '#8fe0c8'),
  sealOfEdomsharde:
    p('M20 38L14 60 24 55 29 62 34 40zM44 38L50 60 40 55 35 62 30 40z', RED_DARK) +
    o(32, 28, 23, 22, RED_DARK) +
    o(31, 27, 20, 19, RED) +
    ring(31, 27, 14, RED_DARK, 2) +
    p('M23 34V23H27V19H35V23H39V34z', '#ffc9a8'),
  sunkenAnvil:
    p('M6 18H56V26Q44 28 42 36L48 50H18L24 36Q20 28 6 18z', '#8b9a9e') +
    p('M36 18H56V26Q44 28 42 36L48 50H32Q38 34 36 18z', '#56666b') +
    p('M12 50H54V57H12z', '#3f4d52') +
    l('M22 20Q18 30 24 36M28 49Q31 42 28 36', GRASS, 3.4) +
    o(46, 13, 2, 2, '#c9f1ea') +
    o(51, 7, 3, 3, '#c9f1ea'),
  moonstone:
    o(32, 32, 27, 27, '#b9d8ea', 'opacity=".3"') +
    o(32, 33, 20, 22, '#8fb4cc') +
    o(30, 31, 17, 19, '#d6e9f3') +
    p('M35 17Q20 24 24 38Q29 48 40 45Q29 38 35 17z', '#fff'),
  eyeOfTheDeep:
    p('M3 32Q32 -2 61 32Q32 64 3 32z', '#d9efe6') +
    o(32, 32, 16, 16, SEA) +
    o(32, 32, 12, 12, SEA_DARK) +
    p('M32 21Q37 32 32 43Q27 32 32 21z', '#0c1213') +
    o(38, 26, 3, 3, '#fff') +
    l('M3 32Q32 -2 61 32', '#22444a', 4),
  biikeEmber:
    o(32, 36, 27, 25, '#ff9a4a', 'opacity=".3"') +
    p('M8 44Q10 26 28 24Q50 20 56 40Q56 56 34 57Q12 57 8 44z', '#3a2a24') +
    p('M14 44Q18 32 30 31Q46 29 50 42Q46 51 32 51Q18 51 14 44z', '#e2703a') +
    p('M22 43Q26 36 33 37Q42 38 43 43Q38 47 31 47Q24 47 22 43z', '#ffcf70') +
    l('M18 34L28 42 26 52M40 29L37 40 48 47', '#3a2a24', 2.6) +
    p('M22 24Q14 14 24 4Q23 12 30 15Q31 21 27 25zM40 23Q35 16 42 9Q48 16 45 25z', '#ffb347'),
  bailiffsStaff:
    l('M14 59L42 17', WOOD_DARK, 7) +
    l('M13 58L41 16', WOOD, 3.4) +
    l('M22 47L27 50M32 32L37 35', GOLD, 4) +
    p('M36 20L40 4 46 12 56 8 53 19 61 26 47 30z', GOLD) +
    p('M47 30L61 26 53 19 56 8 50 16z', GOLD_DARK) +
    o(46, 19, 4, 4, RED),
  ringOfTheNameless:
    ring(32, 39, 17, GOLD_DARK, 8) +
    ring(31, 38, 17, GOLD, 4.6) +
    p('M20 20L26 9H38L44 20 32 29z', '#3c5660') +
    p('M32 29L44 20 38 9 34 20z', '#22313a') +
    l('M32 13V23M28 17H36', SILVER, 2.4) +
    l('M15 46q3 7 9 9', '#fff3c4', 2.6),
};
export const relicPicture = (id: RelicId) => picture(RELIC_ART[id]);

/* ---------- Brews and loot ---------- */

/* Every drink has a vessel of its own, so that the colour is not all that tells them apart */
const JUG =
  p('M25 6H39V18Q51 26 50 42Q50 58 32 58T14 42Q13 26 25 18z', 'currentColor') +
  p('M39 18Q51 26 50 42Q50 58 32 58Q44 46 36 18z', '#0005') +
  l('M39 12Q56 14 48 28', '#0006', 4) +
  p('M25 2H39V10H25z', WOOD);
const FLASK =
  p('M26 8H38V26L52 50Q54 58 46 58H18Q10 58 12 50L26 26z', '#dfeceb') +
  p('M21 36H43L50 49Q52 56 45 56H19Q12 56 14 49z', 'currentColor') +
  p('M38 36H43L50 49Q52 56 45 56H34Q44 50 38 36z', '#0004') +
  p('M24 3H40V10H24z', WOOD) +
  l('M25 30L18 42', '#fff', 2.6);
const BOTTLE =
  p('M26 8H38V20Q48 24 48 34V58H16V34Q16 24 26 20z', 'currentColor') +
  p('M38 20Q48 24 48 34V58H36Q42 34 38 20z', '#0005') +
  p('M16 36H42V50H16z', BONE) +
  p('M25 3H39V10H25z', WOOD) +
  l('M22 27V33', '#fff', 3);
const cup = (drink: string) =>
  l('M46 24Q62 24 56 38Q52 46 44 44', BONE_DARK, 5) +
  p('M10 20H50Q50 52 36 54H24Q10 52 10 20z', BONE) +
  p('M40 20H50Q50 52 36 54H30Q42 44 40 20z', BONE_DARK) +
  o(30, 20, 20, 5, 'currentColor') +
  drink;
const BREW_ART: Record<BrewId, string> = {
  doubleGrain: BOTTLE + l('M29 48V38M29 42l-5 -3M29 42l5 -3M29 46l-5 -3M29 46l5 -3', GOLD_DARK, 2),
  stiffGrog: cup(l('M22 14q-4 -5 0 -10M34 14q-4 -5 0 -10', '#fff', 2.6, 'opacity=".7"')),
  teaPunch: cup(
    p('M26 20a9 9 0 0118 0z', '#f4d35e') + l('M35 20V12M35 20L29 14M35 20L41 14', '#fff6d0', 1.4),
  ),
  codLiverOil: BOTTLE + p('M20 43Q27 36 34 43L39 39V47L34 43Q27 50 20 43z', SEA_DARK),
  squidInk: JUG + p('M24 34Q24 26 32 26T40 34V40H24z', INK) + l('M26 40v7M32 40v8M38 40v7', INK, 3),
  jellyfishJuice:
    FLASK + p('M26 46Q26 40 32 40T38 46z', '#fff') + l('M28 46v5M32 46v6M36 46v5', '#fff', 1.6),
  powderFlask:
    p('M44 12Q60 30 44 48Q28 60 10 50Q30 48 36 34Q40 24 36 14z', 'currentColor') +
    p('M44 12Q60 30 44 48Q28 60 10 50Q42 50 44 12z', '#0005') +
    p('M34 6H48V15H34z', GOLD) +
    l('M41 6Q40 -1 48 3', '#5b4318', 2.4) +
    o(51, 5, 4, 4, '#ff9a4a') +
    o(51, 5, 2, 2, '#fff8e0'),
  bottledFlood: FLASK + l('M15 44Q21 38 27 44T39 44 49 45', FOAM, 3),
};
export const brewPicture = (id: BrewId) =>
  `<span style="color:${BREWS[id].colour}">${picture(BREW_ART[id])}</span>`;

const thaler = (x: number, y: number) =>
  o(x, y + 3, 11, 5, GOLD_DARK) + o(x, y, 11, 5, GOLD) + o(x, y, 7, 2.8, '#c78f2e');
const log = (x: number, y: number, turn: number) =>
  put(
    x,
    y,
    turn,
    1,
    l('M-20 0H18', WOOD_DARK, 12) +
      l('M-20 -2H18', WOOD, 7) +
      o(20, 0, 4.5, 6, '#d9ae7c') +
      o(20, 0, 2, 3, WOOD),
  );
const LOOT = {
  bell: bell(32, 46, 0.95),
  thalers: [
    [20, 50],
    [44, 50],
    [44, 43],
    [20, 43],
    [32, 54],
    [32, 47],
    [32, 40],
    [32, 33],
  ]
    .map(([x = 0, y = 0]) => thaler(x, y))
    .join(''),
  loot:
    thaler(48, 54) +
    p('M22 16H40L37 24Q52 34 50 48Q49 58 38 58H22Q11 58 11 48Q10 34 25 24z', '#c9a468') +
    p('M40 16L37 24Q52 34 50 48Q49 58 38 58H32Q46 42 34 24L36 16z', '#94713f') +
    l('M23 24H39', RED, 4) +
    o(28, 42, 7, 7, GOLD) +
    o(28, 42, 4, 4, GOLD_DARK),
  wood: log(28, 52, -3) + log(34, 41, 5) + log(29, 29, -8) + l('M20 21L22 58', '#d8c8a0', 3),
};
export const lootPicture = (kind: keyof typeof LOOT) => picture(LOOT[kind]);

/* ---------- Companions ---------- */

/* Drawn like the figures, 200 high, but only the head and shoulders show */
const bust = (ground: string, drawing: string) =>
  medal(ground, `<g transform="translate(-34 -2) scale(.64)">${drawing}</g>`);
const PORTRAITS: Record<CompanionId, string> = {
  nisPuk: bust(
    '#2d5863',
    sailor('#6b7a4a', '#454f30') + p('M70 46Q82 -4 128 4Q118 14 132 48Q100 32 70 46z', '#d8402c'),
  ),
  wiebke: bust('#d99a76', woman('#5f8f8c', '#3b6668', '#3c2a22')),
  ole: bust(
    '#8a4a2c',
    p('M40 190Q40 84 100 78Q160 84 160 190z', '#6b4a33') +
      p('M70 90H130V190H70z', '#3b2a20') +
      o(102, 52, 24, 26, '#d6a07c') +
      p('M76 50Q76 96 104 96Q130 94 128 50Q118 66 102 62Q88 66 76 50z', '#2b211c') +
      p('M76 46Q78 22 104 22T130 46Q104 34 76 46z', '#2b211c') +
      o(112, 50, 3, 3.6, INK) +
      o(97, 50, 3, 3.6, INK) +
      l('M88 42H102M108 42H120', '#2b211c', 4),
  ),
  momme: bust(
    SEA,
    p('M46 190Q40 90 66 50Q78 20 102 20T138 50Q164 90 158 190z', '#8b9a9e') +
      p('M138 50Q164 90 158 190H112Q140 110 118 24Q132 30 138 50z', '#5f6e72') +
      o(102, 74, 22, 15, '#c3cdcc') +
      o(102, 65, 8, 5.5, INK) +
      l('M102 70V78Q94 84 88 79M102 78Q110 84 116 79', INK, 2.4) +
      l('M86 74L64 68M86 78L64 80M118 74L140 68M118 78L140 80', '#e9efe9', 2) +
      o(82, 50, 7, 8, '#0c1213') +
      o(122, 50, 7, 8, '#0c1213') +
      o(84, 47, 2.4, 2.4, '#fff') +
      o(124, 47, 2.4, 2.4, '#fff'),
  ),
  ekke: bust(
    '#1f4652',
    p('M44 190Q46 92 100 80Q156 92 156 190z', '#3f8f92') +
      p('M156 190Q156 92 100 80Q130 110 122 190z', SEA_DARK) +
      o(102, 54, 23, 26, '#8fc4ab') +
      p('M74 50Q70 120 100 134Q134 120 130 50Q118 74 102 70Q86 74 74 50z', '#d5e6d2') +
      p('M114 70Q126 66 130 50Q134 120 100 134Q118 110 114 70z', '#9dbba6') +
      p('M72 44L70 12 86 28 101 4 116 28 134 12 130 44Q102 30 72 44z', GOLD) +
      p('M101 4L116 28 134 12 130 44Q118 38 108 37z', GOLD_DARK) +
      o(112, 55, 3, 3.6, INK) +
      o(96, 55, 3, 3.6, INK),
  ),
  hark: bust(
    '#a9b9b4',
    p('M46 190Q46 90 100 80Q154 90 154 190z', '#2b3338') +
      p('M154 190Q154 90 100 80Q126 110 120 190z', '#171d20') +
      p('M84 80H118L112 92H92zM92 90H100V118H88zM102 90H110L114 118H102z', '#f6faf9') +
      p('M76 56Q70 22 102 20Q134 22 128 56L122 66V44Q100 38 82 44V66z', '#d5dcdb') +
      o(102, 56, 20, 24, '#e3b590') +
      p('M82 48Q86 28 104 28T124 48Q104 38 82 48z', '#d5dcdb') +
      o(112, 57, 2.8, 3.4, INK) +
      o(98, 57, 2.8, 3.4, INK) +
      l('M92 49l9 2M118 49l-9 2M98 70H110', '#8a5a44', 2.6),
  ),
  gesche: bust(
    '#8a5a4c',
    woman('#7a3f52', '#4f2634', '#8a4a24') +
      // A white kerchief, as married to her business, and the quill behind her ear
      p('M72 92Q64 18 104 14Q140 18 134 92L124 84Q130 44 106 34Q84 36 82 84z', '#f0e8d4') +
      p('M112 15Q140 22 134 92L124 84Q130 48 112 15z', '#c3b89c') +
      l('M78 76Q76 42 96 24', '#fff', 2.4) +
      l('M130 62L158 20', '#f4f7f4', 3) +
      p('M144 42Q146 22 164 10Q166 30 150 44z', '#f4f7f4'),
  ),
  jelle: bust(
    '#4f6a78',
    p('M54 190Q52 104 100 96Q148 104 146 190z', '#a8773a') +
      p('M146 190Q148 104 100 96Q126 124 118 190z', '#74502a') +
      p('M78 98L100 122L122 98z', '#efe3c6') +
      p('M88 80H112V100H88z', '#c9946e') +
      o(100, 58, 24, 26, '#e3b590') +
      p('M112 34Q126 42 124 62Q120 78 106 84Q120 58 112 34z', '#c9946e', 'opacity=".8"') +
      dots(
        [
          [86, 66, 4.5],
          [115, 66, 4.5],
        ],
        '#e0806a',
        'opacity=".5"',
      ) +
      p('M72 62Q66 20 102 22Q138 24 128 62Q122 42 110 42Q104 50 96 42Q84 42 72 62z', '#e0b860') +
      p('M112 23Q138 30 128 62Q122 42 110 42z', '#b3873a') +
      l('M80 38Q86 28 98 28', '#f6dc9a', 2.6) +
      o(92, 57, 3, 3.8, INK) +
      o(110, 57, 3, 3.8, INK) +
      dots(
        [
          [91, 55.6, 1],
          [109, 55.6, 1],
        ],
        '#fff',
      ) +
      // The flute of clay, and both hands on it
      `<g transform="rotate(24 102 76)">${p('M98 72H170V82H98z', '#b8694a')}${p('M98 78H170V82H98z', '#7f4330')}${dots(
        [
          [120, 76, 2],
          [132, 76, 2],
          [144, 76, 2],
          [156, 76, 2],
        ],
        '#4a2418',
      )}</g>` +
      o(122, 90, 8, 7, '#e3b590') +
      o(144, 101, 8, 7, '#c9946e'),
  ),
  piet: medal('#9fc2c0', `<g transform="translate(-74 -28) scale(.7)">${OYSTERCATCHER}</g>`),
};
export const companionPicture = (id: CompanionId) => PORTRAITS[id];
