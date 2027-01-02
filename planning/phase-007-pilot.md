# Phase 007 – The pilot

## Scope

So far, cards and relics only react to the tide or turn it now and then, and no hero lives from it, although the tide is what makes this game special. The pilot (Lotsin) turns it herself.

- **Undertow (Sog):** every change of the tide gives her 3, whoever caused it. It stays during the fight, and some cards spend all of it on damage or block.
- **Content:** 27 cards with pictures, the relic Sounding Pole, six new statuses, a figure, an achievement and her entry in the chronicle.
- **Unlocked** by defeating the Bell Founder, the boss of the last night (phase 006).

Out of scope: an event or grain of truth of her own. The other three ideas for heroes stay in the backlog.

## Decisions

- **Built after phase 006** (Enrico, 2027-01-02: “build the act, then the pilot”). The details are a proposal that Enrico has not confirmed yet.
- **At most two changes per turn by her own cards:** together with the Moonstone, she would otherwise get energy without end. The sluice and companions do not count. After that, the rest of the card still works.
- **The start relic does not turn the tide.** It gives 4 undertow and 10 block instead, because in the simulation she died in the first turns before she had gathered anything.
- **The Mistress of the Tide uses the button of the sluice**, once per turn, and is used up before it.
- **Neap Tide** makes `isEbb()` and `isFlood()` true at the same time. Whoever needs the real tide reads `fight.flood`.

## Work packages

- [x] Rules in `src/rules.ts`, checked in `tests/check.ts`
- [x] View, texts in all files of `src/lang/`
- [x] Figure, 27 pictures of cards, relic, chronicle
- [x] Browser test in `tests/browser/`
- [x] Both changelogs and the page on softcapgames.com
- [x] `README.md` still right

## Status log

- 2027-01-02: Phase created and built. With a bot that plans ahead, 60 campaigns on storm 3: the Warden lost 2, the Ringer 8, the Wrecker 11 and the pilot 12. The bot of `npm run simulate` sees her close to the others as well.
- 2027-01-02: `npm test` and the browser tests pass.

## Open items

- Enrico has not played her yet. Bots cannot judge whether gathering undertow is fun.
- The preview image for links (`scripts/preview.ts`) and the top of the website still show the first three heroes.
