/* Checks rules and texts without a browser: npm test. */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { ADDRESS, SERVER } from '../src/address.ts';
import { NIGHT_SCENE, scene, START_SCENE } from '../src/landscapes.ts';
import {
  type Card,
  CARDS,
  type CardId,
  type Choice,
  ENEMIES,
  EVENTS,
  type EventId,
  type HeroId,
  HEROES,
  type IsleId,
  ISLES,
  NIGHT_CHAPTER,
  RELICS,
  SOURCES,
  TRUTHS,
  TURNING_POINTS,
} from '../src/content.ts';
import { readChronicle, readRun } from '../src/chronicle.ts';
import {
  entryHtml,
  HEADING,
  HIGHLIGHT,
  highlights,
  KINDS,
  newer,
  parseChangelog,
} from '../src/changelog.ts';
import { texts } from '../scripts/website-texts.ts';
import { preferredLanguage } from '../src/i18n.ts';
import { LANGUAGES } from '../src/lang/index.ts';
import * as rules from '../src/rules.ts';
import { simulate } from './simulate.ts';

const root = new URL('../', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, root), 'utf8');

/* ---------- Single cards, with a sturdy enemy and nothing else that changes the values ---------- */
{
  interface Situation {
    flood?: boolean;
    hand?: CardId[];
    discard?: CardId[];
    /* Already on the enemy */
    salt?: number;
    loot?: number;
    momentum?: number;
    run?: Partial<rules.Run>;
  }
  const ids = (cards: rules.CardCopy[]) => cards.map((card) => card.id);
  let enemy!: rules.Enemy;
  function playFirst(
    id: CardId,
    {
      flood = false,
      hand = [],
      discard = [],
      salt = 0,
      loot = 0,
      momentum = 0,
      run,
    }: Situation = {},
  ) {
    rules.newRun('warden', 0, 'denseFog', 10, 5);
    rules.run.relics = [];
    Object.assign(rules.run, run);
    rules.startFight(['drownedOx'], 'fight');
    const { fight } = rules;
    Object.assign(fight, { block: 0, status: {}, startBlock: 0, flood, tideLeft: 2 });
    fight.hand = [id, ...hand].map((card) => rules.newCard(card));
    fight.discard = discard.map((card) => rules.newCard(card));
    enemy = fight.enemies[0]!;
    Object.assign(enemy, { life: 200, maxLife: 200, block: 0 });
    fight.loot = loot;
    fight.momentum = momentum;
    if (salt) enemy.status.salt = salt;
    rules.play(0, enemy.key);
    return fight;
  }
  const dealt = () => 200 - enemy.life;

  /* The icons on a card show the statuses that it gives */
  for (const [id, { gives = [], type }] of Object.entries(CARDS) as [CardId, Card][]) {
    if (type === 'burden') continue;
    const given = new Set<string>();
    for (const flood of [false, true]) {
      const { status } = playFirst(id, {
        flood,
        hand: ['strike', 'strike', 'guard'],
        salt: 1,
        loot: 9,
        momentum: rules.GALLOP,
      });
      for (const [key, value] of Object.entries({ ...status, ...enemy.status }))
        if (value > (key === 'salt' ? 1 : 0)) given.add(key);
    }
    assert.deepEqual([...given].sort(), [...gives].sort(), `Statuses of ${id}`);
  }

  let fight = playFirst('driftNet', { discard: ['strike'] });
  assert.deepEqual(
    [fight.block, ids(fight.hand), ids(fight.discard)],
    [6, ['strike'], ['driftNet']],
  );
  assert.deepEqual([playFirst('bowWave').block, dealt()], [0, 8]);
  assert.deepEqual([playFirst('bowWave', { flood: true }).block, dealt()], [5, 8]);
  fight = playFirst('sandbank');
  assert.deepEqual([fight.block, fight.energy], [5, 3]);
  fight = playFirst('sandbank', { flood: true });
  assert.deepEqual([fight.block, fight.energy], [5, 2]);
  playFirst('driftwoodClub', { run: { wood: 4 } });
  assert.equal(dealt(), 16);
  playFirst('driftwoodClub', { run: { wood: 30 } });
  assert.equal(dealt(), 22, 'the club counts only some of the wood');
  fight = playFirst('dropBallast', { hand: ['mud', 'strike', 'regret'] });
  assert.deepEqual([fight.block, fight.faded.length, fight.hand.length], [4, 2, 3]);
  fight = playFirst('overboard', { hand: ['strike'] });
  assert.deepEqual([ids(fight.faded), fight.hand.length], [['strike'], 3]);
  assert.equal(playFirst('lastLight').block, 10);
  fight = playFirst('lastLight', { run: { life: 30 } });
  assert.deepEqual([fight.block, fight.faded.length], [20, 1]);
  fight = playFirst('lunarPull');
  rules.turnTide();
  rules.turnTide();
  assert.equal(fight.status.strength, 2);
  playFirst('allHandsOnDeck', { hand: ['strike', 'guard', 'guard'] });
  assert.equal(dealt(), 9);
  fight = playFirst('nightWatch');
  assert.deepEqual([fight.block, fight.status.stakes], [10, 1]);
  fight = playFirst('memento');
  assert.deepEqual(ids(fight.hand), ['note']);
  rules.play(0);
  assert.equal(fight.chime, 4, 'the Note fades and already counts');
  fight = playFirst('saltCrystal', { flood: true });
  assert.deepEqual([dealt(), enemy.status.salt, fight.hand.length], [6, 5, 1]);
  playFirst('ringOut');
  rules.gainChime(rules.MAX_CHIME);
  assert.equal(dealt(), rules.BELL_DAMAGE, 'a bell strike');
  for (const [id, { terms }] of Object.entries(LANGUAGES))
    assert.match(terms.chime.text, new RegExp(`\\b${rules.BELL_DAMAGE}\\b`), id);
  /* What only the chronicle unlocks for a hero has to be worth the wait */
  for (const [id, { class: cardClass, level, rarity }] of Object.entries(CARDS))
    if (level && cardClass !== 'any') assert.equal(rarity, 3, `${id} is unlocked, but not rare`);
  assert.deepEqual([playFirst('twoFaces').block, dealt()], [0, 12]);
  assert.deepEqual([playFirst('twoFaces', { flood: true }).block, dealt()], [12, 0]);
}

