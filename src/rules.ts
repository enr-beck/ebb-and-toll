/* The rules of the game, without any text and without the page, so that tests/check.ts can try them and
   tests/simulate.ts can play whole campaigns. What there is to find is in src/content.ts.
   "run" is the campaign, "fight" the fight in it. Both are plain JSON and are saved as they are. */
import {
  type AchievementId,
  BREWS,
  type BrewId,
  type BuildingId,
  BUILDINGS,
  CARDS,
  type CardClass,
  type CardId,
  CHAPTERS,
  type CompanionId,
  COMPANIONS,
  ENEMIES,
  type EnemyId,
  EVENTS,
  type EventId,
  HEROES,
  type HeroId,
  type IsleId,
  ISLES,
  LAST_NIGHT,
  type Move,
  NIGHT_CHAPTER,
  OMENS,
  type OmenId,
  type Rarity,
  type RelicId,
  RELICS,
  type StatusId,
  type EndingId,
  TURNING_POINTS,
  type WayId,
} from './content.ts';

/* ---------- State ---------- */

export interface CardCopy {
  id: CardId;
  upgraded: boolean;
  /* Unlike the id, this is different for every copy. */
  key: number;
  /* Costs nothing in this fight */
  free?: boolean;
}
export type Offer = Pick<CardCopy, 'id' | 'upgraded'>;
export type Status = Partial<Record<StatusId, number>>;

export interface Enemy {
  key: number;
  id: EnemyId;
  life: number;
  maxLife: number;
  block: number;
  status: Status;
  /* Index of the next move, in the list of the phase */
  move: number;
  raging: boolean;
  /* Joined during this turn and does not act yet */
  fresh?: boolean;
}

export type FightKind = 'fight' | 'monster' | 'boss';
export interface Fight {
  kind: FightKind;
  enemies: Enemy[];
  status: Status;
  block: number;
  startBlock: number;
  energy: number;
  hand: CardCopy[];
  drawPile: CardCopy[];
  discard: CardCopy[];
  faded: CardCopy[];
  turn: number;
  flood: boolean;
  /* Turns until the tide turns */
  tideLeft: number;
  chime: number;
  loot: number;
  /* What the pilot gathers whenever the tide turns */
  undertow: number;
  /* How often the tide has turned: in this fight, in this turn, and in this turn by cards of the pilot */
  tideTurns: number;
  turnsNow: number;
  ownTurns: number;
  /* Whether the Mistress of the Tide has already used her right in this turn */
  tideCalled: boolean;
  /* What the rider gathers with every card */
  momentum: number;
  /* In this turn: cards played, attacks played, damage dealt */
  played: number;
  attacks: number;
  dealt: number;
  /* Turns until a companion is ready again */
  cooldowns: Partial<Record<CompanionId, number>>;
  lifeLost: number;
  /* Breach of the player before the enemies act, so that a new one lasts for a turn */
  breachBefore: number;
  doubleDamage: boolean;
  hagStoneUsed: boolean;
  sluiceUsed: boolean;
  result: 'won' | 'lost' | null;
}

export type PlaceKind = 'fight' | 'event' | 'monster' | 'merchant' | 'campfire' | 'chest';
export interface Place {
  kind: PlaceKind;
  /* Columns in the next row */
  next: number[];
}
export type Target = number | 'boss';

export type RewardLine =
  { kind: 'thalers' | 'loot' | 'wood'; amount: number } | { kind: 'brew'; brew: BrewId };
export type DeckTask = 'upgrade' | 'remove' | 'duplicate';
/* What the player has to decide before going on */
export type Task =
  | { kind: DeckTask; count: number; required?: boolean }
  | { kind: 'card'; cards: Offer[] }
  | { kind: 'relic'; relics: RelicId[]; boss: boolean }
  | {
      kind: 'reward';
      source: 'chest' | 'fight' | 'boss';
      lines: RewardLine[];
      relics: (RelicId | null)[];
      cards: Offer[];
    };

export type Ware = { price: number; sold: boolean } & (
  { kind: 'card'; card: Offer } | { kind: 'relic'; relic: RelicId } | { kind: 'brew'; brew: BrewId }
);

export type Screen =
  'map' | 'fight' | 'event' | 'isle' | 'turningPoint' | 'campfire' | 'merchant' | 'terp' | 'end';

/* A hidden hallig that the water has laid open, beside the place where the player stands */
export interface FoundIsle {
  id: IsleId;
  at: [row: number, column: number];
  from: [row: number, column: number];
  /* guarded: the fight for its prize is on */
  state: 'open' | 'guarded' | 'visited';
}

export interface Outcome {
  /* Which choice, and which of its texts */
  choice: number;
  text: number;
}

export const RUN_VERSION = 1;
export interface Run {
  version: typeof RUN_VERSION;
  hero: HeroId;
  storm: number;
  omen: OmenId;
  /* Level of the chronicle at the start: decides what can be found */
  level: number;
  random: number;
  lastKey: number;
  life: number;
  maxLife: number;
  thalers: number;
  wood: number;
  deck: CardCopy[];
  relics: RelicId[];
  /* Relics that were shown already and do not come again */
  relicsSeen: RelicId[];
  brews: BrewId[];
  companions: CompanionId[];
  companionsMet: CompanionId[];
  buildings: BuildingId[];
  chapter: number;
  /* Which way leads through the fourth chapter, and how far its water was lowered or raised */
  way: WayId;
  waterShift: number;
  lanterns: number;
  maxLanterns: number;
  coast: number;
  sea: number;
  shards: number;
  tasks: Task[];
  eventsSeen: EventId[];
  event: EventId | null;
  outcome: Outcome | null;
  /* The two cards of the last swap, for the text of the event */
  swapped: CardId[];
  screen: Screen;
  map: (Place | null)[][];
  position: [row: number, column: number] | null;
  path: [row: number, column: number][];
  /* At most one can be visited per chapter, and each only once per campaign */
  isle: FoundIsle | null;
  isles: IsleId[];
  boardwalks: number;
  cardsRemoved: number;
  fightsInChapter: number;
  lastFight: string;
  lastMonster: EnemyId | null;
  wares: Ware[];
  merchantRemoved: boolean;
  ironHand: number;
  risen: boolean;
  /* The chapter was started again after a defeat, which the page has to tell */
  restarted: boolean;
  /* The campaign as it was at the start of the chapter */
  snapshot: string;
  stats: { fights: number; turns: number; best: number; places: number };
  achievements: AchievementId[];
  ending: EndingId | 'death' | null;
  fight: Fight | null;
}

export let run: Run;
export let fight: Fight;

/* Before the first campaign and after the end of one there is none. */
let present = false;
export const hasRun = () => present;
export const inFight = () => present && run.fight !== null;

export function useRun(loaded: Run | null) {
  present = loaded !== null;
  if (!loaded) return;
  run = loaded;
  if (run.fight) fight = run.fight;
}

/* ---------- What the page should show, in order ---------- */

export type EffectKind =
  'damage' | 'block' | 'heal' | 'gold' | 'info' | 'bell' | 'tide' | 'death' | 'lunge';
