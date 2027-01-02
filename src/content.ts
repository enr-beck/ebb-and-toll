/* Everything there is to find in the game: cards, relics, enemies, events and so on, without their texts,
   which are in src/lang/. What they do is written with the functions of src/rules.ts. */
import type { SpriteId } from './sprites.ts';
import {
  addBrew,
  addCard,
  addCompanion,
  addRelic,
  affect,
  affectAll,
  attack,
  attackAll,
  attackRandom,
  bellStrike,
  block,
  cardPool,
  changeMaxLife,
  createInHand,
  damage,
  damageAll,
  discardRandom,
  draw,
  drawRelic,
  fadeBurdens,
  fadeRandom,
  fight,
  gain,
  gainBlock,
  gainChime,
  gainEnergy,
  gainLoot,
  gainThalers,
  gainMomentum,
  gainUndertow,
  heal,
  healInFight,
  holdTide,
  hurt,
  isEbb,
  isFlood,
  isGallop,
  living,
  offerCards,
  pick,
  pilotTide,
  random,
  retrieve,
  run,
  shiftWater,
  spendAllLoot,
  spendLoot,
  spendMomentum,
  spendUndertow,
  swapHand,
  swapCard,
  turnTide,
  upgradeHand,
  upgradeRandom,
  wound,
  type Enemy,
  type Status,
} from './rules.ts';

/* ---------- Names of everything ---------- */
export type CardId =
  | 'strike'
  | 'cropStroke'
  | 'trotOn'
  | 'rideUp'
  | 'hoofbeat'
  | 'stayInTheSaddle'
  | 'dykeCrest'
  | 'flankRide'
  | 'callOut'
  | 'glancingBlow'
  | 'swerve'
  | 'pursue'
  | 'drawRein'
  | 'whipCrack'
  | 'rideDown'
  | 'catchBreath'
  | 'overTheDitch'
  | 'aboutTurn'
  | 'thunderingHooves'
  | 'firmSeat'
  | 'spray'
  | 'digInTheSpurs'
  | 'overTheDyke'
  | 'oneWithTheHorse'
  | 'tireless'
  | 'raceTheFlood'
  | 'intoTheBreach'
  | 'lastOnTheDyke'
  | 'oarStroke'
  | 'turnOfTheStream'
  | 'rapids'
  | 'risingWater'
  | 'fallingWater'
  | 'soundingLine'
  | 'withyStrike'
  | 'heaveTo'
  | 'wake'
  | 'castOff'
  | 'makeFast'
  | 'slackWater'
  | 'undercurrent'
  | 'crossSea'
  | 'pentUpWater'
  | 'shoal'
  | 'pilotage'
  | 'counterCurrent'
  | 'localWaters'
  | 'secondStream'
  | 'breakers'
  | 'maelstrom'
  | 'neapTide'
  | 'moonTurn'
  | 'throughTheStorm'
  | 'mistressOfTheTide'
  | 'homePort'
  | 'guard'
  | 'spadeThrust'
  | 'laySod'
  | 'sandbags'
  | 'stakeThrust'
  | 'shoulderCharge'
  | 'clodOfClay'
  | 'pileDriver'
  | 'dykeInspection'
  | 'floodWall'
  | 'sweepingBlow'
  | 'dykeBreach'
  | 'palisade'
  | 'turf'
  | 'lawOfTheSpade'
  | 'dykeOrDepart'
  | 'raiseTheTerp'
  | 'mudTrench'
  | 'stormWatch'
  | 'counterPressure'
  | 'offshoreWind'
  | 'theGoldenRing'
  | 'whiteHorseRide'
  | 'dykeOfTheCentury'
  | 'dykeSacrifice'
  | 'solidGround'
  | 'oakStakes'
  | 'nightWatch'
  | 'grapplingHook'
  | 'throwSalt'
  | 'shortKnife'
  | 'doubleCut'
  | 'plunder'
  | 'brine'
  | 'duckAway'
  | 'falseLight'
  | 'saltInTheWound'
  | 'kitbag'
  | 'fence'
  | 'flotsam'
  | 'smugglersPath'
  | 'payday'
  | 'pickle'
  | 'causticSurf'
  | 'fogBank'
  | 'ambush'
  | 'nimbleFingers'
  | 'keelhaul'
  | 'bribe'
  | 'rightOfWreck'
  | 'saltDesert'
  | 'lastRaid'
  | 'boardAndSeize'
  | 'blackSails'
  | 'goldFever'
  | 'saltCrystal'
  | 'toll'
  | 'hum'
  | 'clapperBlow'
  | 'ringOut'
  | 'bronzeShield'
  | 'dissonance'
  | 'scale'
  | 'calmBeforeTheStorm'
  | 'echoOfTheFlood'
  | 'vespers'
  | 'deathKnell'
  | 'reverberation'
  | 'stormBells'
  | 'resonance'
  | 'hourBell'
  | 'canon'
  | 'bronzeSkin'
  | 'wardingWords'
  | 'fallSilent'
  | 'bellCasting'
  | 'ghostChoir'
  | 'tideSong'
  | 'hora'
  | 'requiem'
  | 'eternalTone'
  | 'twelveStrokes'
  | 'memento'
  | 'note'
  | 'lanternLight'
  | 'turnOfTheTide'
  | 'sailorsYarn'
  | 'atAnchor'
  | 'stonesThrow'
  | 'carawaySchnapps'
  | 'squall'
  | 'compass'
  | 'mudflatWalker'
  | 'seaLegs'
  | 'springTide'
  | 'furyOfTheSea'
  | 'eyeOfTheStorm'
  | 'driftNet'
  | 'bowWave'
  | 'sandbank'
  | 'dropBallast'
  | 'twoFaces'
  | 'driftwoodClub'
  | 'overboard'
  | 'beachFire'
  | 'allHandsOnDeck'
  | 'callAcrossTheFlats'
  | 'lastLight'
  | 'lunarPull'
  | 'mud'
  | 'wetBoots'
  | 'regret'
  | 'oldDebt'
  | 'homesickness';
export type StatusId =
  | 'strength'
  | 'footing'
  | 'breach'
  | 'numb'
  | 'brittle'
  | 'salt'
  | 'stakes'
  | 'ward'
  | 'mending'
  | 'turf'
  | 'goldenRing'
  | 'reserve'
  | 'foresight'
  | 'solidGround'
  | 'flotsam'
  | 'surf'
  | 'nimble'
  | 'wreckRight'
  | 'blackSails'
  | 'reverb'
  | 'resonance'
  | 'hourBell'
  | 'bronzeSkin'
  | 'eternalTone'
  | 'memento'
  | 'beachFire'
  | 'lunarPull'
  | 'compass'
  | 'flatsWalker'
  | 'seaLegs'
  | 'localWaters'
  | 'secondStream'
  | 'breakers'
  | 'neapTide'
  | 'mistressOfTheTide'
  | 'homePort'
  | 'firmSeat'
  | 'spray'
  | 'catchBreath'
  | 'oneWithTheHorse'
  | 'tireless';
export type RelicId =
  | 'heirloomSpade'
  | 'wreckersLamp'
  | 'tuningFork'
  | 'soundingPole'
  | 'silverSpur'
  | 'amber'
  | 'horseshoe'
  | 'whalebone'
  | 'conch'
  | 'potOfTar'
  | 'seaChest'
  | 'shipsBiscuit'
  | 'tideClock'
  | 'gullFeather'
  | 'rustyNail'
  | 'saltBarrel'
  | 'ironHand'
  | 'foghorn'
  | 'sandpiper'
  | 'caulkingHammer'
  | 'trainOilLamp'
  | 'coralComb'
  | 'hagStone'
  | 'boneDice'
  | 'dykeLedger'
  | 'brassButton'
  | 'deadMansLantern'
  | 'churchSilver'
  | 'heartOfTheSea'
  | 'parishBookOf1362'
  | 'stormGlass'
  | 'klabautermann'
  | 'crownOfMud'
  | 'shipsWheel'
  | 'shroud'
  | 'sealOfEdomsharde'
  | 'sunkenAnvil'
  | 'moonstone'
  | 'eyeOfTheDeep'
  | 'biikeEmber'
  | 'bailiffsStaff'
  | 'ringOfTheNameless';
export type BrewId =
  | 'doubleGrain'
  | 'stiffGrog'
  | 'teaPunch'
  | 'codLiverOil'
  | 'squidInk'
  | 'jellyfishJuice'
  | 'powderFlask'
  | 'bottledFlood';
export type CompanionId =
  'nisPuk' | 'wiebke' | 'ole' | 'momme' | 'ekke' | 'hark' | 'piet' | 'gesche' | 'jelle';
export type BuildingId =
  | 'smithy'
  | 'chapel'
  | 'smokehouse'
  | 'beacon'
  | 'netHut'
  | 'herbGarden'
  | 'generalStore'
  | 'sluice'
  | 'boathouse'
  | 'boardwalk';
export type OmenId =
  | 'racingTides'
  | 'denseFog'
  | 'leanYear'
  | 'oldDebts'
  | 'fullNets'
  | 'breedingSeason'
  | 'barrenCoast'
  | 'buildingSeason';
export type EnemyId =
  | 'shoreCrab'
  | 'lugworm'
  | 'stormGull'
  | 'lionsManeJelly'
  | 'gonger'
  | 'oldEdibleCrab'
  | 'lostWalker'
  | 'mudPrince'
  | 'dykeRat'
  | 'plunderer'
  | 'saltWitch'
  | 'drownedOx'
  | 'tidewayEel'
  | 'riderOnTheWhiteHorse'
  | 'skeletonHorse'
  | 'burrowerKing'
  | 'stormMother'
  | 'drownedSailor'
  | 'giantClam'
  | 'stingray'
  | 'youngKraken'
  | 'privateerCaptain'
  | 'figurehead'
  | 'diver'
  | 'motherOfWrecks'
  | 'beachBailiff'
  | 'bogOak'
  | 'willOTheWisp'
  | 'bogBody'
  | 'antlerGhost'
  | 'leech'
  | 'rootWoman'
  | 'wolfOfStrand'
  | 'monkInTheMire'
  | 'drownedGuard'
  | 'facelessMerchant'
  | 'choirOfTheDrowned'
  | 'towerEel'
  | 'organ'
  | 'hangmanOfRungholt'
  | 'blankeHans'
  | 'dykeLordOfRungholt'
  | 'voiceBeneathTheTower'
  | 'townGuard'
  | 'merchantOfRungholt'
  | 'cantor'
  | 'reveller'
  | 'leapingWave'
  | 'sowInNightcap'
  | 'tideGate'
  | 'bellFounder';
export type EventId =
  | 'tideway'
  | 'porridge'
  | 'footprints'
  | 'altar'
  | 'sealedChest'
  | 'freshWater'
  | 'forge'
  | 'deadGamblers'
  | 'children'
  | 'pilot'
  | 'stillPool'
  | 'peddler'
  | 'siren'
  | 'refugees'
  | 'register'
  | 'twelveStrokes'
  | 'twoLights'
  | 'market'
  | 'lookout'
  | 'ownGrave'
  | 'sickbed'
  | 'sunkenTowers'
  | 'lastShip'
  | 'sluiceGate'
  | 'lastMass'
  | 'dreamer'
  | 'heiress'
  | 'flute';
/* Halligen that are on no chart until the water lays open the way to them */
export type IsleId = 'birds' | 'biike' | 'bailiff' | 'nameless';
export const ACHIEVEMENT_IDS = [
  'mudPrince',
  'wrecks',
  'win',
  'winWarden',
  'winWrecker',
  'winRinger',
  'winPilot',
  'winRider',
  'allEndings',
  'allLanterns',
  'smallDeck',
  'largeDeck',
  'unscathed',
  'groundSwell',
  'village',
  'storm4',
  'storm8',
  'allIsles',
  'bellFounder',
  'whiteHorse',
] as const;
export type AchievementId = (typeof ACHIEVEMENT_IDS)[number];
/* Hints that appear once, when what they explain comes up for the first time */
export const LESSON_IDS = ['cards', 'relic', 'companion', 'call', 'terp'] as const;
export type LessonId = (typeof LESSON_IDS)[number];
/* What is true behind the game */
export type TruthId =
  | 'flood1362'
  | 'rungholt'
  | 'terps'
  | 'freshWater'
  | 'spadeLaw'
  | 'saltPeat'
  | 'bogBodies'
  | 'strand'
  | 'whaling'
  | 'bells'
  | 'sow'
  | 'blankeHans'
  | 'whiteHorse'
  | 'gonger'
  | 'nisPuk'
  | 'ekke'
  | 'klabautermann'
  | 'willOTheWisp'
  | 'harbour'
  | 'shoreLaw'
  | 'gravestones'
  | 'harkOlufs'
  | 'stormGlass'
  | 'mermaid'
  | 'hagStone'
  | 'mejerMap'
  | 'busch'
  | 'finds'
  | 'church'
  | 'will'
  | 'ballad'
  | 'daily'
  | 'seaDyke'
  | 'sodHouses';
/* Those with a picture drawn after an original */
export const ORIGINAL_IDS = [
  'rungholt',
  'strand',
  'klabautermann',
  'mejerMap',
  'will',
  'busch',
] as const satisfies TruthId[];
export type OriginalId = (typeof ORIGINAL_IDS)[number];
export type EndingId = 'dyke' | 'sea' | 'watch' | 'voice';

/* ---------- Heroes ---------- */
export type HeroId = 'warden' | 'wrecker' | 'ringer' | 'pilot' | 'rider';
interface Hero {
  life: number;
  relic: RelicId;
  deck: CardId[];
  /* Has to be achieved before it can be chosen */ unlockedBy?: AchievementId;
}
export const HEROES: Record<HeroId, Hero> = {
  warden: {
    life: 80,
    relic: 'heirloomSpade',
    deck: [
      'strike',
      'strike',
      'strike',
      'strike',
      'guard',
      'guard',
      'guard',
      'guard',
      'spadeThrust',
      'laySod',
    ],
  },
  wrecker: {
    life: 76,
    relic: 'wreckersLamp',
    unlockedBy: 'mudPrince',
    deck: [
      'strike',
      'strike',
      'strike',
      'strike',
      'guard',
      'guard',
      'guard',
      'guard',
      'grapplingHook',
      'throwSalt',
    ],
  },
  ringer: {
    life: 76,
    relic: 'tuningFork',
    unlockedBy: 'wrecks',
    deck: [
      'strike',
      'strike',
      'strike',
      'strike',
      'guard',
      'guard',
      'guard',
      'guard',
      'toll',
      'hum',
    ],
  },
  pilot: {
    life: 76,
    relic: 'soundingPole',
    unlockedBy: 'bellFounder',
    deck: [
      'strike',
      'strike',
      'strike',
      'strike',
      'guard',
      'guard',
      'guard',
      'guard',
      'oarStroke',
      'turnOfTheStream',
    ],
  },
  rider: {
    life: 76,
    relic: 'silverSpur',
    unlockedBy: 'whiteHorse',
    deck: [
      'strike',
      'strike',
      'strike',
      'strike',
      'guard',
      'guard',
      'guard',
      'guard',
      'cropStroke',
      'trotOn',
    ],
  },
};