/* ---------- Whole campaigns, which also have to survive being saved ---------- */
for (const hero of Object.keys(HEROES) as HeroId[])
  for (let seed = 1; seed <= 4; seed++) {
    const first = structuredClone(simulate(hero, seed % 2 ? 0 : rules.MAX_STORM, 10, seed));
    assert.deepEqual(
      simulate(hero, seed % 2 ? 0 : rules.MAX_STORM, 10, seed),
      first,
      'the same seed leads to the same campaign',
    );
  }

/* ---------- Hidden halligen ---------- */
{
  const win = () => {
    rules.fight.result = 'won';
    rules.afterVictory();
    rules.run.tasks = [];
  };
  /* Wins the first fight with other seeds until the water lays open a way */
  function discover() {
    for (let seed = 1; seed < 500; seed++) {
      rules.newRun('warden', 0, 'fullNets', 1, seed);
      rules.goTo(rules.targets()[0]!);
      win();
      if (rules.run.isle) return;
    }
    assert.fail('no hallig was found');
  }
  const share = (flood: boolean) => {
    let found = 0;
    for (let seed = 1; seed <= 600; seed++) {
      rules.newRun('warden', 0, 'fullNets', 1, seed);
      rules.goTo(rules.targets()[0]!);
      rules.fight.flood = flood;
      win();
      if (rules.run.isle) found++;
    }
    return found / 600;
  };
  const [ebb, flood] = [share(false), share(true)];
  assert.ok(ebb > flood * 1.5 && flood > 0 && ebb < 0.25, `found at ebb ${ebb}, at flood ${flood}`);

  discover();
  const { position, isle } = rules.run;
  const [row, column] = isle!.at;
  assert.equal(rules.run.map[row]![column], null, 'it lies where no other place is');
  const open = rules.targets();
  rules.goToIsle();
  assert.equal(rules.run.screen, 'isle');
  rules.choose(ISLES[isle!.id].choices.length - 1);
  rules.leaveIsle();
  assert.deepEqual([rules.run.screen, rules.run.position], ['map', position]);
  assert.deepEqual(rules.targets(), open, 'the way goes on as before');
  rules.goToIsle();
  assert.equal(rules.run.screen, 'map', 'only once');

  discover();
  rules.goTo(rules.targets()[0]!);
  assert.equal(rules.run.isle, null, 'whoever walks on leaves it behind');
  assert.deepEqual(rules.run.isles, []);

  /* The guard: his prize instead of a relic by chance, and a defeat costs a lantern as always */
  const fightGuard = () => {
    discover();
    rules.run.isle!.id = 'bailiff';
    rules.goToIsle();
    rules.choose(0);
    rules.leaveIsle();
    assert.equal(rules.living()[0]!.id, 'beachBailiff');
    assert.ok(readRun(JSON.parse(JSON.stringify(rules.run))), 'can be saved in this fight');
  };
  fightGuard();
  const relics = rules.run.relics.length;
  win();
  assert.equal(rules.run.relics.length, relics + 1);
  assert.ok(rules.hasRelic('bailiffsStaff'));
  assert.equal(rules.run.isle!.state, 'visited');
  fightGuard();
  rules.afterDefeat();
  assert.deepEqual([rules.run.isle, rules.run.isles, rules.run.lanterns], [null, [], 2]);

  /* In every chapter there is something to find, and its relics come from nowhere else */
  for (let chapter = 1; chapter <= rules.LAST_CHAPTER; chapter++)
    assert.ok(Object.values(ISLES).some(({ chapters }) => chapters.includes(chapter)));
  rules.newRun('warden', 0, 'fullNets', 10, 1);
  for (let id = rules.drawRelic(); id; id = rules.drawRelic()) assert.ok(!RELICS[id].onIsle, id);
}

