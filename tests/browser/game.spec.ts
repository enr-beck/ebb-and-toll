/* Playing: from the choice of the hero into a fight, all screens, saving and the languages. */
import { expect, type Page, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import * as rules from '../../src/rules.ts';
import { expectToFit, KEY, watchErrors } from './helpers.ts';

const { de, en } = LANGUAGES;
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