export interface Effect {
  at: 'player' | 'tide' | number;
  kind: EffectKind;
  amount?: number;
  word?: 'blocked' | 'ward' | 'risen' | 'rage' | 'flood' | 'ebb' | 'bell' | 'thalers';
  card?: CardId;
}
let effects: Effect[] = [];
export function takeEffects() {
  const taken = effects;
  effects = [];
  return taken;
}
const effect = (at: Effect['at'], kind: EffectKind, more: Omit<Effect, 'at' | 'kind'> = {}) => {
  effects.push({ at, kind, ...more });
};

/* ---------- Chance, from a seed in the campaign, so that loading changes nothing ---------- */

export function random(): number {
  run.random = (run.random + 0x6d2b79f5) | 0;
  let t = run.random;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const between = (min: number, max: number): number =>
  min + Math.floor(random() * (max - min + 1));
export function pick<T>(list: readonly T[]): T {
  const index = Math.floor(random() * list.length);
  if (index >= list.length) throw new Error('Nothing to pick from');
  return list[index] as T;
}
export function shuffle<T>(list: readonly T[]): T[] {
  const result = list.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j] as T, result[i] as T];
  }
  return result;
}
const takeRandom = (list: CardCopy[]) => list.splice(between(0, list.length - 1), 1);
const keysOf = <K extends string>(table: Record<K, unknown>) => Object.keys(table) as K[];

/* ---------- Campaign ---------- */

export const newCard = (id: CardId, upgraded = false): CardCopy => ({
  id,
  upgraded,
  key: ++run.lastKey,
});
export function addCard(id: CardId, upgraded = false): void {
  run.deck.push(newCard(id, upgraded));
}
export const hasRelic = (id: RelicId): boolean => run.relics.includes(id);
export const hasBuilding = (id: BuildingId): boolean => run.buildings.includes(id);
export const isOmen = (id: OmenId): boolean => run.omen === id;

/* Returns how much was healed */
export function heal(amount: number): number {
  const healed = Math.max(0, Math.min(Math.round(amount), run.maxLife - run.life));
  run.life += healed;
  return healed;
}
/* Outside of fights, nobody dies. */
export function hurt(amount: number): void {
  run.life = Math.max(1, run.life - amount);
}
export function changeMaxLife(amount: number): void {
  run.maxLife = Math.max(10, run.maxLife + amount);
  run.life = amount > 0 ? run.life + amount : Math.min(run.life, run.maxLife);
}

/* How many companions can come along */
export const companionRoom = (): number => (hasBuilding('boathouse') ? 2 : 1);
export function takeAlong(id: CompanionId): void {
  if (run.companions.length >= companionRoom()) run.companions.shift();
  run.companions.push(id);
}
export function addCompanion(id: CompanionId): void {
  if (run.companionsMet.includes(id)) return;
  run.companionsMet.push(id);
  takeAlong(id);
}

export const MAX_BREWS = 3;
/* Without a place for it, there is money instead. */
export function addBrew(): BrewId | null {
  if (run.brews.length >= MAX_BREWS) {
    run.thalers += 20;
    return null;
  }
  const brew = pick(keysOf(BREWS));
  run.brews.push(brew);
  return brew;
}

export function addRelic(id: RelicId | null): void {
  if (!id) {
    run.thalers += 80;
    return;
  }
  if (hasRelic(id)) return;
  run.relics.push(id);
  if (!run.relicsSeen.includes(id)) run.relicsSeen.push(id);
  RELICS[id].gained?.();
}
/* Without a rarity, chance decides it. Null if there is none left. */
export function drawRelic(rarity?: Rarity): RelicId | null {
  if (!rarity) {
    const chance = random();
    rarity = chance < 0.5 ? 1 : chance < 0.85 ? 2 : 3;
  }
  const left = (wanted: Rarity) =>
    keysOf(RELICS).filter(
      (id) =>
        RELICS[id].rarity === wanted &&
        !RELICS[id].onIsle &&
        !run.relicsSeen.includes(id) &&
        (RELICS[id].level ?? 0) <= run.level,
    );
  let relics = left(rarity);
  if (!relics.length && rarity < 4) relics = ([1, 2, 3] as const).flatMap(left);
  if (!relics.length) return null;
  const id = pick(relics);
  run.relicsSeen.push(id);
  return id;
}

export const cardPool = (cardClass: CardClass, rarity?: Rarity): CardId[] =>
  keysOf(CARDS).filter((id) => {
    const card = CARDS[id];
    return (
      card.rarity > 0 &&
      card.class === cardClass &&
      (!rarity || card.rarity === rarity) &&
      (card.level ?? 0) <= run.level
    );
  });

export type OfferKind = 'normal' | 'monster' | 'uncommon' | 'rare';
export function offerCards(kind: OfferKind): Offer[] {
  const count = 3 + (hasRelic('boneDice') ? 1 : 0) + (isOmen('fullNets') ? 1 : 0);
  const offers: Offer[] = [];
  const rare = 0.06 + run.chapter * 0.02;
  const rarity = (): Rarity => {
    const chance = random();
    if (kind === 'uncommon') return 2;
    if (kind === 'rare') return 3;
    if (kind === 'monster') return chance < 0.2 ? 3 : chance < 0.65 ? 2 : 1;
    return chance < rare ? 3 : chance < rare + 0.32 + run.chapter * 0.03 ? 2 : 1;
  };
  const isNew = (id: CardId) => !offers.some((offer) => offer.id === id);
  while (offers.length < count) {
    const wanted = rarity();
    let cards = cardPool(random() < 0.18 ? 'any' : run.hero, wanted).filter(isNew);
    if (!cards.length) cards = cardPool(run.hero).filter(isNew);
    offers.push({ id: pick(cards), upgraded: random() < (run.chapter - 1) * 0.11 });
  }
  return offers;
}

const isBurden = ({ id }: Offer) => CARDS[id].type === 'burden';
export const canUpgrade = (card: Offer): boolean => !card.upgraded && !isBurden(card);
export function upgradeRandom(count: number): void {
  for (const card of shuffle(run.deck.filter(canUpgrade)).slice(0, count)) card.upgraded = true;
}
/* Swaps a random card for a rare one */
export function swapCard(): void {
  const old = pick(run.deck.filter((card) => !isBurden(card)));
  run.deck.splice(run.deck.indexOf(old), 1);
  const [offer] = offerCards('rare');
  if (!offer) return;
  addCard(offer.id);
  run.swapped = [old.id, offer.id];
}

export const MAX_STORM = 8;
export function newRun(hero: HeroId, storm: number, omen: OmenId, level: number, seed: number) {
  const { life, deck, relic } = HEROES[hero];
  const lanterns = storm >= 7 ? 2 : 3;
  useRun({
    version: RUN_VERSION,
    hero,
    storm,
    omen,
    level,
    random: seed | 0,
    lastKey: 0,
    life,
    maxLife: life,
    thalers: 90,
    wood: 0,
    deck: [],
    relics: [],
    relicsSeen: [],
    brews: [],
    companions: [],
    companionsMet: [],
    buildings: [],
    chapter: 0,
    way: 'forest',
    waterShift: 0,
    lanterns,
    maxLanterns: lanterns,
    coast: 0,
    sea: 0,
    shards: 0,
    tasks: [],
    eventsSeen: [],
    event: null,
    outcome: null,
    swapped: [],
    screen: 'map',
    map: [],
    position: null,
    path: [],
    isle: null,
    isles: [],
    boardwalks: 0,
    cardsRemoved: 0,
    fightsInChapter: 0,
    lastFight: '',
    lastMonster: null,
    wares: [],
    merchantRemoved: false,
    ironHand: 0,
    risen: false,
    restarted: false,
    snapshot: '',
    stats: { fights: 0, turns: 0, best: 0, places: 0 },
    achievements: [],
    ending: null,
    fight: null,
  });
  for (const id of deck) addCard(id);
  addRelic(relic);
  if (storm >= 4) addCard('homesickness');
  OMENS[omen].begin?.();
  startChapter(1);
}