/* ---------- Saved data ---------- */
{
  const saved = () => JSON.parse(JSON.stringify(rules.run)) as Record<string, unknown>;
  rules.newRun('ringer', 1, 'denseFog', 1, 3);
  assert.ok(readRun(saved()), 'on the map');
  rules.goTo(rules.targets()[0]!);
  assert.ok(readRun(saved()), 'after the first step');
  rules.startFight(['mudPrince'], 'boss');
  assert.ok(readRun(saved()), 'in a fight');
  const wrong = {
    deck: [{ id: 'nothing' }],
    hero: 'toString',
    storm: 99,
    snapshot: '',
    version: 0,
  };
  for (const [field, value] of Object.entries(wrong))
    assert.equal(readRun({ ...saved(), [field]: value }), null, `${field} is checked`);
  for (const value of [null, 5, [], {}, 'run']) assert.equal(readRun(value), null);

  /* A campaign from before the hidden halligen goes on, also after a defeat */
  const without = (from: unknown) =>
    Object.fromEntries(
      Object.entries(from as object).filter(([key]) => !['isle', 'isles'].includes(key)),
    );
  rules.newRun('ringer', 1, 'denseFog', 1, 3);
  const old = without(saved());
  old.snapshot = JSON.stringify(without(JSON.parse(old.snapshot as string)));
  rules.useRun(readRun(old));
  assert.deepEqual([rules.run.isle, rules.run.isles], [null, []]);
  rules.afterDefeat();
  assert.deepEqual([rules.run.isle, rules.run.isles], [null, []]);
  const isle = { id: 'biike', at: [0, 1], from: [0, 0], state: 'open' };
  assert.ok(readRun({ ...saved(), isle }));
  for (const value of [{ ...isle, id: 'x' }, { ...isle, at: [1] }, { ...isle, state: 'x' }, 5])
    assert.equal(readRun({ ...saved(), isle: value }), null);
  assert.equal(readRun({ ...saved(), screen: 'isle' }), null);

  const fresh = readChronicle(null);
  assert.deepEqual(
    readChronicle({ memories: -3, achievements: ['x'], storms: [], lessons: ['x'] }),
    fresh,
  );
  const used = {
    ...fresh,
    memories: 70,
    achievements: ['mudPrince'],
    isles: ['biike'],
    truths: ['flood1362', 'gonger'],
    sound: false,
    backgroundSound: true,
    lessons: ['cards', 'terp'],
  };
  assert.deepEqual(readChronicle(used), used);
}

/* ---------- Texts that depend on the content ---------- */
for (const [language, texts] of Object.entries(LANGUAGES)) {
  for (const [id, { values, upgraded }] of Object.entries(CARDS))
    for (const [, index] of texts.cards[id as CardId].text.matchAll(/\{[db]?(\d)\}/g))
      for (const list of [values, upgraded])
        assert.ok(Number(index) < list.length, `${language}: ${id} has no value ${index}`);
  for (const [id, kind] of Object.entries(ENEMIES)) {
    const { moves, rage = [] } = kind;
    const names = texts.enemies[id as keyof typeof ENEMIES].moves;
    assert.equal(names.length, moves.length + rage.length, `${language}: names of ${id}`);
  }
}

/* ---------- Every decision on a hidden hallig has its texts ---------- */
for (const [language, { isles }] of Object.entries(LANGUAGES))
  for (const id of Object.keys(ISLES) as IsleId[])
    assert.equal(isles[id].choices.length, ISLES[id].choices.length, `${language}: ${id}`);

