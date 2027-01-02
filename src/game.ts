/* The game on the page: draws it, takes the input and shows one after the other what happens in a fight.
   The rules are in src/rules.ts, the HTML is in src/screens.ts. */
import { impact } from './art.ts';
import {
  chronicle,
  createCode,
  level,
  loadAll,
  loadCode,
  saveAll,
  saveChronicle,
} from './chronicle.ts';
import {
  type BuildingId,
  CARDS,
  type CompanionId,
  type HeroId,
  ISLES,
  type LessonId,
  OMENS,
  type OmenId,
  type RelicId,
} from './content.ts';
import { texts } from './i18n.ts';
import { scene, sceneLight, START_SCENE, water } from './landscapes.ts';
import * as rules from './rules.ts';
import { fight, run } from './rules.ts';
import {
  currentLesson,
  type Dialog,
  dialogHtml,
  pageHtml,
  sceneNumber,
  truthsHere,
  ui,
  unlockedAt,
} from './screens.ts';
import { sound, useSound } from './sound.ts';
import { $, show } from './view.ts';

const wait = (ms: number) =>
  new Promise((done) => setTimeout(done, ms * (chronicle.fast ? 0.5 : 1)));
const isShown = () => !$('game').hidden;

const isMarked = ({ key }: rules.Enemy) => key === ui.marked;

/* ---------- Drawing ---------- */

let shownScene = 0;
/* Where the figures stand and how high they are, for what flies over them, also after one is gone */
type Place = [x: number, y: number, size: number];
const places = new Map<string, Place>();

export function drawScene() {
  const number = isShown() ? sceneNumber() : START_SCENE;
  if (number !== shownScene) {
    $('scene').innerHTML = scene(number);
    const { x, sky } = sceneLight(number);
    $('water').style.setProperty('--light-x', String(x));
    $('water').style.setProperty('--sky', sky);
  }
  shownScene = number;
  const inFight = isShown() && ui.page === 'campaign' && rules.inFight();
  document.body.classList.toggle('flood', inFight && run.fight?.flood === true);
  document.body.classList.toggle('dim', isShown() && !inFight);
}
/* Whoever goes on without confirming a hint has had it in view too. */
function learn(id: LessonId) {
  if (!chronicle.lessons.includes(id)) chronicle.lessons.push(id);
}
function followLesson() {
  const lesson = currentLesson();
  if (ui.lesson && ui.lesson !== lesson) {
    learn(ui.lesson);
    saveChronicle();
  }
  ui.lesson = lesson;
}
function discoverTruths() {
  const found = truthsHere().filter((id) => !chronicle.truths.includes(id));
  if (!found.length) return;
  chronicle.truths.push(...found);
  saveChronicle();
}
function draw(keepScroll = false) {
  followLesson();
  if (isShown()) discoverTruths();
  if (ui.page === 'campaign' && run.chapter === rules.LAST_CHAPTER && !chronicle.rungholt) {
    chronicle.rungholt = true;
    saveChronicle();
  }
  const marked = ui.page === 'campaign' && rules.inFight() && rules.living().some(isMarked);
  if (!marked) ui.marked = null;
  $('tip').hidden = true;
  drawScene();
  if (isShown()) {
    const stage = $('stage');
    const before = stage.querySelector('.page')?.scrollTop ?? 0;
    const figures = [...stage.querySelectorAll<HTMLElement>('.enemies .figure')];
    stage.innerHTML = pageHtml();
    if (ui.page === 'campaign' && rules.inFight()) sinkDefeated(figures);
    const page = stage.querySelector('.page');
    if (keepScroll && page) page.scrollTop = before;
    /* On phones, the map is wider than the page. */
    const open = stage.querySelector('.place.open');
    if (open) {
      const { left, width } = open.getBoundingClientRect();
      open.closest('.scroller')?.scrollBy(left + width / 2 - innerWidth / 2, 0);
    }
    ui.shownHand = new Set(
      ui.page === 'campaign' && rules.inFight() ? fight.hand.map((card) => card.key) : [],
    );
    for (const figure of stage.querySelectorAll<HTMLElement>('.figure')) {
      const picture = figure.querySelector('.picture') ?? figure;
      const { left, top, width, height } = picture.getBoundingClientRect();
      const key = figure.dataset.key ?? '';
      const x = left + width / 2;
      slide(figure, places.get(key), x);
      places.set(key, [x, top + height / 2, height]);
    }
  }
  const dialog = $('dialog');
  const before = dialog.scrollTop;
  const html = isShown() || ui.dialog ? dialogHtml() : '';
  dialog.innerHTML = html;
  dialog.hidden = !html;
  dialog.scrollTop = keepScroll ? before : 0;
}