export const LAST_CHAPTER = 5;
const endingFor = (): EndingId =>
  run.shards >= 3 ? 'voice' : run.coast > run.sea ? 'dyke' : run.sea > run.coast ? 'sea' : 'watch';
const LAST_BOSSES: Record<EndingId, EnemyId> = {
  voice: 'voiceBeneathTheTower',
  sea: 'dykeLordOfRungholt',
  dyke: 'blankeHans',
  watch: 'blankeHans',
};
export const chapterOf = (number: number) => {
  const chapter = CHAPTERS[number - 1];
  if (!chapter) throw new Error(`There is no chapter ${number}`);
  return chapter;
};
/* The fourth chapter has a second way: Rungholt in its last night, before it drowned */
export const isNight = () => run.chapter === NIGHT_CHAPTER && run.way === 'night';
const currentChapter = () => (isNight() ? LAST_NIGHT : chapterOf(run.chapter));
export const bossOfChapter = (): EnemyId =>
  run.chapter < LAST_CHAPTER ? currentChapter().boss : LAST_BOSSES[endingFor()];
/* In that night the water rises with every row of the map: 0 at the dyke, 1 in the alleys, 2 at the church */
export function waterLevel(): number {
  if (!isNight()) return 0;
  const row = run.position?.[0] ?? 0;
  const risen = row < 4 ? 0 : row < 8 ? 1 : 2;
  return Math.max(0, Math.min(2, risen + run.waterShift));
}
export const shiftWater = (by: number): void => {
  run.waterShift += by;
};

export function startChapter(number: number, way = run.way) {
  run.chapter = number;
  run.way = way;
  run.waterShift = 0;
  run.screen = 'map';
  run.position = null;
  run.path = [];
  run.isle = null;
  run.boardwalks = hasBuilding('boardwalk') ? 2 : 0;
  run.cardsRemoved = 0;
  run.fightsInChapter = 0;
  run.map = newMap();
  run.snapshot = '';
  run.snapshot = JSON.stringify(run);
}

/* ---------- Map: 10 rows of up to 5 places, then the boss ---------- */

export const ROWS = 10;
export const COLUMNS = 5;
function newMap(): Run['map'] {
  const rows = Array.from({ length: ROWS }, () =>
    Array.from({ length: COLUMNS }, (): number[] | null => null),
  );
  /* Four ways from the bottom to the top, which may meet but do not cross */
  const diagonals = new Set<string>();
  for (let way = 0; way < 4; way++) {
    let column = way === 0 ? 1 : way === 1 ? 3 : between(0, COLUMNS - 1);
    rows.forEach((row, r) => {
      const next = (row[column] ??= []);
      if (r === ROWS - 1) return;
      const wanted = column + pick([-1, 0, 1]);
      const free = wanted >= 0 && wanted < COLUMNS && !diagonals.has(`${r}:${wanted}:${column}`);
      const to = free ? wanted : column;
      if (to !== column) diagonals.add(`${r}:${column}:${to}`);
      if (!next.includes(to)) next.push(to);
      column = to;
    });
  }
  const map: Run['map'] = [];
  rows.forEach((row, r) => {
    const below = map[r - 1] ?? [];
    map.push(
      row.map((next, column) => {
        if (!next) return null;
        const parents = below.filter((p) => p?.next.includes(column)).map((p) => p?.kind);
        return { kind: placeKind(r, parents), next };
      }),
    );
  });
  return map;
}
function placeKind(row: number, parents: (PlaceKind | undefined)[]): PlaceKind {
  if (row === 0) return 'fight';
  if (row === 4) return 'chest';
  if (row === ROWS - 1) return 'campfire';
  let kind: PlaceKind = 'fight';
  for (let attempt = 0; attempt < 20; attempt++) {
    const chance = random();
    kind =
      chance < 0.42
        ? 'fight'
        : chance < 0.68
          ? 'event'
          : chance < 0.8
            ? 'monster'
            : chance < 0.9
              ? 'merchant'
              : 'campfire';
    if (kind === 'fight' || kind === 'event') break;
    if (row < 3 && kind !== 'merchant') continue;
    if (row === ROWS - 2 && kind === 'campfire') continue;
    if (!parents.includes(kind)) break;
  }
  return kind;
}

export function targets(): Target[] {
  if (!run.position) return (run.map[0] ?? []).flatMap((place, column) => (place ? [column] : []));
  const [row, column] = run.position;
  if (row >= ROWS) return [];
  return row === ROWS - 1 ? ['boss'] : [...(run.map[row]?.[column]?.next ?? [])];
}
export const nextRow = () => (run.position ? run.position[0] + 1 : 0);

export function goTo(target: Target) {
  if (target === 'boss') {
    closeWay();
    run.stats.places++;
    run.position = [ROWS, 2];
    startFight([bossOfChapter()], 'boss');
    return;
  }
  const row = nextRow();
  const place = run.map[row]?.[target];
  if (!place) return;
  const byBoardwalk = !targets().includes(target);
  if (byBoardwalk && run.boardwalks < 1) return;
  if (byBoardwalk) run.boardwalks--;
  closeWay();
  run.stats.places++;
  run.position = [row, target];
  run.path.push([row, target]);
  const chapter = currentChapter();
  switch (place.kind) {
    case 'fight': {
      const groups = run.fightsInChapter++ < 3 ? chapter.early : chapter.late;
      let group = pick(groups);
      while (groups.length > 1 && group.join() === run.lastFight) group = pick(groups);
      run.lastFight = group.join();
      startFight(group, 'fight');
      break;
    }
    case 'monster': {
      const monster = pick(chapter.monsters.filter((id) => id !== run.lastMonster));
      run.lastMonster = monster;
      /* The rider does not meet himself, but what is left of his horse. */
      const isSelf = run.hero === 'rider' && monster === 'riderOnTheWhiteHorse';
      startFight([isSelf ? 'skeletonHorse' : monster], 'monster');
      break;
    }
    case 'chest': {
      const thalers = between(25, 40) + run.chapter * 6;
      const relic = drawRelic();
      run.thalers += thalers;
      addRelic(relic);
      run.tasks.push({
        kind: 'reward',
        source: 'chest',
        lines: [{ kind: 'thalers', amount: thalers }],
        relics: [relic],
        cards: [],
      });
      break;
    }
    case 'campfire':
      run.screen = 'campfire';
      break;
    case 'merchant':
      run.screen = 'merchant';
      openMerchant();
      break;
    case 'event':
      startEvent();
  }
}