/* ---------- Cards ---------- */
export type CardClass = HeroId | 'any' | 'none';
export type CardType = 'attack' | 'skill' | 'power' | 'burden';
/* 0 is never found, 4 only belongs to relics of bosses. */
export type Rarity = 0 | 1 | 2 | 3 | 4;
interface CardBase {
  class: CardClass;
  type: CardType;
  rarity: Rarity;
  /* Level of the chronicle from which on it can be found */
  level?: number;
  cost: number;
  upgradedCost?: number;
  /* Is gone for the rest of the fight after it was played */
  fades?: boolean;
  /* How much less it costs in the fight right now */
  discount?: () => number;
  /* What its first value grows to in the fight right now */
  scales?: (values: readonly number[]) => number;
  /* How the momentum of the rider counts if not once for every enemy: only for the first of several hits, as
     `scales` says, or not at all, because nothing changes the damage */
  momentum?: 'first' | 'own' | 'none';
  /* Statuses that it gives, shown as icons on the card */
  gives?: readonly StatusId[];
}
export interface Card extends CardBase {
  /* Needs an enemy as its target */
  aimed: boolean;
  values: readonly number[];
  upgraded: readonly number[];
  play: (values: readonly number[], enemy: Enemy | undefined) => void;
}
/* As many numbers as the card has, so that a missing one is an error */
type Values<V extends readonly number[]> = { readonly [K in keyof V]: number };
interface Definition<V extends readonly number[], Play> extends CardBase {
  values: V;
  upgraded: NoInfer<Values<V>>;
  play: Play;
}
const card = <const V extends readonly number[]>(
  definition: Definition<V, (values: Values<V>) => void>,
): Card => ({
  ...definition,
  aimed: false,
  play: (values) => definition.play(values as Values<V>),
});
const aimed = <const V extends readonly number[]>(
  definition: Definition<V, (values: Values<V>, enemy: Enemy) => void>,
): Card => ({
  ...definition,
  aimed: true,
  play: (values, enemy) => {
    if (enemy) definition.play(values as Values<V>, enemy);
  },
});
const burden = (definition: Pick<CardBase, 'cost' | 'fades'>): Card =>
  card({
    ...definition,
    class: 'none',
    type: 'burden',
    rarity: 0,
    values: [],
    upgraded: [],
    play: () => {},
  });

/* How many cards the Thundering Hooves count at most */
export const MAX_HOOVES = 10;

