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

## Open items

- Left out: amber, because the page read only covers the Baltic coast, and the prayer for a “blessed shore”, because no source for it was found.
- Left out from Enrico's collection, because no page that could be read confirms it: Mejer used church registers, Busch took photographs, bone skates were found.
- A picture after Mejer's map would fit `mejerMap`. Enrico has to provide the original. Whether photographs by Busch (died 1972) may be used is not known.
