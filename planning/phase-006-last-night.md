# Phase 006 – The last night

## Scope

Enrico asked whether the historical material about Rungholt could become more acts, and would like new characters. So far Rungholt only appears drowned, in chapter 5. After chapter 3, a second way now leads through Rungholt while it is still alive, in the night of 16 January 1362.

- **Fork:** on the terp after chapter 3, the way leads either to the drowned forest or into the last night. It only appears once Rungholt was reached in any campaign.
- **Rising water:** the level rises with every third of the map. From the second level on, fights start at flood. On the third, flood takes a round longer and ebb only one.
- **Content:** five common enemies, two monsters, the Bell Founder as boss, six events, the companions Gesche and Jelle, an achievement and a grain of truth about the harbour.

Out of scope: the pilot as a playable hero, who gets a phase of her own afterwards.

## Decisions

- **An alternative and not a sixth chapter** (Enrico, 2027-01-02: “build the act, then the pilot”): a campaign stays as long as it is, and there is a reason to start another one.
- **Still at the fourth place:** Enrico allowed changing the order of the chapters, but the last night belongs right before drowned Rungholt.
- **No hidden halligen** in the last night, because Rungholt is a town.
- **Gesche** swaps the whole hand, not a chosen part of it, because that needs no further dialog.
- **The water is never random:** it follows the map, and only decisions in events shift it.

## Work packages

- [x] Rules in `src/rules.ts`, checked in `tests/check.ts`
- [x] View, texts in all files of `src/lang/`
- [x] Figures, three landscapes, chart and pictures of the events
- [x] Browser test in `tests/browser/`
- [x] Both changelogs
- [x] `README.md` still right

## Status log

- 2027-01-02: Phase created after Enrico chose it from a concept, and built. In the simulation (`npm run simulate -- 100 0 10`), the boss of the forest costs a lantern in 14.9 % of the fights and the Bell Founder in 12.2 %. On storm 5 it is 23.7 % and 28.4 %.
- 2027-01-02: `npm test` and the browser tests pass.

## Open items

- Enrico has not played it yet. The bot plays simply, so the difficulty may feel different.
- Left out, because no readable source confirms it: the sword belt fitting, the bone skate and the drowned horses.