export const CARDS: Record<CardId, Card> = {
  strike: aimed({
    class: 'any',
    type: 'attack',
    rarity: 0,
    cost: 1,
    values: [6],
    upgraded: [9],
    play: (v, enemy) => attack(enemy, v[0]),
  }),
  guard: card({
    class: 'any',
    type: 'skill',
    rarity: 0,
    cost: 1,
    values: [5],
    upgraded: [8],
    play: (v) => block(v[0]),
  }),

  /* Dyke Warden */
  spadeThrust: aimed({
    class: 'warden',
    type: 'attack',
    rarity: 0,
    cost: 2,
    gives: ['breach'],
    values: [9, 2],
    upgraded: [12, 3],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      affect(enemy, 'breach', v[1]);
    },
  }),
  laySod: card({
    class: 'warden',
    type: 'skill',
    rarity: 0,
    cost: 1,
    values: [6, 4],
    upgraded: [8, 6],
    play: (v) => {
      block(v[0]);
      if (isEbb()) block(v[1]);
    },
  }),
  sandbags: card({
    class: 'warden',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [8],
    upgraded: [11],
    play: (v) => {
      block(v[0]);
      if (isFlood()) draw(1);
    },
  }),
  stakeThrust: aimed({
    class: 'warden',
    type: 'attack',
    rarity: 1,
    cost: 1,
    gives: ['stakes'],
    values: [7, 2],
    upgraded: [9, 3],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      gain('stakes', v[1]);
    },
  }),
  shoulderCharge: aimed({
    class: 'warden',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [5, 5],
    upgraded: [7, 7],
    play: (v, enemy) => {
      block(v[1]);
      attack(enemy, v[0]);
    },
  }),
  clodOfClay: aimed({
    class: 'warden',
    type: 'attack',
    rarity: 1,
    cost: 1,
    gives: ['numb'],
    values: [8, 1],
    upgraded: [10, 2],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      affect(enemy, 'numb', v[1]);
    },
  }),
  pileDriver: aimed({
    class: 'warden',
    type: 'attack',
    rarity: 1,
    cost: 2,
    gives: ['breach'],
    values: [15, 2],
    upgraded: [20, 3],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      if (isEbb()) affect(enemy, 'breach', v[1]);
    },
  }),
  dykeInspection: card({
    class: 'warden',
    type: 'skill',
    rarity: 1,
    cost: 0,
    values: [3],
    upgraded: [6],
    play: (v) => {
      block(v[0]);
      draw(1);
    },
  }),
  floodWall: card({
    class: 'warden',
    type: 'skill',
    rarity: 1,
    cost: 2,
    values: [13, 6],
    upgraded: [17, 8],
    play: (v) => {
      block(v[0]);
      if (isFlood()) block(v[1]);
    },
  }),
  sweepingBlow: card({
    class: 'warden',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [7],
    upgraded: [10],
    play: (v) => attackAll(v[0]),
  }),
  dykeBreach: aimed({
    class: 'warden',
    type: 'attack',
    rarity: 2,
    cost: 1,
    upgradedCost: 0,
    values: [],
    upgraded: [],
    play: (v, enemy) => attack(enemy, fight.block),
  }),
  palisade: card({
    class: 'warden',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['stakes'],
    values: [4],
    upgraded: [6],
    play: (v) => gain('stakes', v[0]),
  }),
  turf: card({
    class: 'warden',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['turf'],
    values: [3],
    upgraded: [5],
    play: (v) => gain('turf', v[0]),
  }),
  lawOfTheSpade: aimed({
    class: 'warden',
    type: 'attack',
    rarity: 2,
    cost: 2,
    values: [17, 20],
    upgraded: [23, 30],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      if (enemy.life <= 0) gainThalers(v[1]);
    },
  }),
  dykeOrDepart: card({
    class: 'warden',
    type: 'skill',
    rarity: 2,
    cost: 1,
    gives: ['numb'],
    values: [2, 5],
    upgraded: [3, 7],
    play: (v) => {
      affectAll('numb', v[0]);
      block(v[1]);
    },
  }),
  raiseTheTerp: card({
    class: 'warden',
    type: 'skill',
    rarity: 2,
    cost: 1,
    upgradedCost: 0,
    fades: true,
    values: [],
    upgraded: [],
    play: () => gainBlock(fight.block),
  }),
  mudTrench: aimed({
    class: 'warden',
    type: 'skill',
    rarity: 2,
    cost: 1,
    gives: ['breach', 'numb'],
    values: [2, 2],
    upgraded: [3, 3],
    play: (v, enemy) => {
      affect(enemy, 'breach', v[0]);
      affect(enemy, 'numb', v[1]);
    },
  }),
  stormWatch: card({
    class: 'warden',
    type: 'skill',
    rarity: 2,
    cost: 1,
    gives: ['reserve'],
    values: [7],
    upgraded: [10],
    play: (v) => {
      block(v[0]);
      gain('reserve', 1);
    },
  }),
  counterPressure: card({
    class: 'warden',
    type: 'attack',
    rarity: 2,
    cost: 1,
    values: [2],
    upgraded: [3],
    play: (v) => damageAll((fight.status.stakes || 0) * v[0]),
  }),
  offshoreWind: card({
    class: 'warden',
    type: 'skill',
    rarity: 2,
    cost: 0,
    fades: true,
    values: [2, 8],
    upgraded: [3, 12],
    play: (v) => {
      if (isEbb()) gainEnergy(v[0]);
      else block(v[1]);
    },
  }),
  theGoldenRing: card({
    class: 'warden',
    type: 'power',
    rarity: 3,
    cost: 3,
    upgradedCost: 2,
    gives: ['goldenRing'],
    values: [],
    upgraded: [],
    play: () => gain('goldenRing', 1),
  }),
  whiteHorseRide: card({
    class: 'warden',
    type: 'attack',
    rarity: 3,
    cost: 2,
    values: [10],
    upgraded: [14],
    play: (v) => gainBlock(attackAll(v[0])),
  }),
  dykeOfTheCentury: card({
    class: 'warden',
    type: 'skill',
    rarity: 3,
    cost: 2,
    fades: true,
    values: [28],
    upgraded: [38],
    play: (v) => block(v[0]),
  }),
  dykeSacrifice: card({
    class: 'warden',
    type: 'skill',
    rarity: 3,
    cost: 0,
    fades: true,
    values: [2, 2],
    upgraded: [3, 3],
    play: (v) => {
      wound(5);
      gainEnergy(v[0]);
      draw(v[1]);
    },
  }),
  solidGround: card({
    class: 'warden',
    type: 'power',
    rarity: 3,
    level: 2,
    cost: 2,
    gives: ['solidGround'],
    values: [6],
    upgraded: [9],
    play: (v) => gain('solidGround', v[0]),
  }),
  oakStakes: aimed({
    class: 'warden',
    type: 'attack',
    rarity: 3,
    level: 5,
    cost: 2,
    gives: ['stakes'],
    values: [5, 4],
    upgraded: [6, 5],
    play: (v, enemy) => {
      for (let i = 0; i < v[1]; i++) {
        attack(enemy, v[0]);
        gain('stakes', 1);
      }
    },
  }),
  nightWatch: card({
    class: 'warden',
    type: 'skill',
    rarity: 3,
    level: 8,
    cost: 1,
    gives: ['stakes'],
    values: [5],
    upgraded: [7],
    play: (v) => {
      const n = living().length;
      gain('stakes', n);
      for (let i = 0; i <= n; i++) block(v[0]);
    },
  }),

  /* Wrecker */
  grapplingHook: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 0,
    cost: 0,
    values: [4, 1],
    upgraded: [6, 2],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      gainLoot(v[1]);
    },
  }),
  throwSalt: aimed({
    class: 'wrecker',
    type: 'skill',
    rarity: 0,
    cost: 1,
    gives: ['salt'],
    values: [6],
    upgraded: [8],
    play: (v, enemy) => affect(enemy, 'salt', v[0]),
  }),
  shortKnife: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 1,
    cost: 0,
    values: [4, 3],
    upgraded: [6, 4],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      if (isEbb()) attack(enemy, v[1]);
    },
  }),
  doubleCut: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [5],
    upgraded: [7],
    play: (v, enemy) => attack(enemy, v[0], 2),
  }),
  plunder: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [9, 2],
    upgraded: [12, 3],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      gainLoot(v[1]);
    },
  }),
  brine: card({
    class: 'wrecker',
    type: 'skill',
    rarity: 1,
    cost: 1,
    gives: ['salt'],
    values: [5],
    upgraded: [7],
    play: (v) => affectAll('salt', v[0]),
  }),
  duckAway: card({
    class: 'wrecker',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [7],
    upgraded: [10],
    play: (v) => {
      block(v[0]);
      draw(1);
    },
  }),
  falseLight: aimed({
    class: 'wrecker',
    type: 'skill',
    rarity: 1,
    cost: 1,
    gives: ['numb'],
    values: [2, 6],
    upgraded: [3, 9],
    play: (v, enemy) => {
      affect(enemy, 'numb', v[0]);
      block(v[1]);
    },
  }),
  saltInTheWound: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [6],
    upgraded: [8],
    play: (v, enemy) => attack(enemy, v[0], enemy.status.salt ? 2 : 1),
  }),
  kitbag: card({
    class: 'wrecker',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [4],
    upgraded: [5],
    play: (v) => {
      draw(v[0]);
      discardRandom();
    },
  }),
  fence: card({
    class: 'wrecker',
    type: 'skill',
    rarity: 1,
    cost: 0,
    values: [2, 1],
    upgraded: [2, 2],
    play: (v) => {
      if (spendLoot(3)) {
        gainEnergy(v[0]);
        draw(v[1]);
      } else gainLoot(2);
    },
  }),
  flotsam: card({
    class: 'wrecker',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['flotsam'],
    values: [2],
    upgraded: [3],
    play: (v) => gain('flotsam', v[0]),
  }),
  smugglersPath: card({
    class: 'wrecker',
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [4, 4],
    upgraded: [6, 5],
    play: (v) => {
      block(v[0]);
      gainBlock(spendAllLoot() * v[1]);
    },
  }),
  payday: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 2,
    cost: 1,
    values: [6, 5],
    upgraded: [8, 7],
    play: (v, enemy) => {
      const n = spendAllLoot();
      attack(enemy, v[0]);
      damage(enemy, n * v[1]);
    },
  }),
  pickle: aimed({
    class: 'wrecker',
    type: 'skill',
    rarity: 2,
    cost: 1,
    fades: true,
    gives: ['salt'],
    values: [2],
    upgraded: [3],
    play: (v, enemy) => affect(enemy, 'salt', (enemy.status.salt ?? 0) * (v[0] - 1)),
  }),
  causticSurf: card({
    class: 'wrecker',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['surf'],
    values: [2],
    upgraded: [3],
    play: (v) => gain('surf', v[0]),
  }),
  fogBank: card({
    class: 'wrecker',
    type: 'skill',
    rarity: 2,
    cost: 1,
    gives: ['numb'],
    values: [8, 1],
    upgraded: [11, 2],
    play: (v) => {
      block(v[0]);
      if (isFlood()) affectAll('numb', v[1]);
    },
  }),
  ambush: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 2,
    cost: 2,
    values: [13],
    upgraded: [18],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      if (isEbb()) gainEnergy(2);
    },
  }),
  nimbleFingers: card({
    class: 'wrecker',
    type: 'power',
    rarity: 2,
    cost: 1,
    upgradedCost: 0,
    gives: ['nimble'],
    values: [],
    upgraded: [],
    play: () => gain('nimble', 1),
  }),
  keelhaul: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 2,
    cost: 2,
    values: [6],
    upgraded: [8],
    play: (v, enemy) => attack(enemy, v[0], 3),
  }),
  bribe: aimed({
    class: 'wrecker',
    type: 'skill',
    rarity: 2,
    cost: 0,
    gives: ['breach', 'numb'],
    values: [2],
    upgraded: [3],
    play: (v, enemy) => {
      if (spendLoot(3)) {
        affect(enemy, 'breach', v[0]);
        affect(enemy, 'numb', v[0]);
      } else affect(enemy, 'breach', 1);
    },
  }),
  rightOfWreck: card({
    class: 'wrecker',
    type: 'power',
    rarity: 3,
    cost: 1,
    gives: ['wreckRight'],
    values: [3],
    upgraded: [2],
    play: (v) => {
      fight.status.wreckRight = Math.min(fight.status.wreckRight || 9, v[0]);
    },
  }),
  saltDesert: card({
    class: 'wrecker',
    type: 'attack',
    rarity: 3,
    cost: 1,
    values: [1],
    upgraded: [2],
    play: (v) => {
      for (let i = 0; i < v[0]; i++)
        for (const enemy of living()) damage(enemy, enemy.status.salt ?? 0, true);
    },
  }),
  lastRaid: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 3,
    cost: 1,
    values: [5],
    upgraded: [7],
    play: (v, enemy) => attack(enemy, v[0], fight.played),
  }),
  boardAndSeize: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 3,
    cost: 3,
    fades: true,
    values: [32, 40],
    upgraded: [42, 60],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      if (enemy.life <= 0) gainThalers(v[1]);
    },
  }),
  blackSails: card({
    class: 'wrecker',
    type: 'power',
    rarity: 3,
    level: 2,
    cost: 2,
    upgradedCost: 1,
    gives: ['blackSails'],
    values: [],
    upgraded: [],
    play: () => gain('blackSails', 1),
  }),
  goldFever: card({
    class: 'wrecker',
    type: 'skill',
    rarity: 3,
    level: 5,
    cost: 0,
    fades: true,
    values: [2],
    upgraded: [5],
    play: (v) => {
      gainLoot(v[0]);
      gainLoot(fight.loot);
    },
  }),
  saltCrystal: aimed({
    class: 'wrecker',
    type: 'attack',
    rarity: 3,
    level: 8,
    cost: 1,
    gives: ['salt'],
    values: [6, 5],
    upgraded: [8, 7],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      affectAll('salt', v[1]);
      if (isFlood()) draw(1);
    },
  }),

  /* Bell Ringer */
  toll: aimed({
    class: 'ringer',
    type: 'attack',
    rarity: 0,
    cost: 1,
    values: [7, 2],
    upgraded: [10, 3],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      gainChime(v[1]);
    },
  }),
  hum: card({
    class: 'ringer',
    type: 'skill',
    rarity: 0,
    cost: 0,
    values: [2],
    upgraded: [3],
    play: (v) => gainChime(v[0]),
  }),
  clapperBlow: aimed({
    class: 'ringer',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [8, 1],
    upgraded: [11, 2],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      gainChime(v[1]);
    },
  }),
  ringOut: card({
    class: 'ringer',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [3],
    upgraded: [4],
    play: (v) => {
      gainChime(v[0]);
      draw(1);
    },
  }),
  bronzeShield: card({
    class: 'ringer',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [8, 1],
    upgraded: [11, 2],
    play: (v) => {
      block(v[0]);
      gainChime(v[1]);
    },
  }),
  dissonance: card({
    class: 'ringer',
    type: 'attack',
    rarity: 1,
    cost: 1,
    gives: ['numb'],
    values: [5, 1],
    upgraded: [7, 2],
    play: (v) => {
      attackAll(v[0]);
      affectAll('numb', v[1]);
    },
  }),
  scale: aimed({
    class: 'ringer',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [3],
    upgraded: [4],
    play: (v, enemy) => attack(enemy, v[0], 3),
  }),
  calmBeforeTheStorm: card({
    class: 'ringer',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [8, 2],
    upgraded: [11, 3],
    play: (v) => {
      block(v[0]);
      if (isEbb()) gainChime(v[1]);
    },
  }),
  echoOfTheFlood: aimed({
    class: 'ringer',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [7],
    upgraded: [9],
    play: (v, enemy) => attack(enemy, v[0], isFlood() ? 2 : 1),
  }),
  vespers: card({
    class: 'ringer',
    type: 'skill',
    rarity: 1,
    cost: 0,
    fades: true,
    values: [5, 2],
    upgraded: [8, 3],
    play: (v) => {
      block(v[0]);
      healInFight(v[1]);
    },
  }),
  deathKnell: aimed({
    class: 'ringer',
    type: 'attack',
    rarity: 1,
    cost: 2,
    values: [17],
    upgraded: [23],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      if (enemy.life <= 0) gainChime(6);
    },
  }),
  reverberation: card({
    class: 'ringer',
    type: 'skill',
    rarity: 2,
    cost: 1,
    upgradedCost: 0,
    gives: ['reverb'],
    values: [],
    upgraded: [],
    play: () => gain('reverb', 1),
  }),
  stormBells: card({
    class: 'ringer',
    type: 'attack',
    rarity: 2,
    cost: 2,
    values: [8, 4],
    upgraded: [11, 5],
    play: (v) => {
      attackAll(v[0]);
      gainChime(v[1]);
    },
  }),
  resonance: card({
    class: 'ringer',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['resonance'],
    values: [5],
    upgraded: [8],
    play: (v) => gain('resonance', v[0]),
  }),
  hourBell: card({
    class: 'ringer',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['hourBell'],
    values: [2],
    upgraded: [3],
    play: (v) => gain('hourBell', v[0]),
  }),
  canon: card({
    class: 'ringer',
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [2, 2],
    upgraded: [3, 3],
    play: (v) => {
      draw(v[0]);
      gainChime(v[1]);
    },
  }),
  bronzeSkin: card({
    class: 'ringer',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['bronzeSkin'],
    values: [6],
    upgraded: [9],
    play: (v) => gain('bronzeSkin', v[0]),
  }),
  wardingWords: card({
    class: 'ringer',
    type: 'skill',
    rarity: 2,
    cost: 1,
    fades: true,
    gives: ['ward'],
    values: [1, 8],
    upgraded: [2, 11],
    play: (v) => {
      gain('ward', v[0]);
      block(v[1]);
    },
  }),
  fallSilent: card({
    class: 'ringer',
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [5, 4],
    upgraded: [7, 5],
    play: (v) => {
      block(v[0]);
      gainBlock(fight.chime * v[1]);
      fight.chime = 0;
    },
  }),
  bellCasting: card({
    class: 'ringer',
    type: 'skill',
    rarity: 2,
    cost: 1,
    upgradedCost: 0,
    fades: true,
    values: [],
    upgraded: [],
    play: () => upgradeHand(),
  }),
  ghostChoir: card({
    class: 'ringer',
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [2],
    upgraded: [3],
    play: (v) => createInHand('note', v[0]),
  }),
  tideSong: card({
    class: 'ringer',
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [4],
    upgraded: [6],
    play: (v) => {
      turnTide();
      gainChime(v[0]);
    },
  }),
  hora: card({
    class: 'ringer',
    type: 'attack',
    rarity: 3,
    cost: 3,
    values: [2],
    upgraded: [3],
    play: (v) => {
      for (let i = 0; i < v[0]; i++) bellStrike();
    },
  }),
  requiem: card({
    class: 'ringer',
    type: 'attack',
    rarity: 3,
    cost: 2,
    values: [6, 5],
    upgraded: [8, 7],
    play: (v) => {
      attackAll(v[0]);
      damageAll(fight.faded.length * v[1]);
    },
  }),
  eternalTone: card({
    class: 'ringer',
    type: 'power',
    rarity: 3,
    level: 2,
    cost: 3,
    upgradedCost: 2,
    gives: ['eternalTone'],
    values: [],
    upgraded: [],
    play: () => gain('eternalTone', 1),
  }),
  twelveStrokes: card({
    class: 'ringer',
    type: 'attack',
    rarity: 3,
    level: 5,
    cost: 2,
    values: [3, 8],
    upgraded: [3, 12],
    play: (v) => {
      for (let i = 0; i < v[1]; i++) attackRandom(v[0]);
    },
  }),
  memento: card({
    class: 'ringer',
    type: 'power',
    rarity: 3,
    level: 8,
    cost: 1,
    gives: ['memento'],
    values: [2],
    upgraded: [3],
    play: (v) => {
      gain('memento', v[0]);
      createInHand('note');
    },
  }),
  note: card({
    class: 'none',
    type: 'skill',
    rarity: 0,
    cost: 0,
    fades: true,
    values: [2],
    upgraded: [3],
    play: (v) => gainChime(v[0]),
  }),

  /* Rider on the white horse */
  cropStroke: aimed({
    class: 'rider',
    type: 'attack',
    rarity: 0,
    cost: 1,
    values: [6, 4],
    upgraded: [8, 6],
    play: (v, enemy) => attack(enemy, v[0] + (isGallop() ? v[1] : 0)),
  }),
  trotOn: card({
    class: 'rider',
    type: 'skill',
    rarity: 0,
    cost: 0,
    values: [3, 1],
    upgraded: [5, 2],
    play: (v) => {
      block(v[0]);
      gainMomentum(v[1]);
    },
  }),
  rideUp: aimed({
    class: 'rider',
    type: 'attack',
    rarity: 1,
    cost: 0,
    values: [3],
    upgraded: [6],
    play: (v, enemy) => attack(enemy, v[0]),
  }),
  hoofbeat: aimed({
    class: 'rider',
    momentum: 'first',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [4],
    upgraded: [6],
    play: (v, enemy) => attack(enemy, v[0], 2),
  }),
  stayInTheSaddle: card({
    class: 'rider',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [8],
    upgraded: [11],
    play: (v) => {
      block(v[0]);
      if (isGallop()) draw(1);
    },
  }),
  dykeCrest: card({
    class: 'rider',
    scales: ([base = 0]) => base + fight.momentum,
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [6],
    upgraded: [9],
    play: (v) => block(v[0] + fight.momentum),
  }),
  flankRide: card({
    class: 'rider',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [5],
    upgraded: [8],
    play: (v) => attackAll(v[0]),
  }),
  callOut: card({
    class: 'rider',
    type: 'skill',
    rarity: 1,
    cost: 0,
    values: [1, 1],
    upgraded: [1, 2],
    play: (v) => {
      draw(v[0]);
      gainMomentum(v[1]);
    },
  }),
  glancingBlow: aimed({
    class: 'rider',
    gives: ['breach'],
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [7, 2],
    upgraded: [9, 3],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      if (isGallop()) affect(enemy, 'breach', v[1]);
    },
  }),
  swerve: card({
    class: 'rider',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [8, 1],
    upgraded: [10, 2],
    play: (v) => {
      block(v[0]);
      gainMomentum(v[1]);
    },
  }),
  pursue: aimed({
    class: 'rider',
    type: 'attack',
    rarity: 1,
    cost: 1,
    discount: () => (fight.played >= 3 ? 1 : 0),
    values: [7],
    upgraded: [10],
    play: (v, enemy) => attack(enemy, v[0]),
  }),
  drawRein: card({
    class: 'rider',
    scales: ([base = 0, each = 0]) => base + fight.momentum * each,
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [6, 3],
    upgraded: [8, 4],
    play: (v) => block(v[0] + spendMomentum() * v[1]),
  }),
  whipCrack: card({
    class: 'rider',
    gives: ['numb', 'breach'],
    type: 'skill',
    rarity: 2,
    cost: 0,
    values: [1, 1],
    upgraded: [2, 2],
    play: (v) => {
      affectAll('numb', v[0]);
      if (isGallop()) affectAll('breach', v[1]);
    },
  }),
  rideDown: aimed({
    class: 'rider',
    momentum: 'own',
    scales: ([base = 0, each = 0]) => base + fight.momentum * each,
    type: 'attack',
    rarity: 2,
    cost: 2,
    values: [14, 3],
    upgraded: [18, 4],
    play: (v, enemy) => {
      /* It counts once by itself */
      attack(enemy, v[0] + fight.momentum * (v[1] - 1));
    },
  }),
  catchBreath: card({
    class: 'rider',
    gives: ['reserve', 'catchBreath'],
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [7],
    upgraded: [10],
    play: (v) => {
      block(v[0]);
      gain('reserve', 1);
      gain('catchBreath', 1);
    },
  }),
  overTheDitch: card({
    class: 'rider',
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [5, 2],
    upgraded: [8, 2],
    play: (v) => {
      block(v[0]);
      draw(v[1]);
    },
  }),
  aboutTurn: card({
    class: 'rider',
    type: 'skill',
    rarity: 2,
    cost: 0,
    values: [1],
    upgraded: [3],
    play: (v) => {
      gainMomentum(v[0]);
      swapHand();
    },
  }),
  thunderingHooves: card({
    class: 'rider',
    momentum: 'none',
    scales: ([each = 0]) => Math.min(MAX_HOOVES, fight.played + 1) * each,
    type: 'attack',
    rarity: 2,
    cost: 1,
    values: [3],
    upgraded: [4],
    play: (v) => damageAll(Math.min(MAX_HOOVES, fight.played) * v[0]),
  }),
  firmSeat: card({
    class: 'rider',
    gives: ['firmSeat'],
    type: 'power',
    rarity: 2,
    cost: 1,
    values: [6],
    upgraded: [9],
    play: (v) => gain('firmSeat', v[0]),
  }),
  spray: card({
    class: 'rider',
    gives: ['spray'],
    type: 'power',
    rarity: 2,
    cost: 2,
    upgradedCost: 1,
    values: [1],
    upgraded: [1],
    play: (v) => gain('spray', v[0]),
  }),
  digInTheSpurs: card({
    class: 'rider',
    type: 'skill',
    rarity: 2,
    cost: 0,
    values: [3, 1],
    upgraded: [4, 2],
    play: (v) => {
      wound(2);
      gainMomentum(v[0]);
      draw(v[1]);
    },
  }),
  overTheDyke: aimed({
    class: 'rider',
    type: 'attack',
    rarity: 3,
    cost: 3,
    discount: () => Math.floor(fight.played / 2),
    values: [26],
    upgraded: [36],
    play: (v, enemy) => attack(enemy, v[0]),
  }),
  oneWithTheHorse: card({
    class: 'rider',
    gives: ['oneWithTheHorse'],
    type: 'power',
    rarity: 3,
    cost: 2,
    upgradedCost: 1,
    values: [2],
    upgraded: [2],
    play: (v) => {
      gain('oneWithTheHorse', 1);
      gainMomentum(v[0]);
    },
  }),
  tireless: card({
    class: 'rider',
    level: 6,
    gives: ['tireless'],
    type: 'power',
    rarity: 3,
    cost: 2,
    upgradedCost: 1,
    values: [],
    upgraded: [],
    play: () => gain('tireless', 1),
  }),
  raceTheFlood: card({
    class: 'rider',
    level: 3,
    type: 'skill',
    rarity: 3,
    cost: 0,
    fades: true,
    values: [2, 1],
    upgraded: [3, 2],
    play: (v) => {
      draw(v[0]);
      gainEnergy(isGallop() ? 2 : 1);
    },
  }),
  intoTheBreach: aimed({
    class: 'rider',
    level: 9,
    momentum: 'own',
    scales: ([base = 0, each = 0]) => base + fight.momentum * each,
    type: 'attack',
    rarity: 3,
    cost: 2,
    fades: true,
    values: [12, 5],
    upgraded: [16, 6],
    play: (v, enemy) => {
      attack(enemy, v[0] + spendMomentum() * v[1]);
      wound(4);
    },
  }),
  lastOnTheDyke: card({
    class: 'rider',
    scales: ([base = 0, each = 0]) => base + fight.momentum * each,
    type: 'skill',
    rarity: 3,
    cost: 2,
    values: [12, 2],
    upgraded: [16, 3],
    play: (v) => block(v[0] + fight.momentum * v[1]),
  }),

  /* Pilot */
  oarStroke: aimed({
    class: 'pilot',
    type: 'attack',
    rarity: 0,
    cost: 1,
    values: [7, 3],
    upgraded: [9, 5],
    play: (v, enemy) => {
      attack(enemy, v[0] + (isEbb() ? v[1] : 0));
    },
  }),
  turnOfTheStream: card({
    class: 'pilot',
    type: 'skill',
    rarity: 0,
    cost: 1,
    values: [7],
    upgraded: [10],
    play: (v) => {
      block(v[0]);
      pilotTide();
    },
  }),
  rapids: aimed({
    class: 'pilot',
    type: 'attack',
    rarity: 1,
    scales: ([base = 0, each = 0]) => base + fight.undertow * each,
    cost: 1,
    values: [6, 3],
    upgraded: [8, 4],
    play: (v, enemy) => {
      attack(enemy, v[0] + spendUndertow() * v[1]);
    },
  }),
  risingWater: card({
    class: 'pilot',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [9],
    upgraded: [12],
    play: (v) => {
      block(v[0]);
      if (isFlood()) draw(1);
    },
  }),
  fallingWater: aimed({
    class: 'pilot',
    type: 'attack',
    rarity: 1,
    gives: ['breach'],
    cost: 1,
    values: [9, 1],
    upgraded: [11, 2],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      if (isEbb()) affect(enemy, 'breach', v[1]);
    },
  }),
  soundingLine: card({
    class: 'pilot',
    type: 'skill',
    rarity: 1,
    cost: 0,
    values: [1, 1],
    upgraded: [1, 3],
    play: (v) => {
      draw(v[0]);
      gainUndertow(v[1]);
    },
  }),
  withyStrike: aimed({
    class: 'pilot',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [5],
    upgraded: [6],
    play: (v, enemy) => {
      attack(enemy, v[0], isEbb() ? 3 : 2);
    },
  }),
  heaveTo: card({
    class: 'pilot',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [7, 1],
    upgraded: [9, 2],
    play: (v) => {
      block(v[0]);
      gainUndertow(v[1]);
    },
  }),
  wake: card({
    class: 'pilot',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [7, 2],
    upgraded: [9, 3],
    play: (v) => {
      attackAll(v[0]);
      if (isFlood()) block(living().length * v[1]);
    },
  }),
  castOff: aimed({
    class: 'pilot',
    type: 'attack',
    rarity: 1,
    discount: () => (fight.turnsNow ? 1 : 0),
    cost: 1,
    values: [10],
    upgraded: [13],
    play: (v, enemy) => {
      attack(enemy, v[0]);
    },
  }),
  makeFast: card({
    class: 'pilot',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [10],
    upgraded: [13],
    play: (v) => {
      block(v[0]);
      holdTide(1);
    },
  }),
  slackWater: card({
    class: 'pilot',
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [2],
    upgraded: [3],
    play: (v) => {
      pilotTide();
      draw(v[0]);
    },
  }),
  undercurrent: card({
    class: 'pilot',
    type: 'skill',
    rarity: 2,
    scales: ([base = 0, each = 0]) => base + fight.undertow * each,
    cost: 1,
    values: [6, 3],
    upgraded: [8, 4],
    play: (v) => {
      block(v[0] + spendUndertow() * v[1]);
    },
  }),
  crossSea: card({
    class: 'pilot',
    type: 'attack',
    rarity: 2,
    cost: 2,
    values: [16],
    upgraded: [21],
    play: (v) => {
      const flood = isFlood();
      attackAll(v[0]);
      if (flood) pilotTide();
    },
  }),
  pentUpWater: card({
    class: 'pilot',
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [3, 2],
    upgraded: [5, 2],
    play: (v) => {
      gainUndertow(v[0]);
      holdTide(v[1]);
    },
  }),
  shoal: aimed({
    class: 'pilot',
    type: 'skill',
    rarity: 2,
    gives: ['breach', 'numb'],
    cost: 1,
    values: [2, 2],
    upgraded: [3, 3],
    play: (v, enemy) => {
      affect(enemy, 'breach', v[0]);
      if (isEbb()) affect(enemy, 'numb', v[1]);
    },
  }),
  pilotage: card({
    class: 'pilot',
    type: 'skill',
    rarity: 2,
    cost: 0,
    values: [4],
    upgraded: [6],
    play: (v) =>
      gainEnergy(spendUndertow(Math.min(v[0], fight.undertow - (fight.undertow % 2))) / 2),
  }),
  counterCurrent: aimed({
    class: 'pilot',
    type: 'attack',
    rarity: 2,
    scales: ([base = 0, each = 0]) => base + fight.tideTurns * each,
    cost: 2,
    values: [14, 4],
    upgraded: [18, 5],
    play: (v, enemy) => {
      attack(enemy, v[0] + fight.tideTurns * v[1]);
    },
  }),
  localWaters: card({
    class: 'pilot',
    type: 'power',
    rarity: 2,
    gives: ['localWaters'],
    cost: 1,
    values: [6],
    upgraded: [8],
    play: (v) => {
      gain('localWaters', v[0]);
    },
  }),
  secondStream: card({
    class: 'pilot',
    type: 'power',
    rarity: 2,
    gives: ['secondStream'],
    cost: 2,
    values: [1],
    upgraded: [2],
    play: (v) => {
      gain('secondStream', v[0]);
    },
  }),
  breakers: card({
    class: 'pilot',
    type: 'power',
    rarity: 2,
    gives: ['breakers'],
    cost: 1,
    values: [6],
    upgraded: [9],
    play: (v) => {
      gain('breakers', v[0]);
    },
  }),
  maelstrom: card({
    class: 'pilot',
    type: 'attack',
    rarity: 3,
    scales: ([base = 0, each = 0]) => base + fight.undertow * each,
    cost: 2,
    values: [8, 3],
    upgraded: [10, 4],
    play: (v) => {
      attackAll(v[0] + spendUndertow() * v[1]);
    },
  }),
  neapTide: card({
    class: 'pilot',
    type: 'skill',
    rarity: 3,
    level: 2,
    upgradedCost: 0,
    fades: true,
    gives: ['neapTide'],
    cost: 1,
    values: [],
    upgraded: [],
    play: () => {
      gain('neapTide', 1);
    },
  }),
  moonTurn: card({
    class: 'pilot',
    type: 'skill',
    rarity: 3,
    upgradedCost: 0,
    fades: true,
    cost: 1,
    values: [2],
    upgraded: [3],
    play: (v) => {
      pilotTide();
      pilotTide();
      draw(v[0]);
    },
  }),
  throughTheStorm: aimed({
    class: 'pilot',
    type: 'attack',
    rarity: 3,
    level: 5,
    discount: () => fight.tideTurns,
    cost: 3,
    values: [30],
    upgraded: [40],
    play: (v, enemy) => {
      attack(enemy, v[0]);
    },
  }),
  mistressOfTheTide: card({
    class: 'pilot',
    type: 'power',
    rarity: 3,
    upgradedCost: 2,
    gives: ['mistressOfTheTide'],
    cost: 3,
    values: [],
    upgraded: [],
    play: () => {
      gain('mistressOfTheTide', 1);
    },
  }),
  homePort: card({
    class: 'pilot',
    type: 'power',
    rarity: 3,
    level: 8,
    gives: ['homePort'],
    cost: 2,
    values: [3],
    upgraded: [4],
    play: (v) => {
      gain('homePort', v[0]);
    },
  }),

  /* For everybody */
  lanternLight: card({
    class: 'any',
    type: 'skill',
    rarity: 2,
    cost: 0,
    fades: true,
    values: [2],
    upgraded: [3],
    play: (v) => draw(v[0]),
  }),
  turnOfTheTide: card({
    class: 'any',
    type: 'skill',
    rarity: 2,
    cost: 0,
    fades: true,
    values: [1],
    upgraded: [2],
    play: (v) => {
      turnTide();
      draw(v[0]);
    },
  }),
  sailorsYarn: card({
    class: 'any',
    type: 'skill',
    rarity: 2,
    cost: 1,
    upgradedCost: 0,
    fades: true,
    values: [],
    upgraded: [],
    play: () => createInHand(pick(cardPool(run.hero)), 1, true),
  }),
  atAnchor: card({
    class: 'any',
    type: 'skill',
    rarity: 1,
    cost: 2,
    gives: ['foresight'],
    values: [12],
    upgraded: [16],
    play: (v) => {
      block(v[0]);
      gain('foresight', 1);
    },
  }),
  stonesThrow: aimed({
    class: 'any',
    type: 'attack',
    rarity: 1,
    cost: 0,
    values: [5],
    upgraded: [8],
    play: (v, enemy) => attack(enemy, v[0]),
  }),
  carawaySchnapps: card({
    class: 'any',
    type: 'skill',
    rarity: 2,
    cost: 1,
    fades: true,
    values: [5],
    upgraded: [8],
    play: (v) => healInFight(v[0]),
  }),
  squall: card({
    class: 'any',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [5],
    upgraded: [7],
    play: (v) => {
      attackAll(v[0]);
      if (isFlood()) attackAll(v[0]);
    },
  }),
  compass: card({
    class: 'any',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['compass'],
    values: [1],
    upgraded: [2],
    play: (v) => gain('compass', v[0]),
  }),
  mudflatWalker: card({
    class: 'any',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['flatsWalker'],
    values: [3],
    upgraded: [4],
    play: (v) => gain('flatsWalker', v[0]),
  }),
  seaLegs: card({
    class: 'any',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['seaLegs'],
    values: [3],
    upgraded: [4],
    play: (v) => gain('seaLegs', v[0]),
  }),
  springTide: card({
    class: 'any',
    type: 'attack',
    rarity: 3,
    level: 3,
    cost: 2,
    values: [14],
    upgraded: [19],
    play: (v) => {
      attackAll(v[0]);
      if (!fight.flood) turnTide();
      fight.tideLeft = 3;
    },
  }),
  furyOfTheSea: card({
    class: 'any',
    type: 'power',
    rarity: 3,
    level: 6,
    cost: 2,
    gives: ['strength'],
    values: [2],
    upgraded: [3],
    play: (v) => gain('strength', v[0]),
  }),
  eyeOfTheStorm: card({
    class: 'any',
    type: 'skill',
    rarity: 3,
    level: 9,
    cost: 1,
    fades: true,
    gives: ['strength', 'footing'],
    values: [10, 1],
    upgraded: [14, 2],
    play: (v) => {
      block(v[0]);
      gain('strength', v[1]);
      gain('footing', v[1]);
    },
  }),
  driftNet: card({
    class: 'any',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [6],
    upgraded: [9],
    play: (v) => {
      block(v[0]);
      retrieve();
    },
  }),
  bowWave: aimed({
    class: 'any',
    type: 'attack',
    rarity: 1,
    cost: 1,
    values: [8, 5],
    upgraded: [11, 7],
    play: (v, enemy) => {
      attack(enemy, v[0]);
      if (isFlood()) block(v[1]);
    },
  }),
  sandbank: card({
    class: 'any',
    type: 'skill',
    rarity: 1,
    cost: 1,
    values: [5],
    upgraded: [8],
    play: (v) => {
      block(v[0]);
      if (isEbb()) gainEnergy(1);
    },
  }),
  dropBallast: card({
    class: 'any',
    type: 'skill',
    rarity: 1,
    cost: 0,
    values: [4, 1],
    upgraded: [6, 2],
    play: (v) => {
      block(v[0]);
      draw(fadeBurdens() * v[1]);
    },
  }),
  twoFaces: aimed({
    class: 'any',
    type: 'attack',
    rarity: 2,
    cost: 1,
    values: [12, 12],
    upgraded: [16, 16],
    play: (v, enemy) => {
      if (isEbb()) attack(enemy, v[0]);
      else block(v[1]);
    },
  }),
  driftwoodClub: aimed({
    class: 'any',
    type: 'attack',
    rarity: 2,
    cost: 2,
    values: [12],
    upgraded: [17],
    play: (v, enemy) => attack(enemy, v[0] + Math.min(10, run.wood)),
  }),
  overboard: card({
    class: 'any',
    type: 'skill',
    rarity: 2,
    cost: 1,
    values: [3],
    upgraded: [4],
    play: (v) => {
      fadeRandom();
      draw(v[0]);
    },
  }),
  beachFire: card({
    class: 'any',
    type: 'power',
    rarity: 2,
    cost: 1,
    gives: ['beachFire'],
    values: [3],
    upgraded: [5],
    play: (v) => gain('beachFire', v[0]),
  }),
  allHandsOnDeck: aimed({
    class: 'any',
    momentum: 'first',
    type: 'attack',
    rarity: 2,
    cost: 1,
    values: [3],
    upgraded: [4],
    play: (v, enemy) => attack(enemy, v[0], fight.hand.length),
  }),
  callAcrossTheFlats: card({
    class: 'any',
    type: 'skill',
    rarity: 2,
    level: 4,
    cost: 1,
    upgradedCost: 0,
    fades: true,
    values: [1],
    upgraded: [1],
    play: (v) => {
      fight.cooldowns = {};
      draw(v[0]);
    },
  }),
  lastLight: card({
    class: 'any',
    type: 'skill',
    rarity: 3,
    cost: 1,
    fades: true,
    values: [10, 10],
    upgraded: [14, 14],
    play: (v) => {
      block(v[0]);
      if (run.life <= run.maxLife / 2) block(v[1]);
    },
  }),
  lunarPull: card({
    class: 'any',
    type: 'power',
    rarity: 3,
    level: 10,
    cost: 2,
    upgradedCost: 1,
    gives: ['lunarPull'],
    values: [1],
    upgraded: [1],
    play: (v) => gain('lunarPull', v[0]),
  }),

  /* Burdens, which cannot be played or are a nuisance */
  mud: burden({ cost: -1 }),
  wetBoots: burden({ cost: 1, fades: true }),
  regret: burden({ cost: -1 }),
  oldDebt: burden({ cost: -1 }),
  homesickness: burden({ cost: 1, fades: true }),
};

