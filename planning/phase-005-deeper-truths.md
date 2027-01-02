# Phase 005 – Deeper truths

## Scope

Enrico likes the grain of truth from phase 004 and wants more information there, without holding up those who only want to play.

- **“Read more”:** opens a longer text with its sources below the short one, in the dialog and in the chronicle.
- **Timeline:** the chronicle shows the storm floods of 1362, 1634, 1717, 1825 and 1962. Each fills in with what the player has come across.
- **New topics:** more grains of truth where they fit to what is in the game.

Out of scope: texts that open by themselves.

## Decisions

- **Sources in the game:** `SOURCES` in `src/content.ts` has the links, and the page shows their domain.
- **Timeline:** `FLOODS` in `src/content.ts` says which truths lead to a flood. Nothing new is saved. The years are always visible, the rest only once discovered.
- **Numbers that differ between sources** are given roughly or as an estimate.

## Sources

The links in `SOURCES` were read for the longer texts on 2027-01-02, most of them as summaries of the pages. In addition, for the timeline:

| Flood | Source |
|---|---|
| 1717 | [Chronicle of Wremen](https://www.wremer-chronik.de/wp-content/uploads/2019/02/Weihnachtsflut-1717.pdf) has almost 13,000 dead, [Wikipedia](https://en.wikipedia.org/wiki/Christmas_Flood_of_1717) about 14,000 |
| 1825 | [Die Küste 95](https://izw.baw.de/publikationen/die-kueste/0/KFKI_DieKueste_k095001_Die_Halligflut_1825_Meier.pdf), [Wikipedia](https://de.wikipedia.org/wiki/Februarflut_1825) for the 339 houses |
| 1962 | [Wikipedia](https://en.wikipedia.org/wiki/North_Sea_flood_of_1962), [bpb on Hooge](https://www.bpb.de/shop/zeitschriften/apuz/273591/klimawandel-auf-hallig-hooge/) |

## Work packages

- [x] Longer texts with sources
- [x] Timeline in the chronicle
- [x] Checks in `tests/check.ts` and `tests/browser/`
- [x] Both changelogs
- [x] New topics, in a pull request of their own

## Status log

- 2027-01-02: Phase created, longer texts and timeline built. `npm test` and the browser tests pass.
- 2027-01-02: Six new topics: law of the shore, gravestones of Amrum, Hark Olufs, storm glass, mermaid of Edam, hag stone. In decisions the button moved beside the title, because the first turning point no longer fitted at 953 px.
- 2027-01-02: Enrico sent a collection of facts about Rungholt, which became four topics: Mejer's map, Andreas Busch, the finds and the church. Everything was checked against the pages in `SOURCES`.
- 2027-01-02: Enrico sent five pictures and the ballad by Liliencron. Two more topics (`will`, `ballad`) and three pictures in `src/truth-art.ts`.
- 2027-01-02: Three more topics from a second collection by Enrico about the archaeological traces (`daily`, `seaDyke`, `sodHouses`). Left out: the fitting of a sword belt, the wooden spoons and the undamaged cauldron, which were only found in a copy of an article by NDR. That article also says that wool and amber were only probably traded.

## Originals of the pictures

The pictures are new drawings, no part of the originals is in the game.

| Picture | Original, provided by Enrico |
|---|---|
| `mejerMap` | Detail of “Landtcarte Von dem Alten Nortfrieslande Anno 1240”, Johannes Mejer (1606–1674). The scan is from a later reprint, whose green areas and red lines are not Mejer's and were left out |
| `will` | Photograph of the back of the will from 1345. The lettering is the title font, the wording is [Albert Panten's reading](https://www.westkuestenet.de/nordstr5.htm) |
| `busch` | Modern map of the area around Südfall, author and licence unknown. Only the geography was taken from it, the drawing is our own |

The ballad is quoted in two lines. Detlev von Liliencron died in 1909, so it is in the public domain.

## Open items

- Left out: amber, because the page read only covers the Baltic coast, and the prayer for a “blessed shore”, because no source for it was found.
- Left out from Enrico's collection, because no page that could be read confirms it: Mejer used church registers, Busch took photographs. The bone skates are confirmed since, see `daily`.
- Whether photographs by Busch (died 1972) may be used is not known.
- Not drawn: Mejer's map of 1634, because the picture of `rungholt` shows the same islands.
