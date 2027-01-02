/* Everything the game shows, as HTML made from the campaign. What a click on data-do="…" does is in
   src/game.ts. Texts and numbers are all our own, nothing comes from outside. */
import { hero as heroFigure, icon, type IconId, sprite, spriteHeight } from './art.ts';
import { CARD_ART } from './card-art.ts';
import { bank, chartBackground, chartMark, hallig, NIGHT_CHART } from './chart.ts';
import { chronicle, isRunning, isUnlocked, level } from './chronicle.ts';
import { achievementPicture, endingPicture, heroPicture, portrait } from './chronicle-art.ts';
import { brewPicture, companionPicture, lootPicture, relicPicture } from './item-art.ts';
import {
  ACHIEVEMENT_IDS,
  type BrewId,
  type BuildingId,
  BUILDINGS,
  type CardId,
  CARDS,
  COMPANIONS,
  ENEMIES,
  FLOODS,
  type EndingId,
  type EventId,
  HEROES,
  type HeroId,
  type IsleId,
  ISLES,
  type LessonId,
  LEVELS,
  type Move,
  NIGHT_CHAPTER,
  OMENS,
  type OmenId,
  ORIGINAL_IDS,
  type RelicId,
  RELICS,
  type SignId,
  type Signs,
  type StatusId,
  type TruthId,
  type TruthPlace,
  SOURCES,
  TRUTHS,
} from './content.ts';
import { texts } from './i18n.ts';
import { NIGHT_SCENE, START_SCENE } from './landscapes.ts';
import {
  buildingPicture,
  campfirePicture,
  eventPicture,
  islePicture,
  isleView,
  merchantPicture,
  terpPicture,
  turningPointPicture,
} from './place-art.ts';
import { truthPicture } from './truth-art.ts';
import * as rules from './rules.ts';
import { type CardCopy, type DeckTask, fight, type Offer, run, type Task } from './rules.ts';

export type Dialog =
  | 'deck'
  | 'drawPile'
  | 'discard'
  | 'faded'
  | 'settings'
  | 'rules'
  | 'giveUp'
  | 'chronicle'
  | 'truth'
  | null;
/* What the page knows and the rules do not need */
export const ui = {
  page: 'setup' as 'setup' | 'prologue' | 'campaign',
  dialog: null as Dialog,
  /* What the dialog about the truth behind something is about */
  truth: 'flood1362' as TruthId | IsleId,
  setup: { hero: 'warden' as HeroId, storm: 0, omens: [] as OmenId[], omen: 'denseFog' as OmenId },
  /* Card in the hand that waits for its target */
  selected: null as number | null,
  /* Key of the enemy that the next cards are meant for */
  marked: null as number | null,
  /* The enemies act, or the end of a fight is being shown */
  busy: false,
  layingBoardwalk: false,
  /* Hint that was in view when the page was last drawn */
  lesson: null as LessonId | null,
  /* Cards that were in the hand when it was last drawn, the others fly in */
  shownHand: new Set<number>(),
  /* At the end of a campaign */
  memories: 0,
  unlocked: [] as string[],
};

interface Named {
  name: string;
  text: string;
  /* Its icon as HTML */
  sign?: string;
}
const keysOf = <K extends string>(table: Record<K, unknown>) => Object.keys(table) as K[];
function at<T>(list: readonly T[], index: number): T {
  if (index < 0 || index >= list.length) throw new Error(`No entry ${index}`);
  return list[index] as T;
}
const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const each = <T>(list: readonly T[], html: (item: T, index: number) => string) =>
  list.map(html).join('');

const tipLines = (list: readonly Named[]) =>
  each(
    list,
    ({ name, text, sign = '' }) => `<div>${sign}<b>${escape(name)}</b> ${escape(text)}</div>`,
  );
const tipOf = (list: readonly Named[]) => `data-tip="${escape(tipLines(list))}"`;
const tip = (name: string, text: string) => tipOf([{ name, text }]);
const tipFor = (term: Named) => tipOf([term]);

/* ---------- Icons of statuses and terms ---------- */

type Tone = 'harm' | 'help' | 'lasting' | 'plain';
const token = (id: IconId, tone: Tone = 'plain') => `<i class="token ${tone}">${icon(id)}</i>`;
const STATUS_ICONS: Record<StatusId, IconId> = {
  strength: 'strength',
  footing: 'boot',
  breach: 'breach',
  numb: 'numb',
  brittle: 'brittle',
  salt: 'salt',
  stakes: 'stakes',
  ward: 'ward',
  mending: 'mending',
  turf: 'turf',
  goldenRing: 'ring',
  reserve: 'energy',
  foresight: 'eye',
  solidGround: 'dyke',
  flotsam: 'chest',
  surf: 'wave',
  nimble: 'hand',
  wreckRight: 'hook',
  blackSails: 'boat',
  reverb: 'echo',
  resonance: 'note',
  hourBell: 'bell',
  bronzeSkin: 'shield',
  eternalTone: 'endless',
  memento: 'ghost',
  beachFire: 'campfire',
  lunarPull: 'moon',
  compass: 'compass',
  flatsWalker: 'steps',
  seaLegs: 'anchor',
  localWaters: 'turf',
  secondStream: 'undertow',
  breakers: 'storm',
  neapTide: 'level',
  mistressOfTheTide: 'moon',
  homePort: 'house',
  firmSeat: 'shield',
  spray: 'wave',
  catchBreath: 'endless',
  oneWithTheHorse: 'gallop',
  tireless: 'steps',
};
/* Statuses that the rulebook explains. All others come from a single card each. */
const COMMON: readonly StatusId[] = [
  'salt',
  'breach',
  'numb',
  'brittle',
  'stakes',
  'ward',
  'strength',
  'footing',
  'mending',
];
const statusSign = (id: StatusId) =>
  token(
    STATUS_ICONS[id],
    rules.HARMFUL.includes(id) ? 'harm' : COMMON.includes(id) ? 'help' : 'lasting',
  );
const statusTerm = (id: StatusId): Named => ({ ...texts.status[id], sign: statusSign(id) });

interface Button {
  do?: string;
  value?: string | number;
  label: string;
  classes?: string;
  disabled?: boolean;
  more?: string;
}
const button = ({ do: action, value = '', label, classes = '', disabled, more = '' }: Button) =>
  `<button type="button" class="${classes}" ${action ? `data-do="${action}" data-value="${value}"` : ''} ${disabled ? 'disabled' : ''} ${more}>${label}</button>`;
const mainButton = (action: string, label: string, value?: string | number, disabled = false) =>
  button({ do: action, label, value, disabled, classes: 'btn' });
const plainButton = (action: string, label: string, value?: string | number, disabled = false) =>
  button({ do: action, label, value, disabled, classes: 'btn plain' });

/* ---------- Hints that appear once ---------- */

export function currentLesson(): LessonId | null {
  if (ui.page !== 'campaign') return null;
  const [task] = run.tasks;
  const isDue: Record<LessonId, boolean> = {
    relic: !!task && 'relics' in task && task.relics.some(Boolean),
    cards: !!task && 'cards' in task && task.cards.length > 0,
    terp: !task && run.screen === 'terp',
    companion: !task && !run.restarted && run.screen === 'map' && run.companionsMet.length > 0,
    /* After the hints of the first fight, and only until one was called */
    call:
      !task &&
      run.screen === 'fight' &&
      chronicle.hints >= texts.hints.length &&
      run.companions.length > 0 &&
      !Object.keys(fight.cooldowns).length,
  };
  return keysOf(isDue).find((id) => isDue[id] && !chronicle.lessons.includes(id)) ?? null;
}
/* Without a mouse there is nothing to hover or to click with */
const isTouch = () => matchMedia('(hover: none)').matches;
const lessonText = (id: LessonId) =>
  isTouch() && (id === 'relic' || id === 'call') ? texts.touch[id] : texts.lessons[id];