/* ---------- Relics ---------- */
export interface Relic {
  rarity: Rarity;
  level?: number;
  /* Only to be had on a hidden hallig, never by chance */
  onIsle?: boolean;
  fightStart?: () => void;
  turnStart?: () => void;
  turnEnd?: () => void;
  cardPlayed?: (type: CardType) => void;
  tideTurned?: () => void;
  defeated?: () => void;
  won?: () => void;
  wounded?: () => void;
  gained?: () => void;
}
export const RELICS: Record<RelicId, Relic> = {
  heirloomSpade: {
    rarity: 0,
    fightStart: () => {
      gainBlock(8);
      gain('stakes', 1);
    },
  },
  wreckersLamp: {
    rarity: 0,
    fightStart: () => {
      gainLoot(2);
      gainBlock(5);
      gain('foresight', 1);
      affectAll('numb', 1);
    },
  },
  tuningFork: {
    rarity: 0,
    fightStart: () => {
      gainChime(3);
      gainBlock(8);
    },
  },
  soundingPole: {
    rarity: 0,
    fightStart: () => {
      gainUndertow(4);
      gainBlock(10);
    },
  },
  silverSpur: {
    rarity: 0,
    fightStart: () => {
      gainMomentum(2);
      gainBlock(5);
    },
  },
  amber: { rarity: 1, won: () => heal(4) },
  horseshoe: { rarity: 1, fightStart: () => gain('strength', 1) },
  whalebone: { rarity: 1, fightStart: () => gain('footing', 1) },
  conch: { rarity: 1, fightStart: () => affectAll('breach', 1) },
  potOfTar: {
    rarity: 1,
    turnStart: () => {
      if (fight.turn % 3 === 0) gainBlock(8);
    },
  },
  seaChest: {
    rarity: 1,
    gained: () => {
      run.thalers += 120;
    },
  },
  shipsBiscuit: { rarity: 1, gained: () => changeMaxLife(10) },
  tideClock: { rarity: 1, tideTurned: () => gainBlock(4) },
  gullFeather: { rarity: 1, fightStart: () => gain('foresight', 2) },
  rustyNail: { rarity: 1, fightStart: () => gain('stakes', 3) },
  saltBarrel: { rarity: 1, fightStart: () => affectAll('salt', 3) },
  ironHand: { rarity: 2 },
  foghorn: {
    rarity: 2,
    tideTurned: () => {
      if (isFlood()) affectAll('numb', 1);
    },
  },
  sandpiper: {
    rarity: 2,
    tideTurned: () => {
      if (isEbb()) {
        draw(1);
        gainEnergy(1);
      }
    },
  },
  caulkingHammer: {
    rarity: 2,
    cardPlayed: (type) => {
      if (type === 'attack' && ++fight.attacks === 3) gain('strength', 1);
    },
  },
  trainOilLamp: {
    rarity: 2,
    turnStart: () => {
      if (fight.turn === 4) gainEnergy(2);
    },
  },
  coralComb: {
    rarity: 2,
    cardPlayed: (type) => {
      if (type === 'power') draw(1);
    },
  },
  hagStone: {
    rarity: 2,
    wounded: () => {
      if (!fight.hagStoneUsed) {
        fight.hagStoneUsed = true;
        gainBlock(12);
      }
    },
  },
  boneDice: { rarity: 2 },
  dykeLedger: {
    rarity: 2,
    turnEnd: () => {
      if (!fight.block) gainBlock(7);
    },
  },
  brassButton: {
    rarity: 2,
    defeated: () => {
      gainEnergy(1);
      gainThalers(5);
    },
  },
  deadMansLantern: { rarity: 3 },
  churchSilver: {
    rarity: 3,
    fightStart: () => {
      const strength = Math.min(4, Math.floor(run.thalers / 100));
      if (strength) gain('strength', strength);
    },
  },
  heartOfTheSea: {
    rarity: 3,
    turnStart: () => {
      if (isFlood()) draw(1);
    },
  },
  parishBookOf1362: {
    rarity: 3,
    fightStart: () => {
      gain('ward', 2);
      gain('mending', 2);
    },
  },
  stormGlass: {
    rarity: 3,
    level: 4,
    fightStart: () => {
      gain('strength', 2);
      gain('breach', 1);
    },
  },
  klabautermann: { rarity: 3, level: 7, fightStart: () => gain('reverb', 1) },
  crownOfMud: {
    rarity: 4,
    fightStart: () => affectAll('strength', 1),
    turnStart: () => gainEnergy(1),
  },
  shipsWheel: { rarity: 4, turnStart: () => gainEnergy(1) },
  shroud: { rarity: 4, turnStart: () => draw(2), gained: () => changeMaxLife(-15) },
  sealOfEdomsharde: { rarity: 4, turnStart: () => gainEnergy(1) },
  sunkenAnvil: { rarity: 4, gained: () => upgradeRandom(6) },
  moonstone: { rarity: 4, tideTurned: () => gainEnergy(2) },
  eyeOfTheDeep: {
    rarity: 4,
    level: 3,
    won: () => heal(6),
    gained: () => changeMaxLife(30),
  },
  biikeEmber: {
    rarity: 3,
    onIsle: true,
    turnStart: () => {
      if (isEbb()) damageAll(4);
    },
  },
  bailiffsStaff: { rarity: 3, onIsle: true, tideTurned: () => gain('strength', 1) },
  ringOfTheNameless: {
    rarity: 3,
    onIsle: true,
    turnStart: () => {
      if (run.life <= run.maxLife / 2) gainBlock(6);
    },
  },
};

