/* Draws the picture that messengers and social networks show for a link to the game: npm run preview-image.
   Needs the browser of Playwright. */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { heroDrawing } from '../src/art.ts';
import { scene, START_SCENE } from '../src/landscapes.ts';
import type { HeroId } from '../src/content.ts';

/* The size that most of them expect, with everything important away from the edges */
const SIZE = { width: 1200, height: 630 };
const root = path.join(import.meta.dirname, '..');
const font = readFileSync(
  path.join(
    root,
    'node_modules/@fontsource/grenze-gotisch/files/grenze-gotisch-latin-600-normal.woff2',
  ),
).toString('base64');

const heroes = (['wrecker', 'warden', 'ringer'] satisfies HeroId[])
  .map(
    (id) =>
      `<svg class="hero" viewBox="0 -8 200 202"><ellipse cx="100" cy="190" rx="74" ry="9" fill="#08191c" opacity=".5"/>${heroDrawing(id)}</svg>`,
  )
  .join('');

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const page = await browser.newPage({ viewport: SIZE });
await page.setContent(`<!doctype html><style>
  @font-face { font-family: Title; src: url(data:font/woff2;base64,${font}); }
  body { margin: 0; overflow: hidden; font-family: Title; color: #f4f8f2; }
  #scene, #scene svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  #scene .clouds, #scene .mist { width: 200%; }
  h1 { position: absolute; left: 64px; top: 206px; margin: 0; font-size: 146px; line-height: 1;
    font-weight: 600; text-shadow: 0 5px 0 #0b262c; }
  small { display: block; margin-top: 26px; font-size: 58px; text-shadow: 0 3px 0 #0b262c; }
  .heroes { position: absolute; right: 44px; bottom: 34px; display: flex; }
  .hero { width: 216px; margin-left: -34px; }
  .hero:nth-child(2) { width: 240px; margin-bottom: -14px; z-index: 1; }
</style><div id="scene">${scene(START_SCENE)}</div>
<h1>Ebb &amp; Toll<small>The Bells of Rungholt</small></h1><div class="heroes">${heroes}</div>`);
await page.evaluate(() => document.fonts.ready.then(() => undefined));
await page.screenshot({ path: path.join(root, 'public/preview.png') });
await browser.close();