/* When an enemy falls or appears, the others close up or make room without a jump. */
function slide(figure: HTMLElement, before: Place | undefined, x: number) {
  const way = before ? before[0] - x : 0;
  if (Math.abs(way) < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  figure.animate([{ transform: `translateX(${way}px)` }, { transform: 'none' }], {
    duration: 380,
    easing: 'ease-out',
  });
}

function toast(text: string) {
  const note = document.createElement('div');
  note.textContent = text;
  $('toasts').append(note);
  setTimeout(() => note.remove(), 4000);
}

/* Enemies that are gone stay for a moment as a copy and go down. */
function sinkDefeated(figures: HTMLElement[]) {
  for (const figure of figures) {
    const { key } = figure.dataset;
    const enemy = fight.enemies.find((other) => String(other.key) === key);
    if (!enemy || enemy.life > 0) continue;
    const place = places.get(key ?? '');
    const svg = figure.querySelector('.body svg');
    if (!place || !svg) continue;
    const ghost = document.createElement('div');
    ghost.className = 'defeated';
    const [x, y, size] = place;
    ghost.style.left = `${x}px`;
    ghost.style.top = `${y}px`;
    ghost.style.setProperty('--size', `${size}px`);
    ghost.append(svg);
    addForAMoment(ghost, 1200);
  }
}
function addForAMoment(element: HTMLElement, ms: number) {
  $('effects').append(element);
  setTimeout(() => element.remove(), ms);
}
/* Chance only for the looks: it must not use the chance of the rules. */
const scatter = (from: number, to: number) => from + Math.random() * (to - from);
/* Drops of water at flood, of mud at ebb */
function splash(x: number, y: number, count: number, reach: number) {
  for (let i = 0; i < count; i++) {
    const drop = document.createElement('i');
    drop.className = 'drop';
    drop.style.left = `${x}px`;
    drop.style.top = `${y}px`;
    drop.style.setProperty('--dx', `${scatter(-reach, reach)}px`);
    drop.style.setProperty('--up', `${scatter(-reach * 1.2, -reach * 0.3)}px`);
    drop.style.setProperty('--size', `${scatter(5, 12)}px`);
    addForAMoment(drop, 800);
  }
}
function shake(strength: 'light' | 'heavy') {
  const stage = $('stage');
  stage.classList.remove('light', 'heavy');
  stage.getBoundingClientRect();
  stage.classList.add(strength);
}
const HEAVY_HIT = 12;
function showImpact([x, y, size]: Place, amount: number) {
  const star = document.createElement('div');
  star.className = 'impact';
  star.innerHTML = impact();
  star.style.left = `${x}px`;
  star.style.top = `${y}px`;
  star.style.setProperty('--size', `${Math.min(1.15, 0.42 + amount * 0.03) * size}px`);
  star.style.setProperty('--turn', `${scatter(0, 90)}deg`);
  addForAMoment(star, 500);
  splash(x, y + size * 0.26, Math.min(14, 4 + Math.round(amount / 2)), size / 2);
  if (amount >= HEAVY_HIT) shake('heavy');
}
function showTide() {
  for (const figure of document.querySelectorAll('.figure .picture')) {
    const { left, width, bottom } = figure.getBoundingClientRect();
    splash(left + width / 2, bottom, 9, 80);
  }
  shake('light');
}

const effectText = ({ kind, amount, word, card }: rules.Effect) => {
  if (card) return texts.cards[card].name;
  if (word === 'thalers') return texts.fight.thalers(amount ?? 0);
  if (word) return texts.fight.effects[word];
  return amount === undefined ? '' : `${kind === 'damage' ? '−' : '+'}${amount}`;
};
function showEffects() {
  const perTarget = new Map<rules.Effect['at'], number>();
  const heard = new Set<string>();
  rules.takeEffects().forEach((effect, i) => {
    const { at, kind } = effect;
    const count = (perTarget.get(at) ?? 0) + 1;
    perTarget.set(at, count);
    setTimeout(
      () => {
        /* The same sound for several enemies at once is only played once. */
        if (!heard.has(`${kind} ${count}`)) sound(kind);
        heard.add(`${kind} ${count}`);
        const figure = document.querySelector(`.figure[data-key="${at}"]`);
        if (figure && (kind === 'damage' || kind === 'lunge')) {
          const name = kind === 'damage' ? 'hit' : 'lunge';
          figure.classList.remove(name);
          /* Reading the layout lets the animation start again. */
          figure.getBoundingClientRect();
          figure.classList.add(name);
        }
        if (kind === 'tide') showTide();
        const place = places.get(String(at));
        if (kind === 'damage' && place) showImpact(place, effect.amount ?? 0);
        const text = effectText(effect);
        if (!text) return;
        const [x, y] =
          kind === 'tide' || kind === 'bell'
            ? [innerWidth / 2, innerHeight * 0.34]
            : (place ?? [innerWidth / 2, innerHeight / 2]);
        const note = document.createElement('span');
        note.textContent = text;
        note.className = kind;
        note.style.left = `${x + ((count % 3) - 1) * 26}px`;
        note.style.top = `${y - (count % 4) * 20}px`;
        if (kind === 'damage')
          note.style.fontSize = `${Math.min(60, 32 + (effect.amount ?? 0) * 0.9)}px`;
        addForAMoment(note, 1500);
      },
      Math.min(i * 70, 900),
    );
  });
}

/* ---------- Saving, and what stays after a campaign ---------- */

function store() {
  if (rules.hasRun()) {
    for (const id of run.isles) {
      if (chronicle.isles.includes(id)) continue;
      chronicle.isles.push(id);
      toast(texts.toasts.isleFound(texts.isles[id].title));
    }
    if (chronicle.isles.length === Object.keys(ISLES).length) rules.achieve('allIsles');
    for (const id of run.achievements) {
      if (chronicle.achievements.includes(id)) continue;
      chronicle.achievements.push(id);
      toast(texts.toasts.achievement(texts.achievements[id].name));
      if (id === 'mudPrince') toast(texts.toasts.hero(texts.heroes.wrecker.name));
      if (id === 'wrecks') toast(texts.toasts.hero(texts.heroes.ringer.name));
      if (id === 'bellFounder') toast(texts.toasts.hero(texts.heroes.pilot.name));
      if (id === 'whiteHorse') toast(texts.toasts.hero(texts.heroes.rider.name));
    }
  }
  saveAll();
}
function finishRun() {
  const { ending, hero, storm } = run;
  if (!ending) return;
  const before = level();
  ui.memories = rules.memories();
  chronicle.memories += ui.memories;
  ui.unlocked = [];
  for (let reached = before + 1; reached <= level(); reached++)
    ui.unlocked.push(...unlockedAt(reached));
  if (ending === 'death') return;
  chronicle.wins[hero]++;
  chronicle.storms[hero] = Math.min(rules.MAX_STORM, Math.max(chronicle.storms[hero], storm + 1));
  if (!chronicle.endings.includes(ending)) chronicle.endings.push(ending);
  rules.achieveVictory();
  if (chronicle.endings.length === 4) rules.achieve('allEndings');
}

/* ---------- Fight ---------- */

async function afterMove() {
  ui.selected = null;
  const { result } = fight;
  if (result) ui.busy = true;
  draw();
  showEffects();
  if (!result) {
    store();
    return;
  }
  await wait(1100);
  if (result === 'lost') rules.afterDefeat();
  else rules.afterVictory();
  rules.takeEffects();
  ui.busy = false;
  if (run.isle?.state === 'open') toast(texts.toasts.isle);
  finishRun();
  store();
  draw();
}
async function endTurn() {
  ui.busy = true;
  ui.selected = null;
  rules.endTurn();
  draw();
  showEffects();
  await wait(350);
  for (const enemy of fight.enemies.slice()) {
    if (fight.result) break;
    if (enemy.life <= 0) continue;
    rules.enemyTurn(enemy);
    draw();
    showEffects();
    await wait(650);
  }
  rules.nextTurn();
  ui.busy = false;
  await afterMove();
}
const canAct = () =>
  ui.page === 'campaign' && rules.inFight() && !ui.busy && !fight.result && !run.tasks.length;

function checkPlayable(card: rules.CardCopy) {
  if (rules.isPlayable(card)) return true;
  toast(CARDS[card.id].cost < 0 ? texts.toasts.unplayable : texts.toasts.noEnergy);
  return false;
}
function playCard(index: number): Result {
  const card = fight.hand[index];
  if (!canAct() || !card) return 'drawn';
  if (!(isTap && ui.selected !== index) && !checkPlayable(card)) return 'drawn';
  const { marked } = ui;
  const { aimed } = CARDS[card.id];
  /* Cards overlap on phones, so the first tap shows the whole card and only the second plays it */
  if (isTap && ui.selected !== index) {
    ui.selected = index;
    return;
  }
  if (aimed && marked !== null) return move(() => rules.play(index, marked));
  if (aimed && rules.living().length > 1) {
    ui.selected = ui.selected === index ? null : index;
    return;
  }
  return move(() => rules.play(index));
}
function move(action: () => unknown): Result {
  if (!canAct()) return 'drawn';
  sound('card');
  action();
  void afterMove();
  return 'drawn';
}

/* ---------- Dragging a card from the hand ---------- */

/* So far the pointer may move while it is still a click */
const CLICK_REACH = 8;
interface Drag {
  pointer: number;
  index: number;
  card: HTMLElement;
  from: [x: number, y: number];
  /* Middle of the card in the hand, once it follows the pointer */
  home: [x: number, y: number] | null;
}
let drag: Drag | null = null;
/* The browser also reports a click when the card is let go. */
let ignoreClick = false;
/* Whether the last press came from a finger, which cannot hover */
let isTap = false;

const isOver = (element: Element, { clientX: x, clientY: y }: PointerEvent) => {
  const { left, right, top, bottom } = element.getBoundingClientRect();
  return x >= left && x <= right && y >= top && y <= bottom;
};
const enemyFigures = () => [...$('stage').querySelectorAll<HTMLElement>('.enemies .figure')];
/* An enemy for an aimed card, for all others anywhere above the hand */
function dropTarget(index: number, e: PointerEvent) {
  const card = fight.hand[index];
  if (!card) return null;
  if (CARDS[card.id].aimed) return enemyFigures().find((figure) => isOver(figure, e)) ?? null;
  const field = $('stage').querySelector<HTMLElement>('.field');
  return field && isOver(field, e) ? field : null;
}

function pressCard(e: PointerEvent) {
  ignoreClick = false;
  if (drag || !e.isPrimary || e.button !== 0 || !(e.target instanceof Element)) return;
  const card = e.target.closest<HTMLElement>('.hand .card');
  if (!card || !canAct()) return;
  const from: Drag['from'] = [e.clientX, e.clientY];
  drag = { pointer: e.pointerId, index: Number(card.dataset.value), card, from, home: null };
}
/* Only changes classes: drawing again would remove the card that the pointer holds. */
function liftCard({ index, card }: Drag): Drag['home'] {
  ignoreClick = true;
  const copy = fight.hand[index];
  if (!canAct() || !copy || !checkPlayable(copy)) return null;
  ui.selected = null;
  $('tip').hidden = true;
  $('stage').querySelector('.hand .selected')?.classList.remove('selected');
  for (const figure of enemyFigures()) figure.classList.toggle('targetable', CARDS[copy.id].aimed);
  /* Without "drawn", or the card would fly in again when it is let go */
  card.classList.remove('drawn');
  card.classList.add('dragged');
  const { left, top, width, height } = card.getBoundingClientRect();
  return [left + width / 2, top + height / 2];
}
function dragCard(e: PointerEvent) {
  if (drag?.pointer !== e.pointerId) return;
  /* Let go where the page did not notice */
  if (!e.buttons) {
    dropCard();
    return;
  }
  const { clientX: x, clientY: y } = e;
  if (!drag.home) {
    if (Math.hypot(x - drag.from[0], y - drag.from[1]) < CLICK_REACH) return;
    endHold();
    drag.home = liftCard(drag);
    if (!drag.home) {
      drag = null;
      return;
    }
  }
  const { card, home, index } = drag;
  card.style.setProperty('--x', `${x - home[0]}px`);
  card.style.setProperty('--y', `${y - home[1]}px`);
  const target = dropTarget(index, e);
  card.classList.toggle('ready', !!target);
  for (const figure of enemyFigures()) figure.classList.toggle('over', figure === target);
}
/* Without an event, the card goes back to the hand. */
function dropCard(e?: PointerEvent) {
  if (!drag || (e && drag.pointer !== e.pointerId)) return;
  const { card, home, index } = drag;
  drag = null;
  if (!home) return;
  const target = e && dropTarget(index, e);
  card.classList.remove('dragged', 'ready');
  for (const figure of enemyFigures()) figure.classList.remove('targetable', 'over');
  /* The field has no key, and cards that are not aimed need none. */
  if (target) move(() => rules.play(index, Number(target.dataset.key)));
}

/* ---------- Input: what data-do="…" in src/screens.ts does ---------- */

/* Without a result, the page is drawn again from the top. */
type Result = 'drawn' | 'keepScroll' | undefined;

function home() {
  ui.dialog = null;
  ui.lesson = null;
  ui.page = 'setup';
  onHome();
  show('start');
}
let onHome = () => {};

/* When a fight has just begun */
function hearFight() {
  if (!rules.inFight()) return;
  sound('tide');
  rules.takeEffects();
}
const nextTask = () => {
  run.tasks.shift();
};
const ACTIONS: Record<string, (value: string) => Result> = {
  home: () => {
    home();
  },
  close: () => {
    ui.dialog = null;
    return 'keepScroll';
  },
  open: (value) => {
    if (!ui.busy) ui.dialog = value as Dialog;
  },
  truth: (value) => {
    if (ui.busy) return 'drawn';
    ui.truth = value as typeof ui.truth;
    ui.dialog = 'truth';
    return 'keepScroll';
  },
  resume: () => {
    resume();
  },

  /* Before a campaign */
  hero: (value) => {
    ui.setup.hero = value as HeroId;
    ui.setup.storm = Math.min(ui.setup.storm, chronicle.storms[ui.setup.hero]);
    return 'keepScroll';
  },
  omen: (value) => {
    ui.setup.omen = value as OmenId;
    return 'keepScroll';
  },
  storm: (value) => {
    ui.setup.storm += Number(value);
    return 'keepScroll';
  },
  begin: () => {
    const { hero, storm, omen } = ui.setup;
    rules.newRun(hero, storm, omen, level(), Math.floor(Math.random() * 2 ** 31));
    ui.page = 'prologue';
  },

  /* Settings */
  sound: () => {
    chronicle.sound = !chronicle.sound;
    useSound(chronicle);
    return 'keepScroll';
  },
  backgroundSound: () => {
    chronicle.backgroundSound = !chronicle.backgroundSound;
    useSound(chronicle);
    return 'keepScroll';
  },
  speed: () => {
    chronicle.fast = !chronicle.fast;
    return 'keepScroll';
  },
  hint: () => {
    chronicle.hints++;
  },
  learn: (value) => {
    learn(value as LessonId);
    return 'keepScroll';
  },
  hints: () => {
    chronicle.hints = 0;
    chronicle.lessons = [];
    ui.dialog = null;
  },
  createCode: () => {
    const field = $('code', HTMLTextAreaElement);
    field.value = createCode();
    field.select();
    void (async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        toast(texts.toasts.copied);
      } catch {
        toast(texts.toasts.marked);
      }
    })();
    return 'drawn';
  },
  loadCode: () => {
    if (!loadCode($('code', HTMLTextAreaElement).value)) {
      toast(texts.toasts.unreadable);
      return 'drawn';
    }
    useSound(chronicle);
    toast(texts.toasts.loaded);
    home();
  },
  giveUp: () => {
    rules.giveUp();
    ui.dialog = null;
    finishRun();
  },

  /* Map and places */
  go: (value) => {
    rules.goTo(value === 'boss' ? value : Number(value));
    ui.layingBoardwalk = false;
    hearFight();
  },
  goToIsle: () => {
    rules.goToIsle();
    ui.layingBoardwalk = false;
    sound('tide');
  },
  leaveIsle: () => {
    rules.leaveIsle();
    hearFight();
  },
  boardwalk: () => {
    ui.layingBoardwalk = !ui.layingBoardwalk;
    return 'keepScroll';
  },
  takeAlong: (value) => {
    const id = value as CompanionId;
    if (!run.companions.includes(id)) rules.takeAlong(id);
    return 'keepScroll';
  },
  choose: (value) => {
    rules.choose(Number(value));
  },
  campfire: (value) => {
    if (value === '0') toast(texts.campfire.healed(rules.rest()));
    else if (value === '1') rules.sharpen();
    else rules.backToMap();
  },
  buy: (value) => {
    const ware = run.wares[Number(value)];
    if (rules.buy(Number(value))) sound('gold');
    else if (ware) {
      const { noRoom, tooExpensive } = texts.merchant;
      toast(rules.hasRoomFor(ware) ? tooExpensive : noRoom);
    }
    return 'keepScroll';
  },
  payRemoval: () => {
    rules.payRemoval();
  },
  toMap: () => {
    rules.backToMap();
  },
  toTerp: () => {
    rules.goToTerp();
  },
  build: (value) => {
    if (rules.build(value as BuildingId)) sound('block');
    return 'keepScroll';
  },
  nextChapter: (value) => {
    rules.startChapter(run.chapter + 1, value === 'night' ? 'night' : undefined);
  },
  standUp: () => {
    run.restarted = false;
  },
  finish: () => {
    rules.useRun(null);
    home();
  },

  /* Tasks */
  takeCard: (value) => {
    const [task] = run.tasks;
    if (task?.kind !== 'card' && task?.kind !== 'reward') return;
    const card = task.cards[Number(value)];
    if (!card) return;
    rules.addCard(card.id, card.upgraded);
    sound('card');
    nextTask();
  },
  takeRelic: (value) => {
    nextTask();
    rules.addRelic(value as RelicId);
  },
  chooseCard: (value) => {
    const [task] = run.tasks;
    if (!task || !('count' in task)) return;
    rules.applyToCard(task.kind, Number(value));
    sound('block');
    if (--task.count <= 0) nextTask();
    return 'keepScroll';
  },
  skip: nextTask as () => undefined,

  /* Fight */
  play: (value) => playCard(Number(value)),
  target: (value) => {
    const { selected } = ui;
    const key = Number(value);
    if (selected !== null) {
      const card = fight.hand[selected];
      if (!card || !checkPlayable(card)) return 'drawn';
      return move(() => rules.play(selected, key));
    }
    if (!canAct()) return 'drawn';
    ui.marked = ui.marked === key ? null : key;
    return 'keepScroll';
  },
  drink: (value) => move(() => rules.drink(Number(value))),
  call: (value) => move(() => rules.call(value as CompanionId)),
  sluice: () => move(rules.openSluice),
  endTurn: () => {
    if (canAct()) void endTurn();
    return 'drawn';
  },
};
function act(name: string, value = '') {
  const result = ACTIONS[name]?.(value);
  if (result === 'drawn') return;
  store();
  draw(result === 'keepScroll');
}