/* ---------- What is true behind it: short, and to be found somewhere ---------- */
for (const [id, { at }] of Object.entries(TRUTHS)) {
  assert.ok(at.length, `${id} appears nowhere`);
  for (const place of at) {
    const [kind, number] = place.split(':');
    if (kind === 'turningPoint') assert.ok(TURNING_POINTS[Number(number) - 1], place);
  }
  for (const [language, { truths }] of Object.entries(LANGUAGES))
    assert.ok(truths[id as keyof typeof TRUTHS].text.length < 330, `${language}: ${id} is long`);
  const sources = SOURCES[id as keyof typeof TRUTHS];
  assert.ok(
    sources.length && sources.every((url) => url.startsWith('https://')),
    `source of ${id}`,
  );
}

/* ---------- Languages ---------- */
{
  assert.equal(preferredLanguage(['fr-FR', 'de-AT', 'en']), 'de');
  assert.equal(preferredLanguage(['fr']), 'en');
  assert.equal(preferredLanguage([]), 'en');
  for (const [k, texts] of Object.entries(LANGUAGES)) {
    const manifest = JSON.parse(read(`public/manifest.${k}.webmanifest`)) as Record<
      string,
      unknown
    >;
    assert.equal(manifest.lang, k);
    assert.equal(manifest.name, texts.title, `${k}: the app is called like the game`);
    /* Browsers resolve it against the domain, so all games on GitHub Pages would be the same app */
    assert.ok(!('id' in manifest), `${k}: the manifest must not have an id`);
  }
  const files = readdirSync(new URL('public', root)).filter((f) => f.endsWith('.webmanifest'));
  assert.equal(files.length, Object.keys(LANGUAGES).length, 'one manifest per language');
}

/* ---------- Names that have to match in several files ---------- */
{
  const name = (JSON.parse(read('package.json')) as { name: string }).name;
  const { host } = new URL(SERVER);
  const expected = {
    'src/store.ts': `'${name}.'`,
    'src/pwa.ts': `'${name}-files-'`,
    'src/service-worker.ts': `'${name}-files-'`,
    'deploy/setup.sh': `DOMAIN=${host}\n`,
    'deploy/deploy.sh': `/var/www/${name}}`,
    '.github/workflows/ci.yml': `https://${host}/version.txt`,
    'src/index.html': `content="${ADDRESS}preview.png"`,
  };
  for (const [file, text] of Object.entries(expected))
    assert.ok(read(file).includes(text), `${file}: "${text.trim()}" is missing`);
}

/* ---------- Changelog: "What's new?" shows both files, so they have to match ---------- */
{
  const FILES = {
    'CHANGELOG.md': ['Added', 'Changed', 'Fixed'],
    'CHANGELOG.de.md': ['Neu', 'Geändert', 'Behoben'],
  };
  const outlines = Object.entries(FILES).map(([file, names]) => {
    const text = read(file);
    const lines = text.split('\n');
    /* Whatever the game would silently leave out is an error */
    for (const line of lines.slice(lines.findIndex((x) => x.startsWith('## '))))
      if (line.startsWith('## '))
        assert.match(
          line,
          HEADING,
          `${file}: has to be "## [0.1.2] - 2026-12-28 14:05 UTC - Title"`,
        );
      else if (line.startsWith('### '))
        assert.ok(names.includes(line.slice(4)), `${file}: unknown group "${line}"`);
      else if (line !== HIGHLIGHT || file !== 'CHANGELOG.md')
        assert.match(line, /^(- \S.*)?$/, `${file}: neither a heading nor an entry`);

    const versions = parseChangelog(text);
    assert.equal(versions.at(-1)!.version, '0.1.0', `${file}: the first version`);
    /* A little later than now is fine, because clocks differ */
    let before = Date.now() + 10 * 60 * 1000;
    versions.forEach(({ version, time, groups }, i) => {
      const at = Date.parse(time);
      assert.equal(new Date(at).toISOString().slice(0, 16) + 'Z', time, `${file}: no such time`);
      assert.ok(
        at <= before,
        `${file}: ${version} is later than the version above it, or than now`,
      );
      before = at;
      if (i) {
        const [major, minor, patch] = version.split('.').map(Number) as [number, number, number];
        const next = [`${major}.${minor}.${patch + 1}`, `${major}.${minor + 1}.0`];
        const above = versions[i - 1]!.version;
        assert.ok(next.includes(above), `${file}: ${above} does not follow ${version}`);
      }
      const order = groups.map((g) => names.indexOf(g.name));
      assert.ok(order.length, `${file}: ${version} is empty`);
      assert.deepEqual(order, [...new Set(order)].sort(), `${file}: order of groups in ${version}`);
      for (const { name, entries } of groups)
        assert.ok(entries.length, `${file}: ${name} in ${version} is empty`);
    });
    return versions.map(
      ({ version, time, groups }) =>
        `${version} ${time} ${groups.map((g) => `${g.kind}: ${g.entries.length}`).join(', ')}`,
    );
  });
  assert.deepEqual(outlines[1], outlines[0], 'CHANGELOG.de.md does not match CHANGELOG.md');
  assert.deepEqual(Object.keys(KINDS), Object.values(FILES).flat());

  const [example] = parseChangelog(
    '# Title\n- Not an entry\n## [0.1.2] - 2026-12-25 18:00 UTC - A & B\n\n### Added\n\n' +
      '- **New** <img src=x onerror="x()"> & `code`. ([#1](https://example.org/1), [#2](https://example.org/2))\n',
  );
  assert.deepEqual(example, {
    version: '0.1.2',
    time: '2026-12-25T18:00Z',
    title: 'A & B',
    groups: [
      {
        kind: 'added',
        name: 'Added',
        entries: ['**New** <img src=x onerror="x()"> & `code`.'],
      },
    ],
  });
  assert.equal(
    entryHtml(example.groups[0]!.entries[0]!),
    '<b>New</b> &lt;img src=x onerror=&quot;x()&quot;&gt; &amp; code.',
  );
  assert.equal(entryHtml('See [this](javascript:x) <b>'), 'See this &lt;b&gt;');

  assert.ok(newer('0.1.10', '0.1.9') && newer('0.2.0', '0.1.99'));
  assert.ok(!newer('0.1.9', '0.1.10') && !newer('0.1.9', '0.1.9'));
}

