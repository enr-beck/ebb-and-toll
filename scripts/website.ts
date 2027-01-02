/* Puts everything softcapgames.com shows about the game into dist/website, after npm run build: texts, pictures and
   highlights from the changelogs. It is published with the game, and the website fetches it every night. The format
   is described in the README of softcapgames-website. The service worker does not know these files, players never
   load them. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { chromium, type Page } from '@playwright/test';
import { preview } from 'vite';
import { heroDrawing } from '../src/art.ts';
import { scene, START_SCENE } from '../src/landscapes.ts';
import { highlights, parseChangelog } from '../src/changelog.ts';
import { heroPicture } from '../src/chronicle-art.ts';
import type { CardId, EnemyId, HeroId } from '../src/content.ts';
import { type LanguageId, LANGUAGES } from '../src/lang/index.ts';
import { campfirePicture, eventPicture, terpPicture } from '../src/place-art.ts';
import * as rules from '../src/rules.ts';
import { texts } from './website-texts.ts';

const OUT = 'dist/website';
const HEROES = ['warden', 'wrecker', 'ringer', 'pilot', 'rider'] as const satisfies HeroId[];
/* Cards that work differently at ebb and at flood */
const TIDE_CARDS = ['laySod', 'offshoreWind', 'floodWall'] as const satisfies CardId[];
const WIDE = { width: 1600, height: 900 };
const SCREEN = { width: 1440, height: 810 };

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const server = await preview({ logLevel: 'warn' });
const address = server.resolvedUrls!.local[0]!;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const converter = await browser.newPage();

/* The browser turns the pictures into WebP, which is much smaller. */
async function save(file: string, png: Buffer) {
  const { url, width, height } = await converter.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext('2d')!.drawImage(image, 0, 0);
    return {
      url: canvas.toDataURL('image/webp', 0.85),
      width: image.width,
      height: image.height,
    };
  }, png.toString('base64'));
  const name = `${file}.webp`;
  writeFileSync(`${OUT}/${name}`, Buffer.from(url.split(',')[1]!, 'base64'));
  return { file: name, width, height };
}

/* ---------- Drawings, the same in all languages ---------- */

/* What the game draws, without the game around it. Where nothing is drawn, the picture is transparent. */
async function draw(html: string, size: { width: number; height: number }, scale = 2) {
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: scale });
  await page.setContent(`<!doctype html><style>
    body { margin: 0; overflow: hidden; }
    .scene, .scene svg { position: absolute; inset: 0; width: 100%; height: 100%; }
    .scene .clouds, .scene .mist { width: 200%; }
    .fill { display: block; width: 100%; height: 100%; }
  </style>${html}`);
  const png = await page.screenshot({ omitBackground: true });
  await page.close();
  return png;
}
const figure = (id: HeroId, style: string) =>
  `<svg viewBox="0 -8 200 202" style="position:absolute;${style}"><ellipse cx="100" cy="190" rx="74" ry="9" fill="#08191c" opacity=".4"/>${heroDrawing(id)}</svg>`;
/* Pictures of places are 80 high and wider than what is shown here, which begins at x */
const place = (drawing: string, x: number) =>
  draw(`<svg class="fill" viewBox="${x} 0 160 80">${drawing}</svg>`, { width: 400, height: 200 });

