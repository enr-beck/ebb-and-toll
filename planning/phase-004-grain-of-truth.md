# Phase 004 – Grain of truth

## Scope

Much in the game is real or an old legend, and many players do not know that. Enrico wants information about it, but not in the way of the game.

- **Button “Grain of truth”:** stands where something true comes up, and opens two to four sentences about it. Beside enemies it is only an icon.
- **Chronicle:** collects what the player has come across in any campaign.
- **History or legend:** each text says which of the two it is.

Out of scope: a window that opens by itself, and texts on single cards.

## Decisions

- **Content:** `TRUTHS` in `src/content.ts` says where each one appears, the texts are in `src/lang/`.
- **Found by coming across it**, not by reading it, so that nobody has to press every button.
- **The chronicle does not name what is missing**, only how many. That keeps the last boss a surprise.
- **Hidden halligen** keep their own texts in the chronicle and do not count here, but have the button too.
- **Saved games:** `truths` in the chronicle is new and starts empty.
- **Left out:** the sunken forest, because no source for tree trunks under the mudflats of North Frisia could be read.

## Sources

Checked on 2027-01-01.

| Text | Source |
|---|---|
| `flood1362` | [Second St Marcellus flood](https://dewiki.de/Lexikon/Zweite_Marcellusflut) |
| `rungholt` | [University of Mainz](https://press.uni-mainz.de/lost-since-1362-researchers-discover-the-church-of-a-sunken-medieval-trading-place), [study from 2024](https://link.springer.com/article/10.1038/s41598-024-66245-0) |
| `terps` | [deutschland.de on the halligen](https://www.deutschland.de/de/topic/kultur/stadt-land/entdecke-de-die-halligen) |
| `freshWater` | [Water supply in the marshes](https://www.haustechnikdialog.de/SHKwissen/2169/Wasserversorgung-im-nordfriesischen-Marschenland) |
| `spadeLaw` | [Dyke association](https://deichverband.de/wp-content/uploads/2022/05/wasser_buten_wasser_binnen.pdf) |
| `saltPeat` | [Study from 2024](https://link.springer.com/article/10.1038/s41598-024-66245-0) |
| `bogBodies` | [Planet Wissen](https://www.planet-wissen.de/natur/landschaften/lebensraum_moor/pwiemoorleichen100.html) |
| `strand` | [Burchardi flood](https://en.wikipedia.org/wiki/Burchardi_flood) |
| `whaling` | [Matthias Petersen](https://en.wikipedia.org/wiki/Matthias_Petersen), [whale bones, Borkum foundation](https://borkum-stiftung.de/wp-content/uploads/2016/10/3563_Schautafel_Wal-Lehrpfad-Knochen.pdf) |
| `bells` | [Rungholt](https://de.wikipedia.org/wiki/Rungholt), [Storm's “Eine Halligfahrt”](https://projekt-gutenberg.org/authors/theodor-storm/books/eine-halligfahrt/chapter/1) |
| `sow` | [Rungholt](https://de.wikipedia.org/wiki/Rungholt), [Planet Wissen](https://www.planet-wissen.de/kultur/nordsee/halligen_welten_zwischen_den_wassern/untergang-von-rungholt-100.html) |
| `blankeHans` | [Blanker Hans](https://dewiki.de/Lexikon/Blanker_Hans) |
| `whiteHorse` | [University of Göttingen](https://www.uni-goettingen.de/de/701743.html) |
| `gonger` | [Gonger](https://de.wikipedia.org/wiki/Gonger) |
| `nisPuk` | [Nis Puk](https://en.wikipedia.org/wiki/Nis_Puk) |
| `ekke` | [Ekke Nekkepenn](https://en.wikipedia.org/wiki/Ekke_Nekkepenn) |
| `klabautermann` | [Klabautermann](https://en.wikipedia.org/wiki/Klabautermann) |
| `willOTheWisp` | [Stuttgarter Zeitung](https://www.stuttgarter-zeitung.de/wissen/jahrhundertealtes-mysterium-so-entstehen-irrlichter-79045943.html) |

## Work packages

- [x] Content, chronicle and check in `tests/check.ts`
- [x] View, texts in all files of `src/lang/`
- [x] Browser test in `tests/browser/`
- [x] Both changelogs
- [x] `README.md` still right
- [x] Pictures after real originals

## Status log

- 2027-01-01: Phase created, buttons, texts and chronicle built.
- 2027-01-01: Enrico would like stylised versions of original pictures in the details. Not started: Wikimedia Commons cannot be reached from the cloud environment, and nothing should be drawn “after an original” that nobody looked at.
- 2027-01-02: Enrico provided three originals from Wikipedia. Drawn again in `src/truth-art.ts`.

## Originals of the pictures

All in the public domain. The pictures are new drawings, no part of the originals is in the game.

| Picture | Original |
|---|---|
| `rungholt` | [Detail of “Ducatus Sleswicum sive Iutia Australis”](https://www.biologie-seite.de/Biologie/Datei:Alt-nordstrand_auf_bleau-karte.jpg), Joan Blaeu (1596–1673), 1662, after Johannes Mejer |
| `strand` | “Die erschreckliche Wasser-Fluth”, engraving of the [flood of 1634](https://en.wikipedia.org/wiki/Burchardi_flood). Artist and year of the print are not known for certain, so the game does not name them |
| `klabautermann` | [“Klabautermann”](https://en.wikipedia.org/wiki/Klabautermann) from “Zur See”, 1885, Anton von Werner (1843–1915) |

## Open items

- None. More originals can be added to `ORIGINAL_IDS` in `src/content.ts`.