/* ---------- The page on softcapgames.com ---------- */
{
  const [en, de] = ['CHANGELOG.md', 'CHANGELOG.de.md'].map(read) as [string, string];
  const shown = highlights(en, de);
  assert.equal(shown.length, 3);
  assert.ok(shown.every(({ title, text }) => title && text && !text.includes('**')));
  assert.deepEqual(
    highlights(en, en).map(({ time }) => time),
    shown.map(({ time }) => time),
  );
  const part = (version: string, mark: string) =>
    `## [${version}] - 2027-01-01 10:00 UTC - Title\n${mark}\n### Added\n- **Entry** ${version}\n`;
  const marked = part('0.1.2', '') + part('0.1.1', HIGHLIGHT);
  assert.deepEqual(highlights(marked, marked), [
    { time: '2027-01-01T10:00Z', title: 'Title', text: 'Entry 0.1.1' },
  ]);

  /* Cards and lists next to each other should be about equally long */
  for (const { facts, features, heroes } of Object.values(texts)) {
    assert.ok(facts.every((fact) => /^[^\d]|^[1-9]/.test(fact)));
    for (const group of [
      Object.values(features).map(({ text }) => text),
      Object.values(heroes.about),
    ]) {
      const lengths = group.map((text) => text.length);
      assert.ok(Math.max(...lengths) - Math.min(...lengths) < 30, group.join('\n'));
    }
  }
}

/* ---------- Decisions: the signs say what really happens ---------- */
{
  const COUNTED = ['life', 'maxLife', 'thalers', 'wood', 'coast', 'sea', 'shards'] as const;
  type Counted = Record<(typeof COUNTED)[number], number>;
  const count = ({ life, maxLife, thalers, wood, coast, sea, shards }: rules.Run): Counted => ({
    life,
    maxLife,
    thalers,
    wood,
    coast,
    sea,
    shards,
  });
  function fits({ signs, take }: Choice, seed: number) {
    rules.newRun('warden', 0, 'denseFog', 10, seed);
    Object.assign(rules.run, { life: 40, thalers: 500, wood: 10 });
    const before = count(rules.run);
    take();
    const after = count(rules.run);
    return COUNTED.every((id) => {
      const change = after[id] - before[id];
      const sign = signs[id];
      if (sign === '?' || signs.luck === '?') return true;
      if (sign === '+') return change > 0;
      if (sign === '-') return change < 0;
      /* More life at most also heals, less may cost some */
      if (id === 'life' && sign === undefined && signs.maxLife !== undefined) return true;
      return change === (sign ?? 0);
    });
  }
  const decisions = [
    ...Object.values({ ...EVENTS, ...ISLES }).map(({ choices }) => choices),
    ...TURNING_POINTS,
  ];
  for (const choice of decisions.flat()) {
    /* Some relics change life or thalers themselves, so one of several seeds has to fit */
    const seeds = choice.signs.relic === undefined ? [1] : Array.from({ length: 20 }, (_, i) => i);
    assert.ok(
      seeds.some((seed) => fits(choice, seed)),
      `${JSON.stringify(choice.signs)} does not fit ${String(choice.take)}`,
    );
  }
}

