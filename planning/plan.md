# Plan

## Goal

A single-player roguelite deck-building game for the browser on a PC, with a campaign of several hours. It should motivate over a long time and be worth starting again: five heroes that play differently, four endings, storm levels, and a chronicle that unlocks new content.

## Decisions

- **Setting:** the mudflats of North Frisia and the legend of Rungholt, because it is fresh for this genre and its tide gives the game its own rule.
- **Tide:** it turns every few rounds, and many cards work differently at ebb and at flood. That makes the order of the cards and the timing matter.
- **Heroes:** each has its own cards and its own resource, and there are neutral cards for all of them. All but the first have to be unlocked.
- **Lanterns:** a defeat costs a lantern and leads back to the start of the chapter. Only the last one ends the campaign, because losing several hours to one bad fight would be frustrating.
- **Name:** *Ebb & Toll: The Bells of Rungholt*, in German *Ebb & Toll: Die Glocken von Rungholt*. “Ebb & Toll” stays the same everywhere.
- **PC and phone:** the game is made for mouse and keyboard first, and since 2027-01-01 also for a finger. On phones, upright and on their side, it has its own layout, a tap shows a card before it is played, and holding something shows its tooltip.
- **No files for pictures and sounds:** SVG and the Web Audio API keep the game small and complete without a network.
- **Animations are separate from the rules:** the rules collect effects, and the page shows them afterwards. That way the tests and the bot can play whole campaigns in moments.

## Phase index

One file per phase, created with the skill `new-phase`. Small changes need none.

| No. | File | Goal | Status |
|---|---|---|---|
| 001 | [phase-001-look.md](phase-001-look.md) | A livelier look: fights, cards, map, places | done |
| 002 | [phase-002-hidden-halligen.md](phase-002-hidden-halligen.md) | Halligen that are found by chance after fights | done |
| 003 | [phase-003-detailed-figures.md](phase-003-detailed-figures.md) | More detailed figures and landscapes, chapter by chapter | done |
| 004 | [phase-004-grain-of-truth.md](phase-004-grain-of-truth.md) | What is true behind the game, and a collection of it | done |
| 005 | [phase-005-deeper-truths.md](phase-005-deeper-truths.md) | Longer texts, a timeline of the floods and new topics for the grain of truth | done |
| 006 | [phase-006-last-night.md](phase-006-last-night.md) | A second way through the fourth chapter: Rungholt alive, in its last night | in progress |
| 007 | [phase-007-pilot.md](phase-007-pilot.md) | A fourth hero who turns the tide herself | in progress |
| 008 | [phase-008-rider.md](phase-008-rider.md) | A fifth hero who lives from speed: the Rider on the White Horse | in progress |