/* ---------- Brews, companions, buildings, omens ---------- */
export const BREWS: Record<BrewId, { colour: string; drink: () => void }> = {
  doubleGrain: { colour: '#d9a441', drink: () => gain('strength', 3) },
  stiffGrog: { colour: '#b5452c', drink: () => healInFight(Math.ceil(run.maxLife * 0.2)) },
  teaPunch: { colour: '#b98a5c', drink: () => gainEnergy(2) },
  codLiverOil: { colour: '#d6c56a', drink: () => gainBlock(18) },
  squidInk: { colour: '#8f8cc4', drink: () => affectAll('numb', 3) },
  jellyfishJuice: { colour: '#9ec7b5', drink: () => affectAll('salt', 9) },
  powderFlask: { colour: '#9aa3a3', drink: () => damageAll(22) },
  bottledFlood: {
    colour: '#3f8f95',
    drink: () => {
      turnTide();
      draw(3);
    },
  },
};
/* pause: turns until they can help again */
export const COMPANIONS: Record<CompanionId, { pause: number; help: () => void }> = {
  nisPuk: { pause: 3, help: () => draw(2) },
  wiebke: {
    pause: 3,
    help: () => {
      turnTide();
      gainBlock(5);
    },
  },
  ole: { pause: 4, help: () => gainBlock(8 + 4 * run.chapter) },
  momme: {
    pause: 4,
    help: () => {
      affectAll('numb', 1);
      affectAll('breach', 1);
    },
  },
  ekke: { pause: 4, help: () => damageAll(6 * run.chapter) },
  hark: {
    pause: 4,
    help: () => {
      for (const id of ['breach', 'numb', 'brittle'] as const) fight.status[id] = 0;
      gain('ward', 1);
      healInFight(3);
    },
  },
  piet: {
    pause: 3,
    help: () => {
      retrieve();
      gainEnergy(1);
    },
  },
  gesche: { pause: 3, help: () => swapHand() },
  jelle: { pause: 4, help: () => holdTide(2) },
};
export const BUILDINGS: Record<BuildingId, { cost: number }> = {
  smithy: { cost: 9 },
  chapel: { cost: 9 },
  smokehouse: { cost: 8 },
  beacon: { cost: 12 },
  netHut: { cost: 10 },
  herbGarden: { cost: 9 },
  generalStore: { cost: 8 },
  sluice: { cost: 11 },
  boathouse: { cost: 11 },
  boardwalk: { cost: 8 },
};
export const OMENS: Record<OmenId, { level?: number; begin?: () => void }> = {
  racingTides: { begin: () => addRelic('tideClock') },
  denseFog: {},
  leanYear: {
    begin: () => {
      run.thalers += 200;
    },
  },
  oldDebts: {
    begin: () => {
      addCard('oldDebt');
      addCard('regret');
      addRelic(drawRelic(3));
    },
  },
  fullNets: {
    begin: () => {
      for (let i = 0; i < 4; i++) {
        const [offer] = offerCards('normal');
        if (offer) addCard(offer.id);
      }
    },
  },
  breedingSeason: {},
  barrenCoast: {
    level: 3,
    begin: () => {
      for (const id of ['strike', 'strike', 'guard', 'guard'] as const)
        run.deck.splice(
          run.deck.findIndex((card) => card.id === id),
          1,
        );
    },
  },
  buildingSeason: { level: 4 },
};