/* ---------- Landscapes: the website needs the moon in another place, the game does not ---------- */
{
  const halo = (svg: string) => /<ellipse[^>]*#halo[^>]*>/.exec(svg)?.[0] ?? '';
  assert.match(halo(scene(START_SCENE)), /cx="620"/);
  assert.match(halo(scene(START_SCENE, 820)), /cx="820"/);
  for (const level of [0, 1, 2]) assert.ok(scene(NIGHT_SCENE + level), 'the night has a landscape');
}

/* ---------- The last night: a second way through the fourth chapter, in which the water rises ---------- */
{
  const walk = (row: number) => (rules.run.position = [row, 0]);
  const night = (omen: rules.Run['omen'] = 'denseFog') => {
    rules.newRun('warden', 0, omen, 10, 5);
    rules.startChapter(NIGHT_CHAPTER, 'night');
  };
  rules.newRun('warden', 0, 'denseFog', 10, 5);
  rules.startChapter(NIGHT_CHAPTER);
  assert.ok(!rules.isNight(), 'without a choice, the way leads through the forest');
  walk(10);
  assert.equal(rules.waterLevel(), 0);

  night();
  assert.equal(rules.bossOfChapter(), 'bellFounder');
  const levels = [0, 3, 4, 7, 8, 11].map((row) => (walk(row), rules.waterLevel()));
  assert.deepEqual(levels, [0, 0, 1, 1, 2, 2]);
  walk(8);
  rules.shiftWater(-1);
  assert.equal(rules.waterLevel(), 1);
  rules.shiftWater(5);
  assert.equal(rules.waterLevel(), 2);

  /* Length of ebb and flood: at the church, flood takes longer and ebb is short */
  const tides = (row: number) => {
    walk(row);
    rules.startFight(['townGuard'], 'fight');
    const { flood } = rules.fight;
    rules.turnTide();
    const first = rules.fight.tideLeft;
    rules.turnTide();
    return [flood, first, rules.fight.tideLeft];
  };
  night();
  assert.deepEqual(tides(0), [false, 2, 2]);
  assert.deepEqual(tides(5), [true, 2, 2]);
  assert.deepEqual(tides(9), [true, 1, 3]);

  /* What the two new companions do */
  night();
  rules.startFight(['townGuard'], 'fight');
  const { tideLeft } = rules.fight;
  rules.holdTide(2);
  assert.equal(rules.fight.tideLeft, tideLeft + 2);
  const before = [...rules.fight.hand];
  rules.swapHand();
  assert.equal(rules.fight.hand.length, before.length);
  assert.ok(rules.fight.hand.every((card) => !before.includes(card)));

  /* Events of the night stay there, and those of the mudflats outside */
  const seen = (way: 'forest' | 'night') => {
    rules.newRun('warden', 0, 'denseFog', 10, 5);
    rules.startChapter(NIGHT_CHAPTER, way);
    const ids = new Set<EventId>();
    for (let i = 0; i < 400; i++) {
      const row = rules.run.map.findIndex((places) => places.some((p) => p?.kind === 'event'));
      if (row < 0) {
        rules.startChapter(NIGHT_CHAPTER, way);
        continue;
      }
      const column = rules.run.map[row]!.findIndex((place) => place?.kind === 'event');
      rules.run.position = null;
      rules.run.screen = 'map';
      rules.run.map[0]![column] = rules.run.map[row]![column]!;
      rules.goTo(column);
      if (rules.run.event) ids.add(rules.run.event);
    }
    return [...ids];
  };
  assert.ok(seen('night').every((id) => EVENTS[id].atNight));
  assert.ok(seen('night').includes('heiress'));
  assert.ok(seen('forest').every((id) => EVENTS[id].atNight !== 'only'));

  /* A campaign saved before there was a second way goes on through the forest */
  rules.newRun('warden', 0, 'denseFog', 10, 5);
  const old = Object.fromEntries(
    Object.entries(JSON.parse(JSON.stringify(rules.run)) as object).filter(
      ([key]) => !['way', 'waterShift'].includes(key),
    ),
  );
  const goesOn = readRun(old);
  assert.equal(goesOn?.way, 'forest');
  assert.equal(goesOn.waterShift, 0);
  assert.equal(readRun({ ...old, way: 'sea' }), null);

  /* Whoever already knows an ending has been to Rungholt */
  assert.equal(readChronicle({}).rungholt, false);
}

