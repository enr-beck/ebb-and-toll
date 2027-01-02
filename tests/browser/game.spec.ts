/* Playing: from the choice of the hero into a fight, all screens, saving and the languages. */
import { expect, type Page, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import * as rules from '../../src/rules.ts';
import { expectToFit, KEY, watchErrors } from './helpers.ts';

const { de, en } = LANGUAGES;
/* On a phone, some texts speak of tapping instead of clicking */
const isPhone = () => test.info().project.name === 'phone';
const action = (page: Page, name: string) => page.locator(`[data-do="${name}"]:not([disabled])`);

test.beforeEach(({ page }) => {
  watchErrors(page);
});

/* Opens the campaign that the rules have just prepared here */
async function openRun(page: Page) {
  await page.goto('./');
  await page.evaluate(([key, value]) => localStorage.setItem(key, value), [
    KEY + 'run',
    JSON.stringify(rules.run),
  ] as const);
  await page.reload();
  await page.locator('#resume').click();
}
/* Without the hints, which lie over the hand on phones */
const skipHints = (page: Page) =>
  page.addInitScript((key) => localStorage.setItem(key, '{"hints":99}'), KEY + 'chronicle');

test('a new campaign leads to the first fight and can be continued', async ({ page }) => {
  await page.goto('./');
  await expectToFit(page);
  await expect(page.locator('#resume')).toBeHidden();
  await page.locator('#play').click();
  await expect(page.locator('#start')).toBeHidden();
  await expectToFit(page);
  await action(page, 'begin').click();
  await action(page, 'resume').click();
  await expectToFit(page);
  await page.locator('.place.open').first().click();
  await expect(page.locator('.battle')).toBeVisible();
  await expect(page.locator('.hand .card').first()).toBeVisible();
  await expectToFit(page);

  await page.reload();
  await page.locator('#resume').click();
  await expect(page.locator('.battle')).toBeVisible();
});

test('a card hits the chosen enemy, and the enemies answer', async ({ page }) => {
  await skipHints(page);
  rules.newRun('warden', 0, 'denseFog', 1, 3);
  rules.startFight(['shoreCrab', 'dykeRat'], 'fight');
  rules.fight.hand = [rules.newCard('strike'), rules.newCard('guard')];
  for (const enemy of rules.fight.enemies)
    Object.assign(enemy, { life: 30, maxLife: 30, block: 0 });
  await openRun(page);
  const life = page.locator('.enemies .life');
  await page.locator('[data-card="strike"]').click();
  await expect(page.locator('.targetable')).toHaveCount(2);
  await page.keyboard.press('Escape');
  await expect(page.locator('.targetable')).toHaveCount(0);
  await page.locator('[data-card="strike"]').click();
  await page.locator('.enemies .figure').nth(1).click();
  await expect(life.first()).toHaveText('30 / 30');
  await expect(life.nth(1)).not.toHaveText('30 / 30');
  await page.locator('[data-card="guard"]').click();
  await expect(page.locator('.hero .block-badge')).toBeVisible();
  await action(page, 'endTurn').click();
  await expect(page.locator('.hand .card')).toHaveCount(5);
  await expectToFit(page);
});

/* Two enemies with 30 life each, and these cards in the hand */
async function openFight(page: Page, ...cards: Parameters<typeof rules.newCard>[0][]) {
  await skipHints(page);
  rules.newRun('warden', 0, 'denseFog', 1, 3);
  rules.startFight(['shoreCrab', 'dykeRat'], 'fight');
  rules.fight.hand = cards.map((id) => rules.newCard(id));
  for (const enemy of rules.fight.enemies)
    Object.assign(enemy, { life: 30, maxLife: 30, block: 0 });
  await openRun(page);
}
async function dragTo(page: Page, card: string, target: string) {
  /* Waits until the card lies still */
  await page.locator(`.hand [data-card="${card}"]`).first().hover();
  await page.mouse.down();
  const box = (await page.locator(target).boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 5 });
}

