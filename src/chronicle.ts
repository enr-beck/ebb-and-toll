/* What stays from campaign to campaign, the running campaign in the browser, and the code for taking both
   to another computer. Whatever is loaded is checked first. */
import {
  ACHIEVEMENT_IDS,
  type AchievementId,
  BREWS,
  BUILDINGS,
  CARDS,
  COMPANIONS,
  type EndingId,
  ENEMIES,
  EVENTS,
  HEROES,
  type HeroId,
  type IsleId,
  ISLES,
  LESSON_IDS,
  type LessonId,
  LEVELS,
  OMENS,
  RELICS,
  type TruthId,
  TRUTHS,
} from './content.ts';
import { hasRun, MAX_STORM, NOTHING_YET, type Run, run, RUN_VERSION, useRun } from './rules.ts';
import { load, save } from './store.ts';

export interface Chronicle {
  memories: number;
  achievements: AchievementId[];
  endings: EndingId[];
  /* Hidden halligen that were visited in any campaign */
  isles: IsleId[];
  /* What is true behind the game, as far as the player came across it */
  truths: TruthId[];
  /* Whether any campaign has come as far as Rungholt, which opens the way through its last night */
  rungholt: boolean;
  /* Per hero: campaigns won, and the highest storm level that can be chosen */
  wins: Record<HeroId, number>;
  storms: Record<HeroId, number>;
  sound: boolean;
  /* Whether sounds go on while another tab, window or app is in front */
  backgroundSound: boolean;
  fast: boolean;
  /* How many hints for beginners were read */
  hints: number;
  /* Hints that were shown when something came up for the first time */
  lessons: LessonId[];
}

type Unknown = Record<string, unknown>;
const isObject = (value: unknown): value is Unknown =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const isCount = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0;
const isKey = (table: object, value: unknown) =>
  typeof value === 'string' && Object.hasOwn(table, value);
const areKeys = (table: object, value: unknown) =>
  Array.isArray(value) && value.every((key) => isKey(table, key));

const ENDING_IDS: readonly EndingId[] = ['dyke', 'sea', 'watch', 'voice'];
const count = (value: unknown, max = Infinity) => (isCount(value) ? Math.min(value, max) : 0);
const perHero = (value: unknown, max?: number): Record<HeroId, number> => {
  const values = isObject(value) ? value : {};
  return {
    warden: count(values.warden, max),
    wrecker: count(values.wrecker, max),
    ringer: count(values.ringer, max),
    pilot: count(values.pilot, max),
    rider: count(values.rider, max),
  };
};
/* Anything missing or wrong gets its default, so that older chronicles stay usable. */
export function readChronicle(value: unknown): Chronicle {
  const from = isObject(value) ? value : {};
  const known = <T extends string>(ids: readonly T[], list: unknown) =>
    ids.filter((id) => Array.isArray(list) && list.includes(id));
  return {
    memories: count(from.memories),
    achievements: known(ACHIEVEMENT_IDS, from.achievements),
    endings: known(ENDING_IDS, from.endings),
    isles: known(Object.keys(ISLES) as IsleId[], from.isles),
    truths: known(Object.keys(TRUTHS) as TruthId[], from.truths),
    /* Chronicles from before this way know it from their endings */
    rungholt: from.rungholt === true || known(ENDING_IDS, from.endings).length > 0,
    wins: perHero(from.wins),
    storms: perHero(from.storms, MAX_STORM),
    sound: from.sound !== false,
    backgroundSound: from.backgroundSound === true,
    fast: from.fast === true,
    hints: count(from.hints),
    lessons: known(LESSON_IDS, from.lessons),
  };
}

const isOffer = (value: unknown) =>
  isObject(value) && isKey(CARDS, value.id) && typeof value.upgraded === 'boolean';
const areCards = (value: unknown) =>
  Array.isArray(value) && value.every((card) => isOffer(card) && isCount((card as Unknown).key));
const areOffers = (value: unknown) => Array.isArray(value) && value.every(isOffer);
const isRelicOrNone = (value: unknown) => value === null || isKey(RELICS, value);
const isTask = (value: unknown) => {
  if (!isObject(value)) return false;
  switch (value.kind) {
    case 'upgrade':
    case 'remove':
    case 'duplicate':
      return isCount(value.count);
    case 'card':
      return areOffers(value.cards);
    case 'relic':
      return areKeys(RELICS, value.relics);
    case 'reward':
      return (
        areOffers(value.cards) &&
        Array.isArray(value.lines) &&
        value.lines.every(
          (line) =>
            isObject(line) &&
            (line.kind === 'brew' ? isKey(BREWS, line.brew) : isCount(line.amount)),
        ) &&
        Array.isArray(value.relics) &&
        value.relics.every(isRelicOrNone)
      );
    default:
      return false;
  }
};
const isWare = (value: unknown) =>
  isObject(value) &&
  isCount(value.price) &&
  (value.kind === 'card'
    ? isOffer(value.card)
    : value.kind === 'relic'
      ? isKey(RELICS, value.relic)
      : isKey(BREWS, value.brew));