/* ---------- The pilot: every change of the tide gives her undertow ---------- */
{
  const start = (...hand: CardId[]) => {
    rules.newRun('pilot', 0, 'denseFog', 10, 5);
    rules.run.relics = [];
    rules.startFight(['drownedOx'], 'fight');
    const { fight } = rules;
    Object.assign(fight, { energy: 9, flood: false, tideLeft: 2 });
    fight.hand = hand.map((id) => rules.newCard(id));
    Object.assign(fight.enemies[0]!, { life: 200, maxLife: 200, block: 0 });
    return fight;
  };
  const dealt = () => 200 - rules.fight.enemies[0]!.life;

  let fight = start('turnOfTheStream', 'rapids');
  rules.play(0);
  assert.deepEqual([fight.flood, fight.undertow, fight.block], [true, rules.UNDERTOW, 7]);
  rules.play(0);
  assert.deepEqual([fight.undertow, dealt()], [0, 6 + rules.UNDERTOW * 3]);

  /* Nobody else gathers it */
  rules.newRun('warden', 0, 'denseFog', 10, 5);
  rules.startFight(['drownedOx'], 'fight');
  rules.turnTide();
  assert.equal(rules.fight.undertow, 0);

  /* Her cards turn the tide only so often in a turn, or the moonstone would give energy without end */
  fight = start('turnOfTheStream', 'turnOfTheStream', 'turnOfTheStream');
  rules.run.relics = ['moonstone'];
  for (let i = 0; i < 3; i++) rules.play(0);
  assert.deepEqual([fight.ownTurns, fight.flood, fight.energy], [rules.MAX_OWN_TURNS, false, 10]);
  assert.equal(fight.block, 21, 'the rest of the card still works');

  /* At neap tide, cards work as at ebb and at flood */
  fight = start('neapTide', 'oarStroke', 'risingWater');
  rules.play(0);
  rules.play(0);
  assert.equal(dealt(), 10);
  const { length } = fight.hand;
  rules.play(0);
  assert.equal(fight.hand.length, length, 'draws a card as at flood');

  /* Two cards get cheaper when the tide turns, but never below nothing */
  fight = start('castOff', 'throughTheStorm');
  const costs = () => fight.hand.map(rules.costNow);
  assert.deepEqual(costs(), [1, 3]);
  rules.turnTide();
  assert.deepEqual(costs(), [0, 2]);
  for (let i = 0; i < 4; i++) rules.turnTide();
  assert.deepEqual(costs(), [0, 0]);

  /* The Mistress of the Tide turns it once per turn, and the sluice waits for its own use */
  fight = start('mistressOfTheTide');
  rules.openSluice();
  assert.equal(fight.tideTurns, 0);
  rules.play(0);
  rules.openSluice();
  rules.openSluice();
  assert.equal(fight.tideTurns, 1);
  rules.run.buildings = ['sluice'];
  rules.openSluice();
  rules.openSluice();
  assert.equal(fight.tideTurns, 2);

  /* A fight saved before there was a pilot goes on */
  rules.newRun('ringer', 0, 'denseFog', 10, 5);
  rules.startFight(['drownedOx'], 'fight');
  const old = JSON.parse(JSON.stringify(rules.run)) as { fight: object };
  const added = Object.keys(rules.NOTHING_YET);
  old.fight = Object.fromEntries(Object.entries(old.fight).filter(([key]) => !added.includes(key)));
  assert.equal(readRun(old)?.fight?.undertow, 0);
}