test('a card can be dragged onto its target', async ({ page }) => {
  await openFight(page, 'strike', 'strike', 'guard');
  const life = page.locator('.enemies .life');
  const cards = page.locator('.hand .card');

  /* Not a target for this card: it goes back to the hand */
  await dragTo(page, 'strike', '.hero');
  await expect(page.locator('.targetable')).toHaveCount(2);
  await page.mouse.up();
  await expect(page.locator('.targetable, .dragged, .selected')).toHaveCount(0);
  await expect(cards).toHaveCount(3);

  await dragTo(page, 'strike', '.enemies .figure:nth-child(2)');
  await expect(page.locator('.over')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(page.locator('.dragged')).toHaveCount(0);
  await page.mouse.up();
  await expect(cards).toHaveCount(3);

  await dragTo(page, 'strike', '.enemies .figure:nth-child(2)');
  await page.mouse.up();
  await expect(cards).toHaveCount(2);
  await expect(life.first()).toHaveText('30 / 30');
  await expect(life.nth(1)).not.toHaveText('30 / 30');

  await dragTo(page, 'guard', '.hero');
  await page.mouse.up();
  await expect(page.locator('.hero .block-badge')).toBeVisible();

  /* The next click counts again */
  await page.locator('[data-card="strike"]').click();
  await expect(page.locator('.targetable')).toHaveCount(2);
});

test('an enemy can be chosen before the card', async ({ page }) => {
  await openFight(page, 'strike', 'strike', 'guard');
  const life = page.locator('.enemies .life');
  const second = page.locator('.enemies .figure').nth(1);
  await second.click();
  await expect(second).toHaveClass(/marked/);
  await second.click();
  await expect(page.locator('.marked')).toHaveCount(0);
  await second.click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.marked')).toHaveCount(0);
  await expect(page.locator('#dialog')).toBeHidden();

  await second.click();
  await page.locator('[data-card="strike"]').first().click();
  await expect(life.first()).toHaveText('30 / 30');
  await expect(life.nth(1)).toHaveText('24 / 30');
  /* The choice stays for the next card */
  await page.keyboard.press('1');
  await expect(life.nth(1)).toHaveText('18 / 30');
  await expect(life.first()).toHaveText('30 / 30');
});

test('the figures stand in the water at flood, and on the mud at ebb', async ({ page }) => {
  await skipHints(page);
  const tide = () =>
    page.locator('#stage').evaluate((e) => Number(getComputedStyle(e).getPropertyValue('--tide')));
  for (const flood of [false, true]) {
    rules.newRun('warden', 0, 'denseFog', 1, 3);
    rules.startFight(['shoreCrab'], 'fight');
    rules.fight.flood = flood;
    await openRun(page);
    await expect.poll(tide).toBe(flood ? 1 : 0);
    await expect(page.locator('.hero .reflection')).toHaveCSS('opacity', flood ? '0.55' : '0');
  }
});

test('a won fight brings a reward', async ({ page }) => {
  await skipHints(page);
  rules.newRun('warden', 0, 'denseFog', 1, 3);
  rules.startFight(['shoreCrab'], 'fight');
  rules.fight.hand = [rules.newCard('strike')];
  Object.assign(rules.living()[0]!, { life: 1, block: 0 });
  await openRun(page);
  await page.locator('[data-card="strike"]').click();
  const cards = page.locator('#dialog .card');
  await expect(cards.first()).toBeVisible();
  await expectToFit(page);
  const size = rules.run.deck.length;
  await cards.first().click();
  await expect(page.locator('.map')).toBeVisible();
  await expect(page.locator('header [data-value="deck"]')).toHaveText(de.bar.deck(size + 1));
});

test('every screen fits', async ({ page }) => {
  const screens: Partial<Record<rules.Screen, () => void>> = {
    fight: () => {
      rules.startFight(['dykeRat', 'plunderer', 'lugworm'], 'fight');
      for (let i = 0; i < 10; i++) rules.fight.hand[i] ??= rules.newCard('strike');
    },
    event: () => {
      rules.run.screen = 'event';
      rules.run.event = 'altar';
    },
    isle: () => {
      rules.run.screen = 'isle';
      rules.run.isle = { id: 'bailiff', at: [0, 0], from: [0, 1], state: 'visited' };
    },
    turningPoint: () => (rules.run.screen = 'turningPoint'),
    campfire: () => (rules.run.screen = 'campfire'),
    merchant: () => {
      rules.run.screen = 'merchant';
      rules.openMerchant();
    },
    terp: () => {
      rules.goToTerp();
    },
  };
  for (const [name, prepare] of Object.entries(screens)) {
    rules.newRun('wrecker', 0, 'denseFog', 10, 3);
    rules.run.companions = ['nisPuk', 'wiebke'];
    prepare();
    await openRun(page);
    await expect(page.locator('.page'), name).not.toBeEmpty();
    await expectToFit(page);
  }
  await action(page, 'nextChapter').click();
  await expect(page.locator('.map')).toBeVisible();
  await page.locator('header [data-value="deck"]').click();
  await expect(page.locator('#dialog .card')).toHaveCount(rules.run.deck.length);
  await expectToFit(page);
});

test('a hidden hallig is a detour that stays in the chronicle', async ({ page }) => {
  await skipHints(page);
  rules.newRun('warden', 0, 'denseFog', 1, 3);
  const column = rules.run.map[0]!.findIndex(Boolean);
  const free = rules.run.map[0]!.findIndex((place) => !place);
  Object.assign(rules.run, { position: [0, column], path: [[0, column]] });
  rules.run.isle = { id: 'birds', at: [0, free], from: [0, column], state: 'open' };
  await openRun(page);
  await expect(page.locator('.side')).toContainText(de.map.isleText);
  const ways = await page.locator('.place.open:not(.isle)').count();
  await expectToFit(page);
  await action(page, 'goToIsle').click();
  const { title, lore, choices } = de.isles.birds;
  await expect(page.locator('#toasts')).toContainText(de.toasts.isleFound(title));
  await expect(page.locator('#stage h2')).toHaveText(title);
  await expectToFit(page);
  await page.locator('.choices button').first().click();
  await expect(page.locator('#stage .prose')).toHaveText(choices[0]!.outcomes[0]!);
  await action(page, 'leaveIsle').click();
  await expect(page.locator('.place.isle')).toHaveClass(/visited/);
  await expect(page.locator('.place.open')).toHaveCount(ways);
  await expect(page.locator('.side')).toContainText(de.companions.piet.name);

  const stored = await page.evaluate((key) => localStorage.getItem(key), KEY + 'chronicle');
  expect(JSON.parse(stored!)).toMatchObject({ isles: ['birds'] });
  await page.keyboard.press('Escape');
  await action(page, 'home').click();
  await page.locator('#open-chronicle').click();
  await expect(page.locator('#dialog')).toContainText(lore);
  await expectToFit(page);
});

test('what is true behind something can be read there and later in the chronicle', async ({
  page,
}) => {
  await skipHints(page);
  rules.newRun('warden', 0, 'fullNets', 1, 3);
  Object.assign(rules.run, { screen: 'event', event: 'sickbed' });
  await openRun(page);
  const { truth, truths, chronicle } = de;
  const dialog = page.locator('#dialog');
  await expect(page.locator('.truth')).toHaveText(`${truth.title}: ${truths.sow.name}`);
  await expectToFit(page);
  await action(page, 'truth').click();
  await expect(dialog.locator('.prose')).toHaveText(truths.sow.text);
  await expect(dialog.locator('.truth-kind')).toContainText(truth.legend);
  const more = dialog.locator('.more');
  await expect(more.locator('p').first()).toBeHidden();
  await more.locator('summary').click();
  await expect(more.locator('p').first()).toBeVisible();
  await expect(more.locator('a').first()).toHaveAttribute('href', /^https:/);
  await expectToFit(page);
  await action(page, 'close').click();
  await expect(page.locator('.choices')).toBeVisible();

  /* In a fight, next to the enemy, without choosing it */
  rules.startFight(['gonger', 'wolfOfStrand'], 'fight');
  await openRun(page);
  await expect(page.locator('.truth-mark')).toHaveCount(2);
  await page.locator('.truth-mark').nth(1).click();
  await expect(dialog.locator('.original svg')).toBeVisible();
  await expect(dialog.locator('figcaption')).toHaveText(de.originals.strand);
  await expectToFit(page);
  await action(page, 'close').click();
  await page.locator('.truth-mark').first().click();
  await expect(dialog.locator('h2')).toHaveText(truths.gonger.name);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.locator('.marked')).toHaveCount(0);

  await page.keyboard.press('Escape');
  await action(page, 'home').click();
  await page.locator('#open-chronicle').click();
  await expect(dialog).toContainText(chronicle.truths(2, Object.keys(truths).length));
  await expect(dialog).toContainText(truths.gonger.text);
  await expect(dialog).not.toContainText(truths.bogBodies.name);
  await expect(dialog.locator('.timeline li')).toHaveCount(5);
  await expect(dialog.locator('.timeline li:not(.missing)')).toHaveText([/^1634/]);
  await expectToFit(page);
});