const night = scene(START_SCENE);
/* On a tile of the website, often only the middle of this picture is in view */
const game = await save(
  'game',
  await draw(
    `<div class="scene" style="inset:-20px auto auto -520px;width:1600px;height:900px">${night}</div>${figure('ringer', 'width:330px;left:130px;top:150px')}`,
    { width: 800, height: 500 },
  ),
);
/* The website writes the name of the game over the left half, in the colour of the moon. So it stands between the name and the tower. */
const coast = await save(
  'scene',
  await draw(
    `<div class="scene">${scene(START_SCENE, 820)}</div>`,
    { width: 1920, height: 1080 },
    1,
  ),
);
const party = await save(
  'party',
  await draw(
    figure('wrecker', 'width:220px;left:0;bottom:18px') +
      figure('ringer', 'width:220px;left:402px;bottom:18px') +
      figure('warden', 'width:250px;left:186px;bottom:0'),
    { width: 622, height: 254 },
  ),
);
const heroes = {
  warden: await save('warden', await draw(heroPicture('warden'), { width: 400, height: 200 })),
  wrecker: await save('wrecker', await draw(heroPicture('wrecker'), { width: 400, height: 200 })),
  ringer: await save('ringer', await draw(heroPicture('ringer'), { width: 400, height: 200 })),
  pilot: await save('pilot', await draw(heroPicture('pilot'), { width: 400, height: 200 })),
  rider: await save('rider', await draw(heroPicture('rider'), { width: 400, height: 200 })),
};
const features = {
  terp: await save('terp', await place(terpPicture(['smithy', 'chapel', 'beacon', 'sluice']), 225)),
  encounters: await save('encounters', await place(eventPicture('porridge', 'warden'), 130)),
  lanterns: await save('lanterns', await place(campfirePicture('warden'), 80)),
};

/* ---------- Pictures from the running game ---------- */

/* The same campaign every time, as saved by the game */
function campaign(hero: HeroId, chapter: number, prepare: () => void = () => undefined) {
  rules.newRun(hero, 0, 'racingTides', 10, 7);
  if (chapter > 1) rules.startChapter(chapter);
  rules.run.tasks = [];
  prepare();
  return JSON.stringify(rules.run);
}
const fight = (hero: HeroId, chapter: number, enemies: EnemyId[], flood: boolean, hand: CardId[]) =>
  campaign(hero, chapter, () => {
    rules.run.companions = ['wiebke'];
    rules.startFight(enemies, 'fight');
    rules.fight.flood = flood;
    rules.fight.hand = hand.map((id) => rules.newCard(id));
  });

/* Continues this campaign, without the hints for beginners */
async function play(language: LanguageId, run: string, viewport = SCREEN) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await page.addInitScript(
    (entries) => {
      for (const [key, value] of Object.entries(entries))
        localStorage.setItem(`ebb-and-toll.${key}`, value);
    },
    {
      run,
      language: JSON.stringify(language),
      chronicle: JSON.stringify({
        hints: 99,
        lessons: ['cards', 'relic', 'companion', 'call', 'terp'],
      }),
    },
  );
  await page.goto(address);
  /* The intro lies above the button */
  await page.locator('#resume').evaluate((button: HTMLElement) => button.click());
  await page.locator('#stage > *').first().waitFor();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  /* The water rises and the cards fly in */
  await page.waitForTimeout(2000);
  return page;
}
async function shot(page: Page) {
  const png = await page.screenshot();
  await page.close();
  return png;
}

/* The same place at both tides, with a wave between them and nothing but the figures */
async function tides() {
  const [ebb, flood] = await Promise.all(
    [false, true].map(async (isFlood) => {
      const page = await play(
        'en',
        fight('warden', 1, ['shoreCrab', 'stormGull'], isFlood, []),
        WIDE,
      );
      await page.addStyleTag({
        content: `#stage * { visibility: hidden !important; }
          #stage .figure .picture svg:not(.icon), #stage .figure .picture svg:not(.icon) * { visibility: visible !important; }`,
      });
      return (await shot(page)).toString('base64');
    }),
  );
  const wave = Array.from(
    { length: 61 },
    (_, i) => [675 + Math.sin((i / 60) * Math.PI * 5) * 14, i * 15] as const,
  );
  const line = wave.map(([x, y]) => `${x}px ${y}px`).join(',');
  return draw(
    `<style>img, svg { position: absolute; width: 1600px; height: 900px; }</style>
    <img src="data:image/png;base64,${ebb}"><img src="data:image/png;base64,${flood}" style="clip-path:polygon(${line},1600px 900px,1600px 0)">
    <svg viewBox="0 0 1600 900"><polyline points="${wave.join(' ')}" fill="none" stroke="#e8f7f1" stroke-width="5"/></svg>`,
    WIDE,
    1.25,
  );
}
const tide = await save('tide', await tides());