/* ---------- Hidden halligen: a detour that leaves the position on the map as it is ---------- */

/* After a fight won at ebb, the way to one is more likely to lie open. */
const ISLE_CHANCE = { ebb: 0.18, flood: 0.07 };
/* Beside the place if possible, where no path can cross the way there */
function siteForIsle([row, column]: [number, number]): [number, number] | null {
  const isFree = ([r, c]: [number, number]) => c >= 0 && c < COLUMNS && run.map[r]?.[c] === null;
  const sites = (rows: number[], columns: number[]) =>
    rows.flatMap((r) => columns.map((c): [number, number] => [row + r, column + c])).filter(isFree);
  const beside = sites([0], [-1, 1]);
  const near = beside.length ? beside : sites([-1, 1], [-1, 0, 1]);
  return near.length ? pick(near) : null;
}
function discoverIsle() {
  if (run.isle || !run.position || isNight()) return;
  const ids = keysOf(ISLES).filter(
    (id) => !run.isles.includes(id) && ISLES[id].chapters.includes(run.chapter),
  );
  if (!ids.length || random() >= (isFlood() ? ISLE_CHANCE.flood : ISLE_CHANCE.ebb)) return;
  const at = siteForIsle(run.position);
  if (at) run.isle = { id: pick(ids), at, from: run.position, state: 'open' };
}
/* Whoever walks on leaves it to the sea. */
function closeWay() {
  if (run.isle?.state === 'open') run.isle = null;
}
export function goToIsle() {
  if (run.screen !== 'map' || run.isle?.state !== 'open') return;
  run.isle.state = 'visited';
  run.isles.push(run.isle.id);
  run.stats.places++;
  run.screen = 'isle';
  run.outcome = null;
}
export function leaveIsle() {
  const { isle, outcome } = run;
  if (!isle || !outcome) return;
  const guard = ISLES[isle.id].choices[outcome.choice]?.guard;
  backToMap();
  if (!guard) return;
  isle.state = 'guarded';
  startFight([guard.enemy], 'monster');
}
/* What its guard leaves behind */
function takePrize(): RelicId | null {
  if (run.isle?.state !== 'guarded') return null;
  run.isle.state = 'visited';
  return ISLES[run.isle.id].choices.find(({ guard }) => guard)?.guard?.prize ?? null;
}

/* ---------- Events and turning points ---------- */

function startEvent() {
  const left = keysOf(EVENTS).filter((id) => {
    const { chapters, atNight, when } = EVENTS[id];
    return (
      !run.eventsSeen.includes(id) &&
      (isNight()
        ? atNight !== undefined
        : atNight !== 'only' && (!chapters || chapters.includes(run.chapter))) &&
      (!when || when())
    );
  });
  if (!left.length) run.eventsSeen = [];
  const event = pick<EventId>(
    left.length ? left : isNight() ? ['freshWater'] : ['tideway', 'freshWater', 'altar'],
  );
  run.event = event;
  run.eventsSeen.push(event);
  run.screen = 'event';
  run.outcome = null;
}
export const currentChoices = () =>
  run.screen === 'event' && run.event
    ? EVENTS[run.event].choices
    : run.screen === 'isle' && run.isle
      ? ISLES[run.isle.id].choices
      : (TURNING_POINTS[run.chapter - 1] ?? []);
export function choose(index: number) {
  const choice = currentChoices()[index];
  if (!choice || run.outcome || (choice.can && !choice.can())) return;
  run.outcome = { choice: index, text: choice.take() ?? 0 };
}
export function backToMap() {
  run.screen = 'map';
  run.outcome = null;
}

/* ---------- Merchant and campfire ---------- */

const priceOf = (price: number) =>
  Math.round(price * (hasBuilding('generalStore') ? 0.7 : 1) * (1 + (run.chapter - 1) * 0.06));
const CARD_PRICES: Record<Rarity, number> = { 0: 0, 1: 48, 2: 74, 3: 138, 4: 0 };
const RELIC_PRICES: Record<Rarity, number> = { 0: 0, 1: 135, 2: 185, 3: 250, 4: 0 };
export function openMerchant() {
  const wares: Ware[] = [];
  const addCardWare = (cardClass: CardClass, rarity: Rarity) => {
    const cards = cardPool(cardClass, rarity).filter(
      (id) => !wares.some((ware) => ware.kind === 'card' && ware.card.id === id),
    );
    if (!cards.length) return;
    const card = { id: pick(cards), upgraded: random() < (run.chapter - 1) * 0.1 };
    const price = priceOf(CARD_PRICES[rarity] + between(-5, 5));
    wares.push({ kind: 'card', card, price, sold: false });
  };
  for (const rarity of [1, 1, 2, 2, 3] as const) addCardWare(run.hero, rarity);
  addCardWare('any', random() < 0.7 ? 2 : 3);
  addCardWare('any', 1);
  for (const rarity of [undefined, undefined, 1] as const) {
    const relic = drawRelic(rarity);
    if (!relic) continue;
    const price = priceOf(RELIC_PRICES[RELICS[relic].rarity] + between(-8, 8));
    wares.push({ kind: 'relic', relic, price, sold: false });
  }
  for (const brew of shuffle(keysOf(BREWS)).slice(0, 3))
    wares.push({ kind: 'brew', brew, price: priceOf(between(38, 52)), sold: false });
  run.wares = wares;
  run.merchantRemoved = false;
}
export const hasRoomFor = (ware: Ware) => ware.kind !== 'brew' || run.brews.length < MAX_BREWS;
export function buy(index: number): boolean {
  const ware = run.wares[index];
  if (!ware || ware.sold || run.thalers < ware.price || !hasRoomFor(ware)) return false;
  run.thalers -= ware.price;
  ware.sold = true;
  if (ware.kind === 'card') addCard(ware.card.id, ware.card.upgraded);
  else if (ware.kind === 'relic') addRelic(ware.relic);
  else run.brews.push(ware.brew);
  return true;
}
export const removalPrice = () => priceOf(65 + run.cardsRemoved * 25);
export const canPayRemoval = () =>
  !run.merchantRemoved && !isOmen('barrenCoast') && run.thalers >= removalPrice();
export function payRemoval() {
  if (!canPayRemoval()) return;
  run.thalers -= removalPrice();
  run.cardsRemoved++;
  run.merchantRemoved = true;
  run.tasks.push({ kind: 'remove', count: 1, required: true });
}

export const canRest = () => !hasRelic('shipsWheel');
export const restAmount = () => run.maxLife * 0.3 * (isOmen('leanYear') ? 0.5 : 1);
export function rest() {
  run.screen = 'map';
  return heal(restAmount());
}
export function sharpen() {
  run.tasks.push({ kind: 'upgrade', count: 1 });
  run.screen = 'map';
}

/* ---------- Tasks ---------- */

export const cardsFor = (task: DeckTask) =>
  run.deck.filter((card) =>
    task === 'upgrade' ? canUpgrade(card) : task === 'duplicate' ? !isBurden(card) : true,
  );
export function applyToCard(task: DeckTask, key: number) {
  const index = run.deck.findIndex((card) => card.key === key);
  const card = run.deck[index];
  if (!card) return;
  if (task === 'upgrade') card.upgraded = true;
  else if (task === 'remove') run.deck.splice(index, 1);
  else addCard(card.id, card.upgraded);
}

