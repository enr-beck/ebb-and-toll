# Ebb & Toll: The Bells of Rungholt

[![CI](https://github.com/enr-beck/ebb-and-toll/actions/workflows/ci.yml/badge.svg)](https://github.com/enr-beck/ebb-and-toll/actions/workflows/ci.yml)

A roguelite deck-building game on the mudflats of North Frisia. The sea has gone out to the horizon, and under the tide the bells of the drowned city of Rungholt are ringing. You set out with ten cards, three lanterns and one of three heroes. In every fight the tide turns every few rounds, and many cards do something else at ebb than at flood. A campaign has five chapters and four endings, the fourth chapter can be walked in two ways, and it takes several hours. What you remember of it unlocks cards, relics and omens for the next one.

It is available in English and German and starts in the preferred language of your browser. It can be installed as an app and then also runs without a network.

## Development

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Builds the game into `dist` |
| `npm run lint` | Checks the code with ESLint |
| `npm run typecheck` | Checks the types, also of the tests and of the service worker |
| `npm test` | Checks rules and texts, both changelogs, and names that have to match in several files |
| `npm run simulate -- 20 0 10` | Lets a simple bot play 20 campaigns per hero at storm level 0 and chronicle level 10, to judge the balance |
| `npm run test:browser` | Builds the game and plays it in a browser, on desktop and phone size (once before: `npx playwright install chromium`) |
| `npm run test:deploy` | Checks publishing on the server, also with Caddy if `CADDY` is the path to it. Needs Linux |
| `npm run icons` | Draws the app icons again from `scripts/icon.svg` |
| `npm run preview-image` | Draws `public/preview.png` again, the picture for links to the game |
| `npm run website` | Puts texts and pictures for softcapgames.com into `dist`, after `npm run build` |
| `npm run format` | Formats the code |

Every push is checked. On `main`, the checked build is then published, see [Publishing](#publishing). The conventions for branches, names and the changelog are in [CLAUDE.md](CLAUDE.md).

| File | Content |
|---|---|
| `src/index.html`, `src/style.css` | The page and all colours |
| `src/main.ts` | Start screen and entry point |
| `src/rules.ts` | The rules: campaign, map, fights, rewards |
| `src/content.ts` | Heroes, cards, relics, enemies, events and everything else, with values and effects but without texts |
| `src/game.ts`, `src/screens.ts` | The game on the page: input and animations, and the HTML of every screen |
| `src/sprites.ts`, `src/sprites-night.ts`, `src/heroes.ts` | Figures of the enemies and the heroes as SVG |
| `src/landscapes.ts` | Landscapes of the chapters and the water, also as SVG |
| `src/art.ts` | Icons, and the figures as finished pictures |
| `src/horse.ts` | The white horse, which an enemy and a hero share |
| `src/draw.ts` | Tools that all drawings use |
| `src/card-art.ts`, `src/card-art-wrecker.ts`, `src/card-art-ringer.ts`, `src/card-art-pilot.ts`, `src/card-art-rider.ts` | Pictures of the cards, also as SVG |
| `src/chart.ts`, `src/place-art.ts` | Pictures of the map and the places, also as SVG |
| `src/chronicle-art.ts` | Pictures of the chronicle and the choice of hero, also as SVG |
| `src/truth-art.ts` | Pictures after old originals, for what is true behind the game, also as SVG |
| `src/item-art.ts` | Pictures of relics, brews, loot and companions, also as SVG |
| `src/things.ts` | What the pictures of cards and places have in common |
| `src/sound.ts` | All sounds, made in the browser, and when they are silent |
| `src/chronicle.ts` | What stays from campaign to campaign, checking saved data, and the code for taking it along |
| `src/lang/`, `src/i18n.ts` | All texts, one file per language, and the choice of language |
| `src/store.ts` | What the browser remembers |
| `src/changelog.ts`, `src/whats-new.ts` | Reads the changelog, and shows it under “What’s new?” |
| `src/pwa.ts`, `src/service-worker.ts` | Installable app, offline copy and notice about new versions |
| `src/address.ts` | Addresses of the game, imprint and privacy notice |
| `public/softcap-splash.js` | The intro of Soft Cap Games, an unchanged copy from [soft-cap-brand](https://github.com/enr-beck/soft-cap-brand) |
| `scripts/website.ts`, `scripts/website-texts.ts` | Pictures and texts for the page about the game on softcapgames.com |
| `deploy/` | Setup of the server, and publishing there |
| `planning/` | Goal and phases, backlog, known problems of the environment |

**Adding a language:** copy `src/lang/en.ts`, translate it, add a manifest in `public`, and add the language in `src/lang/index.ts`. The type check and `npm test` report anything missing. “What’s new?” then shows the English changelog.

**TypeScript twice:** `tsc` is TypeScript 7 (`@typescript/native`). ESLint cannot use it yet, so the package `typescript` is version 6. Once typescript-eslint supports version 7, one of them is enough.

## Publishing

For now, players find the game on GitHub Pages. It moves to our own server once the subdomain is available.

Along with the game, CI publishes `website/`: texts, pictures and highlights for the page about the game on [softcapgames.com](https://www.softcapgames.com/), which fetches them every night. With the secret `WEBSITE_TOKEN`, CI also starts that right after publishing, see [there](https://github.com/enr-beck/softcapgames-website#pages-of-the-games).

**GitHub Pages:** switch it on once, under Settings → Pages → Source: GitHub Actions, or with

```bash
gh api -X POST repos/enr-beck/ebb-and-toll/pages -f build_type=workflow
```

From the next push to `main` on, the game is at <https://enr-beck.github.io/ebb-and-toll/>. A private repository needs a paid plan for this.

**Own server:** once it is set up, the game also runs at <https://ebb-and-toll.softcapgames.com/>, behind the Caddy of [quadrant-reign](https://github.com/enr-beck/quadrant-reign). Setting it up, once:

1. **DNS:** `ebb-and-toll.softcapgames.com` gets an A record with the address of the server.
2. **Server:** the key belongs only to GitHub Actions and may only publish this game.

   ```bash
   ssh-keygen -t ed25519 -N "" -C ebb-and-toll-deploy -f deploy_key
   scp deploy/setup.sh root@<server>:/root/ebb-and-toll-setup.sh
   scp deploy_key.pub root@<server>:/root/ebb-and-toll_deploy_key.pub
   ssh root@<server> bash /root/ebb-and-toll-setup.sh /root/ebb-and-toll_deploy_key.pub
   ```

3. **GitHub**, under Settings → Secrets and variables → Actions:

   | Name | Kind | Content |
   |---|---|---|
   | `GAME_HOST` | variable | address of the server |
   | `GAME_SSH_KEY` | secret | content of `deploy_key`, delete the file afterwards |
   | `GAME_KNOWN_HOSTS` | secret | output of `ssh-keyscan -t ed25519 <server>`; compare the fingerprint with the known one first |

4. Actions → CI → Run workflow, after each change to these settings.
5. **Address:** set `ADDRESS` in `src/address.ts` to `SERVER`, and change the two addresses in `src/index.html` to match, so that links to the game show the right picture. Browsers keep saved games per address: players have to take their chronicle and their campaign along with the code.

After a change to `deploy/setup.sh`, copy it to the server and run it there again with the same public key.