const lessonHtml = (...ids: LessonId[]) => {
  const id = currentLesson();
  return id && ids.includes(id)
    ? `<div class="lesson" role="note">${icon('lantern')}<p>${escape(lessonText(id))}</p>${mainButton('learn', texts.understood, id)}</div>`
    : '';
};

/* ---------- What is true behind it ---------- */

const truthsAt = (...places: TruthPlace[]) =>
  keysOf(TRUTHS).filter((id) => TRUTHS[id].at.some((place) => places.includes(place)));
const atRelics = (ids: readonly (RelicId | null)[]) =>
  truthsAt(...ids.flatMap((id): TruthPlace[] => (id ? [`relic:${id}`] : [])));
const relicsForSale = () =>
  run.wares.flatMap((ware) => (ware.kind === 'relic' && !ware.sold ? [ware.relic] : []));
/* Everything of it that the page shows right now */
export function truthsHere(): TruthId[] {
  if (ui.page === 'prologue') return truthsAt('prologue');
  if (ui.page !== 'campaign' || run.restarted) return [];
  const [task] = run.tasks;
  if (task) return 'relics' in task ? atRelics(task.relics) : [];
  switch (run.screen) {
    case 'event':
      return run.event ? truthsAt(`event:${run.event}`) : [];
    case 'fight':
      return truthsAt(...rules.living().map(({ id }): TruthPlace => `enemy:${id}`));
    case 'merchant':
      return atRelics(relicsForSale());
    case 'terp':
      return truthsAt('terp');
    case 'turningPoint':
      return truthsAt(`turningPoint:${run.chapter}`);
    default:
      return [];
  }
}
const isIsle = (id: TruthId | IsleId): id is IsleId => id in ISLES;
const truthOf = (id: TruthId | IsleId) =>
  isIsle(id)
    ? { name: texts.isles[id].title, text: texts.isles[id].lore, kind: 'history' as const }
    : { ...texts.truths[id], kind: TRUTHS[id].kind };
/* The picture with its original, for those that have one */
function originalHtml(id: TruthId | IsleId) {
  const original = ORIGINAL_IDS.find((other) => other === id);
  return original
    ? `<figure class="original">${truthPicture(original)}<figcaption>${escape(texts.originals[original])}</figcaption></figure>`
    : '';
}
const truthSign = (kind: 'history' | 'legend') =>
  kind === 'history' ? token('book', 'help') : token('ghost', 'lasting');
/* The longer text, closed until somebody wants it. Halligen have none. */
function moreHtml(id: TruthId | IsleId) {
  if (isIsle(id)) return '';
  const { more, sources } = texts.truth;
  const links = SOURCES[id].map(
    (url) =>
      `<a href="${url}" target="_blank" rel="noopener">${new URL(url).hostname.replace('www.', '')}</a>`,
  );
  return `<details class="more"><summary>${more}</summary>${each(texts.truths[id].more.split('\n'), (part) => `<p>${escape(part)}</p>`)}<p class="sources">${sources}: ${links.join(', ')}</p></details>`;
}
const truthButtons = (ids: readonly (TruthId | IsleId)[]) =>
  ids.length
    ? `<div class="truths">${each(ids, (id) =>
        button({
          do: 'truth',
          value: id,
          classes: 'truth',
          label: `${icon('book')}<span>${texts.truth.title}: <b>${escape(truthOf(id).name)}</b></span>`,
        }),
      )}</div>`
    : '';
/* Only the icon, where there is no room for more */
const truthMark = (ids: readonly TruthId[]) =>
  each(ids, (id) => {
    const { title } = texts.truth;
    const { name } = truthOf(id);
    return button({
      do: 'truth',
      value: id,
      classes: 'truth-mark',
      label: icon('book'),
      more: `aria-label="${title}: ${escape(name)}" ${tip(title, name)}`,
    });
  });
function truthHtml() {
  const { name, text, kind } = truthOf(ui.truth);
  return sheet(
    name,
    text,
    `${moreHtml(ui.truth)}<div class="row left">${mainButton('close', texts.common.close)}</div>`,
    '',
    `<p class="truth-kind">${truthSign(kind)} ${texts.truth.title}: <b>${texts.truth[kind]}</b></p>${originalHtml(ui.truth)}`,
  );
}

/* ---------- Cards ---------- */

const onlyEnemy = () => {
  const enemies = rules.living();
  return enemies.length === 1 ? at(enemies, 0) : null;
};
/* live: with everything that changes the values right now */
function cardText(copy: Offer, live: boolean) {
  const card = CARDS[copy.id];
  const values = copy.upgraded ? card.upgraded : card.values;
  const momentum = live && !card.momentum ? fight.momentum : 0;
  const now = (value: number, result: number) =>
    result === value
      ? String(value)
      : `<span class="${result > value ? 'better' : 'worse'}">${result}</span>`;
  const tide = (name: string, isNow: boolean, classes: string) => (_: string, text: string) =>
    `<span class="${classes} ${live && isNow ? 'on' : ''}">${name}: ${text}</span>`;
  const flood = live && rules.isFlood();
  const ebb = live && rules.isEbb();
  let text = escape(texts.cards[copy.id].text)
    .replace(/\{([db]?)(\d)\}/g, (_, kind: string, index: string) => {
      const value = at(values, Number(index));
      if (!live || !kind) return String(value);
      const result =
        kind === 'd'
          ? rules.attackValue(value + momentum, card.aimed ? onlyEnemy() : null)
          : rules.blockValue(value);
      return now(value, result);
    })
    .replace(/\[E:(.*?)\]/g, tide(texts.card.ebb, ebb, 'at-ebb'))
    .replace(/\[F:(.*?)\]/g, tide(texts.card.flood, flood, 'at-flood'))
    .replace(/\[G:(.*?)\]/g, tide(texts.card.gallop, live && rules.isGallop(), 'at-gallop'));
  if (live && copy.id === 'dykeBreach') text += ` (${rules.attackValue(fight.block, onlyEnemy())})`;
  if (live && copy.id === 'driftwoodClub')
    text += ` (${rules.attackValue(at(values, 0) + Math.min(10, run.wood) + momentum, onlyEnemy())})`;
  if (live && card.momentum === 'first' && fight.momentum) text += ` (+${fight.momentum})`;
  if (live && card.scales) {
    const value = card.scales(values);
    const result =
      card.momentum === 'none'
        ? value
        : card.type === 'attack'
          ? rules.attackValue(value, card.aimed ? onlyEnemy() : null)
          : rules.blockValue(value);
    text += ` (${result})`;
  }
  return text + (card.fades ? ` ${texts.card.fades}` : '');
}
/* Explains the words that the text of the card uses */
function cardTerms({ id }: Offer): Named[] {
  const { text } = texts.cards[id];
  const { block, loot, chime, undertow, momentum, gallop, fades, ebb, flood } = texts.terms;
  const uses = (word: string) => new RegExp(`\\b${word}\\b(?!-)`, 'i').test(text);
  return [
    ...[
      { ...block, sign: token('shield') },
      { ...loot, sign: token('coin') },
      { ...chime, sign: token('bell') },
      { ...undertow, sign: token('undertow') },
      { ...momentum, sign: token('gallop') },
    ].filter(({ name }) => uses(name)),
    ...(CARDS[id].fades || uses(fades.name) ? [{ ...fades, sign: token('fades') }] : []),
    ...(text.includes('[E:') ? [ebb] : []),
    ...(text.includes('[F:') ? [flood] : []),
    ...(text.includes('[G:') || uses(gallop.name) ? [gallop] : []),
    ...keysOf(STATUS_ICONS)
      .filter(
        (status) =>
          CARDS[id].gives?.includes(status) ||
          (COMMON.includes(status) &&
            (uses(texts.status[status].name) || (status === 'stakes' && uses(texts.oneStake)))),
      )
      .map(statusTerm),
  ];
}
/* Rarity and class, in words */
function cardKind({ id }: Offer): string {
  const { rarity, class: cardClass, type } = CARDS[id];
  const { rarities, anyClass, made, useless } = texts.card;
  const line = (name: string, text: string) =>
    `<div class="card-kind rare-${rarity}"><b>${escape(name)}</b>, ${escape(text)}</div>`;
  if (type === 'burden') return line(texts.card.burden, useless);
  if (cardClass === 'none') return line(made.name, made.text);
  const name = cardClass === 'any' ? anyClass : texts.heroes[cardClass].name;
  return line(rarities[rarity as keyof typeof rarities], name);
}
interface CardOptions {
  do?: string;
  value?: string | number;
  live?: boolean;
  classes?: string;
  style?: string;
  /* Instead of the terms, as HTML */
  tip?: string;
}
const TYPE_ICONS: Record<(typeof CARDS)[CardId]['type'], IconId> = {
  attack: 'blade',
  skill: 'shield',
  power: 'fire',
  burden: 'sack',
};
const cardPicture = (id: CardId) =>
  `<svg viewBox="0 0 160 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${CARD_ART[id]}</svg>`;