test('whoever knows Rungholt can walk into its last night', async ({ page }) => {
  await page.goto('./');
  const reach = async (rungholt: boolean) => {
    await page.evaluate(([key, value]) => localStorage.setItem(key, value), [
      KEY + 'chronicle',
      JSON.stringify({ hints: 99, lessons: ['terp'], rungholt }),
    ] as const);
    rules.newRun('warden', 0, 'denseFog', 10, 3);
    rules.run.chapter = 3;
    rules.goToTerp();
    await openRun(page);
  };
  await reach(false);
  await expect(action(page, 'nextChapter')).toHaveCount(1);
  await reach(true);
  await expect(action(page, 'nextChapter')).toHaveCount(2);
  await expect(page.locator('.fork')).toHaveText(de.lastNight.fork);
  await expectToFit(page);
  await action(page, 'nextChapter').last().click();
  await expect(page.locator('header .chapter')).toContainText(de.lastNight.name);
  await expect(page.locator('header')).toContainText('1/3');
  await expectToFit(page);

  rules.startChapter(4, 'night');
  rules.run.position = [9, 0];
  rules.startFight(['reveller', 'townGuard'], 'fight');
  await openRun(page);
  await expect(page.locator('.battle')).toBeVisible();
  await expect(page.locator('header')).toContainText('3/3');
  await expectToFit(page);
});