/* ---------- Entry points for the start screen ---------- */

export function resume() {
  ui.page = 'campaign';
  ui.dialog = null;
  show('game');
  draw();
}
export function chooseHero() {
  const omens = (Object.keys(OMENS) as OmenId[])
    .filter((id) => (OMENS[id].level ?? 0) <= level())
    .map((id) => ({ id, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .slice(0, 3)
    .map(({ id }) => id);
  ui.setup = { hero: 'warden', storm: 0, omens, omen: omens[0] ?? 'denseFog' };
  ui.page = 'setup';
  show('game');
  draw();
}
export function openDialog(name: Exclude<Dialog, null>) {
  act('open', name);
}

/* A card that waits for its target, or an enemy that waits for cards */
const isChoosing = () => !ui.dialog && (ui.selected !== null || ui.marked !== null);
function cancel() {
  if (isChoosing()) ui.selected = ui.marked = null;
  else if (ui.dialog) ui.dialog = null;
  else if (isShown() && ui.page === 'campaign' && !ui.busy) ui.dialog = 'settings';
  else return;
  draw();
}
function pressDigit(index: number) {
  if (ui.selected === null) {
    if (fight.hand[index]) act('play', String(index));
    return;
  }
  const enemy = rules.living()[index];
  if (enemy) act('target', String(enemy.key));
}

/* Next to what it explains, where there is room */
function showTip({ target }: Event) {
  /* A tap on a button does something, so its tooltip only comes when it is held */
  if (drag?.home || (isTap && target instanceof Element && target.closest('[data-do]'))) return;
  showTipAt(target);
}
function showTipAt(target: EventTarget | null) {
  const element = target instanceof Element ? target.closest<HTMLElement>('[data-tip]') : null;
  const box = $('tip');
  box.hidden = !element?.dataset.tip;
  if (!element?.dataset.tip) return;
  box.innerHTML = element.dataset.tip;
  const { left, right, top, bottom } = element.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = box;
  /* Above or below the finger, which would cover it */
  if (isTap) {
    const middle = (left + right - width) / 2;
    box.style.left = `${Math.max(8, Math.min(innerWidth - width - 8, middle))}px`;
    const above = top - height - 10;
    box.style.top = `${above >= 8 ? above : Math.min(innerHeight - height - 8, bottom + 10)}px`;
    return;
  }
  let x = right + 10;
  if (x + width > innerWidth - 8) x = left - width - 10;
  if (x < 8) x = Math.min(innerWidth - width - 8, Math.max(8, left));
  box.style.left = `${x}px`;
  box.style.top = `${Math.max(8, Math.min(innerHeight - height - 8, top))}px`;
}

/* Holding something shows the tooltip that a mouse shows when it hovers */
const HOLD_TIME = 420;
let hold = 0;
function startHold({ target, pointerType }: PointerEvent) {
  clearTimeout(hold);
  isTap = pointerType === 'touch';
  if (!isTap) return;
  $('tip').hidden = true;
  hold = window.setTimeout(() => {
    if (drag?.home || !(target instanceof Element) || !target.closest('[data-tip]')) return;
    drag = null;
    ignoreClick = true;
    showTipAt(target);
  }, HOLD_TIME);
}
function endHold() {
  clearTimeout(hold);
}

/* goHome draws the start screen, which src/main.ts knows. */
export function prepareGame(goHome: () => void) {
  onHome = goHome;
  loadAll();
  $('water').innerHTML = water();
  document.addEventListener('pointerdown', startHold);
  document.addEventListener('pointerdown', pressCard);
  document.addEventListener('pointerup', endHold);
  document.addEventListener('pointercancel', endHold);
  document.addEventListener('pointermove', dragCard);
  document.addEventListener('pointerup', dropCard);
  document.addEventListener('pointercancel', () => {
    dropCard();
  });
  document.addEventListener('click', ({ target, detail }) => {
    /* Clicks from the keyboard have no detail. */
    if (ignoreClick && detail) {
      ignoreClick = false;
      return;
    }
    const element = target instanceof Element ? target.closest<HTMLElement>('[data-do]') : null;
    if (element?.dataset.do) act(element.dataset.do, element.dataset.value);
    else if (isChoosing() && canAct()) cancel();
  });
  document.addEventListener('contextmenu', (e) => {
    if (drag?.home) {
      e.preventDefault();
      dropCard();
      return;
    }
    if (isTap && e.target instanceof Element && e.target.closest('[data-tip]')) {
      e.preventDefault();
      return;
    }
    if (!isChoosing() || !canAct()) return;
    e.preventDefault();
    cancel();
  });
  document.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLTextAreaElement || e.ctrlKey || e.metaKey || e.altKey) return;
    if (drag?.home) {
      if (e.key === 'Escape') dropCard();
      return;
    }
    if (e.key === 'Escape') cancel();
    if (!isShown() || ui.dialog || !canAct()) return;
    if (e.key.toLowerCase() === 'e') act('endTurn');
    if (/^\d$/.test(e.key)) pressDigit((Number(e.key) + 9) % 10);
  });
  document.addEventListener('mouseover', showTip);
  document.addEventListener('focusin', showTip);
}