function cardHtml(copy: Offer & { free?: boolean }, options: CardOptions = {}) {
  const card = CARDS[copy.id];
  const cost = options.live ? rules.costNow({ key: 0, ...copy }) : rules.costOf(copy);
  const tag = options.do ? 'button' : 'div';
  const action = options.do
    ? `type="button" data-do="${options.do}" data-value="${options.value ?? ''}"`
    : '';
  return `<${tag} class="card ${card.class} ${card.type} rare-${card.rarity} ${copy.upgraded ? 'upgraded' : ''} ${options.classes ?? ''}" style="${options.style ?? ''}" data-card="${copy.id}" ${action} data-tip="${escape(cardKind(copy) + (options.tip ?? tipLines(cardTerms(copy))))}">
    ${card.cost >= 0 ? `<span class="cost ${cost < card.cost ? 'cheaper' : ''}">${cost}</span>` : ''}
    <span class="card-name">${escape(texts.cards[copy.id].name)}${copy.upgraded ? '+' : ''}</span>
    <span class="card-art">${cardPicture(copy.id)}</span>
    ${card.gives ? `<span class="gives">${each(card.gives, statusSign)}</span>` : ''}
    <i class="gem"></i>
    <span class="card-text"><span>${cardText(copy, options.live ?? false)}</span></span>
    <span class="card-type ">${icon(TYPE_ICONS[card.type])}${texts.card[card.type]}</span></${tag}>`;
}

/* ---------- Relics, brews and status ---------- */

const relicHtml = (id: RelicId) =>
  `<span class="relic rarity-${RELICS[id].rarity}" tabindex="0" ${tipFor(texts.relics[id])}>${relicPicture(id)}</span>`;
const itemHtml = ({ name, text }: Named, image: string, options: Omit<Button, 'label'> = {}) =>
  button({
    ...options,
    classes: 'item',
    label: `${image}<b>${escape(name)}</b>${escape(text)}`,
  });
const relicItem = (id: RelicId, options?: Omit<Button, 'label'>) =>
  itemHtml(
    texts.relics[id],
    `<span class="rarity-${RELICS[id].rarity}">${relicPicture(id)}</span>`,
    options,
  );
const brewItem = (id: BrewId, options?: Omit<Button, 'label'>) =>
  itemHtml(texts.brews[id], brewPicture(id), options);
/* With only one of these, the number says nothing. */
const WITHOUT_ONE: readonly StatusId[] = [
  'goldenRing',
  'reverb',
  'eternalTone',
  'nimble',
  'blackSails',
];
const statusHtml = (status: rules.Status) =>
  each(Object.entries(status) as [StatusId, number][], ([id, value]) => {
    if (!value) return '';
    const { name } = texts.status[id];
    const number = value === 1 && WITHOUT_ONE.includes(id) ? '' : ` ${value}`;
    return `<span class="${rules.HARMFUL.includes(id) ? 'bad' : ''}" ${tipFor(statusTerm(id))}>${statusSign(id)}<em>${name}</em>${number}</span>`;
  });

/* ---------- Bar at the top ---------- */

function barHtml() {
  const { bar } = texts;
  const stat = (term: Named, image: IconId, value: string | number) =>
    `<span class="stat" ${tipFor(term)}>${icon(image)}${value}</span>`;
  const lanterns = Array.from({ length: run.maxLanterns }, (_, i) =>
    icon('lantern', i < run.lanterns ? '' : 'out'),
  );
  const brews = each(run.brews, (id, i) => {
    const { name, text } = texts.brews[id];
    const hint = rules.inFight() ? (isTouch() ? texts.touch : bar).drink : bar.onlyInFight;
    return button({
      do: 'drink',
      value: i,
      label: brewPicture(id),
      classes: 'brew',
      disabled: !rules.inFight(),
      more: `aria-label="${escape(name)}" ${tip(name, `${text} ${hint}`)}`,
    });
  });
  const water = rules.waterLevel();
  const level = rules.isNight()
    ? stat(at(texts.lastNight.water, water), 'level', `${water + 1}/3`)
    : '';
  return `<header><span class="chapter">${run.chapter}. ${rules.isNight() ? texts.lastNight.name : at(texts.chapters, run.chapter - 1)}</span>
    ${level}${stat(bar.life, 'heart', `${run.life}/${run.maxLife}`)}${stat(bar.thalers, 'coin', run.thalers)}${stat(bar.wood, 'wood', run.wood)}
    <span class="stat lanterns" ${tipFor(bar.lanterns)}>${lanterns.join('')}</span>
    ${button({ do: 'open', value: 'deck', classes: 'stat', label: `${icon('cards')}<span class="wordy">${bar.deck(run.deck.length)}</span><span class="brief" data-count="${run.deck.length}"></span>` })}
    ${button({ do: 'open', value: 'settings', classes: 'stat', label: icon('menu'), more: `aria-label="${texts.common.menu}"` })}</header>
    <div class="relics">${each(run.relics, relicHtml)}<span class="gap"></span>${brews}</div>`;
}

/* ---------- Fight ---------- */

const statusList = (status: rules.Status) =>
  (Object.entries(status) as [StatusId, number][])
    .map(([id, value]) => `${value} ${texts.status[id].name}`)
    .join(', ');
function moveText(move: Move) {
  const { moves } = texts.fight;
  const parts = [
    move.turnsTide && moves.turnsTide,
    move.damage && moves.attacks(move.hits ?? 1),
    move.block && moves.block,
    move.heals && moves.heals,
    move.player && moves.player(statusList(move.player)),
    move.self && moves.self(statusList(move.self)),
    move.allies && moves.allies(statusList(move.allies)),
    move.adds && moves.adds(move.count ?? 1, texts.cards[move.adds].name),
    move.summons && moves.summons,
  ];
  return parts.filter(Boolean).join('. ') + '.';
}
function intentHtml(enemy: rules.Enemy) {
  if (rules.isOmen('denseFog') && fight.turn === 1)
    return `<div class="intent" ${tipFor(texts.fight.fog)}>?</div>`;
  const move = rules.moveOf(enemy);
  const name = at(
    texts.enemies[enemy.id].moves,
    enemy.move + (enemy.raging ? ENEMIES[enemy.id].moves.length : 0),
  );
  const damage = move.damage
    ? `<span class="strike">${icon('blade')} ${rules.enemyDamage(enemy, move.damage)}${move.hits ? `×${move.hits}` : ''}</span>`
    : '';
  const signs: [unknown, IconId][] = [
    [move.block, 'shield'],
    [move.adds, 'sack'],
    [move.heals, 'heart'],
    [move.summons, 'note'],
    [move.turnsTide, 'wave'],
  ];
  const given = { ...move.player, ...move.self, ...move.allies };
  const statuses = keysOf(STATUS_ICONS).filter((id) => given[id]);
  return `<div class="intent" ${tip(name, moveText(move))}>${damage}${each(signs, ([shown, id]) => (shown ? icon(id) : ''))}${each(statuses, statusSign)}</div>`;
}
function enemyTraits(enemy: rules.Enemy) {
  const { floodBonus, ebbBonus, rage } = ENEMIES[enemy.id];
  const percent = (share: number) => Math.round(share * 100);
  return (
    [
      floodBonus && texts.fight.floodBonus(percent(floodBonus)),
      ebbBonus && texts.fight.ebbBonus(percent(ebbBonus)),
      rage && !enemy.raging && texts.fight.rages,
    ]
      .filter(Boolean)
      .join(' ') || texts.fight.ordinary
  );
}
const lifeHtml = (life: number, max: number, block: number) =>
  `<div class="life ${block ? 'guarded' : ''}"><i style="width:${(life / max) * 100}%"></i><span>${life} / ${max}</span></div>`;
