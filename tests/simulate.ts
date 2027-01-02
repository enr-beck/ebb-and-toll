/* Plays whole campaigns with a simple bot, to see whether the game is balanced and never gets stuck:
   npm run simulate -- [campaigns per hero] [storm level] [level of the chronicle]
   Without a browser, and the same numbers always give the same campaigns.
   The bot does not plan ahead and takes cards by rarity. That suits the Dyke Warden and holds back the
   others, so compare a hero with their own numbers before a change, not with the other heroes. */
import { CARDS, EVENTS, HEROES, type HeroId, ISLES, OMENS, type OmenId } from '../src/content.ts';
import * as rules from '../src/rules.ts';
import { fight, run } from '../src/rules.ts';

/* ---------- How good a situation in a fight is ---------- */
function score() {
  if (fight.result === 'won') return 1e5 + run.life * 10;
  if (fight.result === 'lost') return -1e6;
  let score = 0;
  let threat = 0;
  const { stakes = 0, turf = 0, goldenRing } = fight.status;
  for (const enemy of rules.living()) {
    const { salt = 0, breach = 0, numb = 0 } = enemy.status;
    score -= enemy.life + enemy.block * 0.5 + 9;
    score += Math.min(enemy.life, (salt * (salt + 1)) / 2) * 0.8 + breach * 3 + numb * 2;
    const { damage, hits = 1 } = rules.moveOf(enemy);
    if (!damage) continue;
    threat += rules.enemyDamage(enemy, damage) * hits;
    score += Math.min(enemy.life, stakes * hits);
  }
  const loss = Math.max(0, threat - fight.block - turf);
  score -= loss * (run.life < run.maxLife * 0.4 ? 2.6 : 1.5);
  if (loss >= run.life) score -= 5000;
  score += run.life * 1.5 + Math.min(fight.block, threat) * 0.1;
  if (goldenRing) score += fight.block * 0.5;
  for (const [id, value] of Object.entries(fight.status))
    if (value && !(rules.HARMFUL as string[]).includes(id)) score += Math.min(12, value * 3) + 5;
  return (
    score +
    fight.undertow * 1.5 +
    fight.momentum * 1.5 +
    fight.chime * 1.6 +
    fight.loot * 1.5 +
    fight.hand.length * 1.2 +
    fight.energy * 1.5
  );
}

/* ---------- The bot ---------- */
function freeze() {
  const { snapshot } = run;
  run.snapshot = '';
  const frozen = JSON.stringify(run);
  run.snapshot = snapshot;
  return () => {
    rules.useRun({ ...(JSON.parse(frozen) as rules.Run), snapshot });
    rules.takeEffects();
  };
}
function playTurn() {
  for (const id of run.companions.slice()) rules.call(id);
  if (fight.kind !== 'fight' && fight.turn <= 2)
    while (run.brews.length && !fight.result) rules.drink(0);
  while (!fight.result) {
    const restore = freeze();
    let best = score();
    let move: [number, number] | null = null;
    const tried = new Set<string>();
    /* Trying a move and undoing it replaces the whole fight, so every card is looked up again. */
    for (let index = 0; index < fight.hand.length; index++) {
      const copy = fight.hand[index]!;
      const { aimed, type } = CARDS[copy.id];
      const name = `${copy.id} ${copy.upgraded}`;
      if (type === 'burden' || tried.has(name) || !rules.isPlayable(copy)) continue;
      tried.add(name);
      for (const target of aimed ? rules.living().map((enemy) => enemy.key) : [0]) {
        rules.play(index, target);
        const result = score();
        restore();
        if (result > best + 0.01) {
          best = result;
          move = [index, target];
        }
      }
    }
    /* Turning the tide by hand counts as a move, too */
    if (rules.canCallTide()) {
      rules.openSluice();
      const result = score();
      restore();
      if (result > best + 0.01) {
        rules.openSluice();
        continue;
      }
    }
    if (!move) return;
    rules.play(...move);
  }
}

const valueOf = ({ id, upgraded }: rules.Offer) => {
  const card = CARDS[id];
  if (card.type === 'burden') return -5;
  return card.rarity + (upgraded ? 1 : 0) + (card.rarity && card.class === run.hero ? 0.5 : 0);
};
const byValue = (a: rules.Offer, b: rules.Offer) => valueOf(b) - valueOf(a);
function doTasks() {
  for (let task = run.tasks.shift(); task; task = run.tasks.shift())
    switch (task.kind) {
      case 'reward':
      case 'card': {
        const [card] = task.cards.slice().sort(byValue);
        const wanted = run.deck.length > 24 ? 2.4 : run.deck.length > 18 ? 1.4 : 0;
        if (card && valueOf(card) >= wanted) rules.addCard(card.id, card.upgraded);
        break;
      }
      case 'relic':
        rules.addRelic(task.relics.find((id) => id !== 'shroud') ?? task.relics[0]!);
        break;
      default:
        for (let i = 0; i < task.count; i++) {
          const cards = rules.cardsFor(task.kind).sort(byValue);
          if (task.kind === 'remove') cards.sort((a, b) => valueOf(a) - valueOf(b));
          const [card] = cards;
          if (card) rules.applyToCard(task.kind, card.key);
        }
    }
}

/* ---------- Whole campaigns ---------- */
interface Result {
  life: number;
  turns: number;
  lost: boolean;
}
const fights = new Map<string, Result[]>();
const stuck: string[] = [];
const MAX_TURNS = 60;