/* ---------- Enemies ---------- */
export interface Move {
  damage?: number;
  hits?: number;
  block?: number;
  heals?: number;
  /* What the player, the enemy itself and all enemies get */
  player?: Status;
  self?: Status;
  allies?: Status;
  /* Puts this card into the discard pile, count times */
  adds?: CardId;
  count?: number;
  summons?: EnemyId;
  turnsTide?: boolean;
}
interface EnemyKind {
  life: readonly [min: number, max: number];
  rank?: 'monster' | 'boss';
  sprite: SpriteId;
  colours: readonly [light: string, dark: string];
  /* Share of additional damage */
  floodBonus?: number;
  ebbBonus?: number;
  status?: Status;
  moves: readonly Move[];
  /* Moves from half of the life on */
  rage?: readonly Move[];
}
export const ENEMIES: Record<EnemyId, EnemyKind> = {
  shoreCrab: {
    life: [18, 22],
    sprite: 'crab',
    colours: ['#c8583c', '#8e3527'],
    moves: [{ damage: 6 }, { damage: 3, block: 6 }],
  },
  lugworm: {
    life: [24, 28],
    sprite: 'worm',
    colours: ['#a98a78', '#6f5348'],
    ebbBonus: 0.3,
    moves: [{ damage: 8 }, { damage: 4, adds: 'mud' }],
  },
  stormGull: {
    life: [14, 17],
    sprite: 'bird',
    colours: ['#e9ebe6', '#8b979b'],
    moves: [{ damage: 3, hits: 2 }, { player: { breach: 1 } }],
  },
  lionsManeJelly: {
    life: [22, 26],
    sprite: 'jellyfish',
    colours: ['#d9768a', '#923f59'],
    floodBonus: 0.3,
    status: { stakes: 2 },
    moves: [{ damage: 6 }, { damage: 3, player: { numb: 1 } }],
  },
  gonger: {
    life: [30, 35],
    sprite: 'ghost',
    colours: ['#b9cfc9', '#64857f'],
    moves: [{ damage: 7, player: { brittle: 1 } }, { self: { strength: 2 } }, { damage: 9 }],
  },
  oldEdibleCrab: {
    life: [62, 66],
    rank: 'monster',
    sprite: 'crab',
    colours: ['#8a4a63', '#55293d'],
    moves: [
      { damage: 10, player: { breach: 1 } },
      { block: 14, self: { strength: 2 } },
      { damage: 6, hits: 2 },
    ],
  },
  lostWalker: {
    life: [56, 60],
    rank: 'monster',
    sprite: 'human',
    colours: ['#6c7f74', '#3c4a45'],
    ebbBonus: 0.25,
    moves: [{ block: 8, player: { numb: 2 } }, { damage: 13 }, { block: 4, summons: 'stormGull' }],
  },
  mudPrince: {
    life: [118, 118],
    rank: 'boss',
    sprite: 'mud',
    colours: ['#8b7767', '#54443a'],
    ebbBonus: 0.25,
    moves: [
      { damage: 7, adds: 'mud', count: 2 },
      { block: 12, self: { strength: 2 } },
      { damage: 14 },
    ],
    rage: [
      { block: 10, summons: 'lugworm' },
      { damage: 5, hits: 3 },
      { damage: 16 },
      { block: 16, player: { brittle: 2 } },
    ],
  },
  dykeRat: {
    life: [22, 26],
    sprite: 'rat',
    colours: ['#8d7f73', '#574b44'],
    moves: [{ damage: 7 }, { player: { brittle: 2 } }, { damage: 9 }],
  },
  plunderer: {
    life: [38, 43],
    sprite: 'human',
    colours: ['#a8543a', '#62301f'],
    moves: [{ damage: 11 }, { damage: 5, block: 9 }, { allies: { strength: 2 } }],
  },
  saltWitch: {
    life: [44, 48],
    sprite: 'ghost',
    colours: ['#e2d6ea', '#8a72a0'],
    moves: [{ player: { numb: 2, breach: 1 } }, { damage: 12 }, { damage: 6, heals: 8 }],
  },
  drownedOx: {
    life: [58, 64],
    sprite: 'ox',
    colours: ['#6a5a52', '#3d322d'],
    floodBonus: 0.25,
    moves: [{ self: { strength: 3 } }, { damage: 12 }, { damage: 5, hits: 2 }],
  },
  tidewayEel: {
    life: [34, 38],
    sprite: 'eel',
    colours: ['#4d7467', '#28443c'],
    floodBonus: 0.4,
    moves: [
      { damage: 4, hits: 2 },
      { damage: 9, player: { numb: 1 } },
    ],
  },
  riderOnTheWhiteHorse: {
    life: [118, 124],
    rank: 'monster',
    sprite: 'rider',
    colours: ['#dfe4e2', '#7d8b8c'],
    floodBonus: 0.2,
    moves: [
      { block: 10, self: { strength: 2 } },
      { damage: 7, hits: 2 },
      { damage: 15, player: { breach: 2 } },
    ],
  },
  /* Takes the place of the rider when he is the hero */
  skeletonHorse: {
    life: [118, 124],
    rank: 'monster',
    sprite: 'bones',
    colours: ['#e6e2cf', '#a49f88'],
    floodBonus: 0.2,
    moves: [
      { block: 10, self: { strength: 2 } },
      { damage: 7, hits: 2 },
      { damage: 15, player: { breach: 2 } },
    ],
  },
  burrowerKing: {
    life: [126, 132],
    rank: 'monster',
    sprite: 'rat',
    colours: ['#70574f', '#3b2b28'],
    moves: [
      { block: 8, summons: 'dykeRat' },
      { damage: 14, player: { brittle: 2 } },
      { damage: 5, hits: 3 },
    ],
  },
  stormMother: {
    life: [235, 235],
    rank: 'boss',
    sprite: 'wave',
    colours: ['#8fb3b8', '#3f6a75'],
    floodBonus: 0.2,
    moves: [
      { damage: 5, hits: 3 },
      { block: 15, self: { strength: 2 } },
      { damage: 20 },
      { damage: 8, player: { numb: 2 } },
    ],
    rage: [
      { damage: 14, turnsTide: true },
      { damage: 4, hits: 5 },
      { block: 22, self: { strength: 3 } },
      { damage: 24 },
    ],
  },
  drownedSailor: {
    life: [52, 58],
    sprite: 'human',
    colours: ['#5b7f86', '#2e474c'],
    moves: [
      { damage: 14 },
      { block: 6, allies: { strength: 2 } },
      { damage: 9, player: { brittle: 2 } },
    ],
  },
  giantClam: {
    life: [60, 66],
    sprite: 'clam',
    colours: ['#9a8db0', '#584c70'],
    status: { stakes: 3 },
    moves: [{ damage: 17 }, { block: 18 }, { damage: 6, hits: 2 }],
  },
  stingray: {
    life: [56, 62],
    sprite: 'ray',
    colours: ['#6f6a62', '#3e3a35'],
    ebbBonus: 0.25,
    moves: [
      { damage: 10, player: { salt: 3 } },
      { block: 12, self: { strength: 2 } },
      { damage: 17 },
    ],
  },
  youngKraken: {
    life: [72, 78],
    sprite: 'kraken',
    colours: ['#a5485e', '#5f2536'],
    floodBonus: 0.25,
    moves: [
      { damage: 5, hits: 3 },
      { player: { numb: 2 }, adds: 'wetBoots', count: 1 },
      { damage: 15 },
    ],
  },
  privateerCaptain: {
    life: [66, 72],
    sprite: 'human',
    colours: ['#47506f', '#242a40'],
    moves: [
      { block: 8, allies: { strength: 2 } },
      { damage: 18 },
      { damage: 6, hits: 2, player: { breach: 1 } },
    ],
  },
  figurehead: {
    life: [176, 184],
    rank: 'monster',
    sprite: 'figurehead',
    colours: ['#b98a4e', '#6a4a28'],
    moves: [
      { player: { breach: 2, numb: 2 } },
      { damage: 24 },
      { damage: 6, hits: 3 },
      { block: 20, self: { strength: 2 } },
    ],
  },
  diver: {
    life: [168, 176],
    rank: 'monster',
    sprite: 'diver',
    colours: ['#b0793c', '#5d3d1f'],
    floodBonus: 0.25,
    moves: [
      { block: 16, self: { strength: 3 } },
      { damage: 21, player: { brittle: 2 } },
      { damage: 9, hits: 2 },
    ],
  },
  /* Guards a hidden hallig in the chapters 3 and 4, so his strength lies between their monsters */
  beachBailiff: {
    life: [205, 215],
    rank: 'monster',
    sprite: 'human',
    colours: ['#4d6f7a', '#26343f'],
    moves: [
      { damage: 15, adds: 'oldDebt' },
      { block: 18, player: { brittle: 2 } },
      { damage: 25 },
      { damage: 8, hits: 3 },
    ],
  },
  motherOfWrecks: {
    life: [345, 345],
    rank: 'boss',
    sprite: 'kraken',
    colours: ['#7c3f68', '#41203a'],
    floodBonus: 0.2,
    moves: [
      { damage: 7, hits: 3 },
      { damage: 8, player: { numb: 2 }, adds: 'wetBoots', count: 2 },
      { damage: 26 },
      { block: 24, self: { strength: 2 } },
    ],
    rage: [
      { block: 14, summons: 'tidewayEel' },
      { damage: 5, hits: 6 },
      { damage: 18, player: { breach: 2 }, turnsTide: true },
      { damage: 30 },
    ],
  },
  bogOak: {
    life: [92, 100],
    sprite: 'tree',
    colours: ['#5a4a3a', '#2e251d'],
    moves: [
      { damage: 12, player: { brittle: 2 } },
      { block: 20, self: { strength: 2 } },
      { damage: 22 },
    ],
  },
  willOTheWisp: {
    life: [48, 54],
    sprite: 'wisp',
    colours: ['#c9f0d8', '#5fae91'],
    moves: [
      { player: { numb: 1, breach: 1 } },
      { damage: 8, hits: 2 },
      { allies: { strength: 2 } },
    ],
  },
  bogBody: {
    life: [84, 92],
    sprite: 'human',
    colours: ['#6d5b3f', '#392e1e'],
    status: { mending: 4 },
    moves: [
      { damage: 16, player: { numb: 1 } },
      { damage: 10, adds: 'regret', count: 1 },
      { damage: 21 },
    ],
  },
  antlerGhost: {
    life: [88, 94],
    sprite: 'stag',
    colours: ['#a9c0ae', '#566f60'],
    ebbBonus: 0.25,
    moves: [{ block: 10, self: { strength: 3 } }, { damage: 19 }, { damage: 8, hits: 2 }],
  },
  leech: {
    life: [60, 66],
    sprite: 'worm',
    colours: ['#6d2f3c', '#38151d'],
    floodBonus: 0.3,
    moves: [
      { damage: 12, heals: 10 },
      { damage: 6, hits: 2, player: { brittle: 1 } },
    ],
  },
  rootWoman: {
    life: [256, 266],
    rank: 'monster',
    sprite: 'tree',
    colours: ['#6c7a4c', '#37411f'],
    moves: [
      { block: 16, summons: 'willOTheWisp' },
      { damage: 11, hits: 2 },
      { damage: 28 },
      { self: { strength: 2 }, heals: 18 },
    ],
  },
  wolfOfStrand: {
    life: [240, 250],
    rank: 'monster',
    sprite: 'wolf',
    colours: ['#7e8788', '#3c4345'],
    ebbBonus: 0.25,
    moves: [
      { player: { breach: 2 }, self: { strength: 3 } },
      { damage: 10, hits: 2 },
      { damage: 27 },
    ],
  },
  monkInTheMire: {
    life: [500, 500],
    rank: 'boss',
    sprite: 'monk',
    colours: ['#4f4a57', '#25222b'],
    moves: [
      { block: 20, self: { strength: 2 } },
      { damage: 9, hits: 3 },
      { damage: 14, player: { numb: 2 }, adds: 'regret', count: 1 },
      { damage: 33 },
    ],
    rage: [
      { self: { strength: 3 }, heals: 20 },
      { damage: 15, player: { breach: 2, brittle: 2 } },
      { damage: 9, hits: 4 },
      { damage: 36, turnsTide: true },
    ],
  },
  drownedGuard: {
    life: [112, 120],
    sprite: 'human',
    colours: ['#6b8a8a', '#33494b'],
    moves: [{ damage: 24 }, { block: 20, allies: { strength: 1 } }, { damage: 11, hits: 2 }],
  },
  facelessMerchant: {
    life: [104, 112],
    sprite: 'human',
    colours: ['#8a3f4e', '#471c26'],
    moves: [
      { damage: 13, adds: 'mud', count: 2 },
      { block: 12, self: { strength: 3 } },
      { damage: 27 },
    ],
  },
  choirOfTheDrowned: {
    life: [126, 134],
    sprite: 'ghost',
    colours: ['#a5c9cf', '#4d757e'],
    floodBonus: 0.2,
    moves: [{ player: { numb: 2, brittle: 2 } }, { damage: 6, hits: 4 }, { damage: 25 }],
  },
  towerEel: {
    life: [110, 118],
    sprite: 'eel',
    colours: ['#365f6b', '#18333b'],
    floodBonus: 0.3,
    moves: [
      { damage: 10, hits: 2 },
      { damage: 21, player: { breach: 1 } },
      { block: 18, self: { strength: 2 } },
    ],
  },
  organ: {
    life: [330, 340],
    rank: 'monster',
    sprite: 'organ',
    colours: ['#a39a86', '#585040'],
    moves: [
      { damage: 8, hits: 4 },
      { block: 20, player: { breach: 2, numb: 2 } },
      { damage: 36 },
      { block: 15, self: { strength: 3 } },
    ],
  },
  hangmanOfRungholt: {
    life: [320, 330],
    rank: 'monster',
    sprite: 'monk',
    colours: ['#8f3230', '#451615'],
    moves: [
      { block: 12, self: { strength: 4 } },
      { damage: 34 },
      { damage: 10, hits: 2, player: { brittle: 2 } },
    ],
  },
  blankeHans: {
    life: [640, 640],
    rank: 'boss',
    sprite: 'wave',
    colours: ['#5fa3a3', '#1f5560'],
    floodBonus: 0.25,
    moves: [
      { damage: 30 },
      { damage: 8, hits: 4 },
      { block: 28, self: { strength: 3 } },
      { damage: 16, player: { breach: 2, brittle: 2 } },
    ],
    rage: [
      { damage: 24, self: { strength: 2 }, turnsTide: true },
      { damage: 7, hits: 6 },
      { damage: 38 },
      { block: 30, player: { numb: 2 }, adds: 'wetBoots', count: 2 },
    ],
  },
  dykeLordOfRungholt: {
    life: [610, 610],
    rank: 'boss',
    sprite: 'monk',
    colours: ['#a07a3a', '#4f3814'],
    ebbBonus: 0.25,
    status: { stakes: 3 },
    moves: [
      { damage: 20, adds: 'mud', count: 2 },
      { block: 32, self: { strength: 2 } },
      { damage: 32 },
      { block: 10, summons: 'drownedGuard' },
    ],
    rage: [
      { block: 20, self: { strength: 4, stakes: 2 } },
      { damage: 11, hits: 4 },
      { damage: 14, player: { breach: 2, numb: 2, brittle: 2 } },
      { damage: 40 },
    ],
  },
  /* The last night of Rungholt, when they were still alive */
  townGuard: {
    life: [88, 96],
    sprite: 'guard',
    colours: ['#a8543a', '#62301f'],
    moves: [{ damage: 21 }, { block: 18, allies: { strength: 1 } }, { damage: 10, hits: 2 }],
  },
  merchantOfRungholt: {
    life: [84, 92],
    sprite: 'trader',
    colours: ['#8a3f4e', '#471c26'],
    moves: [
      { damage: 11, adds: 'mud', count: 2 },
      { block: 10, self: { strength: 3 } },
      { damage: 23 },
    ],
  },
  cantor: {
    life: [90, 98],
    sprite: 'singer',
    colours: ['#e4dcc6', '#a89d83'],
    moves: [{ player: { numb: 2, brittle: 2 } }, { damage: 5, hits: 4 }, { damage: 21 }],
  },
  reveller: {
    life: [50, 56],
    sprite: 'drinker',
    colours: ['#7d8a5a', '#525d3c'],
    moves: [
      { damage: 15 },
      { heals: 12, self: { strength: 2 } },
      { damage: 6, hits: 2, player: { brittle: 1 } },
    ],
  },
  leapingWave: {
    life: [56, 62],
    sprite: 'surge',
    colours: ['#5fa3a3', '#1f5560'],
    floodBonus: 0.35,
    moves: [{ damage: 13 }, { damage: 6, hits: 2 }, { block: 10, self: { strength: 2 } }],
  },
  sowInNightcap: {
    life: [272, 282],
    rank: 'monster',
    sprite: 'sow',
    colours: ['#e0a093', '#a8665c'],
    moves: [
      { damage: 11, hits: 2, self: { strength: 2 } },
      { heals: 24, block: 10 },
      { damage: 30 },
      { player: { breach: 2 }, self: { strength: 2 } },
    ],
  },
  tideGate: {
    life: [258, 268],
    rank: 'monster',
    sprite: 'gate',
    colours: ['#8b6a4a', '#4f3826'],
    moves: [
      { block: 20, summons: 'leapingWave' },
      { damage: 20, turnsTide: true },
      { damage: 31 },
      { block: 16, player: { numb: 2 } },
    ],
  },
  bellFounder: {
    life: [540, 540],
    rank: 'boss',
    sprite: 'founder',
    colours: ['#8a5a3c', '#4a2c1e'],
    moves: [
      { block: 20, self: { strength: 2 } },
      { damage: 17, player: { brittle: 2 } },
      { damage: 11, hits: 3 },
      { damage: 36 },
    ],
    rage: [
      { damage: 9, hits: 4, turnsTide: true },
      { block: 24, self: { strength: 3 } },
      { damage: 18, player: { breach: 2, brittle: 2 } },
      { damage: 38, turnsTide: true },
    ],
  },
  voiceBeneathTheTower: {
    life: [720, 720],
    rank: 'boss',
    sprite: 'bell',
    colours: ['#b08d57', '#584224'],
    moves: [
      { damage: 28 },
      { damage: 9, hits: 4 },
      { block: 30, player: { breach: 2, numb: 2 } },
      { self: { strength: 3 }, turnsTide: true },
    ],
    rage: [
      { damage: 4, hits: 12 },
      { self: { strength: 3 }, heals: 30 },
      { damage: 42 },
      { damage: 24, adds: 'regret', count: 1, turnsTide: true },
    ],
  },
};

/* ---------- What is true behind it ---------- */
/* Where a player comes across it. Turning points have the number of their chapter. */
export type TruthPlace =
  | 'prologue'
  | 'terp'
  | `event:${EventId}`
  | `turningPoint:${number}`
  | `enemy:${EnemyId}`
  | `relic:${RelicId}`;
interface Truth {
  /* Whether it happened, or people only told it */
  kind: 'history' | 'legend';
  at: readonly TruthPlace[];
}
/* What is true about the hidden halligen is in
   their own texts. */
