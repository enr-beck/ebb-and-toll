# Phase 008 – The rider

## Scope

The other heroes gather something and spend it. The Rider on the White Horse (Schimmelreiter) lives from the order of his cards and from playing many of them, which no hero rewards so far.

- **Momentum (Schwung):** every card gives him 1, up to 12. Attacks deal that much more damage, once per card to every enemy. At the end of the turn it is halved, and with fewer than 3 cards played it is gone.
- **Gallop (Galopp):** from 5 momentum on, many cards do more.
- **Content:** 27 cards with pictures, the relic Silver Spur, five new statuses, a figure, two achievements and his entry in the chronicle.
- **Unlocked** by defeating the Rider on the White Horse, a monster of chapter 2.

Out of scope: the other ideas for heroes in the backlog, and a grain of truth of his own, because the one about Storm's novella already fits.

## Decisions

- **Design first, then built as designed** (Enrico, 2027-01-02). The design is a Claude Doc in German: https://claude.ai/artifact/MUvKGNRFWWatGSBXN7vvuZ
- **He does not meet himself:** when he is the hero, the Skeleton of Jevershallig takes the place of the monster, with the same values. In the novella, a white skeleton of a horse lies on that hallig.
- **The limit of 12** keeps very small decks with cheap cards that draw from gathering momentum without end.
- **Only cards feel momentum:** companions, relics and statuses do not. `attack()` adds it, and `struck` remembers who has already felt it.
- **The dots beside the momentum** show whether the 3 cards that keep it have been played.

## Work packages

- [x] Rules in `src/rules.ts`, checked in `tests/check.ts`
- [x] View, texts in all files of `src/lang/`
- [x] Figure, skeleton, 27 pictures of cards, relic, chronicle
- [x] Browser test in `tests/browser/`
- [x] Both changelogs and the page on softcapgames.com
- [x] `README.md` still right

## Status log

- 2027-01-02: Phase created and built. With a bot that plans ahead, 120 campaigns on storm 3: the Warden lost 1, the rider 11, the Ringer 12, the pilot 13 and the Wrecker 24.
- 2027-01-02: All browser tests pass on desktop and phone. Looked at in the built game at 1916 × 953, 390 × 844 and 844 × 390, not under the dev server.

## Open items

- Enrico has not played him yet. The first boss is easy for him: he loses 2 % of these fights, the pilot 19 %. If that feels too easy, take the block from the Silver Spur first.
- The preview image for links (`scripts/preview.ts`) and the top of the website still show the first three heroes.