const blockHtml = (block: number) =>
  block ? `<div class="block-badge" ${tipFor(texts.terms.block)}>${block}</div>` : '';

/* In the water, the figure sinks in, and its reflection shows. */
const standing = (figure: string) =>
  `<div class="reflection">${figure}</div><div class="ripples"><i></i><i></i></div><div class="body">${figure}</div><div class="foam"></div>`;
/* Whether a card waits for the enemy that it is meant for */
function isAiming() {
  const card = ui.selected === null ? undefined : fight.hand[ui.selected];
  return !!card && CARDS[card.id].aimed;
}
function enemyHtml(enemy: rules.Enemy) {
  const kind = ENEMIES[enemy.id];
  const { name } = texts.enemies[enemy.id];
  return `<div class="figure ${kind.rank ? 'big' : ''} ${isAiming() ? 'targetable' : ''} ${ui.marked === enemy.key ? 'marked' : ''}" data-key="${enemy.key}" data-do="target" data-value="${enemy.key}">
    <div class="stand" style="--tall:${spriteHeight(kind.sprite).toFixed(3)}"><div class="picture" ${tip(name, enemyTraits(enemy))}>${standing(sprite(kind.sprite, kind.colours))}${blockHtml(enemy.block)}</div>${intentHtml(enemy)}${isAiming() ? '' : truthMark(truthsAt(`enemy:${enemy.id}`))}</div>
    ${lifeHtml(enemy.life, enemy.maxLife, enemy.block)}<div class="figure-name">${escape(name)}</div><div class="status">${statusHtml(enemy.status)}</div></div>`;
}
function playerHtml() {
  const { loot, chime, undertow, momentum } = texts.terms;
  const dots = (lit: number, all: number) =>
    Array.from({ length: all }, (_, i) => `<i class="${i < lit ? 'on' : ''}"></i>`).join('');
  const resources =
    (run.hero === 'ringer' || fight.chime
      ? `<span class="chime" ${tipFor(chime)}>${dots(fight.chime, rules.MAX_CHIME)}</span>`
      : '') +
    (run.hero === 'wrecker' || fight.loot
      ? `<span ${tipFor(loot)}>${loot.name} ${fight.loot}</span>`
      : '') +
    (run.hero === 'pilot' || fight.undertow
      ? `<span ${tipFor(undertow)}>${undertow.name} ${fight.undertow}</span>`
      : '') +
    (run.hero === 'rider' || fight.momentum
      ? `<span class="momentum ${rules.isGallop() ? 'gallop' : ''}" ${tipFor(momentum)}>${rules.isGallop() ? texts.card.gallop : momentum.name} ${fight.momentum}${dots(fight.played, rules.CARDS_TO_KEEP)}</span>`
      : '');
  const companions = each(run.companions, (id) => {
    const { name, text } = texts.companions[id];
    const { pause } = COMPANIONS[id];
    const left = fight.cooldowns[id] ?? 0;
    const [firstName = name] = name.split(/[ ,]/);
    return button({
      do: 'call',
      value: id,
      label: `${companionPicture(id)}<em>${firstName}</em><small>${left ? texts.fight.resting(left) : texts.fight.ready}</small>`,
      disabled: left > 0,
      more: `aria-label="${escape(name)}" ${tipOf([
        { name, text: `${text} ${texts.fight.pause(pause)}` },
        left ? texts.fight.restingTip(left) : (isTouch() ? texts.touch : texts.fight).readyTip,
      ])}`,
    });
  });
  return `<div class="figure hero" data-key="player">${resources && `<div class="resources">${resources}</div>`}<div class="companions">${companions}</div>
    <div class="picture">${standing(heroFigure(run.hero))}${blockHtml(fight.block)}</div>${lifeHtml(run.life, run.maxLife, fight.block)}
    <div class="figure-name">${texts.heroes[run.hero].name}</div><div class="status">${statusHtml(fight.status)}</div></div>`;
}
function handHtml() {
  const middle = (fight.hand.length - 1) / 2;
  let added = 0;
  const cards = each(fight.hand, (copy, i) => {
    const offset = i - middle;
    const isNew = !ui.shownHand.has(copy.key);
    const classes = [
      !rules.isPlayable(copy) && 'unplayable',
      ui.selected === i && 'selected',
      isNew && 'drawn',
    ];
    const style = `--tilt:${(offset * 1.8).toFixed(1)};--drop:${(offset * offset * 1.3).toFixed(1)};${isNew ? `animation-delay:${added++ * 45}ms` : ''}`;
    return cardHtml(copy, {
      do: 'play',
      value: i,
      live: true,
      classes: classes.filter(Boolean).join(' '),
      style,
    });
  });
  return `<div class="hand" style="--cards:${Math.max(2, fight.hand.length)}">${cards}</div>`;
}
function fightHtml() {
  const { fight: t, hints } = texts;
  const pile = (name: Exclude<Dialog, null>, label: string, count: number) =>
    button({ do: 'open', value: name, classes: 'pile', label: `${label} ${count}` });
  const hint =
    chronicle.hints < hints.length
      ? `<div class="hint"><span>${isTouch() && chronicle.hints === 1 ? texts.touch.playing : at(hints, chronicle.hints)}</span>${mainButton('hint', chronicle.hints < hints.length - 1 ? texts.common.next : texts.understood)}</div>`
      : lessonHtml('call');
  return `<div class="battle">
    <div class="tide-bar" ${tipFor(t.tide)}>${icon('wave')}<b>${fight.flood ? texts.card.flood : texts.card.ebb}</b><span class="dots">${'<i></i>'.repeat(Math.max(0, fight.tideLeft))}</span>${rules.canCallTide() ? plainButton('sluice', t.turnTide) : rules.canOpenSluice() ? plainButton('sluice', t.sluice) : ''}</div>
    ${hint}
    <div class="field">${playerHtml()}<div class="enemies">${each(rules.living(), enemyHtml)}</div></div>
    <div class="bottom">
      <div class="energy"><div class="orb ${fight.energy ? '' : 'empty'}" ${tipFor(t.energy)}>${fight.energy}</div>${pile('drawPile', t.drawPile, fight.drawPile.length)}</div>
      ${handHtml()}
      <div class="turn">${pile('discard', t.discard, fight.discard.length)}${fight.faded.length ? pile('faded', t.faded, fight.faded.length) : ''}${mainButton('endTurn', t.end, '', ui.busy)}</div>
    </div></div>`;
}

/* ---------- Map ---------- */

const PLACES = ['fight', 'event', 'monster', 'merchant', 'campfire', 'chest'] as const;
/* Positions in percent. The places are a little out of line, so that it looks less like a table. */
const placeX = (row: number) => 5 + row * 8.7;
const placeY = (row: number, column: number) =>
  12 + column * 19 + (((row * 7 + column * 13) % 9) - 4);
const BOSS_Y = 50;