test('the pilot is unlocked by the Bell Founder and lives from the tide', async ({ page }) => {
  await page.addInitScript(
    (key) => localStorage.setItem(key, '{"hints":99,"lessons":["cards","relic"]}'),
    KEY + 'chronicle',
  );
  const pilot = page.locator('.heroes button').filter({ hasText: de.heroes.pilot.name });
  await page.goto('./');
  await page.locator('#play').click();
  await expect(pilot).toBeDisabled();
  await page.addInitScript(
    (key) => localStorage.setItem(key, '{"hints":99,"achievements":["bellFounder"]}'),
    KEY + 'chronicle',
  );
  await page.reload();
  await page.locator('#play').click();
  await pilot.click();
  await expectToFit(page);

  rules.newRun('pilot', 0, 'denseFog', 10, 3);
  rules.startFight(['drownedOx'], 'fight');
  rules.fight.status.mistressOfTheTide = 1;
  rules.fight.hand = [rules.newCard('castOff')];
  await openRun(page);
  const resource = page.locator('.resources');
  await expect(resource).toHaveText(`${de.terms.undertow.name} 4`);
  const cost = page.locator('[data-card="castOff"] .cost');
  await expect(cost).toHaveText('1');
  await action(page, 'sluice').click();
  await expect(resource).toHaveText(`${de.terms.undertow.name} ${4 + rules.UNDERTOW}`);
  await expect(cost).toHaveText('0');
  await expect(action(page, 'sluice')).toHaveCount(0);
  await expectToFit(page);
});