export const TRUTHS: Record<TruthId, Truth> = {
  flood1362: {
    kind: 'history',
    at: ['prologue', 'relic:parishBookOf1362', 'enemy:leapingWave'],
  },
  rungholt: {
    kind: 'history',
    at: ['event:market', 'turningPoint:4', 'relic:sealOfEdomsharde', 'event:lastShip'],
  },
  terps: { kind: 'history', at: ['terp'] },
  freshWater: { kind: 'history', at: ['event:freshWater'] },
  spadeLaw: { kind: 'history', at: ['turningPoint:2'] },
  saltPeat: { kind: 'history', at: ['enemy:saltWitch'] },
  bogBodies: { kind: 'history', at: ['enemy:bogBody'] },
  strand: { kind: 'history', at: ['enemy:wolfOfStrand'] },
  whaling: { kind: 'history', at: ['event:lookout', 'relic:whalebone'] },
  bells: { kind: 'legend', at: ['event:sunkenTowers'] },
  sow: { kind: 'legend', at: ['event:sickbed', 'event:dreamer', 'enemy:sowInNightcap'] },
  blankeHans: { kind: 'legend', at: ['prologue', 'enemy:blankeHans'] },
  whiteHorse: { kind: 'legend', at: ['enemy:riderOnTheWhiteHorse', 'enemy:skeletonHorse'] },
  gonger: { kind: 'legend', at: ['enemy:gonger'] },
  nisPuk: { kind: 'legend', at: ['event:porridge'] },
  ekke: { kind: 'legend', at: ['turningPoint:2'] },
  klabautermann: { kind: 'legend', at: ['relic:klabautermann'] },
  willOTheWisp: { kind: 'legend', at: ['enemy:willOTheWisp', 'event:twoLights'] },
  shoreLaw: { kind: 'history', at: ['enemy:plunderer'] },
  gravestones: { kind: 'history', at: ['event:ownGrave'] },
  harkOlufs: { kind: 'history', at: ['enemy:privateerCaptain'] },
  stormGlass: { kind: 'history', at: ['relic:stormGlass'] },
  mermaid: { kind: 'legend', at: ['turningPoint:1'] },
  hagStone: { kind: 'legend', at: ['relic:hagStone'] },
  mejerMap: { kind: 'history', at: ['event:pilot'] },
  busch: { kind: 'history', at: ['event:footprints'] },
  finds: { kind: 'history', at: ['event:sealedChest', 'event:flute'] },
  church: { kind: 'history', at: ['event:register', 'event:lastMass'] },
  will: { kind: 'history', at: ['relic:sealOfEdomsharde', 'event:heiress'] },
  harbour: { kind: 'history', at: ['event:sluiceGate', 'enemy:tideGate'] },
  ballad: { kind: 'legend', at: ['event:sunkenTowers'] },
  daily: { kind: 'history', at: ['event:refugees'] },
  seaDyke: { kind: 'history', at: ['event:children', 'event:lastShip'] },
  sodHouses: { kind: 'history', at: ['event:stillPool'] },
};
/* Where it can be read up. The page shows them below the longer text. */
export const SOURCES: Record<TruthId, readonly string[]> = {
  harbour: ['https://de.wikipedia.org/wiki/Rungholt'],
  flood1362: ['https://dewiki.de/Lexikon/Zweite_Marcellusflut'],
  rungholt: [
    'https://link.springer.com/article/10.1038/s41598-024-66245-0',
    'https://press.uni-mainz.de/lost-since-1362-researchers-discover-the-church-of-a-sunken-medieval-trading-place',
    'https://de.wikipedia.org/wiki/Rungholt',
  ],
  terps: [
    'https://www.deutschland.de/de/topic/kultur/stadt-land/entdecke-de-die-halligen',
    'https://www.bpb.de/shop/zeitschriften/apuz/273591/klimawandel-auf-hallig-hooge/',
    'https://halligen.de/application/files/6217/6339/5258/BiosphaereHalligen_Image_A4_20_4_2025.11.17_Ansicht.pdf',
  ],
  freshWater: [
    'https://www.haustechnikdialog.de/SHKwissen/2169/Wasserversorgung-im-nordfriesischen-Marschenland',
    'https://izw.baw.de/publikationen/die-kueste/0/KFKI_DieKueste_k095001_Die_Halligflut_1825_Meier.pdf',
  ],
  spadeLaw: ['https://deichverband.de/wp-content/uploads/2022/05/wasser_buten_wasser_binnen.pdf'],
  saltPeat: [
    'https://link.springer.com/article/10.1038/s41598-024-66245-0',
    'https://www.planet-schule.de/schwerpunkt/geologie-geo-tour/unterricht-nordfriesische-geschichten-116.pdf',
  ],
  bogBodies: [
    'https://www.planet-wissen.de/natur/landschaften/lebensraum_moor/pwiemoorleichen100.html',
    'https://en.wikipedia.org/wiki/Windeby_I',
  ],
  strand: ['https://en.wikipedia.org/wiki/Burchardi_flood'],
  whaling: [
    'https://en.wikipedia.org/wiki/Matthias_Petersen',
    'https://borkum-stiftung.de/wp-content/uploads/2016/10/3563_Schautafel_Wal-Lehrpfad-Knochen.pdf',
  ],
  bells: [
    'https://de.wikipedia.org/wiki/Rungholt',
    'https://projekt-gutenberg.org/authors/theodor-storm/books/eine-halligfahrt/chapter/1',
    'https://link.springer.com/article/10.1038/s41598-024-66245-0',
  ],
  sow: [
    'https://de.wikipedia.org/wiki/Rungholt',
    'https://www.planet-wissen.de/kultur/nordsee/halligen_welten_zwischen_den_wassern/untergang-von-rungholt-100.html',
  ],
  blankeHans: ['https://dewiki.de/Lexikon/Blanker_Hans'],
  whiteHorse: ['https://www.uni-goettingen.de/de/701743.html'],
  gonger: ['https://de.wikipedia.org/wiki/Gonger'],
  nisPuk: ['https://en.wikipedia.org/wiki/Nis_Puk'],
  ekke: ['https://en.wikipedia.org/wiki/Ekke_Nekkepenn'],
  klabautermann: ['https://en.wikipedia.org/wiki/Klabautermann'],
  willOTheWisp: [
    'https://www.stuttgarter-zeitung.de/wissen/jahrhundertealtes-mysterium-so-entstehen-irrlichter-79045943.html',
  ],
  shoreLaw: [
    'https://www.wremer-chronik.de/wp-content/uploads/2019/01/Strandrecht-Text-1.pdf',
    'https://www.lto.de/recht/feuilleton/f/rechtsgeschichte-strandungsordnung-schiffbruch-seenot',
    'https://en.wikipedia.org/wiki/Wrecking_(shipwreck)',
  ],
  gravestones: ['https://en.wikipedia.org/wiki/Talking_Gravestones_of_Amrum'],
  harkOlufs: [
    'https://en.wikipedia.org/wiki/Hark_Olufs',
    'https://en.wikipedia.org/wiki/Talking_Gravestones_of_Amrum',
  ],
  stormGlass: [
    'https://en.wikipedia.org/wiki/Storm_glass',
    'https://www.mhs.ox.ac.uk/from-stormglass-to-weatherglass/index.html',
  ],
  mermaid: [
    'https://edamsmuseum.nl/?p=2120',
    'https://www.laagholland.com/en/edam/legends-of-edam',
  ],
  hagStone: ['https://en.wikipedia.org/wiki/Adder_stone'],
  mejerMap: [
    'https://www.deutsche-biographie.de/sfz59910.html',
    'https://mass.cultureelerfgoed.nl/rungholt-1362',
    'https://www.planet-wissen.de/kultur/nordsee/halligen_welten_zwischen_den_wassern/untergang-von-rungholt-100.html',
    'https://de.wikipedia.org/wiki/Rungholt',
    'https://www.scinexx.de/dossierartikel/wo-lag-rungholt/',
  ],
  busch: [
    'https://www.nationalpark-wattenmeer.de/wp-content/uploads/2022/03/FB-Suedfall-web.pdf',
    'https://www.planet-wissen.de/kultur/nordsee/halligen_welten_zwischen_den_wassern/untergang-von-rungholt-100.html',
    'https://de.wikipedia.org/wiki/Rungholt',
  ],
  finds: [
    'https://www.nordseetourismus.de/fileadmin/nts/Bilder/Presse/PM_Erstaunliches_aus_den_Museen_der_Nordsee_SH.pdf',
    'https://www.nationalpark-wattenmeer.de/wp-content/uploads/2022/03/FB-Suedfall-web.pdf',
    'https://mass.cultureelerfgoed.nl/rungholt-1362',
    'https://www.spektrum.de/news/kirche-der-versunkenen-stadt-rungholt-gefunden/2147895',
  ],
  church: [
    'https://press.uni-mainz.de/lost-since-1362-researchers-discover-the-church-of-a-sunken-medieval-trading-place',
    'https://www.archaeologie-online.de/nachrichten/weiterer-ortsteil-von-rungholt-nachgewiesen-5948/',
    'https://link.springer.com/article/10.1038/s41598-024-66245-0',
  ],
  will: [
    'https://www.westkuestenet.de/nordstr5.htm',
    'https://www.scinexx.de/dossierartikel/wo-lag-rungholt/',
    'https://www.nordfriesland-datenbank.de/orte/rungholdt.html',
  ],
  ballad: [
    'https://projekt-gutenberg.org/authors/detlev-freiherr-von-liliencron/books/gedichte/chapter/71',
    'https://www.goethe.de/lrn/prj/mlg/mad/mit/de8560339.htm',
  ],
  daily: [
    'https://taz.de/Kirchenfundamente-im-Watt-gefunden/!5946970/',
    'https://museum-fuer-archaeologie.de/de/auf-den-spuren-versunkener-siedlungen-im-wattenmeer',
    'https://de.wikipedia.org/wiki/Rungholt',
    'https://link.springer.com/article/10.1038/s41598-024-66245-0',
  ],
  seaDyke: [
    'https://de.wikipedia.org/wiki/Rungholt',
    'https://www.leiza.de/aktuelles/nachricht/weiterer-ortsteil-von-rungholt-nachgewiesen',
    'https://www.scinexx.de/dossierartikel/entdeckungen-im-watt/',
  ],
  sodHouses: [
    'https://de.wikipedia.org/wiki/Rungholt',
    'https://www.westkuestenet.de/nordstr5.php',
  ],
};
/* The great storm floods for the timeline. Each shows up with the first truth that leads to it. */
export const FLOODS = [
  { year: 1362, by: ['flood1362', 'rungholt'] },
  { year: 1634, by: ['strand', 'blankeHans'] },
  { year: 1717, by: ['spadeLaw'] },
  { year: 1825, by: ['freshWater'] },
  { year: 1962, by: ['terps'] },
] as const satisfies { year: number; by: readonly TruthId[] }[];
export type FloodYear = (typeof FLOODS)[number]['year'];

/* ---------- Chapters ---------- */
interface Chapter {
  /* Groups of enemies: the first three fights, then the others */
  early: EnemyId[][];
  late: EnemyId[][];
  monsters: EnemyId[];
  /* In the last chapter, the decisions of the player choose the boss. */
  boss: EnemyId;
}
export const CHAPTERS: Chapter[] = [
  {
    early: [
      ['shoreCrab', 'shoreCrab'],
      ['lugworm'],
      ['stormGull', 'stormGull'],
      ['lionsManeJelly'],
      ['shoreCrab', 'stormGull'],
    ],
    late: [
      ['gonger'],
      ['lugworm', 'shoreCrab'],
      ['lionsManeJelly', 'stormGull'],
      ['stormGull', 'stormGull', 'shoreCrab'],
      ['shoreCrab', 'shoreCrab', 'shoreCrab'],
      ['lugworm', 'stormGull'],
    ],
    monsters: ['oldEdibleCrab', 'lostWalker'],
    boss: 'mudPrince',
  },
  {
    early: [['dykeRat', 'dykeRat'], ['plunderer'], ['tidewayEel', 'dykeRat'], ['saltWitch']],
    late: [
      ['drownedOx'],
      ['plunderer', 'plunderer'],
      ['saltWitch', 'dykeRat'],
      ['tidewayEel', 'tidewayEel'],
      ['dykeRat', 'dykeRat', 'dykeRat'],
      ['plunderer', 'saltWitch'],
    ],
    monsters: ['riderOnTheWhiteHorse', 'burrowerKing'],
    boss: 'stormMother',
  },
  {
    early: [['drownedSailor'], ['giantClam'], ['stingray'], ['drownedSailor', 'tidewayEel']],
    late: [
      ['youngKraken'],
      ['drownedSailor', 'drownedSailor'],
      ['giantClam', 'stingray'],
      ['privateerCaptain', 'drownedSailor'],
      ['youngKraken', 'tidewayEel'],
      ['stingray', 'drownedSailor'],
    ],
    monsters: ['figurehead', 'diver'],
    boss: 'motherOfWrecks',
  },
  {
    early: [['bogOak'], ['willOTheWisp', 'willOTheWisp'], ['bogBody'], ['leech', 'willOTheWisp']],
    late: [
      ['antlerGhost', 'willOTheWisp'],
      ['bogBody', 'leech'],
      ['bogOak', 'willOTheWisp'],
      ['leech', 'leech'],
      ['antlerGhost', 'bogBody'],
      ['willOTheWisp', 'willOTheWisp', 'leech'],
    ],
    monsters: ['rootWoman', 'wolfOfStrand'],
    boss: 'monkInTheMire',
  },
  {
    early: [['drownedGuard'], ['facelessMerchant'], ['towerEel'], ['choirOfTheDrowned']],
    late: [
      ['drownedGuard', 'drownedGuard'],
      ['facelessMerchant', 'drownedGuard'],
      ['choirOfTheDrowned', 'willOTheWisp'],
      ['towerEel', 'facelessMerchant'],
      ['choirOfTheDrowned', 'drownedSailor'],
    ],
    monsters: ['organ', 'hangmanOfRungholt'],
    boss: 'blankeHans',
  },
];
/* The fourth chapter can also lead through Rungholt in 1362, on the evening before it drowns. */
export type WayId = 'forest' | 'night';
export const NIGHT_CHAPTER = 4;
export const LAST_NIGHT: Chapter = {
  early: [
    ['townGuard'],
    ['reveller', 'reveller'],
    ['merchantOfRungholt'],
    ['leapingWave', 'reveller'],
  ],
  late: [
    ['cantor', 'reveller'],
    ['merchantOfRungholt', 'townGuard'],
    ['leapingWave', 'leapingWave'],
    ['cantor', 'leapingWave'],
    ['townGuard', 'reveller'],
    ['reveller', 'reveller', 'leapingWave'],
  ],
  monsters: ['sowInNightcap', 'tideGate'],
  boss: 'bellFounder',
};

/* ---------- Events ---------- */
/* take returns which of its texts tells what happened, the first one if there is only one. */
export interface Choice {
  can?: () => boolean;
  take: () => number | undefined;
  /* What the player sees of it before choosing, next to the text */
  signs: Signs;
}
/* An amount, or only its direction, or ? if it depends on luck */
export type Amount = number | '+' | '-' | '?';
export type SignId =
  | 'life'
  | 'maxLife'
  | 'thalers'
  | 'wood'
  | 'coast'
  | 'sea'
  | 'shards'
  | 'relic'
  | 'brew'
  | 'card'
  | 'upgrade'
  | 'remove'
  | 'double'
  | 'burden'
  | 'luck'
  | 'fight'
  | 'water';