/* ---------- Fight: start and turns ---------- */

/* Balance per chapter, tried with tests/simulate.ts: life of common enemies and damage of all */
const LIFE = [1.2, 1.4, 1.5, 1.5, 1.55];
const DAMAGE = [1, 1, 1, 1.05, 1];
const inChapter = (values: number[]) => values[run.chapter - 1] ?? 1;

function newEnemy(id: EnemyId): Enemy {
  const kind = ENEMIES[id];
  let life = between(...kind.life);
  if (kind.rank === 'monster')
    life *= (run.storm >= 1 ? 1.15 : 1) * (isOmen('breedingSeason') ? 1.2 : 1);
  if (kind.rank === 'boss' && run.storm >= 5) life *= 1.15;
  if (run.storm >= 8) life *= 1.1;
  life = Math.round(
    life * (kind.rank === 'boss' ? 1 : kind.rank === 'monster' ? 1.15 : inChapter(LIFE)),
  );
  const enemy: Enemy = {
    key: ++run.lastKey,
    id,
    life,
    maxLife: life,
    block: 0,
    status: { ...kind.status },
    move: -1,
    raging: false,
  };
  nextMove(enemy, true);
  return enemy;
}
const movesOf = (enemy: Enemy): readonly Move[] => {
  const { moves, rage } = ENEMIES[enemy.id];
  return enemy.raging && rage ? rage : moves;
};
export function moveOf(enemy: Enemy): Move {
  const move = movesOf(enemy)[enemy.move];
  if (!move) throw new Error(`${enemy.id} has no move ${enemy.move}`);
  return move;
}
const MAX_ENEMIES = 4;
function nextMove(enemy: Enemy, first = false) {
  const { length } = movesOf(enemy);
  const before = enemy.move;
  if (ENEMIES[enemy.id].rank === 'boss') enemy.move = (enemy.move + 1) % length;
  else
    do enemy.move = between(0, length - 1);
    while (!first && length > 1 && enemy.move === before);
  if (moveOf(enemy).summons && living().length >= MAX_ENEMIES)
    enemy.move = (enemy.move + 1) % length;
}
export const living = (): Enemy[] => fight.enemies.filter((enemy) => enemy.life > 0);
/* At neap tide, cards work as if both were true. */
export const isEbb = (): boolean => !fight.flood || !!fight.status.neapTide;
export const isFlood = (): boolean => fight.flood || !!fight.status.neapTide;
/* Where the water stands at the church, flood lasts longer and ebb is short. */
function tideLength(flood: boolean) {
  const usual = isOmen('racingTides') ? 1 : 2;
  return waterLevel() < 2 ? usual : flood ? usual + 1 : 1;
}

type Hook = 'fightStart' | 'turnStart' | 'turnEnd' | 'tideTurned' | 'defeated' | 'won' | 'wounded';
const trigger = (hook: Hook) => {
  for (const id of run.relics) RELICS[id][hook]?.();
};

/* Also for fights that were saved before there was a pilot or a rider */
export const NOTHING_YET = {
  undertow: 0,
  tideTurns: 0,
  turnsNow: 0,
  ownTurns: 0,
  tideCalled: false,
  momentum: 0,
};
export function startFight(ids: readonly EnemyId[], kind: FightKind) {
  const flood = waterLevel() > 0;
  run.screen = 'fight';
  fight = run.fight = {
    kind,
    enemies: [],
    status: {},
    block: 0,
    startBlock: 0,
    energy: 0,
    hand: [],
    drawPile: shuffle(run.deck.map((card) => ({ ...card }))),
    discard: [],
    faded: [],
    turn: 0,
    flood,
    tideLeft: tideLength(flood) + 1,
    chime: 0,
    loot: 0,
    ...NOTHING_YET,
    played: 0,
    attacks: 0,
    dealt: 0,
    cooldowns: {},
    lifeLost: 0,
    breachBefore: 0,
    doubleDamage: false,
    hagStoneUsed: false,
    sluiceUsed: false,
    result: null,
  };
  fight.enemies = ids.map(newEnemy);
  trigger('fightStart');
  if (hasBuilding('netHut')) gain('foresight', 2);
  if (hasBuilding('beacon')) gain('reserve', 1);
  startTurn();
}

const lower = (status: Status, id: StatusId) => {
  const value = status[id];
  if (value) status[id] = value - 1;
};
const useUp = (id: StatusId) => {
  const value = fight.status[id] ?? 0;
  fight.status[id] = 0;
  return value;
};

function startTurn() {
  const { status } = fight;
  fight.turn++;
  fight.played = 0;
  fight.attacks = 0;
  fight.dealt = 0;
  run.stats.turns++;
  fight.turnsNow = 0;
  fight.ownTurns = 0;
  fight.tideCalled = false;
  if (!status.goldenRing)
    fight.block = status.homePort ? Math.min(fight.block, fight.undertow * status.homePort) : 0;
  if (fight.turn === 1) fight.block = fight.startBlock;
  fight.energy = 3 + useUp('reserve') + (status.blackSails ?? 0);
  if (--fight.tideLeft <= 0) turnTide();
  for (const id of keysOf(COMPANIONS)) {
    const left = fight.cooldowns[id];
    if (left) fight.cooldowns[id] = left - 1;
  }
  if (status.mending) {
    healInFight(status.mending);
    lower(status, 'mending');
  }
  if (status.salt) {
    wound(status.salt);
    lower(status, 'salt');
  }
  if (status.flotsam) gainLoot(status.flotsam);
  if (status.hourBell) gainChime(status.hourBell);
  if (status.surf) affectAll('salt', status.surf * (isFlood() ? 2 : 1));
  draw(5 + useUp('foresight'));
  trigger('turnStart');
  checkResult();
}

function checkResult() {
  if (!fight.result && !living().length) fight.result = 'won';
}

/* ---------- Fight: what cards, relics, brews and companions can do ---------- */

export const MAX_HAND = 10;
export function draw(count: number): void {
  for (let i = 0; i < count && fight.hand.length < MAX_HAND; i++) {
    if (!fight.drawPile.length) {
      fight.drawPile = shuffle(fight.discard);
      fight.discard = [];
    }
    const card = fight.drawPile.pop();
    if (!card) return;
    fight.hand.push(card);
  }
}
function fade(card: CardCopy) {
  const { memento, beachFire } = fight.status;
  fight.faded.push(card);
  if (memento) gainChime(memento);
  if (beachFire) gainBlock(beachFire);
}
export function fadeRandom(): void {
  if (fight.hand.length) takeRandom(fight.hand).forEach(fade);
}
/* Returns how many there were */
export function fadeBurdens(): number {
  const burdens = fight.hand.filter(isBurden);
  fight.hand = fight.hand.filter((card) => !isBurden(card));
  burdens.forEach(fade);
  return burdens.length;
}
export function retrieve(): void {
  if (fight.discard.length && fight.hand.length < MAX_HAND)
    fight.hand.push(...takeRandom(fight.discard));
}
export function discardRandom(): void {
  if (fight.hand.length) fight.discard.push(...takeRandom(fight.hand));
}
/* Cards that only exist in this fight. With a full hand they are discarded. */
export function createInHand(id: CardId, count = 1, free = false): void {
  for (let i = 0; i < count; i++) {
    const card = newCard(id);
    if (free) card.free = true;
    (fight.hand.length < MAX_HAND ? fight.hand : fight.discard).push(card);
  }
}
export function upgradeHand(): void {
  for (const card of fight.hand) if (!isBurden(card)) card.upgraded = true;
}
export function gainEnergy(amount: number): void {
  fight.energy += amount;
}
export function gainThalers(amount: number): void {
  run.thalers += amount;
  effect('player', 'gold', { amount, word: 'thalers' });
}
export function gainLoot(amount: number): void {
  fight.loot += amount;
}
export function spendLoot(amount: number): boolean {
  if (fight.loot < amount) return false;
  fight.loot -= amount;
  return true;
}
export function spendAllLoot(): number {
  const all = fight.loot;
  fight.loot = 0;
  return all;
}
export function healInFight(amount: number): void {
  const healed = heal(amount);
  if (healed) effect('player', 'heal', { amount: healed });
}

