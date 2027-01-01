# Phase 001 – A livelier look

## Scope

The colours, the title font and the paper-cut style fit together, but much of the game is flat, still and looks alike. Enrico wants it to look better before anything else is added.

- **Fight and tides:** the flood rises around the figures, the landscape moves, hits and the turning tide have weight.
- **Cards:** pictures in several colours instead of 25 icons for 115 cards, the warden first. Types and rarities are easier to tell apart.
- **Map of the chapter:** a drawn sea chart instead of a diagram. Dark rectangles behind the paths disappear.
- **Places:** campfire, events, merchant and terp get pictures, and the terp shows what was built.

Out of scope: phones. They only have to stay usable.

## Decisions

- **Style:** colours, font and paper-cut style stay, and everything is still drawn as SVG.
- **One pull request per part**, in the order above, because most of the playing time is spent in fights.
- **The tide is one number in CSS:** `--tide` on the stage goes from 0 to 1. The stage is drawn again after every move, and this way the figures still sink in smoothly.
- **Moving layers are elements of their own** that are only shifted, so that the browser does not have to paint the landscape again and again.
- **Cards tell their type twice:** by the lower edge of the picture (a point for attacks, a bowl for skills, a flat base for powers) and by a coloured icon. The frame and a gem show the rarity (grey, blue, gold), the circle with the cost shows the hero. Enrico asked for this, because a frame in the colour of the hero was mistaken for a rarity.

## Work packages

- [x] Fight and tides
- [x] Cards of the warden, strike and guard
- [x] Neutral cards and burdens
- [x] Cards of the wrecker and the ringer
- [x] Map of the chapter
- [x] Places
- [x] Afterwards: preview image, start screen, larger figures, chronicle and windows

## Status log

- 2027-01-01: Phase created, order agreed with Enrico.
- 2027-01-01: Fight and tides drawn and checked in all five chapters on the PC. All checks pass.
- 2027-01-01: Pull request 2 merged. 29 cards drawn in `src/card-art.ts`, all others keep their icon until they get a picture. All checks pass.
- 2027-01-01: Pull request 3 merged. Neutral cards and burdens drawn. All checks pass.
- 2027-01-01: Pull request 4 merged. Map drawn as a sea chart in `src/chart.ts`. The dark rectangles came from `opacity` on lines with `non-scaling-stroke`. All checks pass.
- 2027-01-01: Pull request 5 merged. The reflections floated in the sky under `npm run dev`, fixed in pull request 6.
- 2027-01-01: Places drawn in `src/place-art.ts`, common drawings moved to `src/things.ts`. All checks pass. Only the cards of the wrecker and the ringer are left.
- 2027-01-01: Pull request 7 merged. Cards of the wrecker and the ringer drawn in files of their own. Every card has a picture, so cards no longer have an icon. All checks pass. Phase done.
- 2027-01-01: Four additions that Enrico chose after the phase, each built on the one before: preview image and start screen (pull request 12), larger figures in fights (13), pictures in the chronicle and the choice of hero, windows on the paper of the sea chart (14). All checks pass.
- 2027-01-01: Five views that were mostly text got pictures: signs for what decisions bring, buildings, companions, loot, relics and brews. All checks pass.
- 2027-01-01: Every status has an icon, shown in fights, on cards, in tooltips and in the rulebook, where every entry now has an icon or a picture. All checks pass.
- 2027-01-01: Large windows show rewards, decks, the merchant, pages of paper and the hand larger (`zoom` in `src/style.css`, by width and height of the window). Checked at 1366 x 768, 1916 x 953 and 1920 x 1080. All checks pass.
- 2027-01-01: Optimized for phones, upright and on their side: one row at the top, three cards next to each other, a fight that fits on a phone on its side. With a finger, the first tap shows a card and the second plays it, and holding something shows its tooltip. Checked at 360 x 560, 390 x 664 and 800 x 360. All checks pass.

## Open items

- None.