test('the rider is unlocked by himself and gallops with enough momentum', async ({ page }) => {
  const rider = page.locator('.heroes button').filter({ hasText: de.heroes.rider.text });
  await page.addInitScript(
    (key) => localStorage.setItem(key, '{"hints":99,"achievements":["whiteHorse"]}'),
    KEY + 'chronicle',
  );
  await page.goto('./');
  await page.locator('#play').click();
  await rider.click();
  await expectToFit(page);

  rules.newRun('rider', 0, 'denseFog', 10, 3);
  rules.startFight(['skeletonHorse'], 'monster');
  rules.fight.hand = [
    rules.newCard('trotOn'),
    rules.newCard('rideUp'),
    rules.newCard('cropStroke'),
  ];
  rules.fight.momentum = 2;
  await openRun(page);
  const momentum = page.locator('.resources .momentum');
  await expect(momentum).toHaveText(`${de.terms.momentum.name} 2`);
  await expect(page.locator('.at-gallop.on')).toHaveCount(0);
  await page.locator('[data-card="trotOn"]').click();
  await expect(momentum).toHaveText(`${de.terms.momentum.name} 4`);
  await page.locator('[data-card="rideUp"]').click();
  await page.locator('.enemies .figure').click();
  await expect(momentum).toHaveText(`${de.terms.gallop.name} 5`);
  await expect(momentum.locator('.on')).toHaveCount(2);
  await expect(page.locator('.at-gallop.on')).toHaveCount(1);
  await expectToFit(page);
});

test('a large window shows everything larger, but still without scrolling', async ({ page }) => {
  test.skip(isPhone(), 'Only for large windows');
  await page.addInitScript(
    (key) => localStorage.setItem(key, '{"hints":99,"lessons":["terp"],"rungholt":true}'),
    KEY + 'chronicle',
  );
  const screens: Record<string, () => void> = {
    merchant: () => {
      rules.run.screen = 'merchant';
      rules.openMerchant();
    },
    campfire: () => (rules.run.screen = 'campfire'),
    turningPoint: () => (rules.run.screen = 'turningPoint'),
    /* The one with the most truths */
    secondTurningPoint: () => {
      rules.run.screen = 'turningPoint';
      rules.run.chapter = 2;
    },
    terp: () => {
      rules.goToTerp();
    },
    fork: () => {
      rules.run.chapter = 3;
      rules.goToTerp();
    },
    fight: () => {
      rules.startFight(['dykeRat'], 'fight');
      for (let i = 0; i < 10; i++) rules.fight.hand[i] ??= rules.newCard('strike');
    },
  };
  for (const height of [953, 1080]) {
    await page.setViewportSize({ width: 1916, height });
    for (const [name, prepare] of Object.entries(screens)) {
      rules.newRun('warden', 0, 'denseFog', 10, 3);
      prepare();
      await openRun(page);
      await expect(page.locator('.page'), name).not.toBeEmpty();
      const hidden = await page
        .locator('.page')
        .evaluate((element) => element.scrollHeight - element.clientHeight);
      expect(hidden, `${name} at ${height}`).toBeLessThanOrEqual(0);
    }
    /* The hand leaves the button free, and a dragged card stays under the mouse */
    const box = async (selector: string) => (await page.locator(selector).first().boundingBox())!;
    /* Waits until the cards have flown in, then reads where they lie without the mouse */
    await page.locator('.hand .card').last().hover();
    await page.mouse.move(900, 300);
    await page.waitForTimeout(250);
    const last = await box('.hand .card:last-child');
    expect(last.x + last.width).toBeLessThan((await box('.turn .btn')).x + 20);
    await page.mouse.move(last.x + last.width / 2, last.y + 90);
    await page.mouse.down();
    await page.mouse.move(900, 400, { steps: 4 });
    await page.mouse.move(1300, 300, { steps: 4 });
    const dragged = await box('.dragged');
    expect(Math.abs(dragged.x + dragged.width / 2 - 1300)).toBeLessThan(4);
    await page.mouse.up();
  }
});