function playFight() {
  const { kind, enemies } = fight;
  const before = run.life;
  let turns = 0;
  while (!fight.result && turns++ < MAX_TURNS) {
    playTurn();
    rules.enemiesTurn();
  }
  if (!fight.result) {
    stuck.push(enemies.map((enemy) => enemy.id).join(' + '));
    fight.result = 'lost';
  }
  const lost = fight.result === 'lost';
  const name = `${run.chapter}${rules.isNight() ? ' night' : ''} ${run.isle?.state === 'guarded' ? 'isle' : kind}`;
  const record = { life: lost ? before : before - run.life, turns, lost };
  fights.set(name, [...(fights.get(name) ?? []), record]);
  if (lost) rules.afterDefeat();
  else rules.afterVictory();
  rules.takeEffects();
}
function chooseWay() {
  if (run.isle?.state === 'open') {
    rules.goToIsle();
    return;
  }
  const worth: Record<rules.PlaceKind, number> = {
    fight: 2,
    event: 2.4,
    monster: run.life > run.maxLife * 0.7 ? 3 : 0,
    campfire: run.life < run.maxLife * 0.5 ? 4 : 1,
    merchant: run.thalers > 150 ? 3 : 1,
    chest: 4,
  };
  const of = (target: rules.Target) =>
    target === 'boss' ? 0 : worth[run.map[rules.nextRow()]![target]!.kind];
  rules.goTo(rules.targets().sort((a, b) => of(b) - of(a))[0]!);
}
const SCREENS: Record<rules.Screen, (seed: number) => void> = {
  fight: playFight,
  map: chooseWay,
  campfire: () => {
    if (run.life < run.maxLife * 0.65 && rules.canRest()) rules.rest();
    else rules.sharpen();
  },
  merchant: () => {
    rules.payRemoval();
    for (const [index, ware] of run.wares.entries())
      if (
        ware.kind === 'relic' ||
        (ware.kind === 'card' && CARDS[ware.card.id].rarity > 1 && run.deck.length < 28)
      )
        rules.buy(index);
    for (const [index, ware] of run.wares.entries()) if (ware.kind === 'brew') rules.buy(index);
    rules.backToMap();
  },
  event: () => {
    const possible = EVENTS[run.event!].choices.flatMap(({ can }, index) =>
      !can || can() ? [index] : [],
    );
    rules.choose(rules.pick(possible));
    if (!run.outcome) throw new Error(`${run.event} has no outcome`);
    rules.backToMap();
  },
  isle: () => {
    const { id } = run.isle!;
    const possible = ISLES[id].choices.flatMap(({ can, guard, signs }, index) =>
      (!can || can()) && (!guard || run.life > run.maxLife * 0.7) && Object.keys(signs).length
        ? [index]
        : [],
    );
    rules.choose(possible.length ? rules.pick(possible) : ISLES[id].choices.length - 1);
    rules.leaveIsle();
  },
  turningPoint: (seed) => {
    rules.choose(seed % 5 === 0 ? 2 : rules.between(0, 2));
    rules.goToTerp();
  },
  terp: (seed) => {
    for (const id of [
      'smokehouse',
      'beacon',
      'smithy',
      'herbGarden',
      'netHut',
      'chapel',
      'boathouse',
      'sluice',
    ] as const)
      rules.build(id);
    doTasks();
    rules.startChapter(run.chapter + 1, run.chapter === 3 && seed % 2 ? 'night' : undefined);
  },
  end: () => {},
};

/* Plays one campaign to its end */
export function simulate(hero: HeroId, storm: number, level: number, seed: number) {
  const omens = Object.keys(OMENS) as OmenId[];
  rules.newRun(hero, storm, omens[seed % omens.length]!, level, seed * 7919 + 13);
  for (let step = 0; step < 2000 && !run.ending; step++) {
    doTasks();
    SCREENS[run.screen](seed);
    for (const name of ['life', 'maxLife', 'thalers', 'wood'] as const)
      if (!Number.isInteger(run[name]) || run[name] < 0)
        throw new Error(`${name} is ${run[name]} at ${run.screen}`);
  }
  if (!run.ending) throw new Error(`The campaign does not end: ${run.screen}`);
  if (run.ending !== 'death') rules.achieveVictory();
  return run;
}

const mean = <T>(list: T[], of: (item: T) => number) =>
  (list.reduce((sum, item) => sum + of(item), 0) / list.length).toFixed(1);

if (process.argv[1] === import.meta.filename) {
  const [count = 20, storm = 0, level = 10] = process.argv.slice(2).map(Number);
  for (const hero of Object.keys(HEROES) as HeroId[]) {
    const runs: rules.Run[] = [];
    for (let seed = 1; seed <= count; seed++) {
      runs.push(simulate(hero, storm, level, seed));
    }
    const endings = Object.entries(Object.groupBy(runs, (r) => r.ending ?? 'death'));
    console.log(`\n${hero}: ${endings.map(([id, list]) => `${list.length} × ${id}`).join(', ')}`);
    console.log(
      `  chapter ${mean(runs, (r) => r.chapter)}, lanterns ${mean(runs, (r) => r.lanterns)},`,
      `fights ${mean(runs, (r) => r.stats.fights)}, turns ${mean(runs, (r) => r.stats.turns)},`,
      `cards ${mean(runs, (r) => r.deck.length)}, relics ${mean(runs, (r) => r.relics.length)},`,
      `halligen ${mean(runs, (r) => r.isles.length)}`,
    );
  }
  console.log('\nFights by chapter: life lost, turns, defeats in %');
  for (const [name, list] of [...fights].sort(([a], [b]) => a.localeCompare(b)))
    console.log(
      `  ${name.padEnd(15)} ${list.length} ×:`,
      `${mean(list, (r) => r.life)}, ${mean(list, (r) => r.turns)},`,
      mean(list, (r) => (r.lost ? 100 : 0)),
    );
  console.log(`\nFights without an end: ${stuck.length}`, ...new Set(stuck));
}