export type Signs = Partial<Record<SignId, Amount>> & { companion?: CompanionId };
interface GameEvent {
  chapters?: number[];
  /* In the last night of Rungholt: also there, or only there */
  atNight?: 'also' | 'only';
  when?: () => boolean;
  choices: Choice[];
}
export const EVENTS: Record<EventId, GameEvent> = {
  tideway: {
    choices: [
      {
        signs: { life: -8, thalers: 70 },
        take: () => {
          hurt(8);
          run.thalers += 70;
        },
      },
      {
        signs: { life: 10 },
        take: () => {
          heal(10);
        },
      },
    ],
  },
  porridge: {
    when: () => !run.companionsMet.includes('nisPuk'),
    choices: [
      {
        can: () => run.thalers >= 40,
        signs: { thalers: -40, companion: 'nisPuk' },
        take: () => {
          run.thalers -= 40;
          addCompanion('nisPuk');
        },
      },
      {
        signs: { upgrade: 1 },
        take: () => {
          upgradeRandom(1);
        },
      },
    ],
  },
  footprints: {
    chapters: [1, 2, 3],
    when: () => !run.companionsMet.includes('wiebke'),
    choices: [
      {
        signs: { companion: 'wiebke' },
        take: () => {
          addCompanion('wiebke');
        },
      },
      {
        signs: { wood: 4, thalers: 30 },
        take: () => {
          run.wood += 4;
          run.thalers += 30;
        },
      },
    ],
  },
  altar: {
    choices: [
      {
        signs: { remove: 1 },
        take: () => {
          run.tasks.push({ kind: 'remove', count: 1 });
        },
      },
      {
        signs: { life: -12, relic: 1 },
        take: () => {
          hurt(12);
          addRelic(drawRelic());
        },
      },
      { signs: {}, take: () => {} },
    ],
  },
  sealedChest: {
    choices: [
      {
        signs: { relic: 1, burden: '?' },
        take: () => {
          addRelic(drawRelic());
          if (random() < 0.5) {
            addCard('oldDebt');
            return 0;
          }
          return 1;
        },
      },
      {
        signs: { thalers: 60 },
        take: () => {
          run.thalers += 60;
        },
      },
    ],
  },
  freshWater: {
    atNight: 'also',
    choices: [
      {
        signs: { life: '+' },
        take: () => {
          heal(Math.ceil(run.maxLife * 0.25));
        },
      },
      {
        signs: { thalers: 90, burden: 1 },
        take: () => {
          run.thalers += 90;
          addCard('homesickness');
        },
      },
      {
        can: () => run.thalers >= 25,
        signs: { thalers: -25, maxLife: 5 },
        take: () => {
          run.thalers -= 25;
          changeMaxLife(5);
        },
      },
    ],
  },
  forge: {
    choices: [
      {
        can: () => run.thalers >= 50,
        signs: { thalers: -50, upgrade: 2 },
        take: () => {
          run.thalers -= 50;
          run.tasks.push({ kind: 'upgrade', count: 2 });
        },
      },
      {
        signs: { life: -5, upgrade: 1 },
        take: () => {
          hurt(5);
          run.tasks.push({ kind: 'upgrade', count: 1 });
        },
      },
    ],
  },
  deadGamblers: {
    choices: [
      {
        can: () => run.thalers >= 50,
        signs: { thalers: -50, luck: '?' },
        take: () => {
          run.thalers -= 50;
          if (random() < 0.55) {
            run.thalers += 140;
            return 0;
          }
          return 1;
        },
      },
      {
        signs: { remove: 1, card: 1 },
        take: () => {
          swapCard();
          return 0;
        },
      },
      { signs: {}, take: () => {} },
    ],
  },
  children: {
    chapters: [1, 2, 3],
    choices: [
      {
        can: () => run.wood >= 1,
        signs: { coast: 1, wood: -1 },
        take: () => {
          run.coast++;
          run.wood--;
        },
      },
      {
        signs: { sea: 1 },
        take: () => {
          run.sea++;
        },
      },
      {
        can: () => run.thalers >= 20,
        signs: { thalers: -20, life: 15 },
        take: () => {
          run.thalers -= 20;
          heal(15);
        },
      },
    ],
  },
  pilot: {
    choices: [
      {
        can: () => run.wood >= 4,
        signs: { wood: -4, card: 1 },
        take: () => {
          run.wood -= 4;
          run.tasks.push({ kind: 'card', cards: offerCards('uncommon') });
        },
      },
      {
        signs: { brew: 1 },
        take: () => {
          addBrew();
        },
      },
    ],
  },
  stillPool: {
    choices: [
      {
        signs: { double: 1 },
        take: () => {
          run.tasks.push({ kind: 'duplicate', count: 1 });
        },
      },
      {
        signs: { remove: 1, life: -6 },
        take: () => {
          hurt(6);
          run.tasks.push({ kind: 'remove', count: 1 });
        },
      },
    ],
  },
  peddler: {
    choices: [
      {
        can: () => run.thalers >= 30,
        signs: { thalers: -30, brew: 2 },
        take: () => {
          run.thalers -= 30;
          addBrew();
          addBrew();
        },
      },
      {
        can: () => run.thalers >= 110,
        signs: { thalers: -110, relic: 1 },
        take: () => {
          run.thalers -= 110;
          addRelic(drawRelic());
        },
      },
      { signs: {}, take: () => {} },
    ],
  },
  siren: {
    chapters: [2, 3, 4],
    choices: [
      {
        signs: { life: -15, card: 1 },
        take: () => {
          hurt(15);
          run.tasks.push({ kind: 'card', cards: offerCards('rare') });
        },
      },
      {
        signs: { sea: 1, life: 12 },
        take: () => {
          run.sea++;
          heal(12);
        },
      },
      { signs: {}, take: () => {} },
    ],
  },
  refugees: {
    chapters: [1, 2, 3],
    choices: [
      {
        signs: { coast: 1, life: -6, luck: '?' },
        take: () => {
          run.coast++;
          hurt(6);
          addBrew();
        },
      },
      {
        can: () => run.thalers >= 30,
        signs: { thalers: -30, wood: 5 },
        take: () => {
          run.thalers -= 30;
          run.wood += 5;
        },
      },
    ],
  },
  register: {
    chapters: [3, 4, 5],
    choices: [
      {
        signs: { maxLife: -10, relic: 1 },
        take: () => {
          changeMaxLife(-10);
          addRelic(drawRelic(3));
        },
      },
      {
        signs: { remove: 2 },
        take: () => {
          run.tasks.push({ kind: 'remove', count: 2 });
        },
      },
    ],
  },
  twelveStrokes: {
    chapters: [3, 4, 5],
    choices: [
      {
        signs: { upgrade: 2 },
        take: () => {
          run.tasks.push({ kind: 'upgrade', count: 2 });
        },
      },
      {
        signs: { life: '+', burden: 1 },
        take: () => {
          run.life = run.maxLife;
          addCard('homesickness');
        },
      },
    ],
  },
  twoLights: {
    chapters: [3, 4],
    choices: [
      {
        signs: { life: '?' },
        take: () => {
          if (random() < 0.6) {
            heal(20);
            return 0;
          }
          hurt(12);
          return 1;
        },
      },
      {
        signs: { life: '-', luck: '?' },
        take: () => {
          hurt(9);
          addRelic(drawRelic());
        },
      },
      {
        signs: { wood: 4 },
        take: () => {
          run.wood += 4;
        },
      },
    ],
  },
  market: {
    chapters: [5],
    choices: [
      {
        signs: { maxLife: -12, relic: 2 },
        take: () => {
          changeMaxLife(-12);
          addRelic(drawRelic());
          addRelic(drawRelic());
        },
      },
      {
        can: () => run.thalers >= 60,
        signs: { thalers: '-', life: '+', upgrade: 3 },
        take: () => {
          run.thalers = 0;
          run.life = run.maxLife;
          run.tasks.push({ kind: 'upgrade', count: 3 });
        },
      },
      {
        signs: { coast: '?', sea: '?' },
        take: () => {
          if (run.coast >= run.sea) run.coast++;
          else run.sea++;
        },
      },
    ],
  },
  lookout: {
    choices: [
      {
        signs: { relic: '?', life: '?' },
        take: () => {
          if (random() < 0.65) {
            const relics = [drawRelic(), drawRelic()].filter((relic) => relic !== null);
            run.tasks.push({ kind: 'relic', relics, boss: false });
            return 0;
          }
          hurt(10);
          return 1;
        },
      },
      {
        signs: { wood: 5 },
        take: () => {
          run.wood += 5;
        },
      },
    ],
  },
  ownGrave: {
    chapters: [4, 5],
    choices: [
      {
        signs: { burden: 1, maxLife: 15 },
        take: () => {
          addCard('regret');
          changeMaxLife(15);
        },
      },
      {
        signs: { life: 20 },
        take: () => {
          heal(20);
        },
      },
    ],
  },
  sickbed: {
    chapters: [5],
    atNight: 'also',
    choices: [
      {
        signs: { thalers: 120, burden: 1 },
        take: () => {
          run.thalers += 120;
          addCard('regret');
        },
      },
      {
        signs: { coast: 1, life: -8, remove: 1 },
        take: () => {
          run.coast++;
          hurt(8);
          run.tasks.push({ kind: 'remove', count: 1 });
        },
      },
      {
        signs: { sea: 1, life: -14, relic: 1 },
        take: () => {
          run.sea++;
          hurt(14);
          addRelic(drawRelic());
        },
      },
      {
        can: () => run.companions.includes('hark'),
        signs: { life: 30 },
        take: () => {
          heal(30);
        },
      },
    ],
  },
  sunkenTowers: {
    chapters: [3],
    choices: [
      {
        signs: { sea: 1, upgrade: 1 },
        take: () => {
          run.sea++;
          run.tasks.push({ kind: 'upgrade', count: 1 });
        },
      },
      {
        signs: { life: -12, relic: 1 },
        take: () => {
          hurt(12);
          addRelic(drawRelic());
        },
      },
      {
        signs: { life: 15 },
        take: () => {
          heal(15);
        },
      },
    ],
  },
  /* The last night of Rungholt */
  lastShip: {
    atNight: 'only',
    choices: [
      {
        signs: { thalers: 150, burden: 1 },
        take: () => {
          run.thalers += 150;
          addCard('oldDebt');
        },
      },
      {
        signs: { sea: 1, life: -10, remove: 1 },
        take: () => {
          run.sea++;
          hurt(10);
          run.tasks.push({ kind: 'remove', count: 1 });
        },
      },
      {
        signs: { upgrade: 2 },
        take: () => {
          run.tasks.push({ kind: 'upgrade', count: 2 });
        },
      },
    ],
  },
  sluiceGate: {
    atNight: 'only',
    choices: [
      {
        can: () => run.wood >= 4,
        signs: { coast: 1, wood: -4, water: -1 },
        take: () => {
          run.coast++;
          run.wood -= 4;
          shiftWater(-1);
        },
      },
      {
        signs: { sea: 1, card: 1, water: 1 },
        take: () => {
          run.sea++;
          shiftWater(1);
          run.tasks.push({ kind: 'card', cards: offerCards('rare') });
        },
      },
      {
        signs: { wood: 3 },
        take: () => {
          run.wood += 3;
        },
      },
    ],
  },
  lastMass: {
    atNight: 'only',
    choices: [
      {
        signs: { relic: 1, burden: 1 },
        take: () => {
          addRelic(drawRelic());
          addCard('regret');
        },
      },
      {
        signs: { remove: 2 },
        take: () => {
          run.tasks.push({ kind: 'remove', count: 2 });
        },
      },
      {
        signs: { maxLife: 12 },
        take: () => {
          changeMaxLife(12);
        },
      },
    ],
  },
  dreamer: {
    atNight: 'only',
    choices: [
      {
        signs: { coast: 1, life: -8, relic: 1 },
        take: () => {
          run.coast++;
          hurt(8);
          addRelic(drawRelic());
        },
      },
      {
        signs: { life: 30, burden: 1 },
        take: () => {
          heal(30);
          addCard('homesickness');
        },
      },
    ],
  },
  heiress: {
    atNight: 'only',
    choices: [
      {
        signs: { companion: 'gesche' },
        take: () => {
          addCompanion('gesche');
        },
      },
      {
        can: () => run.thalers >= 80,
        signs: { thalers: -80, relic: 1 },
        take: () => {
          run.thalers -= 80;
          addRelic(drawRelic());
        },
      },
    ],
  },
  flute: {
    atNight: 'only',
    choices: [
      {
        signs: { companion: 'jelle' },
        take: () => {
          addCompanion('jelle');
        },
      },
      {
        signs: { life: 20 },
        take: () => {
          heal(20);
        },
      },
    ],
  },
};

/* ---------- Hidden halligen ---------- */
interface Isle {
  chapters: number[];
  choices: (Choice & {
    /* Whoever has to be defeated afterwards, and what that brings instead of a relic by chance */
    guard?: { enemy: EnemyId; prize: RelicId };
  })[];
}
export const ISLES: Record<IsleId, Isle> = {
  birds: {
    chapters: [1, 2, 3],
    choices: [
      {
        signs: { maxLife: -6, companion: 'piet' },
        take: () => {
          changeMaxLife(-6);
          addCompanion('piet');
        },
      },
      {
        signs: { life: 25, burden: 1 },
        take: () => {
          heal(25);
          addCard('regret');
        },
      },
      { signs: {}, take: () => {} },
    ],
  },
  biike: {
    chapters: [1, 2, 3, 4, 5],
    choices: [
      {
        signs: { life: -14, relic: 1 },
        take: () => {
          hurt(14);
          addRelic('biikeEmber');
        },
      },
      {
        can: () => run.wood >= 4,
        signs: { wood: -4, remove: 2 },
        take: () => {
          run.wood -= 4;
          run.tasks.push({ kind: 'remove', count: 2 });
        },
      },
      { signs: {}, take: () => {} },
    ],
  },
  bailiff: {
    chapters: [3, 4],
    choices: [
      {
        signs: { fight: 1, relic: 1 },
        guard: { enemy: 'beachBailiff', prize: 'bailiffsStaff' },
        take: () => {},
      },
      {
        can: () => run.thalers >= 90,
        signs: { thalers: -90, card: 1 },
        take: () => {
          run.thalers -= 90;
          run.tasks.push({ kind: 'card', cards: offerCards('rare') });
        },
      },
      { signs: {}, take: () => {} },
    ],
  },
  nameless: {
    chapters: [2, 3, 4, 5],
    choices: [
      {
        signs: { burden: 1, relic: 1 },
        take: () => {
          addCard('regret');
          addRelic('ringOfTheNameless');
        },
      },
      {
        can: () => run.wood >= 5,
        signs: { wood: -5, maxLife: 12 },
        take: () => {
          run.wood -= 5;
          changeMaxLife(12);
        },
      },
      { signs: {}, take: () => {} },
    ],
  },
};
/* Decisions after the chapters 1 to 4 */
export const TURNING_POINTS: Choice[][] = [
  [
    {
      signs: { sea: 1, companion: 'momme' },
      take: () => {
        run.sea++;
        addCompanion('momme');
      },
    },
    {
      signs: { coast: 1, thalers: 130, companion: 'ole' },
      take: () => {
        run.coast++;
        run.thalers += 130;
        addCompanion('ole');
      },
    },
    {
      signs: { shards: 1, maxLife: -8 },
      take: () => {
        run.shards++;
        changeMaxLife(-8);
      },
    },
  ],
  [
    {
      signs: { coast: 1, wood: -5, companion: 'hark' },
      take: () => {
        run.coast++;
        run.wood = Math.max(0, run.wood - 5);
        addCompanion('hark');
      },
    },
    {
      signs: { sea: 1, companion: 'ekke' },
      take: () => {
        run.sea++;
        addCompanion('ekke');
      },
    },
    {
      signs: { shards: 1, burden: 1 },
      take: () => {
        run.shards++;
        addCard('regret');
      },
    },
  ],
  [
    {
      signs: { coast: 1, upgrade: 3 },
      take: () => {
        run.coast++;
        run.tasks.push({ kind: 'upgrade', count: 3 });
      },
    },
    {
      signs: { sea: 1, relic: 1 },
      take: () => {
        run.sea++;
        addRelic(drawRelic(3));
      },
    },
    {
      signs: { shards: 1, thalers: -100, maxLife: '?' },
      take: () => {
        run.shards++;
        if (run.thalers >= 100) run.thalers -= 100;
        else changeMaxLife(-10);
      },
    },
  ],
  [
    {
      signs: { coast: 1, maxLife: 20 },
      take: () => {
        run.coast++;
        changeMaxLife(20);
      },
    },
    {
      signs: { sea: 1, card: 1 },
      take: () => {
        run.sea++;
        run.tasks.push({ kind: 'card', cards: offerCards('rare') });
      },
    },
    {
      signs: { shards: 1, burden: 2 },
      take: () => {
        run.shards++;
        addCard('regret');
        addCard('oldDebt');
      },
    },
  ],
];

/* ---------- Chronicle ---------- */
/* Memories needed for each level */
export const LEVELS = [0, 25, 60, 105, 160, 225, 300, 385, 480, 600];