function pathHtml() {
  const open = rules.targets();
  const next = rules.nextRow();
  const visited = (row: number, column: number) =>
    run.path.some(([r, c]) => r === row && c === column);
  let ground = '';
  let lines = '';
  let places = '';
  const { isle } = run;
  const chart = rules.isNight() ? NIGHT_CHART : run.chapter;
  /* Slightly bent, like drawn by hand */
  const line = (row: number, y1: number, y2: number, walked: boolean) => {
    const bend = ((row * 5 + Math.round(y1)) % 7) - 3;
    const way = `M${placeX(row)} ${y1}Q${placeX(row + 0.5)} ${(y1 + y2) / 2 + bend} ${placeX(row + 1)} ${y2}`;
    lines += `<path d="${way}" class="${walked ? 'walked' : ''}" vector-effect="non-scaling-stroke"/>`;
  };
  run.map.forEach((places_, row) => {
    places_.forEach((place, column) => {
      const y = placeY(row, column);
      const seed = run.chapter * 3 + row * 5 + column * 11;
      if (!place) {
        if (isle?.at.join() === [row, column].join()) return;
        ground += chartMark(chart, placeX(row), y, seed);
        return;
      }
      ground += bank(chart, placeX(row), y, seed);
      if (row === rules.ROWS - 1) line(row, y, BOSS_Y, false);
      for (const to of place.next)
        line(row, y, placeY(row + 1, to), visited(row, column) && visited(row + 1, to));
      const isOpen = row === next && open.includes(column);
      const isReachable = ui.layingBoardwalk && row === next && !isOpen;
      const name = texts.places[place.kind];
      const classes = [
        visited(row, column) && 'visited',
        isOpen && 'open',
        isReachable && 'reachable',
      ];
      places += button({
        do: isOpen || isReachable ? 'go' : undefined,
        value: column,
        label: icon(place.kind),
        classes: `place ${place.kind} ${classes.filter(Boolean).join(' ')}`,
        more: `style="left:${placeX(row)}%;top:${y}%" aria-label="${name.name}" ${isOpen || isReachable ? '' : 'tabindex="-1"'} ${tipFor(name)}`,
      });
    });
  });
  if (isle) {
    const [x, y] = [placeX(isle.at[0]), placeY(...isle.at)];
    const isOpen = isle.state === 'open';
    const name = isOpen ? texts.map.isle : { name: texts.isles[isle.id].title, text: '' };
    ground += hallig(x, y, isOpen);
    lines += `<path d="M${placeX(isle.from[0])} ${placeY(...isle.from)}L${x} ${y}" class="ford ${isOpen ? '' : 'walked'}" vector-effect="non-scaling-stroke"/>`;
    places += button({
      do: isOpen ? 'goToIsle' : undefined,
      label: icon('isle'),
      classes: `place isle ${isOpen ? 'open' : 'visited'}`,
      more: `style="left:${x}%;top:${y}%" aria-label="${escape(name.name)}" ${isOpen ? '' : 'tabindex="-1"'} ${tipFor(name)}`,
    });
  }
  ground += bank(chart, placeX(rules.ROWS), BOSS_Y, 0);
  const bossOpen = open[0] === 'boss';
  const boss = texts.enemies[rules.bossOfChapter()].name;
  places += button({
    do: bossOpen ? 'go' : undefined,
    value: 'boss',
    label: icon('boss'),
    classes: `place boss ${bossOpen ? 'open' : ''}`,
    more: `style="left:${placeX(rules.ROWS)}%;top:${BOSS_Y}%" aria-label="${escape(boss)}" ${bossOpen ? '' : 'tabindex="-1"'} ${tip(boss, texts.map.boss)}`,
  });
  return `<div class="scroller"><div class="path">${chartBackground(chart)}${ground}<svg class="lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>${places}</div></div>`;
}
function mapHtml() {
  const { map: t } = texts;
  const balance = Math.max(4, Math.min(96, 50 + (run.sea - run.coast) * 11));
  const section = (title: string, content: string) =>
    `<section><h3>${title}</h3>${content}</section>`;
  const companions = each(run.companionsMet, (id) => {
    const { name, text, about } = texts.companions[id];
    const isAlong = run.companions.includes(id);
    return button({
      do: 'takeAlong',
      value: id,
      label: `${companionPicture(id)}<span><span class="between"><b>${escape(name)}</b>${isAlong ? `<small>${t.along}</small>` : ''}</span>${escape(text)}</span>`,
      classes: isAlong ? 'on' : '',
      more: tip(name, about),
    });
  });
  const along = run.companions.length;
  const room = rules.companionRoom();
  const canChange = run.companionsMet.length > along;
  const companionsNow = `${t.companionsAlong(along, room)}${canChange ? `, ${(isTouch() ? texts.touch : t)[along < room ? 'addCompanion' : 'changeCompanion']}` : ''}.`;
  const buildings = run.buildings.map(
    (id) => `<span ${tipFor(texts.buildings[id])}>${texts.buildings[id].name}</span>`,
  );
  const omen = texts.omens[run.omen];
  const boardwalk = button({
    do: 'boardwalk',
    label: t.boardwalk(run.boardwalks),
    classes: ui.layingBoardwalk ? 'on' : '',
  });
  return `<div class="map">${pathHtml()}<div class="side">
    ${run.isle?.state === 'open' ? section(t.isleTitle, `<p class="along">${t.isleText}</p>`) : ''}
    ${section(
      t.way,
      `<div class="scales" ${tipFor(t.scales)}><i style="left:${balance}%"></i></div>
      <div class="between"><span>${t.coast(run.coast)}</span><span>${t.sea(run.sea)}</span></div>
      <div ${tipFor(t.shards)}>${t.shardCount(run.shards)}</div>`,
    )}
    ${companions && section(t.companions, `${lessonHtml('companion')}<p class="along">${companionsNow}</p><div class="list">${companions}</div>`)}
    ${section(t.places, `<div class="legend">${each(PLACES, (kind) => `<span>${icon(kind)} ${texts.places[kind].name}</span>`)}</div>`)}
    ${section(
      t.terp,
      `<div class="list"><span ${tipFor(omen)}>${t.omen}: <b>${omen.name}</b></span>${buildings.length ? `<span>${buildings.join(', ')}</span>` : ''}${run.boardwalks > 0 ? boardwalk : ''}</div>`,
    )}</div></div>`;
}

/* ---------- Places with text and choices ---------- */

const banner = (drawing: string, size = '320 80') =>
  drawing &&
  `<svg class="banner" viewBox="0 0 ${size}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${drawing}</svg>`;
const sheet = (title: string, text: string, more = '', picture = '', above = '', beside = '') =>
  `<div class="center"><div class="sheet">${banner(picture)}${above}<div class="heading"><h2>${escape(title)}</h2>${beside}</div><div class="prose">${escape(text)}</div>${more}</div></div>`;
const wideSheet = (content: string, kind = '') =>
  `<div class="center"><div class="sheet wide ${kind}">${content}</div></div>`;
const next = (action: string) =>
  `<div class="row left">${mainButton(action, texts.common.next)}</div>`;

const SIGN_ICONS: Record<SignId, IconId> = {
  life: 'heart',
  maxLife: 'maxLife',
  thalers: 'coin',
  wood: 'wood',
  coast: 'dyke',
  sea: 'wave',
  shards: 'shard',
  relic: 'relic',
  brew: 'bottle',
  card: 'card',
  upgrade: 'upgrade',
  remove: 'remove',
  double: 'double',
  burden: 'sack',
  luck: 'dice',
  fight: 'monster',
  water: 'level',
};
/* What a decision brings at a glance. The text beside it says the same, so screen readers skip it. */
function signsHtml({ companion, ...signs }: Signs) {
  const list = each(keysOf(SIGN_ICONS), (id) => {
    const amount = signs[id];
    if (amount === undefined) return '';
    const isLoss = id === 'burden' || amount === '-' || Number(amount) < 0;
    const isOpen = amount === '?' || id === 'luck' || id === 'fight' || id === 'water';
    /* One card or relic needs no number */
    const isPlain =
      id === 'luck' || (amount === 1 && id !== 'coast' && id !== 'sea' && id !== 'water');
    const number =
      typeof amount === 'string'
        ? amount.replace('-', '−')
        : `${amount < 0 ? '−' : '+'}${Math.abs(amount)}`;
    return `<span class="sign ${isOpen ? 'open' : isLoss ? 'loss' : 'gain'}">${icon(SIGN_ICONS[id])}${isPlain ? '' : number}</span>`;
  });
  return list || companion
    ? `<span class="signs" aria-hidden="true">${list}${companion ? companionPicture(companion) : ''}</span>`
    : '';
}
interface ChoiceHtml {
  label: string;
  signs: Signs;
  hint: string;
  possible: boolean;
}
const choicesHtml = (action: string, list: ChoiceHtml[]) =>
  `<div class="choices">${each(list, ({ label, hint, possible, signs }, i) =>
    button({
      do: action,
      value: i,
      disabled: !possible,
      label: `<span><b>${escape(label)}</b>${hint && `<small>${escape(hint)}</small>`}</span>${signsHtml(signs)}`,
    }),
  )}</div>`;

