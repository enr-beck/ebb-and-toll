# Ebb & Toll: The Bells of Rungholt

A tide-driven roguelite deckbuilder set on the drowned North Sea coast. Single player, runs in the browser, no build step and no dependencies. **The game itself is in German.**

In January 1362 a storm flood took the town of Rungholt. Tonight the sea has gone out to the horizon, and the bells are ringing. You take three lanterns and walk out before the water comes back.

## What's in it

- A campaign of five chapters with branching maps, events, merchants and bosses
- Turn-based card combat in which ebb and flood alternate and change what cards and enemies do
- Three classes, 115 cards, 37 relics and 41 enemies
- A home mound (*Warft*) to build up between chapters, and companions who join you
- Story decisions that lead to one of four endings
- Unlocks, achievements and eight difficulty levels across campaigns

Losing a fight costs a lantern and restarts the chapter. The campaign ends when the last lantern goes out.

## Play

Open `docs/index.html` in a browser, or start the small local server (needs Node.js):

```
npm start
```

Then go to http://localhost:4173.

Progress is saved in the browser after every move. Under *Einstellungen* you can create a code to back up a save or move it to another computer.

## Controls

| Input | Action |
| --- | --- |
| Click, or `1` to `0` | Choose a card, then a target |
| `E` | End turn |
| `Esc` | Cancel the selection, or open the menu |

## Development

| File | Content |
| --- | --- |
| `docs/data.js` | Cards, relics, enemies, events and story |
| `docs/engine.js` | Rules, independent of the page |
| `docs/art.js` | All drawings, as SVG |
| `docs/ui.js` | Display, input, sound and saves |
| `test/karten.js` | Checks the effects of the general cards |
| `test/sim.js` | Plays whole campaigns with a simple bot, for balancing |

```
npm test
npm run sim -- 50
```

`npm run sim` takes the number of campaigns per class, then optionally the difficulty (0 to 8) and the unlock level (0 to 10).

## Hosting

The game is in `docs` so that GitHub Pages can serve it: *Settings → Pages → Deploy from a branch*, then `main` and `/docs`.