/* Block that nothing changes, for example from relics */
export function gainBlock(amount: number): void {
  if (amount <= 0) return;
  fight.block += amount;
  if (fight.turn === 0) fight.startBlock = fight.block;
  effect('player', 'block', { amount });
}
export function blockValue(amount: number): number {
  const { footing = 0, seaLegs = 0, brittle } = fight.status;
  const value = (amount + footing + (isFlood() ? seaLegs : 0)) * (brittle ? 0.75 : 1);
  return Math.max(0, Math.floor(value));
}
/* Block from a card */
export function block(amount: number): void {
  const value = blockValue(amount);
  gainBlock(value);
  const { solidGround } = fight.status;
  const enemies = living();
  if (value && solidGround && enemies.length) damage(pick(enemies), solidGround);
}

export const HARMFUL: readonly StatusId[] = ['breach', 'numb', 'brittle', 'salt'];
/* Status of the player */
export function gain(id: StatusId, amount: number): void {
  if (HARMFUL.includes(id) && fight.status.ward) {
    lower(fight.status, 'ward');
    effect('player', 'info', { word: 'ward' });
    return;
  }
  fight.status[id] = (fight.status[id] ?? 0) + amount;
}
export function affect(enemy: Enemy, id: StatusId, amount: number): void {
  if (enemy.life > 0) enemy.status[id] = (enemy.status[id] ?? 0) + amount;
}
export function affectAll(id: StatusId, amount: number): void {
  for (const enemy of living()) affect(enemy, id, amount);
}

export function attackValue(amount: number, enemy: Enemy | null): number {
  const { strength = 0, flatsWalker = 0, wreckRight, numb } = fight.status;
  let value = amount + strength + (isEbb() ? flatsWalker : 0);
  if (wreckRight) value += Math.floor(fight.loot / wreckRight);
  if (numb) value *= 0.75;
  if (enemy?.status.breach) value *= 1.5;
  return Math.max(0, Math.floor(value));
}
const BIG_TURN = 100;
/* Damage that nothing changes. Returns what got through the block. */
export function damage(enemy: Enemy, amount: number, ignoresBlock = false): number {
  if (enemy.life <= 0 || amount <= 0) return 0;
  const blocked = ignoresBlock ? 0 : Math.min(enemy.block, amount);
  enemy.block -= blocked;
  const dealt = Math.min(amount - blocked, enemy.life);
  enemy.life -= dealt;
  fight.dealt += dealt;
  run.stats.best = Math.max(run.stats.best, fight.dealt);
  if (fight.dealt >= BIG_TURN) achieve('groundSwell');
  if (dealt) effect(enemy.key, 'damage', { amount: dealt });
  else effect(enemy.key, 'block', { word: 'blocked' });
  if (enemy.life <= 0) {
    trigger('defeated');
    effect(enemy.key, 'death');
  } else if (!enemy.raging && ENEMIES[enemy.id].rage && enemy.life <= enemy.maxLife / 2) {
    enemy.raging = true;
    enemy.move = -1;
    nextMove(enemy);
    enemy.status.breach = 0;
    enemy.status.numb = 0;
    effect(enemy.key, 'info', { word: 'rage' });
  }
  return dealt;
}
export function damageAll(amount: number): void {
  for (const enemy of living()) damage(enemy, amount);
}
/* Whom the card that is being played has already hit: each enemy feels the momentum only once. */
let struck: Set<number> | null = null;
export function attack(enemy: Enemy, amount: number, times = 1): number {
  let dealt = 0;
  for (let i = 0; i < times && enemy.life > 0; i++) {
    const momentum = struck && !struck.has(enemy.key) ? fight.momentum : 0;
    struck?.add(enemy.key);
    dealt += damage(enemy, attackValue(amount + momentum, enemy) * (fight.doubleDamage ? 2 : 1));
    if (enemy.status.stakes) wound(enemy.status.stakes, true);
  }
  return dealt;
}
export const attackAll = (amount: number): number =>
  living().reduce((sum, enemy) => sum + attack(enemy, amount), 0);
export function attackRandom(amount: number): void {
  const enemies = living();
  if (enemies.length) attack(pick(enemies), amount);
}

/* The player loses life. */
export function wound(amount: number, blockHelps = false): void {
  if (run.life <= 0) return;
  const blocked = blockHelps ? Math.min(fight.block, amount) : 0;
  fight.block -= blocked;
  const lost = amount - blocked;
  if (!lost) {
    if (blockHelps) effect('player', 'block', { word: 'blocked' });
    return;
  }
  run.life -= lost;
  fight.lifeLost += lost;
  effect('player', 'damage', { amount: lost });
  if (run.life <= 0 && hasRelic('deadMansLantern') && !run.risen) {
    run.risen = true;
    run.life = Math.ceil(run.maxLife * 0.4);
    effect('player', 'info', { word: 'risen' });
  }
  if (run.life > 0) trigger('wounded');
  else {
    run.life = 0;
    fight.result = 'lost';
  }
}

export const MAX_CHIME = 6;
export const BELL_DAMAGE = 16;
export function bellStrike(): void {
  effect('player', 'bell', { word: 'bell' });
  damageAll(BELL_DAMAGE + (fight.status.resonance ?? 0));
  gainBlock(fight.status.bronzeSkin ?? 0);
}
export function gainChime(amount: number): void {
  fight.chime += amount;
  while (fight.chime >= MAX_CHIME) {
    fight.chime -= MAX_CHIME;
    bellStrike();
  }
}
/* How much undertow the pilot gains when the tide turns, and how often in a turn her cards can make it do so */
export const UNDERTOW = 3;
export const MAX_OWN_TURNS = 2;
export function gainUndertow(amount: number): void {
  fight.undertow += amount;
}
export function spendUndertow(most = Infinity): number {
  const spent = Math.min(most, fight.undertow);
  fight.undertow -= spent;
  return spent;
}
/* By a card of the pilot. The limit keeps relics that reward a change of the tide from giving endless turns. */
export function pilotTide(): void {
  if (fight.ownTurns >= MAX_OWN_TURNS) return;
  fight.ownTurns++;
  turnTide();
}
export function turnTide(): void {
  fight.flood = !fight.flood;
  fight.tideLeft = tideLength(fight.flood);
  fight.tideTurns++;
  fight.turnsNow++;
  effect('tide', 'tide', { word: fight.flood ? 'flood' : 'ebb' });
  const { lunarPull, compass, localWaters, secondStream = 0, breakers } = fight.status;
  if (run.hero === 'pilot') gainUndertow(UNDERTOW + secondStream);
  if (localWaters) gainBlock(localWaters);
  if (breakers) damageAll(breakers);
  if (lunarPull) gain('strength', lunarPull);
  if (compass) draw(compass);
  trigger('tideTurned');
}