function decisionHtml(
  { title, text, choices }: (typeof texts.events)['altar'],
  continueWith: string,
  picture: string,
  truths: readonly (TruthId | IsleId)[],
) {
  const { outcome } = run;
  if (!outcome) {
    const list = rules.currentChoices().map((choice, i) => ({
      ...at(choices, i),
      signs: choice.signs,
      possible: !choice.can || choice.can(),
    }));
    return sheet(title, text, choicesHtml('choose', list), picture, '', truthButtons(truths));
  }
  const names = run.swapped.map((id) => texts.cards[id].name);
  const told = at(at(choices, outcome.choice).outcomes, outcome.text);
  return sheet(
    title,
    told.replace(/\{(\d)\}/g, (_, i: string) => at(names, Number(i))),
    next(continueWith),
    picture,
    '',
    truthButtons(truths),
  );
}
function campfireHtml() {
  const { campfire: t } = texts;
  const amount = Math.round(rules.restAmount());
  return sheet(
    t.title,
    t.text,
    choicesHtml('campfire', [
      {
        label: t.rest,
        hint: rules.canRest() ? t.restHint(amount) : t.noRest,
        signs: rules.canRest() ? { life: amount } : {},
        possible: rules.canRest(),
      },
      {
        label: t.sharpen,
        hint: t.sharpenHint,
        signs: { upgrade: 1 },
        possible: rules.cardsFor('upgrade').length > 0,
      },
      { label: t.leave, hint: '', signs: {}, possible: true },
    ]),
    campfirePicture(run.hero),
  );
}
function merchantHtml() {
  const { merchant: t } = texts;
  const wareHtml = (ware: rules.Ware, i: number) => {
    const affordable = run.thalers >= ware.price && rules.hasRoomFor(ware);
    const buy = { do: 'buy', value: i };
    const html =
      ware.kind === 'card'
        ? cardHtml(ware.card, buy)
        : ware.kind === 'relic'
          ? relicItem(ware.relic, buy)
          : brewItem(ware.brew, buy);
    return `<div class="ware ${ware.sold ? 'sold' : ''}">${html}<span class="price ${affordable ? '' : 'too-high'}">${icon('coin')}${ware.price}</span></div>`;
  };
  /* In a large window, cards and everything else have a row each */
  const shelf = (cards: boolean) =>
    `<div class="shelf">${each(run.wares, (ware, i) => ((ware.kind === 'card') === cards ? wareHtml(ware, i) : ''))}</div>`;
  const remove = plainButton(
    'payRemoval',
    t.remove(rules.removalPrice()),
    '',
    !rules.canPayRemoval(),
  );
  return `<div class="center market"><div class="stall">${banner(merchantPicture(run.hero))}<h2>${t.title}</h2></div><div class="wares">${shelf(true)}${shelf(false)}</div>${truthButtons(atRelics(relicsForSale()))}<div class="row">${rules.isOmen('barrenCoast') ? '' : remove}${mainButton('toMap', t.leave)}</div></div>`;
}
function terpHtml() {
  const { terp: t } = texts;
  const building = (id: BuildingId) => {
    const isBuilt = rules.hasBuilding(id);
    const { name, text } = texts.buildings[id];
    return button({
      do: 'build',
      value: id,
      disabled: !rules.canBuild(id),
      classes: isBuilt ? 'built' : '',
      label: `${buildingPicture(id)}<b><span>${name}</span><span>${isBuilt ? t.built : `${icon('wood')} ${BUILDINGS[id].cost}`}</span></b>${escape(text)}`,
    });
  };
  /* Rungholt has to be known before one can walk into its last night. */
  const hasFork = run.chapter + 1 === NIGHT_CHAPTER && chronicle.rungholt;
  return wideSheet(
    `${banner(terpPicture(run.buildings), '640 96')}<div class="between"><h2>${t.title}</h2>${truthButtons(truthsAt('terp'))}<b class="wood">${icon('wood')} ${t.wood(run.wood)}</b></div><p class="prose">${t.text}</p>${lessonHtml('terp')}
    <div class="buildings">${each(keysOf(BUILDINGS), building)}</div>
    ${hasFork ? `<div class="prose fork">${escape(texts.lastNight.fork)}</div>` : ''}
    <div class="row left">${mainButton('nextChapter', t.leave(at(texts.chapters, run.chapter)))}${hasFork ? mainButton('nextChapter', t.leave(texts.lastNight.name), 'night') : ''}</div>`,
    'broad town',
  );
}
function endHtml() {
  const { end: t } = texts;
  const isWon = run.ending !== null && run.ending !== 'death';
  const { name, text } = isWon ? texts.endings[run.ending as EndingId] : t.death;
  const stat = (value: number, label: string) => `<span><b>${value}</b> ${label}</span>`;
  const { fights, turns, best } = run.stats;
  return sheet(
    name,
    text,
    `<div class="totals">${stat(fights, t.fights)}${stat(turns, t.turns)}${stat(best, t.best)}${stat(run.deck.length, t.cards)}</div>
    <p><b>${t.memories(ui.memories)}</b></p>${ui.unlocked.length ? `<p>${escape(t.unlocked(ui.unlocked.join(', ')))}</p>` : ''}
    ${isWon && run.storm < rules.MAX_STORM ? `<p>${t.storm(run.storm + 1, texts.heroes[run.hero].name)}</p>` : ''}
    ${mainButton('finish', t.home)}`,
  );
}

/* Whoever was left behind in the last night has left a trace on the drowned market. */
function eventTexts(id: EventId) {
  const event = texts.events[id];
  if (id !== 'market' || run.way !== 'night') return event;
  const traces = keysOf(texts.lastNight.traces).filter((who) => !run.companionsMet.includes(who));
  return {
    ...event,
    text: [event.text, ...traces.map((who) => texts.lastNight.traces[who])].join('\n\n'),
  };
}
const SCREENS: Record<rules.Screen, () => string> = {
  map: mapHtml,
  fight: fightHtml,
  event: () =>
    run.event
      ? decisionHtml(
          eventTexts(run.event),
          'toMap',
          eventPicture(run.event, run.hero),
          truthsAt(`event:${run.event}`),
        )
      : '',
  isle: () =>
    run.isle
      ? decisionHtml(texts.isles[run.isle.id], 'leaveIsle', islePicture(run.isle.id, run.hero), [
          run.isle.id,
        ])
      : '',
  turningPoint: () =>
    decisionHtml(
      rules.isNight()
        ? { ...at(texts.turningPoints, run.chapter - 1), text: texts.lastNight.morning }
        : at(texts.turningPoints, run.chapter - 1),
      'toTerp',
      turningPointPicture(run.chapter, run.hero),
      truthsAt(`turningPoint:${run.chapter}`),
    ),
  campfire: campfireHtml,
  merchant: merchantHtml,
  terp: terpHtml,
  end: endHtml,
};

/* ---------- Before a campaign ---------- */