const isFight = (value: unknown) =>
  isObject(value) &&
  Array.isArray(value.enemies) &&
  value.enemies.every((enemy) => {
    if (!isObject(enemy) || !isKey(ENEMIES, enemy.id) || !isObject(enemy.status)) return false;
    const { moves, rage } = ENEMIES[enemy.id as keyof typeof ENEMIES];
    return isCount(enemy.move) && enemy.move < (enemy.raging && rage ? rage : moves).length;
  }) &&
  [value.hand, value.drawPile, value.discard, value.faded].every(areCards) &&
  [
    value.turn,
    value.energy,
    value.block,
    value.chime,
    value.loot,
    value.undertow,
    value.tideTurns,
    value.turnsNow,
    value.ownTurns,
    value.momentum,
  ].every(isCount) &&
  isObject(value.status) &&
  isObject(value.cooldowns);

const isPlace = (value: unknown) =>
  Array.isArray(value) && value.length === 2 && value.every(isCount);
const isIsle = (value: unknown) =>
  isObject(value) &&
  isKey(ISLES, value.id) &&
  isPlace(value.at) &&
  isPlace(value.from) &&
  ['open', 'guarded', 'visited'].includes(value.state as string);

const SCREENS = ['map', 'fight', 'event', 'isle', 'turningPoint', 'campfire', 'merchant', 'terp'];
/* A campaign is either complete or not used at all. Fields added later need a default here. */
const ADDED = { isle: null, isles: [], way: 'forest', waterShift: 0 };
export function readRun(from: unknown, isSnapshot = false): Run | null {
  if (!isObject(from) || from.version !== RUN_VERSION) return null;
  const value: Unknown = { ...structuredClone(ADDED), ...from };
  if (isObject(value.fight)) value.fight = { ...NOTHING_YET, ...value.fight };
  const numbers = [
    value.life,
    value.maxLife,
    value.thalers,
    value.wood,
    value.level,
    value.lastKey,
    value.coast,
    value.sea,
    value.shards,
    value.lanterns,
    value.maxLanterns,
    value.boardwalks,
    value.cardsRemoved,
  ];
  const isFine =
    isKey(HEROES, value.hero) &&
    isKey(OMENS, value.omen) &&
    numbers.every(isCount) &&
    isCount(value.storm) &&
    value.storm <= MAX_STORM &&
    isCount(value.chapter) &&
    value.chapter >= 1 &&
    value.chapter <= 5 &&
    (value.way === 'forest' || value.way === 'night') &&
    Number.isInteger(value.waterShift) &&
    Number.isInteger(value.random) &&
    areCards(value.deck) &&
    areKeys(RELICS, value.relics) &&
    areKeys(RELICS, value.relicsSeen) &&
    areKeys(BREWS, value.brews) &&
    areKeys(COMPANIONS, value.companions) &&
    areKeys(COMPANIONS, value.companionsMet) &&
    areKeys(BUILDINGS, value.buildings) &&
    areKeys(EVENTS, value.eventsSeen) &&
    (value.event === null || isKey(EVENTS, value.event)) &&
    areKeys(CARDS, value.swapped) &&
    Array.isArray(value.tasks) &&
    value.tasks.every(isTask) &&
    Array.isArray(value.wares) &&
    value.wares.every(isWare) &&
    Array.isArray(value.map) &&
    value.map.every(Array.isArray) &&
    Array.isArray(value.path) &&
    (value.isle === null ? value.screen !== 'isle' : isIsle(value.isle)) &&
    areKeys(ISLES, value.isles) &&
    isObject(value.stats) &&
    Array.isArray(value.achievements) &&
    SCREENS.includes(value.screen as string) &&
    value.ending === null &&
    (value.screen === 'fight' ? isFight(value.fight) : value.fight === null);
  if (!isFine) return null;
  if (!isSnapshot) {
    /* The start of the chapter, needed after a defeat */
    try {
      const snapshot = readRun(JSON.parse(value.snapshot as string), true);
      if (!snapshot) return null;
      value.snapshot = JSON.stringify(snapshot);
    } catch {
      return null;
    }
  }
  return value as unknown as Run;
}

export let chronicle = readChronicle(null);
const runningOrNull = () => (hasRun() && !run.ending ? run : null);
export const isRunning = () => runningOrNull() !== null;

export function loadAll() {
  chronicle = readChronicle(load('chronicle'));
  useRun(readRun(load('run')));
}
export const saveChronicle = () => save('chronicle', chronicle);
export function saveAll() {
  saveChronicle();
  save('run', runningOrNull());
}

export const createCode = () =>
  btoa(
    String.fromCharCode(
      ...new TextEncoder().encode(JSON.stringify({ chronicle, run: runningOrNull() })),
    ),
  );
/* False if the code is none of this game. Then nothing changes. */
export function loadCode(code: string) {
  try {
    const bytes = Uint8Array.from(atob(code.trim()), (c) => c.charCodeAt(0));
    const value: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!isObject(value) || !isObject(value.chronicle)) return false;
    const loaded = value.run === null ? null : readRun(value.run);
    if (value.run !== null && !loaded) return false;
    chronicle = readChronicle(value.chronicle);
    useRun(loaded);
    saveAll();
    return true;
  } catch {
    return false;
  }
}

export const level = () => LEVELS.filter((needed) => chronicle.memories >= needed).length;
export const isUnlocked = (hero: HeroId) => {
  const { unlockedBy } = HEROES[hero];
  return !unlockedBy || chronicle.achievements.includes(unlockedBy);
};