test('on a phone, the first tap shows a card and the second plays it', async ({ page }) => {
  test.skip(!isPhone(), 'Only with a finger');
  await openFight(page, 'strike', 'guard', 'strike');
  const cards = page.locator('.hand .card');
  const tap = (selector: string) =>
    page
      .locator(selector)
      .first()
      .tap({ position: { x: 14, y: 30 } });

  await tap('.hand [data-card="guard"]');
  await expect(page.locator('.hand .selected')).toHaveAttribute('data-card', 'guard');
  await expect(page.locator('.targetable')).toHaveCount(0);
  await tap('.hand .selected');
  await expect(cards).toHaveCount(2);
  await expect(page.locator('.hero .block-badge')).toBeVisible();

  await tap('.hand [data-card="strike"]');
  await expect(page.locator('.targetable')).toHaveCount(2);
  await page.locator('.enemies .figure').nth(1).tap();
  await expect(cards).toHaveCount(1);
  await expect(page.locator('.enemies .life').nth(1)).not.toHaveText('30 / 30');

  /* Holding a card only explains it */
  const box = (await cards.first().boundingBox())!;
  const session = await page.context().newCDPSession(page);
  const touchPoints = [{ x: box.x + 20, y: box.y + 40 }];
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints });
  await expect(page.locator('#tip')).toBeVisible();
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect(page.locator('#tip')).toBeVisible();
  await expect(page.locator('.selected')).toHaveCount(0);
  await expect(cards).toHaveCount(1);
});

test('a phone on its side shows the whole fight', async ({ page }) => {
  test.skip(!isPhone(), 'Only for phones');
  await page.setViewportSize({ width: 740, height: 340 });
  await openFight(page, 'strike', 'guard', 'strike', 'guard', 'strike');
  for (const selector of ['.orb', '.turn .btn', '.hero .picture', '.enemies .life', '.intent'])
    await expect(page.locator(selector).first(), selector).toBeInViewport({ ratio: 0.95 });
  await expectToFit(page);
});

test('the intent of an enemy floats right above its head', async ({ page }) => {
  rules.newRun('warden', 0, 'leanYear', 1, 3);
  rules.startFight(['oldEdibleCrab'], 'fight');
  await openRun(page);
  // The eyes of the crab end at 69 of 202, between its claws
  const picture = (await page.locator('.enemies .picture').boundingBox())!;
  const intent = (await page.locator('.intent').boundingBox())!;
  const size = Math.min(picture.width / 200, picture.height / 202);
  const head = picture.y + picture.height - (194 - 69) * size;
  const gap = head - intent.y - intent.height;
  expect(gap).toBeGreaterThan(0);
  expect(gap).toBeLessThan(16);
});

test('each hint appears once, when it is needed', async ({ page }) => {
  await skipHints(page);
  const lesson = page.locator('.lesson');
  const understood = lesson.locator('button');
  rules.newRun('warden', 0, 'denseFog', 1, 3);
  rules.addCompanion('nisPuk');
  await openRun(page);
  await expect(lesson).toContainText(de.lessons.companion);
  await expectToFit(page);
  await understood.click();
  await expect(lesson).toHaveCount(0);

  await page.locator('.place.open').first().click();
  await expect(lesson).toContainText((isPhone() ? de.touch : de.lessons).call);
  await expectToFit(page);
  /* Doing it counts as having understood it */
  await action(page, 'call').click();
  await expect(lesson).toHaveCount(0);
  await expect(page.locator('.companions button')).toBeDisabled();
  await expect(page.locator('.companions button')).toContainText(de.fight.resting(3));

  /* Not after a reload, because skipHints starts the chronicle anew with every load */
  const stored = await page.evaluate((key) => localStorage.getItem(key), KEY + 'chronicle');
  expect(JSON.parse(stored!)).toMatchObject({ lessons: ['companion', 'call'] });
});

test('a reward explains relics first, then cards', async ({ page }) => {
  rules.newRun('warden', 0, 'denseFog', 1, 3);
  const cards = [{ id: 'pileDriver' as const, upgraded: false }];
  rules.run.tasks = [{ kind: 'reward', source: 'fight', lines: [], relics: ['amber'], cards }];
  await openRun(page);
  const lesson = page.locator('.lesson');
  await expect(lesson).toContainText((isPhone() ? de.touch : de.lessons).relic);
  await action(page, 'learn').click();
  await expect(lesson).toContainText(de.lessons.cards);
  await expectToFit(page);
  await action(page, 'takeCard').click();
  await expect(page.locator('.map')).toBeVisible();
  await expect(lesson).toHaveCount(0);
});