function setupHtml() {
  const { setup: t } = texts;
  const { hero, storm, omens, omen } = ui.setup;
  const heroes = each(keysOf(HEROES), (id) => {
    const { name, text } = texts.heroes[id];
    const about = isUnlocked(id)
      ? `${escape(text)} <b>${t.life(HEROES[id].life)}</b>`
      : t.locked[id];
    return button({
      do: 'hero',
      value: id,
      disabled: !isUnlocked(id),
      classes: hero === id ? 'on' : '',
      label: `${heroPicture(id)}<h3>${name}</h3><span>${about}</span>`,
    });
  });
  const omenButtons = each(omens, (id) =>
    button({
      do: 'omen',
      value: id,
      classes: omen === id ? 'on' : '',
      label: `<b>${texts.omens[id].name}</b>${escape(texts.omens[id].text)}`,
    }),
  );
  const highest = chronicle.storms[hero];
  const stormText = storm
    ? texts.storms.slice(1, storm + 1).join('. ') + '.'
    : highest
      ? `${at(texts.storms, 0)}.`
      : t.stormLocked;
  const step = (by: number, label: string, sign: string, disabled: boolean) =>
    button({
      do: 'storm',
      value: by,
      label: sign,
      disabled,
      classes: 'btn plain',
      more: `aria-label="${label}"`,
    });
  return wideSheet(
    `<h2>${t.title}</h2><div class="heroes">${heroes}</div><h3>${t.omens}</h3><div class="omens">${omenButtons}</div>
    <div class="storm">${step(-1, t.lower, '−', !storm)}<b>${t.storm(storm)}</b>${step(1, t.raise, '+', storm >= highest)}<span>${stormText}</span></div>
    <div class="row left">${mainButton('begin', t.go)}${plainButton('home', texts.common.back)}</div>${isRunning() ? `<p>${t.endsRun}</p>` : ''}`,
    'setup',
  );
}

export const pageHtml = () =>
  ui.page === 'campaign'
    ? `${barHtml()}<div class="page">${SCREENS[run.screen]()}</div>`
    : `<div class="page">${ui.page === 'setup' ? setupHtml() : sheet(texts.setup.prologue, texts.prologue, truthButtons(truthsAt('prologue')) + next('resume'))}</div>`;

/* ---------- Dialogs ---------- */

/* A few cards are shown larger where the window has room for it */
const deckSize = (cards: readonly unknown[]) => (cards.length > 14 ? '' : 'few');
const byName = (a: Offer, b: Offer) =>
  texts.cards[a.id].name.localeCompare(texts.cards[b.id].name, texts.locale);
const pileHtml = (title: string, cards: readonly CardCopy[]) =>
  `<div class="center"><h2>${title}</h2><div class="deck ${deckSize(cards)}">${each(cards, (card) => cardHtml(card)) || `<p>${texts.piles.empty}</p>`}</div>${mainButton('close', texts.common.close)}</div>`;

function settingsHtml() {
  const { settings: t } = texts;
  const { sound, backgroundSound, fast } = chronicle;
  return sheet(
    t.title,
    '',
    `<div class="row left">${plainButton('sound', `${icon(sound ? 'soundOn' : 'soundOff')} ${t.sound(sound)}`)}${plainButton('backgroundSound', t.backgroundSound(backgroundSound))}${plainButton('speed', t.speed(fast))}${plainButton('hints', t.hints)}${plainButton('open', texts.rulebook.title, 'rules')}</div>
    <h3>${t.save}</h3><p>${t.saveText}</p><textarea id="code" spellcheck="false" aria-label="${t.code}" placeholder="${t.paste}"></textarea>
    <div class="row left">${plainButton('createCode', t.create)}${plainButton('loadCode', t.load)}</div>
    <div class="row left">${mainButton('close', texts.common.close)}${ui.page === 'campaign' && isRunning() ? plainButton('home', t.home) + plainButton('open', t.giveUp, 'giveUp') : ''}</div>`,
  );
}
/* What a level of the chronicle brings */
export const unlockedAt = (wanted: number): string[] => [
  ...keysOf(CARDS).flatMap((id) => (CARDS[id].level === wanted ? [texts.cards[id].name] : [])),
  ...keysOf(RELICS).flatMap((id) => (RELICS[id].level === wanted ? [texts.relics[id].name] : [])),
  ...keysOf(OMENS).flatMap((id) => (OMENS[id].level === wanted ? [texts.omens[id].name] : [])),
];
function chronicleHtml() {
  const { chronicle: t } = texts;
  const { memories, endings, isles, truths, wins, storms, achievements } = chronicle;
  const reached = level();
  const from = at(LEVELS, reached - 1);
  const to = LEVELS[reached];
  const entry = (isDone: boolean, name: string, text: string, picture: string) =>
    `<div class="${isDone ? '' : 'missing'}">${picture}<span><b>${escape(name)}</b>${escape(text)}</span></div>`;
  const endingEntries = each(keysOf(texts.endings), (id) => {
    const { name, text } = texts.endings[id];
    return endings.includes(id)
      ? entry(true, name, text.split('\n')[0] ?? '', endingPicture(id))
      : entry(false, t.untold, '', endingPicture(null));
  });
  const isleIds: IsleId[] = keysOf(ISLES);
  const isleEntries = each(isleIds, (id) =>
    isles.includes(id)
      ? entry(true, texts.isles[id].title, texts.isles[id].lore, isleView(id))
      : entry(false, t.unfound.name, t.unfound.text, isleView(null)),
  );
  const truthIds = keysOf(TRUTHS);
  const missing = truthIds.length - truths.length;
  const truthEntries = each(
    truthIds.filter((id) => truths.includes(id)),
    (id) => {
      const { name, text, kind } = truthOf(id);
      return `<div class="signed">${originalHtml(id)}${truthSign(kind)}<span><b>${escape(name)}</b><small>${texts.truth[kind]}</small>${escape(text)}${moreHtml(id)}</span></div>`;
    },
  );
  const floodEntries = each(FLOODS, ({ year, by }) => {
    const { name, text } = texts.floods[year];
    return by.some((id: TruthId) => truths.includes(id))
      ? `<li><b>${year}</b><span><b>${escape(name)}</b>${escape(text)}</span></li>`
      : `<li class="missing"><b>${year}</b><span>${t.unfoundFlood}</span></li>`;
  });
  const heroEntries = each(keysOf(HEROES), (id) =>
    entry(isUnlocked(id), texts.heroes[id].name, t.hero(wins[id], storms[id]), portrait(id)),
  );
  const achievementEntries = each(ACHIEVEMENT_IDS, (id) => {
    const isDone = achievements.includes(id);
    const { name, text } = texts.achievements[id];
    return entry(isDone, isDone ? `${name} ✓` : name, text, achievementPicture(id));
  });
  const goal =
    to === undefined
      ? t.complete
      : t.next(to - memories, unlockedAt(reached + 1).join(', ') || t.moreChoice);
  const progress = to === undefined ? 100 : ((memories - from) / (to - from)) * 100;
  return wideSheet(
    `<h2>${t.title}</h2><p><b>${t.level(reached, LEVELS.length)}</b>, ${t.memories(memories)} ${escape(goal)}</p>
    <div class="progress"><i style="width:${progress}%"></i></div>
    <h3>${t.endings}</h3><div class="entries told">${endingEntries}</div><h3>${t.isles(isles.length, isleIds.length)}</h3><div class="entries told">${isleEntries}</div>
    <h3>${t.truths(truths.length, truthIds.length)}</h3><p>${t.truthsIntro}${missing ? ` ${t.truthsLeft(missing)}` : ''}</p>${truthEntries && `<div class="entries truths-found">${truthEntries}</div>`}
    <h3>${t.floods}</h3><ol class="timeline">${floodEntries}</ol>
    <h3>${t.heroes}</h3><div class="entries medals">${heroEntries}</div>
    <h3>${t.achievements(achievements.length, ACHIEVEMENT_IDS.length)}</h3><div class="entries medals">${achievementEntries}</div>
    <div class="row left">${mainButton('close', texts.common.close)}</div>`,
    'broad',
  );
}
/* Uses the texts that also explain things during the game, so that both always say the same. */
function rulebookHtml() {
  const { rulebook: t, card, terms, bar } = texts;
  const entry = ({ name, text }: Named, sign: string) =>
    `<div class="signed">${sign}<span><b>${escape(name)}</b>${escape(text)}</span></div>`;
  const section = (title: string, entries: string, intro = '') =>
    `<h3>${escape(title)}</h3>${intro && `<p>${escape(intro)}</p>`}<div class="entries">${entries}</div>`;
  /* Each entry with the icon at the same place of the other list */
  const list = (entries: readonly Named[], signs: readonly string[]) =>
    each(entries, (named, i) => entry(named, at(signs, i)));
  const swatch = (classes: string) => `<i class="swatch card ${classes}"></i>`;
  const close = plainButton('close', texts.common.close);
  const rarities = each([1, 2, 3] as const, (rarity) =>
    entry({ name: card.rarities[rarity], text: t.frames[rarity] }, swatch(`rare-${rarity}`)),
  );
  const classes = each(keysOf(HEROES), (id) =>
    entry({ name: texts.heroes[id].name, text: t.onlyFor }, swatch(`cost-only ${id}`)),
  );
  const types = each(keysOf(t.types), (type) =>
    entry({ name: card[type], text: t.types[type] }, token(TYPE_ICONS[type])),
  );
  const places = each(PLACES, (kind) =>
    entry(texts.places[kind], token(kind, kind === 'monster' ? 'harm' : 'plain')),
  );
  const companionRules = t.companionRules.map((rule, i) =>
    isTouch() && i === 1 ? { ...rule, text: texts.touch.calling } : rule,
  );
  const fightSigns = [
    token('cards'),
    token('stack'),
    token('blade', 'harm'),
    token('shield'),
    token('wave'),
    brewPicture('doubleGrain'),
  ];
  const supplySigns = [
    token('heart', 'harm'),
    token('lantern', 'lasting'),
    lootPicture('thalers'),
    lootPicture('wood'),
    relicPicture('conch'),
    lootPicture('loot'),
    lootPicture('bell'),
    token('undertow', 'lasting'),
    token('gallop', 'lasting'),
  ];
  return wideSheet(
    `<div class="between top"><h2>${t.title}</h2>${close}</div><p class="prose">${t.goal}</p>
    ${section(t.fight, list([...t.turn, terms.block, t.tide, t.brews], fightSigns))}
    ${section(t.cards, rarities + classes + entry(t.forAll, swatch('cost-only')) + types + list([terms.fades, t.upgraded], [token('fades'), token('upgrade', 'help')]), (isTouch() ? texts.touch : t).cardsIntro)}
    ${section(t.companions, list(companionRules, [companionPicture('nisPuk'), token('hand', 'lasting'), token('moon')]))}
    ${section(t.places, places + entry(t.terp, token('house', 'help')))}
    ${section(t.supplies, list([bar.life, bar.lanterns, bar.thalers, bar.wood, t.relics, terms.loot, terms.chime, terms.undertow, terms.momentum], supplySigns))}
    ${section(
      t.statuses,
      each(COMMON, (id) => entry(texts.status[id], statusSign(id))),
    )}
    <div class="row left">${close}</div>`,
    'broad',
  );
}
const DIALOGS: Record<Exclude<Dialog, null>, () => string> = {
  deck: () => pileHtml(texts.piles.deck, run.deck.slice().sort(byName)),
  /* Sorted, so that it does not give away what comes next */
  drawPile: () => pileHtml(texts.piles.draw, fight.drawPile.slice().sort(byName)),
  discard: () => pileHtml(texts.piles.discard, fight.discard),
  faded: () => pileHtml(texts.piles.faded, fight.faded),
  settings: settingsHtml,
  rules: rulebookHtml,
  chronicle: chronicleHtml,
  truth: truthHtml,
  giveUp: () =>
    sheet(
      texts.giveUp.title,
      texts.giveUp.text,
      `<div class="row left">${mainButton('giveUp', texts.giveUp.yes)}${plainButton('close', texts.giveUp.no)}</div>`,
    ),
};

