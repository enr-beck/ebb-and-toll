# Phase 003 – Detailed figures

## Scope

Figures and landscapes consisted of a few flat shapes. Enrico wants them more detailed and chose the second of three drafted levels for everything.

- **Figures:** three heroes and 24 shapes of enemies
- **Landscapes:** five chapters and the start screen

- **Small pictures:** the things, skies and grounds in `src/things.ts` that places, chronicle and cards share, and the terp

Out of scope: what only a single card or relic shows.

## Decisions

- **Level:** material and equipment such as seams, buckles, barnacles and mud, still flat like cut paper. No gradients on figures, no grain: the third level looked duller.
- **Silhouettes:** they stay, so that `TOPS` in `src/sprites.ts` and the small pictures still fit.
- **No clip paths and no ids in figures:** each figure is on the page several times (reflection, cards), and a hidden one would take the clip path of the others with it. Details have to lie within their shape.
- **Colours:** enemies get lighter and darker shades from their own two colours, because several share a shape.
- **Landscapes:** things that occur often (ripples, grass) are one path per colour, which keeps the page small.

## Work packages

- [x] Chapter 1: three heroes, crab, worm, bird, jellyfish, ghost, human, mud, the mud flats
- [x] Chapter 2: rat, ox, eel, rider, wave and the marsh
- [x] Chapter 3: clam, ray, kraken, figurehead, diver and the wrecks
- [x] Chapter 4: tree, wisp, stag, wolf, monk and the forest
- [x] Chapter 5: organ, bell, Rungholt and the start screen
- [x] Pictures for the link preview and the website still right
- [x] Shared things in `src/things.ts`, the terp, the campfire and some events

## Status log

- 2027-01-01: Phase created, three levels drafted, Enrico chose the second. Chapter 1 done.
- 2027-01-01: Chapters 2 and 3 done.
- 2027-01-01: Chapters 4 and 5 and the start screen done.
- 2027-01-01: Small pictures added, because they looked old next to the new figures, also on softcapgames.com.

## Open items

- How fast it is on a real phone. In an emulated one at a quarter of the speed, redrawing the figures took about 80 ms instead of 40, still at 60 frames per second.