/* ---------- The rider: every card gives him momentum, and whoever stands still loses it ---------- */
{
  const start = (momentum: number, ...hand: CardId[]) => {
    rules.newRun('rider', 0, 'denseFog', 10, 5);
    rules.run.relics = [];
    rules.startFight(['drownedOx', 'dykeRat'], 'fight');
    const { fight } = rules;
    Object.assign(fight, { energy: 9, flood: false, tideLeft: 9, momentum });
    fight.hand = hand.map((id) => rules.newCard(id));
    for (const enemy of fight.enemies) Object.assign(enemy, { life: 200, maxLife: 200, block: 0 });
    return fight;
  };
  const dealt = () => rules.fight.enemies.map((enemy) => 200 - enemy.life);

  /* The same cards hit harder in the right order */
  let fight = start(2, 'trotOn', 'strike', 'cropStroke');
  for (let i = 0; i < 3; i++) rules.play(0);
  assert.deepEqual([dealt(), fight.momentum], [[25, 0], 6]);
  fight = start(2, 'cropStroke', 'strike', 'trotOn');
  for (let i = 0; i < 3; i++) rules.play(0);
  assert.deepEqual([dealt(), fight.momentum], [[17, 0], 6]);
  rules.endTurn();
  assert.equal(fight.momentum, 3, 'half of it stays');

  /* Each enemy feels it once per card */
  start(4, 'hoofbeat');
  rules.play(0);
  assert.deepEqual(dealt(), [4 + 4 + 4, 0]);
  start(4, 'flankRide');
  rules.play(0);
  assert.deepEqual(dealt(), [9, 9]);
  start(4, 'rideDown');
  rules.play(0);
  assert.deepEqual(dealt(), [14 + 4 * 3, 0]);
  fight = start(4, 'intoTheBreach');
  rules.play(0);
  assert.deepEqual([dealt(), fight.momentum, fight.lifeLost], [[12 + 4 * 5, 0], 1, 4]);
  start(4, 'strike', 'thunderingHooves');
  rules.play(0);
  rules.play(0);
  assert.deepEqual(dealt(), [10 + 2 * 3, 2 * 3]);

  /* Too few cards, or cards that change how it ends */
  const after = (momentum: number, ...hand: CardId[]) => {
    fight = start(momentum, ...hand);
    hand.forEach(() => rules.play(0));
    rules.endTurn();
    return fight.momentum;
  };
  assert.equal(after(8, 'strike', 'strike'), 0);
  assert.equal(after(8, 'strike', 'strike', 'strike'), 5);
  assert.equal(after(8, 'catchBreath'), 9);
  assert.equal(after(8, 'tireless'), 7);
  assert.equal(after(rules.MAX_MOMENTUM, 'guard', 'guard', 'guard'), rules.MAX_MOMENTUM / 2);
  after(3, 'spray');
  assert.deepEqual(dealt(), [4, 4]);
  after(0, 'firmSeat', 'rideUp', 'rideUp', 'rideUp');
  assert.equal(fight.block, 6, 'only for the third card');

  /* Gallop, and two cards that get cheaper */
  fight = start(rules.GALLOP - 1);
  assert.equal(rules.isGallop(), false);
  rules.gainMomentum(1);
  assert.equal(rules.isGallop(), true);
  fight = start(0, 'pursue', 'overTheDyke');
  fight.played = 3;
  assert.deepEqual(fight.hand.map(rules.costNow), [0, 2]);

  /* Nobody else gathers it, and the texts name the right numbers */
  rules.newRun('warden', 0, 'denseFog', 10, 5);
  rules.startFight(['drownedOx'], 'fight');
  rules.play(0);
  assert.equal(rules.fight.momentum, 0);
  for (const [id, { terms }] of Object.entries(LANGUAGES)) {
    for (const number of [rules.MAX_MOMENTUM, rules.CARDS_TO_KEEP])
      assert.match(terms.momentum.text, new RegExp(`\\b${number}\\b`), id);
    assert.match(terms.gallop.text, new RegExp(`\\b${rules.GALLOP}\\b`), id);
  }

  /* Defeating him in chapter 2 unlocks him. He himself only meets what is left of his horse. */
  rules.startFight(['riderOnTheWhiteHorse'], 'monster');
  rules.afterVictory();
  assert.ok(rules.run.achievements.includes('whiteHorse'));
  assert.equal(HEROES.rider.unlockedBy, 'whiteHorse');
  const met = (hero: HeroId) => {
    const found = new Set<string>();
    for (let seed = 1; seed <= 20; seed++) {
      rules.newRun(hero, 0, 'denseFog', 10, seed);
      rules.startChapter(2);
      const [target] = rules.targets();
      if (typeof target !== 'number') continue;
      rules.run.map[rules.nextRow()]![target]!.kind = 'monster';
      rules.goTo(target);
      found.add(rules.fight.enemies[0]!.id);
    }
    return [...found].sort();
  };
  assert.deepEqual(met('warden'), ['burrowerKing', 'riderOnTheWhiteHorse']);
  assert.deepEqual(met('rider'), ['burrowerKing', 'skeletonHorse']);
}

/* ---------- Styles: the build merges `translate` and the like into `transform`, in the wrong order ---------- */
{
  const css = read('src/style.css').replace(/\/\*[^]*?\*\//g, '');
  for (const [, selector = '', rule = ''] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const both =
      /(^|[;\s])transform:/.test(rule) && /(^|[;\s])(translate|rotate|scale):/.test(rule);
    assert.ok(!both, `${selector.trim()} moves with transform and another property`);
  }
}

console.log('Rules and texts are fine.');
