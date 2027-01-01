/* The sea in the background: from the start screen on, and silent while the game is in the background. */
import { expect, type Page, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { KEY, watchErrors } from './helpers.ts';

const { de } = LANGUAGES;
declare global {
  /* Every AudioContext of the page, and how many tones have started (the sea has one oscillator too) */
  var contexts: AudioContext[];
  var tones: number;
}

async function watchSound(page: Page) {
  watchErrors(page);
  await page.addInitScript(() => {
    globalThis.contexts = [];
    globalThis.tones = 0;
    globalThis.AudioContext = class extends AudioContext {
      constructor() {
        super();
        contexts.push(this);
      }
    };
    globalThis.OscillatorNode = class extends OscillatorNode {
      override start(when?: number) {
        tones++;
        super.start(when);
      }
    };
  });
}
test.beforeEach(({ page }) => watchSound(page));

const states = (page: Page) => page.evaluate(() => contexts.map(({ state }) => state));
const expectSound = (page: Page) => expect.poll(() => states(page)).toEqual(['running']);
const expectSilence = (page: Page) => expect.poll(() => states(page)).toEqual(['suspended']);
const time = (page: Page) => page.evaluate(() => contexts[0]!.currentTime);

/* Tabs in tests are always visible and in front, so these two only pretend. */
const setHidden = (page: Page, hidden: boolean) =>
  page.evaluate((value) => {
    Object.defineProperty(document, 'hidden', { configurable: true, value });
    document.dispatchEvent(new Event('visibilitychange'));
  }, hidden);
const setFocus = (page: Page, focus: boolean) =>
  page.evaluate((name) => dispatchEvent(new Event(name)), focus ? 'focus' : 'blur');
const WAYS = {
  'another tab': setHidden,
  'another window': (p: Page, away: boolean) => setFocus(p, !away),
};

test('the music tries to start with the page and is blocked until the first input', async ({
  page,
}) => {
  await page.goto('./');
  await expectSilence(page);
  /* Nowhere near a button */
  await page.mouse.click(2, 2);
  await expectSound(page);
  await expect(page.locator('#start')).toBeVisible();
});

test('the music starts with the page where the browser allows it', async ({
  playwright,
  baseURL,
}) => {
  const browser = await playwright.chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ['--autoplay-policy=no-user-gesture-required'],
  });
  const page = await browser.newPage({ baseURL });
  await watchSound(page);
  await page.goto('./');
  await expectSound(page);
  await browser.close();
});

test('the music waits for the intro, and the click that skips it counts', async ({ page }) => {
  /* The intro stays away from controlled browsers, so this one pretends not to be one */
  await page.addInitScript(() =>
    Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }),
  );
  await page.goto('./');
  const intro = page.locator('#softcap-splash');
  await expect(intro).toBeVisible();
  expect(await states(page)).toEqual([]);
  /* The intro ignores input in the first moment */
  await page.waitForTimeout(400);
  await page.mouse.click(2, 2);
  await expect(intro).toHaveCount(0);
  await expectSound(page);
});

test('a key starts the music too', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('a');
  await expectSound(page);
});

test('a tap starts the music too', async ({ page, hasTouch }) => {
  test.skip(!hasTouch, 'only with a touchscreen');
  await page.goto('./');
  await page.touchscreen.tap(2, 2);
  await expectSound(page);
});

test('the music goes on through all menus without starting again', async ({ page }) => {
  await page.goto('./');
  let before = 0;
  const expectToGoOn = async () => {
    await expectSound(page);
    const now = await time(page);
    expect(now).toBeGreaterThanOrEqual(before);
    before = now;
  };
  for (const id of ['open-settings', 'open-rules', 'open-chronicle', 'whats-new']) {
    await page.locator('#' + id).click();
    await expectToGoOn();
    await page.keyboard.press('Escape');
    await expectToGoOn();
  }
  await page.locator('#play').click();
  await expectToGoOn();
  await page.locator('[data-do="home"]').click();
  await expect(page.locator('#start')).toBeVisible();
  await expectToGoOn();
});

for (const [name, setAway] of Object.entries(WAYS)) {
  test(`${name} silences everything, and it goes on at the same place`, async ({ page }) => {
    await page.goto('./');
    await page.locator('#open-settings').click();
    await expectSound(page);
    await setAway(page, true);
    await expectSilence(page);
    const before = await time(page);
    await page.waitForTimeout(300);
    expect(await time(page)).toBe(before);
    await setAway(page, false);
    await expectSound(page);
    await expect.poll(() => time(page)).toBeGreaterThan(before);
    /* Still the same sea */
    expect(await page.evaluate(() => tones)).toBe(1);
  });

  test(`${name} does not silence the music if the player wants it`, async ({ page }) => {
    await page.goto('./');
    await page.locator('#open-settings').click();
    const button = page.locator('[data-do="backgroundSound"]');
    await expect(button).toHaveText(de.settings.backgroundSound(false));
    await button.click();
    await expect(button).toHaveText(de.settings.backgroundSound(true));
    await page.reload();
    await page.locator('#open-settings').click();
    await expect(button).toHaveText(de.settings.backgroundSound(true));
    await expectSound(page);
    await setAway(page, true);
    const before = await time(page);
    await expect.poll(() => time(page)).toBeGreaterThan(before);
    await expectSound(page);
  });
}

test('the music stays off everywhere once the sound is off', async ({ page }) => {
  await page.goto('./');
  await page.locator('#open-settings').click();
  await expectSound(page);
  await page.locator('[data-do="sound"]').click();
  await expectSilence(page);
  await page.keyboard.press('Escape');
  await setHidden(page, true);
  await setHidden(page, false);
  await page.mouse.click(2, 2);
  await expectSilence(page);
  await page.reload();
  await page.mouse.click(2, 2);
  await page.locator('#play').click();
  expect(await states(page)).toEqual([]);
});

test('a code brings its sound setting along', async ({ page }) => {
  await page.goto('./');
  await page.evaluate((key) => localStorage.setItem(key, '{"sound":false}'), KEY + 'chronicle');
  await page.reload();
  await page.locator('#open-settings').click();
  await page.locator('[data-do="createCode"]').click();
  const code = await page.locator('#code').inputValue();
  await page.locator('[data-do="sound"]').click();
  await expectSound(page);
  await page.locator('#code').fill(code);
  await page.locator('[data-do="loadCode"]').click();
  await expectSilence(page);
});
