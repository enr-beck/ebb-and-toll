# Phase 002 – Hidden halligen

## Scope

All places are on the map from the start, so nothing on the way comes as a surprise. Enrico wants fights that sometimes lay open the way to an unknown hallig, and asked for four of them.

- **Finding:** after a fight or a monster, more likely if it was won at ebb.
- **Visiting:** a detour from the place where the player stands. Afterwards the way goes on as before.
- **Four halligen:** birds (companion Piet), Biike fire (Biike Ember), beach bailiff (a hard fight for his staff) and the nameless (their ring).
- **Chronicle:** keeps which ones were visited in any campaign, each with a true piece of history, and an achievement for all four.

Out of scope: more bell shards, because they would make the fourth ending easier to reach.

## Decisions

- **Chance:** 18% after a victory at ebb, 7% at flood (`ISLE_CHANCE`). The bot finds between one and two per campaign. At most one visit per chapter, and each hallig once per campaign.
- **Moving on closes the way.** A hallig that was not visited can be found again later.
- **Everything there has a price**, but leaving is always free, so finding one is never bad luck.
- **Relics with `onIsle`** never come from chests, merchants or monsters.
- **Saved games:** `RUN_VERSION` stays. `readRun` adds the new fields to older campaigns and to the snapshot of the chapter in them.
- **History:** the texts in the chronicle were checked on 2027-01-01: [coastal birds](https://www.schutzstation-wattenmeer.de/fileadmin/schutzstation/dokumente/Zeitschrift_wattenmeer/Wattenmeer2021-4n_Brutvoegel.pdf), [oystercatcher](https://www.schutzstation-wattenmeer.de/fileadmin/schutzstation/dokumente/wissen/Tier_des_Monates_pdf/Tier.Austernfischer.pdf), [Biike](https://en.wikipedia.org/wiki/Biikebrennen), [beach bailiffs](https://www.tagesspiegel.de/gesellschaft/der-alte-mann-und-das-meer-6357856.html), [Cemetery of the Homeless](https://www.sylt.de/en/poi/friedhof-der-heimatlosen).

## Work packages

- [x] Rules in `src/rules.ts`, checked in `tests/check.ts`
- [x] View, texts in all files of `src/lang/`
- [x] Browser test in `tests/browser/`
- [x] Both changelogs
- [x] `README.md` still right

## Status log

- 2027-01-01: Phase created and built in one go. The balance with the bot is the same as before within chance.

## Open items

- None.