/* ---------- The rider: momentum ---------- */

export const MAX_MOMENTUM = 12;
export const GALLOP = 5;
const EARLY_GALLOP = 3;
/* Whoever plays fewer cards in a turn loses all momentum. */
export const CARDS_TO_KEEP = 3;
export const isGallop = (): boolean =>
  fight.momentum >= (fight.status.oneWithTheHorse ? EARLY_GALLOP : GALLOP);
export function gainMomentum(amount: number): void {
  fight.momentum = Math.min(MAX_MOMENTUM, fight.momentum + amount);
}
export function spendMomentum(): number {
  const spent = fight.momentum;
  fight.momentum = 0;
  return spent;
}
function slowDown() {
  const { status, momentum, played } = fight;
  if (useUp('catchBreath')) return;
  if (status.tireless) fight.momentum = Math.max(0, momentum - 2);
  else fight.momentum = played < CARDS_TO_KEEP ? 0 : Math.floor(momentum / 2);
}

/* The tide stays as it is for longer. */
export function holdTide(turns: number): void {
  fight.tideLeft += turns;
}
/* Puts the whole hand away and draws as many cards */
export function swapHand(): void {
  const { length } = fight.hand;
  fight.discard.push(...fight.hand);
  fight.hand = [];
  draw(length);
}

/* ---------- Fight: what the player does ---------- */

export const costOf = (card: Offer & { free?: boolean }) => {
  const { cost, upgradedCost } = CARDS[card.id];
  return card.free ? 0 : card.upgraded ? (upgradedCost ?? cost) : cost;
};
/* In a fight, some cards get cheaper. */
export const costNow = (card: CardCopy) =>
  Math.max(0, costOf(card) - (CARDS[card.id].discount?.() ?? 0));
/* Burdens with negative costs stay in the hand. */
export const isPlayable = (card: CardCopy) =>
  !fight.result && CARDS[card.id].cost >= 0 && costNow(card) <= fight.energy;

export function play(index: number, target?: number): boolean {
  const copy = fight.hand[index];
  if (!copy || !isPlayable(copy)) return false;
  const card = CARDS[copy.id];
  const { status } = fight;
  let enemy = living().find(({ key }) => key === target) ?? living()[0];
  fight.energy -= costNow(copy);
  fight.hand.splice(index, 1);
  fight.played++;
  let times = 1;
  if (card.type !== 'burden') {
    if (status.eternalTone && fight.played === 1) times++;
    if (status.reverb && copy.id !== 'reverberation') {
      times++;
      lower(status, 'reverb');
    }
  }
  if (card.type === 'attack' && hasRelic('ironHand') && ++run.ironHand >= 10) {
    run.ironHand = 0;
    fight.doubleDamage = true;
  }
  for (let i = 0; i < times && !fight.result; i++) {
    if (enemy && enemy.life <= 0) enemy = living()[0];
    if (card.aimed && !enemy) break;
    struck = new Set();
    card.play(copy.upgraded ? card.upgraded : card.values, enemy);
  }
  struck = null;
  fight.doubleDamage = false;
  if (card.type !== 'power') {
    if (card.fades) fade(copy);
    else fight.discard.push(copy);
  }
  if (run.hero === 'rider') gainMomentum(1);
  if (fight.played === CARDS_TO_KEEP) gainBlock(status.firmSeat ?? 0);
  for (const id of run.relics) RELICS[id].cardPlayed?.(card.type);
  if (status.nimble && fight.played % 3 === 0) draw(status.nimble);
  checkResult();
  return true;
}
export function drink(index: number) {
  const brew = run.brews[index];
  if (!brew || !inFight() || fight.result) return;
  run.brews.splice(index, 1);
  BREWS[brew].drink();
  checkResult();
}
export function call(id: CompanionId) {
  if (fight.result || fight.cooldowns[id] || !run.companions.includes(id)) return;
  fight.cooldowns[id] = COMPANIONS[id].pause;
  COMPANIONS[id].help();
  checkResult();
}
export const canOpenSluice = () => hasBuilding('sluice') && !fight.sluiceUsed;
export const canCallTide = () => !!fight.status.mistressOfTheTide && !fight.tideCalled;
/* The Mistress of the Tide may do it in every turn, so the sluice is kept for later. */
export function openSluice() {
  if (fight.result) return;
  if (canCallTide()) fight.tideCalled = true;
  else if (canOpenSluice()) fight.sluiceUsed = true;
  else return;
  turnTide();
  checkResult();
}

/* ---------- Fight: the turn of the enemies, in steps, so that the page can show them one by one ---------- */

export function enemyDamage(enemy: Enemy, amount: number): number {
  const { floodBonus = 0, ebbBonus = 0 } = ENEMIES[enemy.id];
  let value =
    amount * inChapter(DAMAGE) * (run.storm >= 2 ? 1.08 : 1) * (run.storm >= 8 ? 1.1 : 1) +
    (enemy.status.strength ?? 0);
  value *= 1 + (isFlood() ? floodBonus : ebbBonus);
  if (enemy.status.numb) value *= 0.75;
  if (fight.status.breach) value *= 1.5;
  return Math.max(0, Math.floor(value));
}

export function endTurn() {
  if (fight.result) return;
  const { status } = fight;
  gainBlock(status.turf ?? 0);
  if (status.spray) damageAll(fight.momentum * status.spray);
  slowDown();
  trigger('turnEnd');
  for (const card of fight.hand) if (card.id === 'regret') wound(2);
  fight.discard.push(...fight.hand);
  fight.hand = [];
  fight.energy = 0;
  lower(status, 'numb');
  lower(status, 'brittle');
  status.neapTide = 0;
  fight.breachBefore = status.breach ?? 0;
  checkResult();
}