/* ---------- Tasks ---------- */

const offersHtml = (cards: readonly Offer[]) =>
  `<div class="row cards">${each(cards, (card, i) => cardHtml(card, { do: 'takeCard', value: i }))}</div>`;
function rewardHtml({ source, lines, relics, cards }: Extract<Task, { kind: 'reward' }>) {
  const { rewards: t } = texts;
  const line = (reward: rules.RewardLine) =>
    reward.kind === 'brew'
      ? `<span>${brewPicture(reward.brew)}${escape(texts.brews[reward.brew].name)}</span>`
      : `<span>${lootPicture(reward.kind)}${escape(t[reward.kind](reward.amount))}</span>`;
  const relicList = each(relics, (id) =>
    id ? relicItem(id, { more: 'tabindex="-1"' }) : `<span>${t.noRelic}</span>`,
  );
  return `<div class="center"><h2>${t[source]}</h2>${lessonHtml('relic', 'cards')}<div class="gains"><div class="row lines">${each(lines, line)}</div>${relicList && `<div class="row">${relicList}</div>`}</div>${truthButtons(atRelics(relics))}
    ${cards.length ? `<p>${t.takeCard}</p>${offersHtml(cards)}${plainButton('skip', t.noCard)}` : mainButton('skip', texts.common.next)}</div>`;
}
function deckTaskHtml({
  kind,
  count,
  required,
}: {
  kind: DeckTask;
  count: number;
  required?: boolean;
}) {
  const { tasks: t } = texts;
  const isUpgrade = kind === 'upgrade';
  const list = rules.cardsFor(kind).sort(byName);
  const cards = each(list, (card) => {
    const { cost, upgradedCost } = CARDS[card.id];
    const before = `${upgradedCost === undefined ? '' : texts.card.cost(cost)} ${cardText(card, false).replace(/<[^>]*>/g, '')}`;
    return cardHtml(isUpgrade ? { ...card, upgraded: true } : card, {
      do: 'chooseCard',
      value: card.key,
      tip: isUpgrade ? `<div><b>${texts.card.now}</b> ${before}</div>` : undefined,
    });
  });
  return `<div class="center"><h2>${count > 1 ? t.left(t[kind], count) : t[kind]}</h2>${isUpgrade ? `<p>${(isTouch() ? texts.touch : t).upgradeHint}</p>` : ''}
    <div class="deck ${deckSize(list)}">${cards || `<p>${t.none}</p>`}</div>${required && cards ? '' : plainButton('skip', texts.common.skip)}</div>`;
}
function taskHtml(task: Task) {
  const { rewards: t } = texts;
  switch (task.kind) {
    case 'reward':
      return rewardHtml(task);
    case 'card':
      return `<div class="center"><h2>${t.chooseCard}</h2>${lessonHtml('cards')}${offersHtml(task.cards)}${plainButton('skip', t.noCard)}</div>`;
    case 'relic':
      return `<div class="center"><h2>${task.boss ? t.bossRelic : t.chooseRelic}</h2>${lessonHtml('relic')}<div class="row cards">${each(task.relics, (id) => relicItem(id, { do: 'takeRelic', value: id }))}</div>${truthButtons(atRelics(task.relics))}${plainButton('skip', t.noRelicTaken)}</div>`;
    default:
      return deckTaskHtml(task);
  }
}

/* What lies over the page, or nothing */
export function dialogHtml(): string {
  if (ui.dialog) return DIALOGS[ui.dialog]();
  if (ui.page !== 'campaign' || ui.busy) return '';
  const [task] = run.tasks;
  if (task) return taskHtml(task);
  if (run.restarted)
    return sheet(texts.defeat.title, texts.defeat.text(run.lanterns), next('standUp'));
  return '';
}

/* The landscape behind everything: that of the chapter, or the one of the start screen */
export const sceneNumber = () =>
  ui.page !== 'campaign'
    ? START_SCENE
    : rules.isNight()
      ? NIGHT_SCENE + rules.waterLevel()
      : run.chapter;
