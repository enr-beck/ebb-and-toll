/* What softcapgames.com says about the game. Numbers come from the code, so they are always right. */
import { CARDS, CHAPTERS, type HeroId, RELICS } from '../src/content.ts';
import { type LanguageId, LANGUAGES } from '../src/lang/index.ts';

/* Without burdens and what only appears in fights */
const cards = Object.values(CARDS).filter((card) => card.class !== 'none').length;
const relics = Object.keys(RELICS).length;
const chapters = CHAPTERS.length;
const endings = Object.keys(LANGUAGES.de.endings).length;

interface Titled {
  title: string;
  text: string;
}
interface WebsiteTexts {
  /* On the start page of the website, too */
  text: string;
  facts: string[];
  /* Describes the first picture */
  alt: string;
  titles: { features: string; news: string };
  /* Describes the coast and three of the heroes at the top of the page */
  scene: string;
  party: string;
  heroes: Titled & { about: Record<HeroId, string> };
  /* The part about the game's own rule, with the names of both tides */
  tide: Titled & { ebb: string; flood: string; alt: string };
  features: { terp: Titled; encounters: Titled; lanterns: Titled };
  /* Captions of the pictures from the game */
  screens: { map: string; fight: string };
}

export const texts: Record<LanguageId, WebsiteTexts> = {
  de: {
    text: 'Die See ist fort bis zum Horizont, und aus dem Watt läuten die Glocken einer versunkenen Stadt. Mit einem Deck voll Karten gehst du hinaus, bevor die Flut zurückkommt.',
    facts: [
      'Roguelite mit Kartendeck',
      'Allein',
      `${chapters} Kapitel, ${endings} Enden`,
      `${cards} Karten, ${relics} Relikte`,
    ],
    alt: 'Die Glöcknerin mit ihrer Glocke im nächtlichen Watt, hinter ihr der Glockenturm von Rungholt',
    titles: { features: 'Unterwegs im Watt', news: 'Neu im Spiel' },
    scene: 'Das Watt bei Nacht, am Horizont der Glockenturm und die Häuser von Rungholt',
    party: 'Strandräuberin, Deichwacht und Glöcknerin',
    heroes: {
      title: 'Wer geht hinaus?',
      text: 'Fünf Klassen mit eigenen Karten und eigener Spielweise. Vier davon schaltest du unterwegs frei.',
      about: {
        warden:
          'Zäh und geduldig. Stapelt Block und rammt Pfähle in den Schlick, an denen Gegner zerschellen.',
        wrecker:
          'Schnell und gierig. Sammelt Beute, gibt sie im Kampf aus oder macht sie danach zu Geld.',
        ringer:
          'Baut Klang auf, bis ein Glockenschlag alle Gegner trifft. Ihre Karten hallen nach.',
        pilot:
          'Lässt das Wasser kippen, wann sie will. Jeder Wechsel gibt ihr Sog für große Schläge.',
        rider: 'Lebt vom Tempo. Jede Karte macht seine Angriffe härter, bis er stehen bleibt.',
      },
    },
    tide: {
      ebb: 'Ebbe',
      flood: 'Flut',
      title: 'Die Gezeit spielt mit',
      text: 'Alle paar Runden kippt das Wasser. Viele Karten wirken bei Ebbe anders als bei Flut, und manche Gegner werden dann stärker. Es kommt also nicht nur darauf an, was du spielst, sondern auch wann.',
      alt: 'Dasselbe Watt, links trocken mit der Deichwacht, rechts unter Wasser mit Strandkrabbe und Sturmmöwe',
    },
    features: {
      terp: {
        title: 'Deine Warft',
        text: 'Zwischen den Kapiteln baust du aus Treibholz eine Schmiede, ein Leuchtfeuer oder ein Siel.',
      },
      encounters: {
        title: 'Seltsame Begegnungen',
        text: 'Ein Hauskobold will Butter, eine Wattführerin kennt den Weg. Manche kommen mit dir.',
      },
      lanterns: {
        title: 'Drei Laternen',
        text: 'Eine Niederlage kostet eine Laterne und führt an den Anfang des Kapitels, nicht des Spiels.',
      },
    },
    screens: {
      map: 'Auf der Seekarte wählst du deinen Weg',
      fight: 'Ein Kampf im Wrackfeld, bei Flut',
    },
  },
  en: {
    text: 'The sea has gone as far as the horizon, and the bells of a drowned city are ringing under the mudflats. With a deck full of cards you set out, before the flood comes back.',
    facts: [
      'Roguelite deck-builder',
      'Single-player',
      `${chapters} chapters, ${endings} endings`,
      `${cards} cards, ${relics} relics`,
    ],
    alt: 'The Bell Ringer with her bell on the mudflats at night, behind her the bell tower of Rungholt',
    titles: { features: 'Out on the mudflats', news: 'New in the game' },
    scene: 'The mudflats at night, with the bell tower and the houses of Rungholt on the horizon',
    party: 'Wrecker, Dyke Warden and Bell Ringer',
    heroes: {
      title: 'Who sets out?',
      text: 'Five classes with their own cards and their own way to play. You unlock four of them along the way.',
      about: {
        warden:
          'Tough and patient. Piles up block and drives stakes into the mud for enemies to break on.',
        wrecker:
          'Fast and greedy. Collects loot to spend in the fight or turn into money afterwards.',
        ringer: 'Builds up chime until a bell strike hits all enemies. Her cards reverberate.',
        pilot: 'Turns the tide when she likes. Every change gives her undertow for mighty blows.',
        rider: 'Lives from speed. Each card makes his attacks harder, until he stands still.',
      },
    },
    tide: {
      ebb: 'Ebb',
      flood: 'Flood',
      title: 'The tide plays along',
      text: 'Every few rounds, the tide turns. Many cards work differently at ebb than at flood, and some enemies grow stronger. So it matters not only what you play, but also when.',
      alt: 'The same mudflats, dry on the left with the Dyke Warden, under water on the right with a shore crab and a storm gull',
    },
    features: {
      terp: {
        title: 'Your terp',
        text: 'Between the chapters, you build a smithy, a beacon or a sluice from driftwood.',
      },
      encounters: {
        title: 'Strange encounters',
        text: 'A house goblin wants butter, a mudflat guide knows the way. Some will join you.',
      },
      lanterns: {
        title: 'Three lanterns',
        text: 'A defeat costs a lantern and takes you back to the start of the chapter, not of the game.',
      },
    },
    screens: {
      map: 'You choose your way on the sea chart',
      fight: 'A fight among the wrecks, at flood',
    },
  },
};