test('companions show who comes along and how to switch', async ({ page }) => {
  await skipHints(page);
  rules.newRun('warden', 0, 'denseFog', 1, 3);
  rules.addCompanion('nisPuk');
  rules.addCompanion('ole');
  await openRun(page);
  const { map } = de;
  const along = page.locator('.along');
  const { changeCompanion } = isPhone() ? de.touch : map;
  await expect(along).toHaveText(`${map.companionsAlong(1, 1)}, ${changeCompanion}.`);
  const chosen = page.locator('.side [data-do="takeAlong"].on');
  await expect(chosen).toContainText(de.companions.ole.name);
  await page.locator('[data-do="takeAlong"][data-value="nisPuk"]').click();
  await expect(chosen).toHaveCount(1);
  await expect(chosen).toContainText(de.companions.nisPuk.name);
});

test('the tooltip of a card names its rarity and class', async ({ page }, { project }) => {
  test.skip(project.name === 'phone', 'there is nothing to hover with');
  await openFight(page, 'pileDriver', 'mud');
  const tip = page.locator('#tip');
  await page.locator('[data-card="pileDriver"]').hover();
  await expect(tip).toContainText(`${de.card.rarities[1]}, ${de.heroes.warden.name}`);
  await expect(tip).toContainText(de.terms.ebb.text);
  await page.locator('[data-card="mud"]').hover();
  await expect(tip).toContainText(de.card.burden);
});

test('the rulebook opens from the start screen and from the menu', async ({ page }) => {
  await page.goto('./');
  const title = page.locator('#dialog h2');
  for (const language of ['en', 'de'] as const) {
    await page.locator('#language').selectOption(language);
    await page.locator('#open-rules').click();
    await expect(title).toHaveText(LANGUAGES[language].rulebook.title);
    await expectToFit(page);
    await page.keyboard.press('Escape');
    await expect(page.locator('#dialog')).toBeHidden();
  }
  rules.newRun('warden', 0, 'denseFog', 1, 3);
  await openRun(page);
  await page.keyboard.press('Escape');
  await page.locator('#dialog [data-value="rules"]').click();
  await expect(title).toHaveText(de.rulebook.title);
  await action(page, 'close').first().click();
  await expect(page.locator('.map')).toBeVisible();
});

test('giving up ends the campaign and fills the chronicle', async ({ page }) => {
  rules.newRun('warden', 0, 'denseFog', 1, 3);
  await openRun(page);
  await page.keyboard.press('Escape');
  await expectToFit(page);
  await page.locator('#dialog [data-value="giveUp"]').click();
  await action(page, 'giveUp').click();
  await expect(page.locator('h2')).toContainText([de.end.death.name]);
  await action(page, 'finish').click();
  await expect(page.locator('#start')).toBeVisible();
  await expect(page.locator('#resume')).toBeHidden();
  await page.locator('#open-chronicle').click();
  await expect(page.locator('#dialog h2')).toHaveText(de.chronicle.title);
  await expectToFit(page);
});

test('a code takes the campaign to another browser', async ({ page }) => {
  rules.newRun('ringer', 0, 'denseFog', 1, 3);
  await openRun(page);
  await page.keyboard.press('Escape');
  await action(page, 'createCode').click();
  await expect(page.locator('#code')).not.toHaveValue('');
  const code = await page.locator('#code').inputValue();
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator('#open-settings').click();
  await page.locator('#code').fill('nonsense');
  await action(page, 'loadCode').click();
  await expect(page.locator('#toasts')).toHaveText(de.toasts.unreadable);
  await page.locator('#code').fill(code);
  await action(page, 'loadCode').click();
  await expect(page.locator('#resume')).toHaveText(de.start.resume(de.heroes.ringer.name, 1));
});

test('starts in the language of the browser and remembers another one', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('h1')).toHaveText(de.title);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await page.locator('#language').selectOption('en');
  await expect(page.locator('#play')).toHaveText(en.start.play);
  await page.reload();
  await expect(page.locator('#play')).toHaveText(en.start.play);
  await expect(page).toHaveTitle(en.title);
});

test.describe('without a translation', () => {
  test.use({ locale: 'fr-FR' });
  test('starts in English', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('#play')).toHaveText(en.start.play);
  });
});