export function enemyTurn(enemy: Enemy) {
  if (fight.result || enemy.life <= 0) return;
  enemy.block = 0;
  const { status } = enemy;
  if (status.salt) {
    damage(enemy, status.salt, true);
    lower(status, 'salt');
  }
  if (enemy.life > 0) act(enemy);
  checkResult();
}
const entriesOf = (status: Status = {}) => Object.entries(status) as [StatusId, number][];
function act(enemy: Enemy) {
  const mend = (amount: number) => {
    const healed = Math.min(amount, enemy.maxLife - enemy.life);
    enemy.life += healed;
    if (healed) effect(enemy.key, 'heal', { amount: healed });
  };
  if (enemy.status.mending) mend(enemy.status.mending);
  const move = moveOf(enemy);
  if (move.turnsTide) turnTide();
  const hits = move.damage ? (move.hits ?? 1) : 0;
  for (let i = 0; i < hits && !fight.result && enemy.life > 0; i++) {
    effect(enemy.key, 'lunge');
    wound(enemyDamage(enemy, move.damage ?? 0), true);
    if (fight.status.stakes) damage(enemy, fight.status.stakes);
  }
  if (fight.result || enemy.life <= 0) return;
  if (move.block) {
    enemy.block += move.block;
    effect(enemy.key, 'block', { amount: move.block });
  }
  if (move.heals) mend(move.heals);
  for (const [id, amount] of entriesOf(move.player)) gain(id, amount);
  for (const [id, amount] of entriesOf(move.self)) affect(enemy, id, amount);
  for (const [id, amount] of entriesOf(move.allies)) affectAll(id, amount);
  if (move.adds) {
    for (let i = 0; i < (move.count ?? 1); i++) fight.discard.push(newCard(move.adds));
    effect('player', 'info', { card: move.adds });
  }
  if (move.summons && living().length < MAX_ENEMIES)
    fight.enemies.push({ ...newEnemy(move.summons), fresh: true });
  if (fight.enemies.length > MAX_ENEMIES + 1)
    fight.enemies = fight.enemies.filter((e) => e.life > 0 || ENEMIES[e.id].rank === 'boss');
}

export function nextTurn() {
  if (fight.result) return;
  if (fight.breachBefore) lower(fight.status, 'breach');
  for (const enemy of living()) {
    lower(enemy.status, 'breach');
    lower(enemy.status, 'numb');
    if (enemy.fresh) enemy.fresh = false;
    else nextMove(enemy);
  }
  startTurn();
}
export function enemiesTurn() {
  endTurn();
  for (const enemy of fight.enemies.slice()) enemyTurn(enemy);
  nextTurn();
}

/* ---------- After a fight ---------- */

export function afterVictory() {
  const { kind, lifeLost, loot } = fight;
  const boss = kind === 'boss';
  const lines: RewardLine[] = [];
  const relics: (RelicId | null)[] = [];
  run.stats.fights++;
  if (boss) {
    if (!lifeLost) achieve('unscathed');
    if (run.chapter === 1) achieve('mudPrince');
    if (run.chapter === 3) achieve('wrecks');
    if (isNight()) achieve('bellFounder');
  }
  if (fight.enemies.some(({ id }) => id === 'riderOnTheWhiteHorse')) achieve('whiteHorse');
  trigger('won');
  if (hasBuilding('herbGarden')) heal(4);

  let thalers = boss ? 90 : kind === 'monster' ? between(28, 38) : between(11, 18);
  thalers += run.chapter * 3;
  if (run.storm >= 3) thalers *= 0.75;
  if (isOmen('denseFog')) thalers *= 1.5;
  if (isOmen('buildingSeason')) thalers *= 0.7;
  thalers = hasRelic('sealOfEdomsharde') ? 0 : Math.round(thalers);
  if (thalers) lines.push({ kind: 'thalers', amount: thalers });
  if (loot) lines.push({ kind: 'loot', amount: loot * 2 });
  run.thalers += thalers + loot * 2;
  const wood = (boss ? 5 : kind === 'monster' ? 3 : 1) * (isOmen('buildingSeason') ? 2 : 1);
  run.wood += wood;
  lines.push({ kind: 'wood', amount: wood });
  if (kind === 'monster') {
    const prize = takePrize();
    for (let i = 0; i < (isOmen('breedingSeason') ? 2 : 1); i++) {
      const relic = i === 0 && prize ? prize : drawRelic();
      addRelic(relic);
      relics.push(relic);
    }
  }
  if (kind === 'fight' && random() < 0.3 && run.brews.length < MAX_BREWS) {
    const brew = addBrew();
    if (brew) lines.push({ kind: 'brew', brew });
  }

  if (!boss) discoverIsle();

  run.fight = null;
  if (boss && run.chapter === LAST_CHAPTER) {
    run.ending = endingFor();
    run.screen = 'end';
    return;
  }
  run.screen = boss ? 'turningPoint' : 'map';
  run.outcome = null;
  run.tasks.push({
    kind: 'reward',
    source: boss ? 'boss' : 'fight',
    lines,
    relics,
    cards: offerCards(boss ? 'rare' : kind === 'monster' ? 'monster' : 'normal'),
  });
  if (boss) {
    const choice = [1, 2, 3].map(() => drawRelic(4)).filter((relic) => relic !== null);
    if (choice.length) run.tasks.push({ kind: 'relic', relics: choice, boss: true });
  }
}

/* A lantern goes out, and the chapter starts again with another map. */
export function afterDefeat() {
  const lanterns = run.lanterns - 1;
  if (lanterns <= 0) {
    run.lanterns = 0;
    giveUp();
    return;
  }
  const { stats, achievements, snapshot, random: seed } = run;
  useRun({
    ...(JSON.parse(snapshot) as Run),
    lanterns,
    stats,
    achievements,
    snapshot,
    random: seed,
    restarted: true,
  });
  run.life = run.maxLife;
  run.map = newMap();
}
export function giveUp() {
  run.fight = null;
  run.tasks = [];
  run.ending = 'death';
  run.screen = 'end';
}

/* ---------- Between the chapters ---------- */

const offerBuildingTasks = (id: BuildingId) => {
  if (id === 'smithy') run.tasks.push({ kind: 'upgrade', count: 2 });
  if (id === 'chapel') run.tasks.push({ kind: 'remove', count: 1 });
};
export function goToTerp() {
  run.life += Math.round((run.maxLife - run.life) * (run.storm >= 6 ? 0.6 : 1));
  run.screen = 'terp';
  run.outcome = null;
  run.risen = false;
  for (const id of ['smithy', 'chapel'] as const) if (hasBuilding(id)) offerBuildingTasks(id);
}
export const canBuild = (id: BuildingId) => !hasBuilding(id) && run.wood >= BUILDINGS[id].cost;
export function build(id: BuildingId): boolean {
  if (!canBuild(id)) return false;
  run.wood -= BUILDINGS[id].cost;
  run.buildings.push(id);
  if (id === 'smokehouse') changeMaxLife(15);
  offerBuildingTasks(id);
  if (run.buildings.length >= 6) achieve('village');
  return true;
}

/* ---------- Chronicle ---------- */

export function achieve(id: AchievementId) {
  if (!run.achievements.includes(id)) run.achievements.push(id);
}
/* Memories for the chronicle */
export const memories = () =>
  run.stats.places +
  (run.chapter - 1) * 8 +
  (run.ending && run.ending !== 'death' ? 40 + run.storm * 8 : 0);
const WIN: Record<HeroId, AchievementId> = {
  warden: 'winWarden',
  wrecker: 'winWrecker',
  ringer: 'winRinger',
  pilot: 'winPilot',
  rider: 'winRider',
};
export function achieveVictory() {
  achieve('win');
  achieve(WIN[run.hero]);
  if (run.lanterns === run.maxLanterns) achieve('allLanterns');
  if (run.deck.length <= 20) achieve('smallDeck');
  if (run.deck.length >= 45) achieve('largeDeck');
  if (run.storm >= 4) achieve('storm4');
  if (run.storm >= 8) achieve('storm8');
}