/* Single cards, with nothing around them */
async function cards(language: LanguageId) {
  const run = campaign('warden', 1, () => {
    rules.run.deck = TIDE_CARDS.map((id) => rules.newCard(id));
  });
  const page = await play(language, run);
  await page.locator('[data-value="deck"]').click();
  await page.locator('.deck .card').first().waitFor();
  await page.evaluate(() => {
    const deck = [...document.querySelectorAll('.deck .card')];
    document.body.replaceChildren(...deck);
    document.documentElement.style.background = document.body.style.background = 'none';
    document.body.style.cssText += 'display:flex;flex-direction:row;gap:60px;padding:60px';
  });
  /* They only move to their new places otherwise */
  await page.addStyleTag({
    content: '* { transition: none !important; animation: none !important }',
  });
  await page.waitForTimeout(200);
  const pictures = [];
  for (const id of TIDE_CARDS) {
    const box = (await page.locator(`[data-card="${id}"]`).boundingBox())!;
    /* The circle with the cost sticks out at the top left */
    const clip = { x: box.x - 14, y: box.y - 14, width: box.width + 22, height: box.height + 22 };
    const png = await page.screenshot({ omitBackground: true, clip });
    pictures.push({
      ...(await save(`card-${id.toLowerCase()}-${language}`, png)),
      alt: LANGUAGES[language].cards[id].name,
    });
  }
  await page.close();
  return pictures;
}

async function pageOf(language: LanguageId, changelog: string) {
  const t = texts[language];
  const { heroes: names, title } = LANGUAGES[language];
  const [, subtitle] = title.split(': ');
  const screen = async (name: keyof typeof t.screens, run: string) => ({
    ...(await save(`${name}-${language}`, await shot(await play(language, run)))),
    alt: t.screens[name],
    caption: t.screens[name],
  });
  return {
    text: t.text,
    facts: t.facts,
    /* The website shows the part of the name after the colon on its own */
    ...(subtitle && { subtitle }),
    titles: t.titles,
    picture: { ...game, alt: t.alt },
    scene: { ...coast, alt: t.scene },
    gallery: {
      title: t.heroes.title,
      text: t.heroes.text,
      pictures: HEROES.map((id) => ({
        ...heroes[id],
        alt: names[id].name,
        caption: names[id].name,
        title: names[id].name,
        text: t.heroes.about[id],
      })),
    },
    tide: {
      ebb: t.tide.ebb,
      flood: t.tide.flood,
      title: t.tide.title,
      text: t.tide.text,
      party: { ...party, alt: t.party },
      picture: { ...tide, alt: t.tide.alt },
      cards: await cards(language),
    },
    features: (['terp', 'encounters', 'lanterns'] as const).map((id) => ({
      ...t.features[id],
      picture: { ...features[id], alt: t.features[id].title },
    })),
    screens: [
      await screen('map', campaign('warden', 2)),
      await screen(
        'fight',
        fight('wrecker', 3, ['drownedSailor', 'youngKraken'], true, [
          'grapplingHook',
          'keelhaul',
          'blackSails',
          'falseLight',
          'throwSalt',
        ]),
      ),
    ],
    highlights: highlights(english, changelog),
  };
}

const english = readFileSync('CHANGELOG.md', 'utf8');
const page = {
  format: 1,
  updated: parseChangelog(english)[0]!.time,
  languages: Object.keys(LANGUAGES),
  de: await pageOf('de', readFileSync('CHANGELOG.de.md', 'utf8')),
  en: await pageOf('en', english),
};
writeFileSync(`${OUT}/page.json`, JSON.stringify(page, null, 2) + '\n');
await browser.close();
await server.close();
console.log(`${OUT}: texts, pictures and ${page.en.highlights.length} highlights`);
