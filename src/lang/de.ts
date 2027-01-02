/* German texts. Their structure is the model for all other languages. */
import type {
  AchievementId,
  BrewId,
  BuildingId,
  CardId,
  CompanionId,
  EndingId,
  EnemyId,
  EventId,
  HeroId,
  IsleId,
  LessonId,
  OmenId,
  OriginalId,
  RelicId,
  StatusId,
  FloodYear,
  TruthId,
} from '../content.ts';

interface Named {
  name: string;
  text: string;
}
interface EventTexts {
  title: string;
  text: string;
  choices: { label: string; hint: string; outcomes: string[] }[];
}

const de = {
  locale: 'de-DE',
  name: 'Deutsch',
  title: 'Ebb & Toll: Die Glocken von Rungholt',
  start: {
    intro:
      'Die See ist fort bis zum Horizont. Du hast drei Laternen und ein Deck voll Karten, bis sie wiederkommt.',
    play: 'Neue Kampagne',
    resume: (hero: string, chapter: number) => `Weiterspielen: ${hero}, Kapitel ${chapter}`,
    chronicle: 'Chronik',
    settings: 'Einstellungen',
    language: 'Sprache',
    version: (v: string) => `Version ${v}`,
  },
  setup: {
    title: 'Wer geht hinaus?',
    life: (n: number) => `${n} Leben.`,
    locked: {
      warden: '',
      wrecker: 'Besiege den ersten Kapitelboss, um diese Klasse freizuschalten.',
      ringer: 'Besiege den dritten Kapitelboss, um diese Klasse freizuschalten.',
      pilot: 'Besiege den Glockengießer, um diese Klasse freizuschalten.',
      rider: 'Besiege den Schimmelreiter in Kapitel 2, um diese Klasse freizuschalten.',
    },
    omens: 'Vorzeichen dieser Nacht',
    storm: (n: number) => `Sturmstufe ${n}`,
    lower: 'Sturmstufe senken',
    raise: 'Sturmstufe erhöhen',
    stormLocked: 'Gewinne mit dieser Klasse, um höhere Stufen zu öffnen.',
    go: 'Hinausgehen',
    endsRun: 'Deine laufende Kampagne wird dabei beendet.',
    prologue: 'Trutz, Blanke Hans',
  },
  common: {
    back: 'Zurück',
    next: 'Weiter',
    close: 'Schließen',
    skip: 'Überspringen',
    menu: 'Menü',
  },
  bar: {
    life: { name: 'Leben', text: 'Sinkt es auf 0, erlischt eine Laterne.' },
    thalers: { name: 'Taler', text: 'Für Händler und manche Begegnung.' },
    wood: { name: 'Treibholz', text: 'Damit baust du zwischen den Kapiteln deine Warft aus.' },
    lanterns: {
      name: 'Laternen',
      text: 'Bei einer Niederlage erlischt eine, und das Kapitel beginnt von vorn. Ohne Laterne endet die Kampagne.',
    },
    deck: (n: number) => `Deck ${n}`,
    drink: 'Klicken zum Trinken.',
    onlyInFight: 'Nur im Kampf.',
  },
  card: {
    attack: 'Angriff',
    skill: 'Fertigkeit',
    power: 'Kraft',
    burden: 'Last',
    ebb: 'Ebbe',
    flood: 'Flut',
    gallop: 'Galopp',
    fades: 'Verklingt.',
    now: 'Jetzt',
    cost: (n: number) => `Kosten ${n}.`,
    /* Shown with the class: “Ungewöhnlich, Deichwacht” */
    rarities: { 0: 'Startkarte', 1: 'Gewöhnlich', 2: 'Ungewöhnlich', 3: 'Selten' },
    anyClass: 'für alle Klassen',
    made: { name: 'Erzeugt', text: 'nur für diesen Kampf' },
    useless: 'liegt dir nur im Weg',
  },
  /* Explained in the tooltips of cards that use these words */
  terms: {
    block: { name: 'Block', text: 'Fängt Schaden ab. Verfällt zu Beginn deiner nächsten Runde.' },
    loot: {
      name: 'Beute',
      text: 'Vorrat der Strandräuberin. Übrige Beute bringt nach dem Kampf je 2 Taler.',
    },
    chime: {
      name: 'Klang',
      text: 'Bei 6 Klang ertönt ein Glockenschlag: 16 Schaden an allen Gegnern.',
    },
    undertow: {
      name: 'Sog',
      text: 'Die Lotsin erhält 3, wenn die Gezeit wechselt. Ihre Karten kippen die Gezeit höchstens zweimal je Runde.',
    },
    momentum: {
      name: 'Schwung',
      text: 'Jede Karte gibt dem Schimmelreiter 1, höchstens 12. Angriffe richten je Schwung 1 Schaden mehr an, bei jedem Gegner einmal je Karte. Am Ende der Runde halbiert er sich. Mit weniger als 3 Karten ist er ganz weg, das zeigen die Punkte.',
    },
    gallop: { name: 'Galopp', text: 'Wirkt nur, wenn du mindestens 5 Schwung hast.' },
    fades: { name: 'Verklingt', text: 'Die Karte ist nach dem Spielen für diesen Kampf weg.' },
    ebb: { name: 'Ebbe', text: 'Wirkt nur, wenn gerade Ebbe ist.' },
    flood: { name: 'Flut', text: 'Wirkt nur, wenn gerade Flut ist.' },
  },
  oneStake: 'Pfahl',
  fight: {
    tide: {
      name: 'Gezeit',
      text: 'Ebbe und Flut wechseln sich ab. Die Punkte zeigen die verbleibenden Runden.',
    },
    energy: { name: 'Energie', text: 'Zu Beginn jeder Runde hast du wieder 3.' },
    fog: { name: 'Nebel', text: 'In der ersten Runde siehst du keine Absichten.' },
    sluice: 'Siel öffnen',
    turnTide: 'Gezeit kippen',
    pause: (n: number) => `Danach ${n} Runden Pause.`,
    ready: 'bereit',
    readyTip: { name: 'Bereit', text: 'Klicken zum Rufen. Kostet keine Energie.' },
    resting: (n: number) => `noch ${n}`,
    restingTip: (n: number) => ({
      name: 'Pause',
      text: n === 1 ? 'Nächste Runde wieder bereit.' : `In ${n} Runden wieder bereit.`,
    }),
    drawPile: 'Stapel',
    discard: 'Ablage',
    faded: 'Verklungen',
    end: 'Runde beenden',
    moves: {
      turnsTide: 'Kippt die Gezeit',
      attacks: (hits: number) => (hits > 1 ? `Greift an, ${hits}-mal` : 'Greift an'),
      block: 'Erhält Block',
      heals: 'Heilt sich',
      player: (list: string) => `Du erhältst ${list}`,
      self: (list: string) => `Erhält ${list}`,
      allies: (list: string) => `Alle Gegner erhalten ${list}`,
      adds: (n: number, card: string) => `Legt ${n}-mal ${card} in deine Ablage`,
      summons: 'Ruft Verstärkung',
    },
    floodBonus: (percent: number) => `Bei Flut ${percent} % mehr Schaden.`,
    ebbBonus: (percent: number) => `Bei Ebbe ${percent} % mehr Schaden.`,
    rages: 'Ändert sein Verhalten bei halbem Leben.',
    ordinary: 'Keine Besonderheiten.',
    effects: {
      blocked: 'geblockt',
      ward: 'Bann',
      risen: 'Totenlaterne',
      rage: 'Zorn!',
      flood: 'Die Flut kommt',
      ebb: 'Ebbe',
      bell: 'Glockenschlag',
    },
    thalers: (n: number) => `+${n} Taler`,
  },
  hints: [
    'Über jedem Gegner steht, was er als Nächstes tut. Eine Klinge mit Zahl ist Schaden. Dein Block fängt ihn ab, verfällt aber zu Beginn deiner nächsten Runde.',
    'Karten kosten Energie. Ziehe eine Karte auf einen Gegner oder ins Feld. Du kannst auch beide nacheinander anklicken, egal in welcher Reihenfolge. Oder drücke die Zifferntasten, und E beendet die Runde.',
    'Oben siehst du die Gezeit. Manche Karten wirken nur bei Ebbe oder Flut, und manche Gegner werden dann stärker. Die Punkte zeigen, wie viele Runden sie noch bleibt.',
  ],
  /* Each appears once, when it comes up for the first time */
  lessons: {
    cards:
      'Der Rahmen zeigt, wie selten eine Karte ist: Grau ist gewöhnlich, Blau ungewöhnlich, Gold selten. Du musst keine nehmen: Mit einem kleinen Deck ziehst du deine besten Karten öfter.',
    relic:
      'Ein Relikt wirkt von selbst, bis die Kampagne endet. Deine Relikte liegen oben links. Fahre darüber, um zu lesen, was sie tun.',
    companion:
      'Gefährten kommen mit in jeden Kampf und verbrauchen sich nicht. Anfangs begleitet dich nur einer. Kennst du mehrere, kannst du hier vor jedem Kampf kostenlos wechseln.',
    call: 'Dein Gefährte hilft, wenn du ihn rufst: Klicke auf den leuchtenden Knopf über deiner Figur. Das kostet keine Energie. Danach braucht er ein paar Runden Pause, also ruf ihn ruhig früh.',
    terp: 'Nach jedem Kapitel kommst du hierher. Jedes Gebäude bezahlst du mit Treibholz. Was du nicht ausgibst, behältst du für das nächste Mal.',
  } satisfies Record<LessonId, string>,
  /* Instead of the texts of the same name where a finger takes the place of the mouse */
  touch: {
    drink: 'Antippen zum Trinken.',
    readyTip: { name: 'Bereit', text: 'Antippen zum Rufen. Kostet keine Energie.' },
    playing:
      'Karten kosten Energie. Tippe eine Karte an, um sie zu lesen, und dann einen Gegner oder noch einmal die Karte. Du kannst sie auch auf einen Gegner oder ins Feld ziehen.',
    relic:
      'Ein Relikt wirkt von selbst, bis die Kampagne endet. Deine Relikte liegen oben. Tippe eines an, um zu lesen, was es tut. Karten, Tränke und Gegner hältst du dafür gedrückt.',
    call: 'Dein Gefährte hilft, wenn du ihn rufst: Tippe auf den leuchtenden Knopf über deiner Figur. Das kostet keine Energie. Danach braucht er ein paar Runden Pause, also ruf ihn ruhig früh.',
    changeCompanion: 'zum Wechseln antippen',
    addCompanion: 'zum Mitnehmen antippen',
    upgradeHint:
      'Du siehst die Karten so, wie sie danach sind. Halte eine gedrückt, um den jetzigen Stand zu lesen.',
    cardsIntro:
      'Der Rahmen zeigt, wie selten eine Karte ist, die Farbe um die Kosten ihre Klasse. Halte eine Karte gedrückt, um beides zu lesen.',
    calling: 'Im Kampf tippst du auf den Knopf über deiner Figur. Das kostet keine Energie.',
  },
  understood: 'Verstanden',
  truth: {
    title: 'Wahrer Kern',
    history: 'Geschichte',
    legend: 'Sage',
    more: 'Mehr dazu',
    sources: 'Quellen',
  },
  places: {
    fight: { name: 'Kampf', text: 'Taler, Treibholz und eine Karte.' },
    event: { name: 'Ereignis', text: 'Jemand oder etwas begegnet dir.' },
    monster: { name: 'Ungeheuer', text: 'Schwerer Kampf. Bringt ein Relikt und 3 Treibholz.' },
    merchant: { name: 'Händler', text: 'Karten, Relikte, Tränke, und jemand nimmt dir Karten ab.' },
    campfire: { name: 'Feuerstelle', text: 'Rasten oder eine Karte verbessern.' },
    chest: { name: 'Truhe', text: 'Ein Relikt und Taler.' },
  },
  map: {
    boss: 'Der Boss dieses Kapitels.',
    way: 'Dein Weg',
    scales: {
      name: 'Küste und See',
      text: 'Deine Entscheidungen neigen die Waage. Am Ende bestimmt sie, wer dir in Rungholt gegenübersteht.',
    },
    coast: (n: number) => `Küste ${n}`,
    sea: (n: number) => `See ${n}`,
    shards: { name: 'Glockensplitter', text: 'Drei davon führen zu einem verborgenen Ende.' },
    shardCount: (n: number) => `Glockensplitter ${n} von 3`,
    companions: 'Gefährten',
    companionsAlong: (n: number, room: number) => `${n} von ${room} dabei`,
    changeCompanion: 'zum Wechseln anklicken',
    addCompanion: 'zum Mitnehmen anklicken',
    along: 'dabei',
    places: 'Orte',
    terp: 'Warft',
    omen: 'Vorzeichen',
    boardwalk: (n: number) => `Bohlenweg legen (${n} übrig)`,
    /* A hidden hallig that was found */
    isle: {
      name: 'Unbekannte Hallig',
      text: 'Sie steht auf keiner Karte. Ein Abstecher: Danach geht dein Weg hier weiter.',
    },
    isleTitle: 'Ein Weg im Watt',
    isleText:
      'Das Wasser hat den Weg zu einer Hallig freigegeben, die auf keiner Karte steht. Gehst du vorbei, holt die See sie zurück. Nach Siegen bei Ebbe zeigen sich solche Wege öfter.',
  },
  campfire: {
    title: 'Feuerstelle',
    text: 'Trockenes Holz, ein windstiller Platz. Für eine Stunde ist das Watt nur Sand.',
    rest: 'Rasten',
    restHint: (n: number) => `Heile ${n} Leben`,
    noRest: 'Das Steuerrad lässt dich nicht ruhen',
    sharpen: 'Werkzeug schärfen',
    sharpenHint: 'Verbessere 1 Karte',
    leave: 'Weitergehen',
    healed: (n: number) => `${n} Leben geheilt`,
  },
  merchant: {
    title: 'Händler',
    remove: (price: number) => `Karte entfernen für ${price} Taler`,
    leave: 'Weiterziehen',
    noRoom: 'Kein Platz für noch einen Trank',
    tooExpensive: 'Dafür reichen deine Taler nicht',
  },
  terp: {
    title: 'Deine Warft',
    wood: (n: number) => `${n} Treibholz`,
    text: 'Hier oben ist es trocken. Was du baust, hilft dir für den Rest dieser Kampagne. Für alles reicht das Holz nicht.',
    built: 'steht',
    leave: (chapter: string) => `Aufbruch: ${chapter}`,
  },
  rewards: {
    chest: 'Strandgut',
    fight: 'Sieg',
    boss: 'Kapitel geschafft',
    thalers: (n: number) => `${n} Taler`,
    loot: (n: number) => `${n} Taler aus übriger Beute`,
    wood: (n: number) => `${n} Treibholz`,
    noRelic: '80 Taler statt eines Relikts',
    takeCard: 'Nimm eine Karte in dein Deck auf.',
    noCard: 'Keine Karte nehmen',
    chooseCard: 'Wähle eine Karte',
    chooseRelic: 'Wähle ein Relikt',
    bossRelic: 'Was der Boss hinterlässt',
    noRelicTaken: 'Keines nehmen',
  },
  tasks: {
    upgrade: 'Karte verbessern',
    remove: 'Karte entfernen',
    duplicate: 'Karte verdoppeln',
    left: (title: string, n: number) => `${title}, noch ${n}`,
    upgradeHint:
      'Du siehst die Karten so, wie sie danach sind. Fahre darüber, um den jetzigen Stand zu lesen.',
    none: 'Keine passende Karte.',
  },
  piles: {
    deck: 'Dein Deck',
    draw: 'Zugstapel',
    discard: 'Ablage',
    faded: 'Verklungen',
    empty: 'Hier liegt nichts.',
  },
  defeat: {
    title: 'Eine Laterne erlischt',
    text: (lanterns: number) =>
      `Du kommst am Anfang des Kapitels wieder zu dir, mit dem Deck von damals und vollem Leben. ${lanterns === 1 ? 'Es ist nur noch ein Licht übrig.' : `Es bleiben ${lanterns} Lichter.`} Der Weg vor dir sieht anders aus.`,
  },
  end: {
    death: {
      name: 'Die letzte Laterne',
      text: 'Das Licht geht aus, und das Watt ist nur noch ein Geräusch. Irgendwo schlägt eine Glocke, sehr geduldig.\n\nAuf der Warft zündet jemand drei neue Laternen an.',
    },
    fights: 'Kämpfe gewonnen',
    turns: 'Runden',
    best: 'Schaden in der besten Runde',
    cards: 'Karten im Deck',
    memories: (n: number) => `${n} Erinnerungen für die Chronik.`,
    unlocked: (list: string) => `Neu freigeschaltet: ${list}`,
    storm: (n: number, hero: string) => `Sturmstufe ${n} ist für ${hero} offen.`,
    home: 'Zurück zur Warft',
  },
  settings: {
    title: 'Einstellungen',
    sound: (on: boolean): string => (on ? 'Ton an' : 'Ton aus'),
    backgroundSound: (on: boolean): string => `Musik im Hintergrund: ${on ? 'an' : 'aus'}`,
    speed: (fast: boolean): string => (fast ? 'Tempo: schnell' : 'Tempo: normal'),
    hints: 'Einführung wiederholen',
    save: 'Spielstand',
    saveText:
      'Das Spiel speichert nach jedem Zug in diesem Browser. Mit dem Code nimmst du alles auf einen anderen Rechner mit.',
    code: 'Spielstand-Code',
    paste: 'Code hier einfügen',
    create: 'Code erzeugen',
    load: 'Code laden',
    home: 'Zum Titel',
    giveUp: 'Kampagne aufgeben',
  },
  rulebook: {
    title: 'Regelheft',
    goal: 'Du gehst durch fünf Kapitel. Auf der Karte wählst du deinen Weg von Ort zu Ort, und am Ende jedes Kapitels wartet ein Boss. Unterwegs wird dein Deck besser.',
    fight: 'Kampf',
    turn: [
      {
        name: 'Runde',
        text: 'Du ziehst 5 Karten und hast 3 Energie, um sie zu spielen. Was übrig bleibt, kommt auf die Ablage. Dann handeln die Gegner.',
      },
      {
        name: 'Stapel',
        text: 'Ist dein Stapel leer, wird die Ablage gemischt und zum neuen Stapel.',
      },
      {
        name: 'Absicht',
        text: 'Über jedem Gegner steht, was er als Nächstes tut. Eine Klinge mit Zahl ist Schaden.',
      },
    ],
    tide: {
      name: 'Gezeit',
      text: 'Ebbe und Flut wechseln sich ab. Manche Karten wirken nur bei einer von beiden, und manche Gegner sind dann stärker.',
    },
    brews: {
      name: 'Tränke',
      text: 'Wirken einmal und kosten keine Energie. Du kannst 3 bei dir haben.',
    },
    cards: 'Karten',
    cardsIntro:
      'Der Rahmen zeigt, wie selten eine Karte ist, die Farbe um die Kosten ihre Klasse. Fahre über eine Karte, um beides zu lesen.',
    frames: {
      1: 'Grauer Rahmen, auch bei Startkarten.',
      2: 'Blauer Rahmen.',
      3: 'Goldener Rahmen.',
    },
    onlyFor: 'Nur diese Klasse findet sie.',
    forAll: { name: 'Alle Klassen', text: 'Jede Klasse kann sie finden.' },
    types: {
      attack: 'Verursacht Schaden.',
      skill: 'Alles andere, zum Beispiel Block oder neue Karten.',
      power: 'Wirkt bis zum Ende des Kampfes. Du spielst sie nur einmal.',
      burden: 'Hilft nicht und nimmt anderen Karten den Platz. Händler nehmen sie dir ab.',
    },
    upgraded: {
      name: 'Verbessert',
      text: 'Ein + hinter dem Namen. Jede Karte lässt sich einmal verbessern.',
    },
    companions: 'Gefährten',
    companionRules: [
      {
        name: 'Mitnehmen',
        text: 'Einer begleitet dich, mit dem Bootshaus sind es zwei. Auf der Karte wechselst du kostenlos.',
      },
      {
        name: 'Rufen',
        text: 'Im Kampf klickst du auf den Knopf über deiner Figur. Das kostet keine Energie.',
      },
      {
        name: 'Pause',
        text: 'Nach dem Helfen ruhen sie 3 oder 4 Runden. Im nächsten Kampf sind sie sofort bereit.',
      },
    ],
    places: 'Orte',
    terp: {
      name: 'Warft',
      text: 'Nach jedem Kapitel. Mit Treibholz baust du, was dir für den Rest der Kampagne hilft.',
    },
    supplies: 'Was du bei dir hast',
    relics: { name: 'Relikte', text: 'Wirken von selbst, bis die Kampagne endet.' },
    statuses: 'Zustände',
  },
  giveUp: {
    title: 'Wirklich aufgeben?',
    text: 'Die Kampagne endet hier. Erinnerungen für die Chronik bekommst du trotzdem.',
    yes: 'Aufgeben',
    no: 'Weiterspielen',
  },
  chronicle: {
    title: 'Chronik',
    level: (n: number, all: number) => `Stufe ${n} von ${all}`,
    memories: (n: number) => `${n} Erinnerungen.`,
    next: (n: number, list: string) => `Noch ${n} bis: ${list}.`,
    moreChoice: 'mehr Auswahl',
    complete: 'Alles ist freigeschaltet.',
    endings: 'Enden',
    untold: 'Noch nicht erzählt',
    isles: (n: number, all: number) => `Versteckte Halligen, ${n} von ${all}`,
    unfound: { name: 'Noch nicht entdeckt', text: 'Das Watt zeigt sie nicht jedem.' },
    truths: (n: number, all: number) => `Wahrer Kern, ${n} von ${all}`,
    truthsIntro:
      'Vieles im Spiel gab es wirklich, oder man erzählt es sich seit langem. Was dir begegnet, sammelt sich hier.',
    floods: 'Die großen Sturmfluten',
    unfoundFlood: 'Noch nicht entdeckt',
    truthsLeft: (n: number) => `Noch ${n} zu entdecken.`,
    heroes: 'Klassen',
    hero: (wins: number, storm: number) =>
      `${wins} ${wins === 1 ? 'Sieg' : 'Siege'}, Sturmstufe ${storm} offen`,
    achievements: (n: number, all: number) => `Erfolge, ${n} von ${all}`,
  },
  toasts: {
    achievement: (name: string) => `Erfolg: ${name}`,
    hero: (name: string) => `Neue Klasse: ${name}`,
    isle: 'Das Wasser gibt einen alten Weg frei',
    isleFound: (name: string) => `Neu in der Chronik: ${name}`,
    copied: 'Code kopiert',
    marked: 'Code markiert, mit Strg+C kopieren',
    loaded: 'Spielstand geladen',
    unreadable: 'Dieser Code lässt sich nicht lesen',
    unplayable: 'Diese Karte kannst du nicht spielen',
    noEnergy: 'Zu wenig Energie',
  },
  changelog: {
    title: 'Was ist neu?',
    back: 'Zurück',
    unread: 'Ungelesen',
    unreadCount: (n: number) => `${n} ungelesen`,
    today: 'Heute',
    yesterday: 'Gestern',
    newer: 'Neuere',
    older: 'Ältere',
    page: (n: number, all: number) => `Seite ${n} von ${all}`,
  },
  update: { text: 'Es gibt eine neue Version.', reload: 'Neu laden' },
  legal: { imprint: 'Impressum', privacy: 'Datenschutz' },

  /* In texts of cards, {d0} is a value as damage, {b0} one as block and {0} a plain one. [E:…] only works at ebb,
     [F:…] only at flood. */
  heroes: {
    warden: {
      name: 'Deichwacht',
      text: 'Zäh und geduldig. Stapelt Block, rammt Pfähle in den Schlick und lässt Gegner daran zerschellen.',
    },
    wrecker: {
      name: 'Strandräuberin',
      text: 'Schnell und gierig. Sammelt Beute, die sie im Kampf ausgibt oder danach zu Geld macht, und zersetzt Gegner mit Salz.',
    },
    ringer: {
      name: 'Glöcknerin',
      text: 'Baut Klang auf, bis ein Glockenschlag alle Gegner trifft. Lässt Karten nachhallen und verklingen.',
    },
    pilot: {
      name: 'Lotsin',
      text: 'Lässt die Gezeit kippen, wann es ihr passt. Jeder Wechsel gibt ihr Sog, den sie in Schaden oder Block verwandelt.',
    },
    rider: {
      name: 'Schimmelreiter',
      text: 'Lebt vom Tempo. Jede Karte gibt ihm Schwung für härtere Angriffe, doch wer stehen bleibt, verliert ihn.',
    },
  },
  cards: {
    strike: { name: 'Hieb', text: '{d0} Schaden.' },
    guard: { name: 'Abwehr', text: '{b0} Block.' },
    spadeThrust: { name: 'Spatenstich', text: '{d0} Schaden. {1} Leck.' },
    laySod: { name: 'Sode setzen', text: '{b0} Block. [E:{b1} weiterer Block.]' },
    sandbags: { name: 'Sandsäcke', text: '{b0} Block. [F:Ziehe 1 Karte.]' },
    stakeThrust: { name: 'Pfahlstoß', text: '{d0} Schaden. Erhalte {1} Pfähle.' },
    shoulderCharge: { name: 'Schulterstoß', text: '{d0} Schaden. {b1} Block.' },
    clodOfClay: { name: 'Kleiwurf', text: '{d0} Schaden. {1} Klamm.' },
    pileDriver: { name: 'Rammbock', text: '{d0} Schaden. [E:{1} Leck.]' },
    dykeInspection: { name: 'Deichschau', text: '{b0} Block. Ziehe 1 Karte.' },
    floodWall: { name: 'Flutwall', text: '{b0} Block. [F:{b1} weiterer Block.]' },
    sweepingBlow: { name: 'Rundschlag', text: '{d0} Schaden an allen Gegnern.' },
    dykeBreach: { name: 'Deichbruch', text: 'Schaden in Höhe deines Blocks.' },
    palisade: { name: 'Pfahlwerk', text: 'Erhalte {0} Pfähle.' },
    turf: { name: 'Grasnarbe', text: 'Am Ende jeder Runde: {0} Block.' },
    lawOfTheSpade: { name: 'Spatenrecht', text: '{d0} Schaden. Tötet dies: {1} Taler.' },
    dykeOrDepart: { name: 'Wer nicht deicht, weicht', text: 'Alle Gegner: {0} Klamm. {b1} Block.' },
    raiseTheTerp: { name: 'Warft erhöhen', text: 'Verdopple deinen Block.' },
    mudTrench: { name: 'Schlickgraben', text: '{0} Leck. {1} Klamm.' },
    stormWatch: { name: 'Sturmwache', text: '{b0} Block. Nächste Runde: 1 Energie.' },
    counterPressure: {
      name: 'Gegendruck',
      text: 'Alle Gegner erleiden {0}-fachen Schaden deiner Pfähle.',
    },
    offshoreWind: { name: 'Ablandiger Wind', text: '[E:{0} Energie.] [F:{b1} Block.]' },
    theGoldenRing: { name: 'Der Goldene Ring', text: 'Dein Block verfällt nicht mehr.' },
    whiteHorseRide: {
      name: 'Schimmelritt',
      text: '{d0} Schaden an allen. Erhalte Block in Höhe des Schadens, der durchkommt.',
    },
    dykeOfTheCentury: { name: 'Jahrhundertdeich', text: '{b0} Block.' },
    dykeSacrifice: { name: 'Deichopfer', text: 'Verliere 5 Leben. {0} Energie. Ziehe {1} Karten.' },
    solidGround: {
      name: 'Festes Land',
      text: 'Gibt dir eine Karte Block: {0} Schaden an einem zufälligen Gegner.',
    },
    oakStakes: { name: 'Eichenpfähle', text: '{1}-mal {d0} Schaden. Jeder Treffer: 1 Pfahl.' },
    nightWatch: {
      name: 'Nachtwache',
      text: '{b0} Block und 1 Pfahl je lebendem Gegner, danach {b0} Block.',
    },
    grapplingHook: { name: 'Enterhaken', text: '{d0} Schaden. {1} Beute.' },
    throwSalt: { name: 'Salzwurf', text: '{0} Salz.' },
    shortKnife: { name: 'Kurzmesser', text: '{d0} Schaden. [E:{d1} weiterer Schaden.]' },
    doubleCut: { name: 'Doppelschnitt', text: '2-mal {d0} Schaden.' },
    plunder: { name: 'Plündern', text: '{d0} Schaden. {1} Beute.' },
    brine: { name: 'Lake', text: 'Alle Gegner: {0} Salz.' },
    duckAway: { name: 'Wegducken', text: '{b0} Block. Ziehe 1 Karte.' },
    falseLight: { name: 'Falsches Feuer', text: '{0} Klamm. {b1} Block.' },
    saltInTheWound: {
      name: 'Salz in die Wunde',
      text: '{d0} Schaden. Hat das Ziel Salz: noch einmal.',
    },
    kitbag: { name: 'Seesack', text: 'Ziehe {0} Karten. Wirf 1 zufällige Karte ab.' },
    fence: { name: 'Hehler', text: 'Gib 3 Beute aus: {0} Energie, ziehe {1}. Sonst: 2 Beute.' },
    flotsam: { name: 'Strandgut', text: 'Zu Beginn jeder Runde: {0} Beute.' },
    smugglersPath: { name: 'Schmuggelpfad', text: '{b0} Block. Gib alle Beute aus: je {1} Block.' },
    payday: { name: 'Zahltag', text: '{d0} Schaden. Gib alle Beute aus: je {1} Schaden.' },
    pickle: { name: 'Pökeln', text: 'Salz auf dem Ziel mal {0}.' },
    causticSurf: {
      name: 'Ätzende Brandung',
      text: 'Zu Beginn jeder Runde erhalten alle Gegner {0} Salz, [F:das Doppelte.]',
    },
    fogBank: { name: 'Nebelbank', text: '{b0} Block. [F:Alle Gegner: {1} Klamm.]' },
    ambush: { name: 'Hinterhalt', text: '{d0} Schaden. [E:2 Energie.]' },
    nimbleFingers: { name: 'Flinke Finger', text: 'Nach je 3 Karten in einer Runde: ziehe 1.' },
    keelhaul: { name: 'Kielholen', text: '3-mal {d0} Schaden.' },
    bribe: { name: 'Bestechung', text: 'Gib 3 Beute aus: {0} Leck und {0} Klamm. Sonst: 1 Leck.' },
    rightOfWreck: {
      name: 'Strandrecht',
      text: 'Je {0} Beute in deinem Besitz: Angriffe verursachen 1 mehr Schaden.',
    },
    saltDesert: {
      name: 'Salzwüste',
      text: 'Salz aller Gegner wirkt {0}-mal sofort, ohne abzunehmen.',
    },
    lastRaid: {
      name: 'Letzter Raubzug',
      text: '{d0} Schaden für jede Karte, die du diese Runde gespielt hast (diese zählt mit).',
    },
    boardAndSeize: { name: 'Kapergriff', text: '{d0} Schaden. Tötet dies: {1} Taler.' },
    blackSails: { name: 'Schwarze Segel', text: 'Zu Beginn jeder Runde: 1 Energie.' },
    goldFever: { name: 'Goldrausch', text: '{0} Beute. Verdopple dann deine Beute.' },
    saltCrystal: {
      name: 'Salzkristall',
      text: '{d0} Schaden. Alle Gegner: {1} Salz. [F:Ziehe 1 Karte.]',
    },
    toll: { name: 'Anschlag', text: '{d0} Schaden. {1} Klang.' },
    hum: { name: 'Summen', text: '{0} Klang.' },
    clapperBlow: { name: 'Klöppelschlag', text: '{d0} Schaden. {1} Klang.' },
    ringOut: { name: 'Läuten', text: '{0} Klang. Ziehe 1 Karte.' },
    bronzeShield: { name: 'Bronzeschild', text: '{b0} Block. {1} Klang.' },
    dissonance: { name: 'Dissonanz', text: 'Alle Gegner: {d0} Schaden und {1} Klamm.' },
    scale: { name: 'Tonleiter', text: '3-mal {d0} Schaden.' },
    calmBeforeTheStorm: { name: 'Stille vor dem Sturm', text: '{b0} Block. [E:{1} Klang.]' },
    echoOfTheFlood: { name: 'Echo der Flut', text: '{d0} Schaden. [F:Noch einmal.]' },
    vespers: { name: 'Vesper', text: '{b0} Block. Heile {1}.' },
    deathKnell: { name: 'Totengeläut', text: '{d0} Schaden. Tötet dies: 6 Klang.' },
    reverberation: { name: 'Nachhall', text: 'Deine nächste Karte wird zweimal gespielt.' },
    stormBells: { name: 'Sturmgeläut', text: '{d0} Schaden an allen. {1} Klang.' },
    resonance: { name: 'Resonanz', text: 'Glockenschläge verursachen {0} mehr Schaden.' },
    hourBell: { name: 'Stundenglocke', text: 'Zu Beginn jeder Runde: {0} Klang.' },
    canon: { name: 'Kanon', text: 'Ziehe {0} Karten. {1} Klang.' },
    bronzeSkin: { name: 'Bronzehaut', text: 'Jeder Glockenschlag: {0} Block.' },
    wardingWords: { name: 'Bannspruch', text: '{0} Bann. {b1} Block.' },
    fallSilent: { name: 'Verstummen', text: '{b0} Block. Verbrauche allen Klang: je {1} Block.' },
    bellCasting: { name: 'Glockenguss', text: 'Verbessere alle Handkarten für diesen Kampf.' },
    ghostChoir: { name: 'Geisterchor', text: 'Nimm {0} Töne auf die Hand.' },
    tideSong: { name: 'Gezeitenlied', text: 'Die Gezeit kippt. {0} Klang.' },
    hora: { name: 'Hora', text: 'Löse {0} Glockenschläge aus.' },
    requiem: {
      name: 'Requiem',
      text: 'Alle Gegner: {d0} Schaden und {1} für jede verklungene Karte.',
    },
    eternalTone: { name: 'Ewiger Ton', text: 'Die erste Karte jeder Runde wird zweimal gespielt.' },
    twelveStrokes: { name: 'Zwölf Schläge', text: '{1}-mal {d0} Schaden an zufälligen Gegnern.' },
    memento: {
      name: 'Memento',
      text: 'Nimm 1 Ton auf die Hand. Immer wenn eine Karte verklingt: {0} Klang.',
    },
    note: { name: 'Ton', text: '{0} Klang.' },
    oarStroke: { name: 'Ruderschlag', text: '{d0} Schaden. [E:{1} mehr.]' },
    turnOfTheStream: { name: 'Kentern', text: '{b0} Block. Die Gezeit kippt.' },
    rapids: { name: 'Stromschnelle', text: '{d0} Schaden. Verbrauche allen Sog: je {1} mehr.' },
    risingWater: { name: 'Auflaufend Wasser', text: '{b0} Block. [F:Ziehe 1 Karte.]' },
    fallingWater: { name: 'Ablaufend Wasser', text: '{d0} Schaden. [E:{1} Leck.]' },
    soundingLine: { name: 'Lotleine', text: 'Ziehe {0} Karte. {1} Sog.' },
    withyStrike: { name: 'Prickenschlag', text: '2-mal {d0} Schaden. [E:Noch einmal.]' },
    heaveTo: { name: 'Beidrehen', text: '{b0} Block. {1} Sog.' },
    wake: { name: 'Kielwasser', text: '{d0} Schaden an allen. [F:{1} Block je Gegner.]' },
    castOff: {
      name: 'Leinen los',
      text: '{d0} Schaden. Kostet 0, wenn die Gezeit in dieser Runde gewechselt hat.',
    },
    makeFast: { name: 'Festmachen', text: '{b0} Block. Die Gezeit bleibt 1 Runde länger.' },
    slackWater: { name: 'Kenterpunkt', text: 'Die Gezeit kippt. Ziehe {0} Karten.' },
    undercurrent: { name: 'Unterströmung', text: '{b0} Block. Verbrauche allen Sog: je {1} mehr.' },
    crossSea: { name: 'Kreuzsee', text: '{d0} Schaden an allen. [F:Danach kippt die Gezeit.]' },
    pentUpWater: { name: 'Stauwasser', text: '{0} Sog. Die Gezeit bleibt {1} Runden länger.' },
    shoal: { name: 'Untiefe', text: '{0} Leck. [E:{1} Klamm.]' },
    pilotage: { name: 'Lotsengeld', text: 'Verbrauche bis zu {0} Sog: 1 Energie für je 2.' },
    counterCurrent: {
      name: 'Gegenstrom',
      text: '{d0} Schaden, {1} mehr für jeden Wechsel der Gezeit in diesem Kampf.',
    },
    localWaters: { name: 'Revierkunde', text: 'Wechselt die Gezeit: {0} Block.' },
    secondStream: { name: 'Zweite Strömung', text: 'Wechselt die Gezeit: {0} Sog mehr.' },
    breakers: { name: 'Brecher', text: 'Wechselt die Gezeit: {0} Schaden an allen.' },
    maelstrom: {
      name: 'Mahlstrom',
      text: '{d0} Schaden an allen. Verbrauche allen Sog: je {1} mehr.',
    },
    neapTide: {
      name: 'Nipptide',
      text: 'In dieser Runde wirken Karten wie bei Ebbe und Flut zugleich.',
    },
    moonTurn: { name: 'Mondwende', text: 'Die Gezeit kippt zweimal. Ziehe {0} Karten.' },
    throughTheStorm: {
      name: 'Durch den Sturm',
      text: '{d0} Schaden. Kostet 1 weniger für jeden Wechsel der Gezeit in diesem Kampf.',
    },
    mistressOfTheTide: {
      name: 'Herrin der Tide',
      text: 'Einmal je Runde kannst du die Gezeit kippen.',
    },
    homePort: {
      name: 'Heimathafen',
      text: 'Dein Block verfällt nicht ganz: Je Sog bleiben {0} erhalten.',
    },
    cropStroke: { name: 'Gertenschlag', text: '{d0} Schaden. [G:{1} mehr.]' },
    trotOn: { name: 'Antraben', text: '{b0} Block. {1} Schwung.' },
    rideUp: { name: 'Anreiten', text: '{d0} Schaden.' },
    hoofbeat: { name: 'Hufschlag', text: '2-mal {d0} Schaden.' },
    stayInTheSaddle: { name: 'Im Sattel bleiben', text: '{b0} Block. [G:Ziehe 1 Karte.]' },
    dykeCrest: { name: 'Deichkrone', text: '{b0} Block, 1 mehr je Schwung.' },
    flankRide: { name: 'Flankenritt', text: '{d0} Schaden an allen.' },
    callOut: { name: 'Zuruf', text: 'Ziehe {0} Karte. {1} Schwung.' },
    glancingBlow: { name: 'Streifhieb', text: '{d0} Schaden. [G:{1} Leck.]' },
    swerve: { name: 'Ausscheren', text: '{b0} Block. {1} Schwung.' },
    pursue: {
      name: 'Nachsetzen',
      text: '{d0} Schaden. Kostet 0, wenn du in dieser Runde schon 3 Karten gespielt hast.',
    },
    drawRein: {
      name: 'Zügel anziehen',
      text: '{b0} Block. Verbrauche allen Schwung: je {1} mehr.',
    },
    whipCrack: { name: 'Peitschenknall', text: 'Alle Gegner: {0} Klamm. [G:Auch {1} Leck.]' },
    rideDown: { name: 'Niederreiten', text: '{d0} Schaden. Schwung zählt {1}-fach.' },
    catchBreath: {
      name: 'Atem holen',
      text: '{b0} Block. Nächste Runde: 1 Energie. Dein Schwung bleibt diesmal ganz.',
    },
    overTheDitch: { name: 'Über den Graben', text: '{b0} Block. Ziehe {1} Karten.' },
    aboutTurn: {
      name: 'Kehrtwende',
      text: '{0} Schwung. Lege deine Hand ab und ziehe ebenso viele Karten.',
    },
    thunderingHooves: {
      name: 'Donnernde Hufe',
      text: '{0} Schaden an allen je Karte dieser Runde (höchstens 10), ohne Schwung.',
    },
    firmSeat: { name: 'Fester Sitz', text: 'Deine dritte Karte in jeder Runde gibt {0} Block.' },
    spray: {
      name: 'Gischt',
      text: 'Am Ende jeder Runde: Schaden an allen in Höhe deines Schwungs.',
    },
    digInTheSpurs: { name: 'Die Sporen geben', text: 'Verliere 2 Leben. {0} Schwung. Ziehe {1}.' },
    overTheDyke: {
      name: 'Über den Deich',
      text: '{d0} Schaden. Kostet 1 weniger je 2 Karten, die du in dieser Runde gespielt hast.',
    },
    oneWithTheHorse: {
      name: 'Eins mit dem Schimmel',
      text: '{0} Schwung. Der Galopp beginnt schon ab 3 Schwung.',
    },
    tireless: { name: 'Nimmermüde', text: 'Am Ende der Runde verlierst du nur noch 2 Schwung.' },
    raceTheFlood: {
      name: 'Wettlauf mit der Flut',
      text: 'Ziehe {0} Karten. 1 Energie. [G:Noch 1 Energie.]',
    },
    intoTheBreach: {
      name: 'In den Bruch',
      text: 'Verliere 4 Leben. {d0} Schaden. Verbrauche allen Schwung: je {1} mehr.',
    },
    lastOnTheDyke: { name: 'Der Letzte auf dem Deich', text: '{b0} Block, {1} mehr je Schwung.' },
    lanternLight: { name: 'Laternenlicht', text: 'Ziehe {0} Karten.' },
    turnOfTheTide: { name: 'Gezeitenwende', text: 'Die Gezeit kippt. Ziehe {0}.' },
    sailorsYarn: {
      name: 'Seemannsgarn',
      text: 'Nimm eine zufällige Karte deiner Klasse auf die Hand. Sie kostet 0.',
    },
    atAnchor: { name: 'Vor Anker', text: '{b0} Block. Nächste Runde: ziehe 1 Karte mehr.' },
    stonesThrow: { name: 'Steinwurf', text: '{d0} Schaden.' },
    carawaySchnapps: { name: 'Köm', text: 'Heile {0}.' },
    squall: { name: 'Sturmbö', text: '{d0} Schaden an allen. [F:Noch einmal.]' },
    compass: { name: 'Kompass', text: 'Wechselt die Gezeit: ziehe {0}.' },
    mudflatWalker: { name: 'Wattläufer', text: '[E:Angriffe verursachen {0} mehr Schaden.]' },
    seaLegs: { name: 'Seebein', text: '[F:Karten geben {0} mehr Block.]' },
    springTide: {
      name: 'Springtide',
      text: '{d0} Schaden an allen. Es wird Flut und bleibt 3 Runden.',
    },
    furyOfTheSea: { name: 'Wut der See', text: '{0} Kraft.' },
    eyeOfTheStorm: { name: 'Auge des Sturms', text: '{b0} Block. {1} Kraft und {1} Standfest.' },
    driftNet: {
      name: 'Treibnetz',
      text: '{b0} Block. Nimm eine zufällige Karte aus der Ablage auf die Hand.',
    },
    bowWave: { name: 'Bugwelle', text: '{d0} Schaden. [F:{b1} Block.]' },
    sandbank: { name: 'Sandbank', text: '{b0} Block. [E:1 Energie.]' },
    dropBallast: {
      name: 'Ballast abwerfen',
      text: '{b0} Block. Alle Lasten auf deiner Hand verklingen: ziehe je {1}.',
    },
    twoFaces: { name: 'Zwei Gesichter', text: '[E:{d0} Schaden.] [F:{b1} Block.]' },
    driftwoodClub: {
      name: 'Treibholzkeule',
      text: '{d0} Schaden, je Treibholz in deinem Besitz 1 mehr (höchstens 10).',
    },
    overboard: {
      name: 'Über Bord',
      text: 'Eine zufällige Karte auf deiner Hand verklingt. Ziehe {0} Karten.',
    },
    beachFire: { name: 'Strandfeuer', text: 'Immer wenn eine Karte verklingt: {0} Block.' },
    allHandsOnDeck: {
      name: 'Alle Mann an Deck',
      text: '{d0} Schaden für jede andere Karte auf deiner Hand.',
    },
    callAcrossTheFlats: {
      name: 'Ruf übers Watt',
      text: 'Deine Gefährten sind sofort wieder bereit. Ziehe {0} Karte.',
    },
    lastLight: {
      name: 'Letztes Licht',
      text: '{b0} Block. Hast du höchstens halbes Leben: {b1} weiterer Block.',
    },
    lunarPull: { name: 'Mondkraft', text: 'Wechselt die Gezeit: {0} Kraft.' },
    mud: { name: 'Schlick', text: 'Nicht spielbar. Nur für diesen Kampf.' },
    wetBoots: { name: 'Nasse Stiefel', text: 'Keine Wirkung. Nur für diesen Kampf.' },
    regret: { name: 'Reue', text: 'Nicht spielbar. Am Rundenende auf der Hand: verliere 2 Leben.' },
    oldDebt: { name: 'Alte Schuld', text: 'Nicht spielbar.' },
    homesickness: { name: 'Heimweh', text: 'Keine Wirkung.' },
  },
  status: {
    strength: { name: 'Kraft', text: 'Angriffe verursachen je Punkt 1 mehr Schaden.' },
    footing: { name: 'Standfest', text: 'Karten geben je Punkt 1 mehr Block.' },
    breach: {
      name: 'Leck',
      text: 'Erleidet 50 % mehr Schaden durch Angriffe. Sinkt jede Runde um 1.',
    },
    numb: { name: 'Klamm', text: 'Verursacht 25 % weniger Schaden. Sinkt jede Runde um 1.' },
    brittle: { name: 'Spröde', text: 'Karten geben 25 % weniger Block. Sinkt jede Runde um 1.' },
    salt: {
      name: 'Salz',
      text: 'Verliert zu Rundenbeginn so viel Leben, ignoriert Block. Sinkt danach um 1.',
    },
    stakes: { name: 'Pfähle', text: 'Wer angreift, erleidet je Treffer so viel Schaden.' },
    ward: { name: 'Bann', text: 'Hebt den nächsten schädlichen Zustand auf.' },
    mending: { name: 'Heilung', text: 'Heilt zu Rundenbeginn so viel. Sinkt danach um 1.' },
    turf: { name: 'Grasnarbe', text: 'Block am Ende jeder Runde.' },
    goldenRing: { name: 'Goldener Ring', text: 'Block verfällt nicht.' },
    reserve: { name: 'Vorrat', text: 'Zusätzliche Energie in der nächsten Runde.' },
    foresight: { name: 'Voraussicht', text: 'Zieht in der nächsten Runde mehr Karten.' },
    solidGround: {
      name: 'Festes Land',
      text: 'Block aus Karten verletzt einen zufälligen Gegner.',
    },
    flotsam: { name: 'Strandgut', text: 'Beute zu Beginn jeder Runde.' },
    surf: {
      name: 'Ätzende Brandung',
      text: 'Alle Gegner erhalten jede Runde Salz, bei Flut doppelt.',
    },
    nimble: { name: 'Flinke Finger', text: 'Nach je 3 Karten in einer Runde: ziehe 1.' },
    wreckRight: { name: 'Strandrecht', text: 'Je so viel Beute: 1 mehr Angriffsschaden.' },
    blackSails: { name: 'Schwarze Segel', text: 'Zusätzliche Energie in jeder Runde.' },
    reverb: { name: 'Nachhall', text: 'Die nächste Karte wird zweimal gespielt.' },
    resonance: { name: 'Resonanz', text: 'Glockenschläge verursachen mehr Schaden.' },
    hourBell: { name: 'Stundenglocke', text: 'Klang zu Beginn jeder Runde.' },
    bronzeSkin: { name: 'Bronzehaut', text: 'Block bei jedem Glockenschlag.' },
    eternalTone: { name: 'Ewiger Ton', text: 'Die erste Karte jeder Runde wird zweimal gespielt.' },
    memento: { name: 'Memento', text: 'Klang, wenn eine Karte verklingt.' },
    beachFire: { name: 'Strandfeuer', text: 'Block, wenn eine Karte verklingt.' },
    lunarPull: { name: 'Mondkraft', text: 'Kraft, wenn die Gezeit wechselt.' },
    compass: { name: 'Kompass', text: 'Zieht Karten, wenn die Gezeit wechselt.' },
    flatsWalker: { name: 'Wattläufer', text: 'Mehr Angriffsschaden bei Ebbe.' },
    seaLegs: { name: 'Seebein', text: 'Mehr Block bei Flut.' },
    localWaters: { name: 'Revierkunde', text: 'Block, wenn die Gezeit wechselt.' },
    secondStream: { name: 'Zweite Strömung', text: 'Mehr Sog, wenn die Gezeit wechselt.' },
    breakers: { name: 'Brecher', text: 'Schaden an allen Gegnern, wenn die Gezeit wechselt.' },
    neapTide: {
      name: 'Nipptide',
      text: 'Karten wirken in dieser Runde wie bei Ebbe und Flut zugleich.',
    },
    mistressOfTheTide: {
      name: 'Herrin der Tide',
      text: 'Du kannst die Gezeit einmal je Runde kippen.',
    },
    homePort: {
      name: 'Heimathafen',
      text: 'Je Sog bleibt zu Rundenbeginn so viel Block erhalten.',
    },
    firmSeat: { name: 'Fester Sitz', text: 'Block für die dritte Karte in jeder Runde.' },
    spray: { name: 'Gischt', text: 'Am Ende der Runde trifft dein Schwung alle Gegner.' },
    catchBreath: { name: 'Atem holen', text: 'Dein Schwung bleibt am Ende dieser Runde ganz.' },
    oneWithTheHorse: {
      name: 'Eins mit dem Schimmel',
      text: 'Der Galopp beginnt schon ab 3 Schwung.',
    },
    tireless: { name: 'Nimmermüde', text: 'Am Ende der Runde verlierst du nur 2 Schwung.' },
  },
  relics: {
    heirloomSpade: { name: 'Erbspaten', text: 'Beginne jeden Kampf mit 8 Block und 1 Pfahl.' },
    wreckersLamp: {
      name: 'Irrlampe',
      text: 'Beginne jeden Kampf mit 2 Beute, 5 Block und 1 zusätzlichen Karte. Alle Gegner erhalten 1 Klamm.',
    },
    tuningFork: { name: 'Stimmgabel', text: 'Beginne jeden Kampf mit 3 Klang und 8 Block.' },
    soundingPole: { name: 'Peilstock', text: 'Beginne jeden Kampf mit 4 Sog und 10 Block.' },
    silverSpur: { name: 'Silberner Sporn', text: 'Beginne jeden Kampf mit 2 Schwung und 5 Block.' },
    amber: { name: 'Bernstein', text: 'Nach jedem Kampf: heile 4.' },
    horseshoe: { name: 'Hufeisen', text: 'Beginne jeden Kampf mit 1 Kraft.' },
    whalebone: { name: 'Walbein', text: 'Beginne jeden Kampf mit 1 Standfest.' },
    conch: { name: 'Muschelhorn', text: 'Kampfbeginn: Alle Gegner erhalten 1 Leck.' },
    potOfTar: { name: 'Teertopf', text: 'Jede dritte Runde: 8 Block.' },
    seaChest: { name: 'Seekiste', text: 'Sofort 120 Taler.' },
    shipsBiscuit: { name: 'Schiffszwieback', text: 'Sofort 10 maximales Leben.' },
    tideClock: { name: 'Gezeitenuhr', text: 'Wechselt die Gezeit: 4 Block.' },
    gullFeather: { name: 'Möwenfeder', text: 'In der ersten Runde: ziehe 2 Karten mehr.' },
    rustyNail: { name: 'Rostiger Nagel', text: 'Kampfbeginn: 3 Pfähle.' },
    saltBarrel: { name: 'Salzfass', text: 'Kampfbeginn: Alle Gegner erhalten 3 Salz.' },
    ironHand: { name: 'Eiserne Hand', text: 'Jeder zehnte Angriff verursacht doppelten Schaden.' },
    foghorn: { name: 'Nebelhorn', text: 'Wird es Flut: Alle Gegner erhalten 1 Klamm.' },
    sandpiper: { name: 'Strandläufer', text: 'Wird es Ebbe: ziehe 1 Karte und erhalte 1 Energie.' },
    caulkingHammer: {
      name: 'Kalfaterhammer',
      text: 'Spielst du 3 Angriffe in einer Runde: 1 Kraft.',
    },
    trainOilLamp: { name: 'Tranlampe', text: 'Gerät ein Kampf in die vierte Runde: 2 Energie.' },
    coralComb: {
      name: 'Korallenkamm',
      text: 'Jedes Mal, wenn du eine Kraft-Karte spielst: ziehe 1.',
    },
    hagStone: {
      name: 'Hühnergott',
      text: 'Das erste Mal im Kampf, wenn du Leben verlierst: 12 Block.',
    },
    boneDice: { name: 'Knochenwürfel', text: 'Kartenbelohnungen zeigen 1 Karte mehr.' },
    dykeLedger: { name: 'Deichrolle', text: 'Hast du am Rundenende keinen Block: 7 Block.' },
    brassButton: { name: 'Messingknopf', text: 'Besiegst du einen Gegner: 1 Energie und 5 Taler.' },
    deadMansLantern: {
      name: 'Totenlaterne',
      text: 'Beim ersten Tod im Kapitel stehst du mit 40 % Leben wieder auf.',
    },
    churchSilver: {
      name: 'Kirchensilber',
      text: 'Je 100 Taler in deinem Besitz: 1 Kraft zu Kampfbeginn (höchstens 4).',
    },
    heartOfTheSea: { name: 'Herz der See', text: 'Bei Flut ziehst du jede Runde 1 Karte mehr.' },
    parishBookOf1362: { name: 'Pfarrbuch von 1362', text: 'Kampfbeginn: 2 Bann und 2 Heilung.' },
    stormGlass: {
      name: 'Sturmglas',
      text: 'Jeder Kampf beginnt mit 2 Kraft, aber auch mit 1 Leck auf dir.',
    },
    klabautermann: {
      name: 'Klabautermann',
      text: 'Die erste Karte jedes Kampfes wird zweimal gespielt.',
    },
    crownOfMud: {
      name: 'Schlickkrone',
      text: '1 Energie mehr pro Runde. Alle Gegner haben 1 Kraft.',
    },
    shipsWheel: {
      name: 'Steuerrad',
      text: '1 Energie mehr pro Runde. Am Feuer kannst du nicht mehr rasten.',
    },
    shroud: {
      name: 'Leichentuch',
      text: 'Ziehe jede Runde 2 Karten mehr. Dein maximales Leben sinkt um 15.',
    },
    sealOfEdomsharde: {
      name: 'Siegel der Edomsharde',
      text: '1 Energie mehr pro Runde. Du erhältst keine Taler mehr aus Kämpfen.',
    },
    sunkenAnvil: { name: 'Versunkener Amboss', text: 'Verbessere sofort 6 zufällige Karten.' },
    moonstone: { name: 'Mondstein', text: 'Jede Runde, in der die Gezeit wechselt: 2 Energie.' },
    eyeOfTheDeep: { name: 'Auge der Tiefe', text: '30 maximales Leben. Heile nach jedem Kampf 6.' },
    biikeEmber: {
      name: 'Biikeglut',
      text: 'Ist zu Beginn deiner Runde Ebbe: 4 Schaden an allen Gegnern.',
    },
    bailiffsStaff: { name: 'Stab des Strandvogts', text: 'Wechselt die Gezeit: 1 Kraft.' },
    ringOfTheNameless: {
      name: 'Ring der Namenlosen',
      text: 'Hast du zu Beginn deiner Runde höchstens halbes Leben: 6 Block.',
    },
  },
  brews: {
    doubleGrain: { name: 'Doppelkorn', text: '3 Kraft in diesem Kampf.' },
    stiffGrog: { name: 'Steifer Grog', text: 'Heile 20 % deines Lebens.' },
    teaPunch: { name: 'Teepunsch', text: '2 Energie.' },
    codLiverOil: { name: 'Lebertran', text: '18 Block.' },
    squidInk: { name: 'Tintenfischtinte', text: 'Alle Gegner: 3 Klamm.' },
    jellyfishJuice: { name: 'Quallensaft', text: 'Alle Gegner: 9 Salz.' },
    powderFlask: { name: 'Pulverflasche', text: '22 Schaden an allen Gegnern.' },
    bottledFlood: { name: 'Flaschenflut', text: 'Die Gezeit kippt. Ziehe 3 Karten.' },
  },
  companions: {
    nisPuk: {
      name: 'Nis Puk',
      text: 'Ziehe 2 Karten.',
      about: 'Ein Hauskobold mit roter Mütze. Will nur Grütze mit Butter.',
    },
    wiebke: {
      name: 'Wiebke, Wattführerin',
      text: 'Die Gezeit kippt. 5 Block.',
      about: 'Kennt jeden Priel beim Vornamen.',
    },
    ole: {
      name: 'Ole, Schmied',
      text: 'Block: 8 plus 4 je Kapitel.',
      about: 'Redet wenig. Hämmert viel.',
    },
    momme: {
      name: 'Momme, Seehund',
      text: 'Alle Gegner: 1 Klamm und 1 Leck.',
      about: 'Schaut so, dass selbst Gespenster zögern.',
    },
    ekke: {
      name: 'Ekke Nekkepenn',
      text: 'Alle Gegner erleiden 6 Schaden je Kapitel.',
      about: 'Meermann aus den Sagen. Folgt nur, wer die See achtet.',
    },
    hark: {
      name: 'Pastor Hark',
      text: 'Entfernt deine schädlichen Zustände. 1 Bann, heile 3.',
      about: 'Predigt gegen den Wind, und manchmal hört der Wind zu.',
    },
    piet: {
      name: 'Piet, Halligstorch',
      text: 'Holt 1 zufällige Karte aus deiner Ablage. 1 Energie.',
      about: 'Ein Austernfischer. Bringt alles zurück, nur nicht immer das Richtige.',
    },
    gesche: {
      name: 'Gesche Thedsen, Kauffrau',
      text: 'Lege deine Hand ab und ziehe ebenso viele Karten.',
      about: 'Handelt mit allem. Zuletzt mit Plätzen im Boot.',
    },
    jelle: {
      name: 'Jelle mit der Flöte',
      text: 'Die Gezeit bleibt 2 Runden länger, wie sie ist.',
      about: 'Spielt gegen den Wind an. Bisher steht es unentschieden.',
    },
  },
  buildings: {
    smithy: { name: 'Schmiede', text: 'Bei jedem Halt auf der Warft: verbessere 2 Karten.' },
    chapel: { name: 'Kapelle', text: 'Bei jedem Halt auf der Warft: entferne 1 Karte.' },
    smokehouse: { name: 'Räucherei', text: 'Sofort 15 maximales Leben, geheilt.' },
    beacon: { name: 'Leuchtfeuer', text: 'Beginne jeden Kampf mit 1 Energie mehr.' },
    netHut: { name: 'Netzhütte', text: 'Ziehe in der ersten Runde 2 Karten mehr.' },
    herbGarden: { name: 'Kräutergarten', text: 'Nach jedem Kampf: heile 4.' },
    generalStore: { name: 'Kramladen', text: 'Händler verlangen 30 % weniger.' },
    sluice: { name: 'Siel', text: 'Einmal pro Kampf kannst du die Gezeit kippen.' },
    boathouse: { name: 'Bootshaus', text: 'Zwei Gefährten begleiten dich statt einem.' },
    boardwalk: {
      name: 'Bohlenweg',
      text: 'Zweimal je Kapitel: gehe zu einem beliebigen Ort der nächsten Reihe.',
    },
  },
  omens: {
    racingTides: {
      name: 'Springflut',
      text: 'Die Gezeit wechselt jede Runde. Du beginnst mit einer Gezeitenuhr.',
    },
    denseFog: {
      name: 'Dichter Nebel',
      text: 'In der ersten Kampfrunde siehst du keine Absichten. Kämpfe bringen 50 % mehr Taler.',
    },
    leanYear: {
      name: 'Mageres Jahr',
      text: 'Rasten heilt nur halb so viel. Du beginnst mit 200 Talern mehr.',
    },
    oldDebts: {
      name: 'Alte Schulden',
      text: 'Zwei Lasten in deinem Deck. Dafür ein seltenes Relikt.',
    },
    fullNets: {
      name: 'Volle Netze',
      text: 'Du beginnst mit 4 zufälligen Karten mehr. Belohnungen zeigen 1 Karte mehr.',
    },
    breedingSeason: {
      name: 'Brutzeit',
      text: 'Ungeheuer haben 20 % mehr Leben, lassen aber zwei Relikte zurück.',
    },
    barrenCoast: {
      name: 'Kahle Küste',
      text: 'Zwei Hiebe und zwei Abwehren fehlen. Kein Händler nimmt Karten entgegen.',
    },
    buildingSeason: {
      name: 'Bauzeit',
      text: 'Du findest doppelt so viel Treibholz, aber 30 % weniger Taler.',
    },
  },
  storms: [
    'Ruhige See',
    'Ungeheuer haben 15 % mehr Leben',
    'Gegner verursachen 8 % mehr Schaden',
    '25 % weniger Taler',
    'Du beginnst mit Heimweh im Deck',
    'Bosse haben 15 % mehr Leben',
    'Zwischen Kapiteln heilst du nur 60 %',
    'Eine Laterne weniger',
    'Alle Gegner: 10 % mehr Leben und Schaden',
  ],
  /* The moves in the order of src/content.ts, first the normal ones, then those of the rage */
  enemies: {
    shoreCrab: { name: 'Strandkrabbe', moves: ['Zwicken', 'Panzern'] },
    lugworm: { name: 'Wattwurm', moves: ['Aufbäumen', 'Schlick spucken'] },
    stormGull: { name: 'Sturmmöwe', moves: ['Sturzflug', 'Kreischen'] },
    lionsManeJelly: { name: 'Feuerqualle', moves: ['Nesseln', 'Pulsieren'] },
    gonger: { name: 'Gonger', moves: ['Kalte Hand', 'Klage', 'Griff'] },
    oldEdibleCrab: {
      name: 'Alter Taschenkrebs',
      moves: ['Festhalten', 'Panzer schließen', 'Scherenschlag'],
    },
    lostWalker: { name: 'Der Verirrte', moves: ['Im Kreis gehen', 'Zerren', 'Hilferuf'] },
    mudPrince: {
      name: 'Der Schlickfürst',
      moves: [
        'Schlickwurf',
        'Anschwellen',
        'Verschlingen',
        'Auseinanderfließen',
        'Mahlstrom',
        'Verschlingen',
        'Erstarren',
      ],
    },
    dykeRat: { name: 'Deichratte', moves: ['Nagen', 'Unterhöhlen', 'Biss'] },
    plunderer: { name: 'Plünderer', moves: ['Säbel', 'Deckung', 'Anfeuern'] },
    saltWitch: { name: 'Salzhexe', moves: ['Verwünschung', 'Salzstachel', 'Heilender Sud'] },
    drownedOx: { name: 'Ertrunkener Ochse', moves: ['Schnauben', 'Hörner', 'Trampeln'] },
    tidewayEel: { name: 'Prielaal', moves: ['Winden', 'Schlag'] },
    riderOnTheWhiteHorse: {
      name: 'Der Schimmelreiter',
      moves: ['Heranreiten', 'Hufe', 'Peitschenhieb'],
    },
    skeletonHorse: {
      name: 'Das Gerippe von Jevershallig',
      moves: ['Aufbäumen', 'Hufe', 'Knochentritt'],
    },
    burrowerKing: { name: 'Wühlerkönig', moves: ['Rudel rufen', 'Zernagen', 'Raserei'] },
    stormMother: {
      name: 'Die Sturmmutter',
      moves: [
        'Böen',
        'Wolken türmen',
        'Blitz',
        'Regenwand',
        'Sturmflut',
        'Hagel',
        'Auge des Sturms',
        'Donnerschlag',
      ],
    },
    drownedSailor: {
      name: 'Ertrunkener Matrose',
      moves: ['Enterbeil', 'Seemannslied', 'Ankerkette'],
    },
    giantClam: { name: 'Riesenmuschel', moves: ['Zuschnappen', 'Schließen', 'Perlenschuss'] },
    stingray: { name: 'Stachelrochen', moves: ['Stachel', 'Eingraben', 'Hervorbrechen'] },
    youngKraken: { name: 'Jungkrake', moves: ['Fangarme', 'Tinte', 'Würgen'] },
    privateerCaptain: { name: 'Kaperkapitän', moves: ['Befehl', 'Pistole', 'Degen'] },
    figurehead: { name: 'Die Galionsfigur', moves: ['Gesang', 'Rammstoß', 'Splitter', 'Hartholz'] },
    diver: { name: 'Der Taucher', moves: ['Atem holen', 'Bleischuh', 'Harpune'] },
    motherOfWrecks: {
      name: 'Die Wrackmutter',
      moves: [
        'Fangarme',
        'Tintenmeer',
        'Zermalmen',
        'Wrackpanzer',
        'Brut',
        'Alle Arme',
        'Strudel',
        'Zermalmen',
      ],
    },
    beachBailiff: {
      name: 'Der Strandvogt',
      moves: ['Strandzoll', 'Pfändung', 'Hakenstange', 'Strand räumen'],
    },
    bogOak: { name: 'Mooreiche', moves: ['Wurzeln', 'Rinde', 'Astschlag'] },
    willOTheWisp: { name: 'Irrwisch', moves: ['Blenden', 'Brennen', 'Locken'] },
    bogBody: { name: 'Moorleiche', moves: ['Schlinge', 'Erinnerung', 'Umarmung'] },
    antlerGhost: { name: 'Geweihgeist', moves: ['Scharren', 'Geweih', 'Anstürmen'] },
    leech: { name: 'Blutegel', moves: ['Saugen', 'Festbeißen'] },
    rootWoman: {
      name: 'Die Wurzelfrau',
      moves: ['Austreiben', 'Dornenhieb', 'Erdrücken', 'Blühen'],
    },
    wolfOfStrand: { name: 'Der Wolf von Strand', moves: ['Heulen', 'Reißen', 'Kehlbiss'] },
    monkInTheMire: {
      name: 'Der Mönch im Moor',
      moves: [
        'Litanei',
        'Geißel',
        'Beichte',
        'Urteil',
        'Schwarze Messe',
        'Bannfluch',
        'Geißel',
        'Höllensturz',
      ],
    },
    drownedGuard: { name: 'Ertrunkener Wächter', moves: ['Hellebarde', 'Schildwall', 'Stoß'] },
    facelessMerchant: {
      name: 'Kaufherr ohne Gesicht',
      moves: ['Schuldschein', 'Goldgier', 'Abrechnung'],
    },
    choirOfTheDrowned: { name: 'Chor der Ertrunkenen', moves: ['Kyrie', 'Crescendo', 'Amen'] },
    towerEel: { name: 'Turmaal', moves: ['Umschlingen', 'Blitzschlag', 'Häuten'] },
    organ: { name: 'Die Orgel', moves: ['Alle Register', 'Tiefer Ton', 'Tutti', 'Präludium'] },
    hangmanOfRungholt: { name: 'Der Henker von Rungholt', moves: ['Schleifen', 'Beil', 'Kette'] },
    blankeHans: {
      name: 'Der Blanke Hans',
      moves: [
        'Brecher',
        'Wellenkamm',
        'Auflaufen',
        'Sog',
        'Mandränke',
        'Brandung',
        'Grundsee',
        'Ebbstrom',
      ],
    },
    dykeLordOfRungholt: {
      name: 'Der Deichherr von Rungholt',
      moves: ['Zehnt', 'Stadtmauer', 'Zepter', 'Wachen!', 'Hochmut', 'Trutz', 'Edikt', 'Zepter'],
    },
    voiceBeneathTheTower: {
      name: 'Die Stimme unter dem Turm',
      moves: [
        'Erster Schlag',
        'Nachklang',
        'Dröhnen',
        'Anschwellen',
        'Mitternacht',
        'Gesprungen',
        'Grabgeläut',
        'Erinnerung',
      ],
    },
    townGuard: { name: 'Stadtwächter', moves: ['Hellebarde', 'Schildwall', 'Stoß'] },
    merchantOfRungholt: { name: 'Kaufherr', moves: ['Schuldschein', 'Goldgier', 'Abrechnung'] },
    cantor: { name: 'Vorsänger', moves: ['Kyrie', 'Crescendo', 'Amen'] },
    reveller: { name: 'Zecher', moves: ['Krug werfen', 'Noch einen', 'Torkeln'] },
    leapingWave: { name: 'Springwelle', moves: ['Überschlagen', 'Nachspülen', 'Auflaufen'] },
    sowInNightcap: {
      name: 'Die Sau mit der Nachthaube',
      moves: ['Wühlen', 'Ins Bett zurück', 'Durchs Zimmer rennen', 'Grunzen'],
    },
    tideGate: {
      name: 'Das Sieltor',
      moves: ['Nachgeben', 'Die See hereinlassen', 'Zuschlagen', 'Knarren'],
    },
    bellFounder: {
      name: 'Der Glockengießer',
      moves: [
        'Feuer schüren',
        'Heißer Guss',
        'Hämmern',
        'Der große Hammer',
        'Sturmläuten',
        'Die Form schließen',
        'Glühende Schlacke',
        'Der letzte Schlag',
      ],
    },
  },
  chapters: ['Das Watt', 'Die Halligen', 'Das Wrackfeld', 'Der versunkene Wald', 'Rungholt'],
  /* The second way through the fourth chapter: Rungholt on the evening before it drowned */
  lastNight: {
    name: 'Die letzte Nacht',
    fork: 'Eine Glocke schlägt dreizehn. Auf dem Weg zum Wald steht ein Tor, das gestern nicht da war. Dahinter riecht es nach Bier und frischem Brot, und jemand lacht. Es ist der 16. Januar 1362.',
    /* After the boss, before the decision at the gate */
    morning:
      'Das Wasser geht über die Stadt, und du mit ihm. Als es dich wieder loslässt, sind sechshundert Jahre vergangen. Vor dir liegen dieselben Giebel, dieselben Gassen, derselbe Turm. Am Stadttor wartet ein Mann in Gold, nass bis auf die Knochen.\n\n„Ich bin der Deichherr“, sagt er. „Hilf mir, die Glocke ein letztes Mal zu schlagen. Dann gehorcht die See für immer.“ Hinter dir, sehr weit weg, beginnt es zu rauschen.',
    water: [
      {
        name: 'Wasserstand: am Deich',
        text: 'Noch hält er. Auf dem Weg durch die Stadt steigt das Wasser.',
      },
      { name: 'Wasserstand: in den Gassen', text: 'Kämpfe beginnen bei Flut.' },
      {
        name: 'Wasserstand: an der Kirchentür',
        text: 'Kämpfe beginnen bei Flut. Sie dauert eine Runde länger, die Ebbe nur eine einzige.',
      },
    ],
    /* On the market in the last chapter, about those who were left behind */
    traces: {
      gesche: 'Ein Stand ist leer. Auf dem Schild steht noch „Thedsen“.',
      jelle: 'Zwischen zwei Steinen steckt eine Flöte aus Ton. Der Wind kennt noch drei Töne.',
    },
  },
  prologue:
    'Im Januar 1362 nahm die große Flut die Stadt Rungholt. Seither, sagen die Leute auf den Halligen, hört man bei stiller See ihre Glocken.\n\nHeute Nacht ist das Meer gegangen. Nicht wie bei jeder Ebbe. Es ist fort bis zum Horizont, und die Glocken läuten lauter als je zuvor. Jeder hier weiß, was das heißt: Was so weit zurückweicht, kommt höher wieder.\n\nDu nimmst drei Laternen und gehst hinaus. Irgendwo dort draußen liegt Rungholt trocken. Und irgendjemand läutet.',
  /* {0} and {1} are the names of the swapped cards */
  events: {
    tideway: {
      title: 'Ein Priel schneidet den Weg ab',
      text: 'Das Wasser ist schmal, aber schnell. Drüben liegt eine aufgebrochene Kiste.',
      choices: [
        {
          label: 'Hindurchwaten',
          hint: 'Verliere 8 Leben, 70 Taler',
          outcomes: ['Der Sog zieht dir einen Stiefel aus. Die Taler sind echt.'],
        },
        {
          label: 'Auf die Ebbe warten',
          hint: 'Heile 10',
          outcomes: ['Du sitzt im Sand und isst Brot. Selten war Warten so vernünftig.'],
        },
      ],
    },
    porridge: {
      title: 'Jemand hat die Grütze gegessen',
      text: 'An deinem Lagerplatz sitzt ein Wesen, kaum kniehoch, mit roter Mütze. „War keine Butter dran“, sagt es vorwurfsvoll.',
      choices: [
        {
          label: 'Butter auftreiben',
          hint: '40 Taler. Nis Puk begleitet dich.',
          outcomes: ['Er zählt die Butterflocken nach. Dann klettert er in deine Kapuze.'],
        },
        {
          label: 'Ihn verscheuchen',
          hint: 'Eine zufällige Karte wird verbessert',
          outcomes: [
            'Er verschwindet beleidigt. Dein Werkzeug ist am Morgen blank geputzt, allerdings mit deinem Hemd.',
          ],
        },
      ],
    },
    footprints: {
      title: 'Spuren im Watt',
      text: 'Eine Frau steht barfuß im Schlick und horcht. „Falsche Richtung“, sagt sie, ohne sich umzudrehen. „Außer du willst sterben, dann stimmt sie.“',
      choices: [
        {
          label: 'Sie um Führung bitten',
          hint: 'Wiebke begleitet dich',
          outcomes: ['„Zehn Schritt hinter mir. Und nicht singen.“'],
        },
        {
          label: 'Nach einer Abkürzung fragen',
          hint: '4 Treibholz, 30 Taler',
          outcomes: [
            'Der Weg führt an einem zerschlagenen Steg vorbei. Du nimmst mit, was du tragen kannst.',
          ],
        },
      ],
    },
    altar: {
      title: 'Altar aus Strandgut',
      text: 'Jemand hat aus Planken, Flaschen und Knochen einen Altar gebaut. Er ist warm.',
      choices: [
        {
          label: 'Eine Karte opfern',
          hint: 'Entferne 1 Karte',
          outcomes: ['Die Flamme nimmt, was du hergibst.'],
        },
        {
          label: 'Blut opfern',
          hint: 'Verliere 12 Leben, erhalte ein Relikt',
          outcomes: [
            'Der Altar trinkt. Zwischen den Knochen liegt auf einmal etwas, das vorher nicht da war.',
          ],
        },
        { label: 'Weitergehen', hint: '', outcomes: ['Hinter dir geht das Feuer aus.'] },
      ],
    },
    sealedChest: {
      title: 'Versiegelte Kiste',
      text: 'Das Siegel zeigt einen Turm. Im Inneren klopft etwas, sehr höflich.',
      choices: [
        {
          label: 'Öffnen',
          hint: 'Ein Relikt. Vielleicht auch eine Last.',
          outcomes: [
            'Ein Schatz und ein Schuldschein. Darunter steht jetzt dein Name.',
            'Nur ein Krebs. Er geht, und der Schatz gehört dir.',
          ],
        },
        {
          label: 'Verkaufen, wie sie ist',
          hint: '60 Taler',
          outcomes: ['Der Käufer stellt keine Fragen. Die Kiste klopft ihm nach.'],
        },
      ],
    },
    freshWater: {
      title: 'Süßwasser',
      text: 'Mitten im Salz ein Brunnen, und das Wasser ist süß. Auf dem Grund glänzen Münzen.',
      choices: [
        {
          label: 'Trinken',
          hint: 'Heile 25 % deines Lebens',
          outcomes: ['Es schmeckt nach Regen und nach Zuhause.'],
        },
        {
          label: 'Die Münzen nehmen',
          hint: '90 Taler, Heimweh kommt in dein Deck',
          outcomes: ['Jede Münze war ein Wunsch. Du hörst sie noch eine Weile.'],
        },
        {
          label: 'Selbst eine Münze werfen',
          hint: '25 Taler für 5 maximales Leben',
          outcomes: ['Du verrätst niemandem, was du dir gewünscht hast.'],
        },
      ],
    },
    forge: {
      title: 'Die Esse im Rumpf',
      text: 'In einem gekenterten Schiff brennt eine Esse. Der Schmied hat keine Augen, aber gute Hände.',
      choices: [
        {
          label: 'Ihm Arbeit geben',
          hint: '50 Taler: verbessere 2 Karten',
          outcomes: ['„Halt still“, sagt er, und meint das Eisen.'],
        },
        {
          label: 'Selbst hämmern',
          hint: 'Verliere 5 Leben, verbessere 1 Karte',
          outcomes: ['Krumm, aber scharf.'],
        },
      ],
    },
    deadGamblers: {
      title: 'Karten mit Toten',
      text: 'Drei Ertrunkene sitzen um ein Fass. Der vierte Platz ist frei. „Einsatz fünfzig“, blubbert der Dicke.',
      choices: [
        {
          label: 'Mitspielen',
          hint: '50 Taler Einsatz, mit Glück 140 zurück',
          outcomes: [
            'Du gewinnst. Sie klatschen, es klingt wie nasse Segel.',
            'Du verlierst. „Morgen wieder“, sagt der Dicke. Er sagt es seit langem.',
          ],
        },
        {
          label: 'Um eine Karte spielen',
          hint: 'Tausche eine zufällige Karte gegen eine seltene',
          outcomes: ['{0} bleibt auf dem Fass. {1} gehört jetzt dir.'],
        },
        { label: 'Dankend ablehnen', hint: '', outcomes: ['Sie mischen weiter.'] },
      ],
    },
    children: {
      title: 'Kinder auf der Sandbank',
      text: 'Zwei Kinder bauen einen Deich aus Sand. Sie sind nass und frieren nicht. „Hält der?“, fragt das kleinere.',
      choices: [
        {
          label: 'Mitbauen',
          hint: 'Küste +1, verliere 1 Treibholz',
          outcomes: [
            'Er hält. Die Kinder laufen lachend über das Watt davon und hinterlassen keine Spuren.',
          ],
        },
        {
          label: '„Die See kommt trotzdem.“',
          hint: 'See +1',
          outcomes: ['Das kleinere nickt ernst. „Dann bauen wir ihr eine Tür.“'],
        },
        {
          label: 'Ihnen Brot geben',
          hint: 'Verliere 20 Taler, heile 15',
          outcomes: ['Sie teilen es in drei Teile. Das größte ist für dich.'],
        },
      ],
    },
    pilot: {
      title: 'Der Lotse ohne Schiff',
      text: '„Ich kenne jeden Weg“, sagt der Lotse. „Für ein wenig Holz zeige ich dir einen, den du dir merken solltest.“',
      choices: [
        {
          label: 'Holz geben',
          hint: '4 Treibholz: wähle 1 von 3 ungewöhnlichen Karten',
          outcomes: ['Er zeichnet mit dem Finger in den Sand. Du vergisst es nie wieder.'],
        },
        {
          label: 'Ihm zuhören',
          hint: 'Erhalte einen Trank',
          outcomes: ['Die Geschichte ist lang, aber er schenkt nach.'],
        },
      ],
    },
    stillPool: {
      title: 'Das stille Becken',
      text: 'Ein Becken, so glatt wie Glas. Dein Spiegelbild hebt die Hand einen Moment zu früh.',
      choices: [
        {
          label: 'Hineingreifen',
          hint: 'Verdopple eine Karte',
          outcomes: ['Das Spiegelbild reicht dir etwas herauf.'],
        },
        {
          label: 'Das Bild zerschlagen',
          hint: 'Entferne 1 Karte, verliere 6 Leben',
          outcomes: ['Scherben aus Wasser schneiden auch.'],
        },
      ],
    },
    peddler: {
      title: 'Die Frau mit dem Bauchladen',
      text: '„Schnaps, Schnur, Schicksal“, ruft sie ins leere Watt. Sie wirkt überrascht, dass jemand antwortet.',
      choices: [
        {
          label: 'Schnaps',
          hint: '30 Taler für 2 Tränke',
          outcomes: ['Selbst gebrannt. Man sieht es den Flaschen an.'],
        },
        {
          label: 'Schicksal',
          hint: '110 Taler für ein Relikt',
          outcomes: ['„Umtausch ausgeschlossen“, sagt sie.'],
        },
        { label: 'Nichts', hint: '', outcomes: ['„Das haben alle am liebsten“, seufzt sie.'] },
      ],
    },
    siren: {
      title: 'Gesang hinter der Düne',
      text: 'Jemand singt deinen Namen. Sehr schön. Ein wenig zu oft.',
      choices: [
        {
          label: 'Dem Gesang folgen',
          hint: 'Verliere 15 Leben, wähle eine seltene Karte',
          outcomes: ['Du wachst mit dem Gesicht im Wasser auf. Das Lied kannst du jetzt.'],
        },
        {
          label: 'Mitsingen',
          hint: 'See +1, heile 12',
          outcomes: ['Zweistimmig klingt es weniger gefährlich.'],
        },
        {
          label: 'Ohren zuhalten',
          hint: '',
          outcomes: ['Du summst etwas Falsches und gehst schneller.'],
        },
      ],
    },
    refugees: {
      title: 'Fliehende Familie',
      text: 'Ein Karren steckt im Schlick. Darauf ein Schrank, eine Ziege und vier Menschen, die nicht mehr können.',
      choices: [
        {
          label: 'Den Karren herausziehen',
          hint: 'Küste +1, verliere 6 Leben, heimliches Geschenk',
          outcomes: ['Die Großmutter steckt dir eine Flasche zu. „Nicht vor dem Essen“, sagt sie.'],
        },
        {
          label: 'Den Schrank eintauschen',
          hint: '5 Treibholz für 30 Taler',
          outcomes: [
            'Ohne den Schrank rollt der Karren. Die Ziege sieht dich an, als wüsste sie etwas.',
          ],
        },
      ],
    },
    register: {
      title: 'Das Verzeichnis',
      text: 'Ein Kirchenbuch, aufgeschlagen auf einem Stein. Die Seite von heute ist noch leer. Eine Feder liegt bereit.',
      choices: [
        {
          label: 'Deinen Namen eintragen',
          hint: 'Verliere 10 maximales Leben, seltenes Relikt',
          outcomes: ['Die Tinte ist warm. Du stehst jetzt in guter Gesellschaft.'],
        },
        {
          label: 'Einen Namen streichen',
          hint: 'Entferne 2 Karten',
          outcomes: ['Irgendwo atmet jemand auf. Du fühlst dich leichter.'],
        },
      ],
    },
    twelveStrokes: {
      title: 'Zwölf Schläge',
      text: 'Die Glocke schlägt zwölf, dabei ist es nicht einmal Abend. Beim dreizehnten Schlag steht die Zeit.',
      choices: [
        {
          label: 'Die Zeit nutzen',
          hint: 'Verbessere 2 Karten',
          outcomes: [
            'Du schleifst, flickst und übst. Dann fällt der Tropfen zu Ende, der in der Luft hing.',
          ],
        },
        {
          label: 'In der Stille schlafen',
          hint: 'Heile vollständig, Heimweh kommt in dein Deck',
          outcomes: ['Du träumst von einer Küche mit Licht. Das Aufwachen tut weh.'],
        },
      ],
    },
    twoLights: {
      title: 'Zwei Lichter',
      text: 'Links ein warmes Licht, rechts ein kaltes. Beide winken.',
      choices: [
        {
          label: 'Dem warmen folgen',
          hint: 'Sicher oder teuer',
          outcomes: [
            'Eine Köhlerhütte, und die Suppe ist echt.',
            'Ein Irrwisch. Natürlich ein Irrwisch.',
          ],
        },
        {
          label: 'Dem kalten folgen',
          hint: 'Gefährlich, aber lohnend',
          outcomes: ['Ein Grab mit brennender Kerze. Der Tote hat etwas für dich aufgehoben.'],
        },
        {
          label: 'Im Dunkeln bleiben',
          hint: '4 Treibholz',
          outcomes: ['Du stolperst über einen ganzen Stapel Bohlen. Auch eine Art Glück.'],
        },
      ],
    },
    market: {
      title: 'Der Markt von Rungholt',
      text: 'Die Stände sind gedeckt, die Händler lächeln, und niemand atmet. Alles kostet dasselbe: etwas von dir.',
      choices: [
        {
          label: 'Mit Kraft bezahlen',
          hint: '12 maximales Leben für 2 Relikte',
          outcomes: ['Sie wickeln alles in Seetang ein.'],
        },
        {
          label: 'Mit Gold bezahlen',
          hint: 'Alle Taler: heile vollständig, verbessere 3 Karten',
          outcomes: ['Zum ersten Mal seit Jahrhunderten klingelt die Kasse.'],
        },
        {
          label: 'Alles umwerfen',
          hint: 'Küste +1 oder See +1, was bei dir schwerer wiegt',
          outcomes: ['Die Händler sehen dir nach. Einer applaudiert.'],
        },
      ],
    },
    lookout: {
      title: 'Der alte Ausguck',
      text: 'Eine Leiter aus Walknochen führt auf ein Gerüst. Von oben müsste man weit sehen können.',
      choices: [
        {
          label: 'Hinaufklettern',
          hint: 'Kann klappen: 2 Relikte zur Wahl. Kann schiefgehen.',
          outcomes: [
            'Du siehst Rungholt. Und zwei Dinge, die dort oben jemand vergessen hat.',
            'Die siebte Sprosse war keine.',
          ],
        },
        {
          label: 'Das Gerüst abbauen',
          hint: '5 Treibholz',
          outcomes: ['Gutes Holz. Die Aussicht hätte nur Angst gemacht.'],
        },
      ],
    },
    ownGrave: {
      title: 'Ein Grab mit deinem Namen',
      text: 'Der Stein ist alt, der Name ist deiner. Das Datum ist verwittert, aber die Blumen sind frisch.',
      choices: [
        {
          label: 'Graben',
          hint: 'Erhalte Reue und 15 maximales Leben',
          outcomes: ['Der Sarg ist leer, bis auf deine Stiefel. Sie passen.'],
        },
        { label: 'Die Blumen gießen', hint: 'Heile 20', outcomes: ['Es gehört sich so.'] },
      ],
    },
    sickbed: {
      title: 'Ein Kranker im Bett',
      text: 'Die Bauern haben dich eilig hereingewinkt: Hier liege einer im Sterben und brauche die letzte Ölung. Unter der Decke grunzt es. Die Sau trägt eine Nachthaube und riecht nach Bier. Niemand lacht, alle warten.',
      choices: [
        {
          label: 'Die Ölung geben',
          hint: '120 Taler, Reue kommt in dein Deck',
          outcomes: ['Jetzt lachen sie. Sie zahlen gut. Draußen ist es auf einmal sehr still.'],
        },
        {
          label: 'Dich weigern',
          hint: 'Küste +1, verliere 8 Leben, entferne 1 Karte',
          outcomes: [
            'Sie werfen dich die Treppe hinunter. Unten stehst du auf und bist leichter als zuvor.',
          ],
        },
        {
          label: 'Die Sau freilassen',
          hint: 'See +1, verliere 14 Leben, erhalte ein Relikt',
          outcomes: [
            'Sie rennt durch die Bauern, durch die Tür und dir über den Fuß. Im Bett liegt noch, worauf sie geschlafen hat.',
          ],
        },
        {
          label: 'Pastor Hark vorlassen',
          hint: 'Nur mit Pastor Hark: heile 30',
          outcomes: [
            '„Die Sau ist gesund“, sagt er. „Um euch steht es schlecht.“ Dann zieht er dich hinaus. Auf diesen Rat hat schon einmal einer gehört und überlebt.',
          ],
        },
      ],
    },
    sunkenTowers: {
      title: 'Goldene Hähne in der Tiefe',
      text: 'Ein Schiffer nimmt dich über das tiefe Wasser mit. Unter dem Boot steigen Türme aus der grünen Dämmerung, mit goldenen Hähnen auf den Spitzen. Dann läutet es. „Ich hab mein Lebtag nichts gehört“, sagt der Schiffer.',
      choices: [
        {
          label: 'Lauschen',
          hint: 'See +1, verbessere 1 Karte',
          outcomes: ['Die Glocken läuten für niemanden. Du hörst trotzdem zu, und sie merken es.'],
        },
        {
          label: 'Hinabtauchen',
          hint: 'Verliere 12 Leben, erhalte ein Relikt',
          outcomes: [
            'Der Hahn dreht sich nach dir um. Du greifst, was darunter liegt, und schwimmst schneller hinauf als hinab.',
          ],
        },
        {
          label: 'Dem Schiffer glauben',
          hint: 'Heile 15',
          outcomes: ['Er teilt sein Brot mit dir. Er kaut sehr laut, solange es läutet.'],
        },
      ],
    },
    lastShip: {
      title: 'Das letzte Schiff',
      text: 'Im Hafen liegt eine Kogge, halb beladen. Ein Kaufmann aus Hamburg wedelt mit einem Vertrag vom Mai. „Heute Nacht, und keinen Tag später!“ An der Reling steht die Lotsin und sieht nicht ihn an, sondern das Wasser. „Es läuft seit Mittag auf“, sagt sie. „Es hätte längst kippen müssen.“',
      choices: [
        {
          label: 'Die Waren verladen',
          hint: '150 Taler, Alte Schulden kommen in dein Deck',
          outcomes: [
            'Salz, Wolle, Fässer. Der Hamburger zahlt sofort und lässt dich etwas unterschreiben. Das Kleingedruckte ist sehr klein.',
          ],
        },
        {
          label: 'Menschen an Bord bringen',
          hint: 'See +1, verliere 10 Leben, entferne 1 Karte',
          outcomes: [
            'Der Hamburger schreit, bis das erste Fass ins Wasser fällt. Dann rückt er zusammen. Du wirfst auch etwas über Bord.',
          ],
        },
        {
          label: 'Die Lotsin nach dem Wasser fragen',
          hint: 'Verbessere 2 Karten',
          outcomes: [
            '„Man muss nicht stärker sein als die See“, sagt sie. „Nur pünktlicher.“ Sie zeigt dir, worauf sie achtet.',
          ],
        },
      ],
    },
    sluiceGate: {
      title: 'Das Siel',
      text: 'Zwei Torflügel aus Eiche, dahinter der ganze Druck der Nordsee. Der Sielwärter hat sich die Ohren mit Wachs verstopft. „Sie klopft“, sagt er viel zu laut. „Seit Stunden. Sehr höflich.“',
      choices: [
        {
          label: 'Das Tor verkeilen',
          hint: 'Küste +1, verliere 4 Treibholz, das Wasser sinkt um eine Stufe',
          outcomes: ['Die Balken ächzen, aber sie halten. Draußen klopft es weiter, nur leiser.'],
        },
        {
          label: 'Das Tor öffnen',
          hint: 'See +1, wähle eine seltene Karte, das Wasser steigt um eine Stufe',
          outcomes: [
            'Die See kommt herein wie ein Gast, der lange gewartet hat. Sie hat etwas mitgebracht.',
          ],
        },
        {
          label: 'Lose Balken mitnehmen',
          hint: '3 Treibholz',
          outcomes: ['„Die brauchen wir noch!“, ruft der Sielwärter. Er hat recht.'],
        },
      ],
    },
    lastMass: {
      title: 'Die letzte Messe',
      text: 'Die große Kirche ist voll wie nie. Kerzen, Weihrauch, nasse Mäntel. Alle singen ein wenig zu laut, um das andere Geräusch nicht zu hören. Auf dem Altar steht das Silber, und niemand passt darauf auf.',
      choices: [
        {
          label: 'Das Silber einstecken',
          hint: 'Erhalte ein Relikt, Reue kommt in dein Deck',
          outcomes: ['In ein paar Stunden gehört es sowieso der See. Das sagst du dir jedenfalls.'],
        },
        {
          label: 'Mitbeten',
          hint: 'Entferne 2 Karten',
          outcomes: ['Du kniest zwischen Fremden. Als du aufstehst, hast du etwas dagelassen.'],
        },
        {
          label: 'Die Leute auf die Warften schicken',
          hint: '12 maximales Leben',
          outcomes: [
            'Die meisten bleiben sitzen. Eine Bank steht auf, dann noch eine. Ein Kind drückt dir im Vorbeigehen die Hand.',
          ],
        },
      ],
    },
    dreamer: {
      title: 'Der Priester, der geträumt hat',
      text: 'Ein Priester läuft barfuß durch die Gasse, den Mantel verkehrt herum. „Sie haben mich zu einer Sau gerufen“, sagt er. „Zu einer Sau! Ich habe gebetet, und dann habe ich geträumt. Es war sehr nass.“ Hinter den Fenstern lacht jemand.',
      choices: [
        {
          label: 'Mit ihm die Stadt warnen',
          hint: 'Küste +1, verliere 8 Leben, erhalte ein Relikt',
          outcomes: [
            'Ihr klopft an jede Tür. Aus manchen fliegt ein Krug, aus einer etwas Nützliches.',
          ],
        },
        {
          label: 'Mit ihm auf die hohe Warft gehen',
          hint: 'Heile 30, Heimweh kommt in dein Deck',
          outcomes: [
            'Oben ist es trocken, und er teilt sein Brot. Er sieht sich nicht um. Du schon.',
          ],
        },
      ],
    },
    heiress: {
      title: 'Thedos Erbin',
      text: 'Ein Kontor voller Kisten. Dazwischen eine Frau, die schneller rechnet, als sie spricht. „Gesche Thedsen. Mein Vater steht in einem Hamburger Testament, ich stehe im Wasser.“ Sie klappt das Buch zu. „Ich handle mit allem. Heute mit Plätzen im Boot. Mir fehlt nur noch das Boot.“',
      choices: [
        {
          label: 'Ihr einen Platz an deiner Seite geben',
          hint: 'Gesche begleitet dich',
          outcomes: [
            '„Abgemacht.“ Sie spuckt in die Hand und schlägt ein. Das Kontor sieht sie nicht noch einmal an.',
          ],
        },
        {
          label: 'Ihr etwas abkaufen',
          hint: 'Verliere 80 Taler, erhalte ein Relikt',
          outcomes: ['Sie beißt in jeden Taler. „Ein guter Abschluss“, sagt sie. „Der letzte.“'],
        },
      ],
    },
    flute: {
      title: 'Eine Flöte im Wind',
      text: 'Auf der höchsten Warft sitzt ein Junge und spielt auf einer Flöte aus Ton, gegen den Sturm. Immer wenn er spielt, steht das Wasser still. Immer wenn er Luft holt, kommt es ein Stück näher.',
      choices: [
        {
          label: 'Ihn mitnehmen',
          hint: 'Jelle begleitet dich',
          outcomes: ['„Kann ich unterwegs weiterspielen?“ Du bittest ihn darum.'],
        },
        {
          label: 'Zuhören',
          hint: 'Heile 20',
          outcomes: ['Es ist ein Lied ohne Ende. Du gehst, bevor er müde wird.'],
        },
      ],
    },
  },
  /* Hidden halligen. lore is true and appears in the chronicle. */
  isles: {
    birds: {
      title: 'Die Vogelhallig',
      text: 'Der Himmel ist weiß vor Vögeln, und alle schimpfen mit dir. Nur einer steht still im Gras, schwarz und weiß, mit rotem Schnabel. Er mustert deine Kapuze, als wollte er einziehen.',
      lore: 'Auf den Halligen Hooge, Langeneß und Oland brüten jedes Jahr rund 14.000 Paare Küstenvögel. Den Austernfischer nennt man dort im Scherz Halligstorch.',
      choices: [
        {
          label: 'Ihm die Schulter anbieten',
          hint: 'Verliere 6 maximales Leben. Piet begleitet dich.',
          outcomes: [
            'Er prüft dich erst einmal mit dem Schnabel, gründlich. Dann sitzt er, und du hast einen Halligstorch.',
          ],
        },
        {
          label: 'Eier sammeln',
          hint: 'Heile 25, Reue kommt in dein Deck',
          outcomes: [
            'Du isst dich zum ersten Mal seit Tagen satt. Hinter dir wird es leiser. Das ist schlimmer als das Schimpfen.',
          ],
        },
        {
          label: 'Leise wieder gehen',
          hint: '',
          outcomes: ['Du setzt jeden Fuß mit Bedacht. Ein Ei, auf das du beinahe trittst, piept.'],
        },
      ],
    },
    biike: {
      title: 'Die Biikehallig',
      text: 'Auf der Hallig brennt ein Feuer, hoch wie ein Haus. Die Leute tanzen darum und winken Schiffen nach, die längst nicht mehr fahren. „Wirf hinein, was dich beschwert“, ruft jemand. „Oder nimm dir, was du brauchst.“',
      lore: 'Am 21. Februar brennen in Nordfriesland bis heute die Biikefeuer. Im 17. und 18. Jahrhundert gehörte das Fest vor allem den Seeleuten, die auf Walfang gingen.',
      choices: [
        {
          label: 'In die Glut greifen',
          hint: 'Verliere 14 Leben, erhalte die Biikeglut',
          outcomes: [
            'Es tut genauso weh, wie man denkt. Das Stück Glut in deiner Tasche wird nicht kälter.',
          ],
        },
        {
          label: 'Holz nachlegen',
          hint: '4 Treibholz: entferne 2 Karten',
          outcomes: [
            'Die Flammen nehmen das Holz und dann das, was du hinterherwirfst. Keiner fragt, was es war.',
          ],
        },
        {
          label: 'Weitergehen',
          hint: '',
          outcomes: ['Vom Wattrand siehst du noch einmal zurück. Kein Feuer. Nur Wasser.'],
        },
      ],
    },
    bailiff: {
      title: 'Die Hallig des Strandvogts',
      text: 'Kisten, Fässer, Masten, alles säuberlich gestapelt und beschriftet. Davor ein Mann mit Hakenstange, aus dessen Stiefeln Wasser läuft. „Was angespült wird, gehört dem Landesherrn“, sagt er und sieht dich an. „Du wurdest angespült.“',
      lore: 'Ein Strandvogt leitete die Bergung gestrandeter Schiffe und erledigte den Papierkram. Für einen einzigen Fall kamen manchmal Hunderte Seiten zusammen.',
      choices: [
        {
          label: 'Widersprechen',
          hint: 'Schwerer Kampf. Der Strandvogt hinterlässt seinen Stab.',
          outcomes: ['Er schlägt sein Buch zu und legt es ins Trockene. Dann hebt er die Stange.'],
        },
        {
          label: 'Strandzoll zahlen',
          hint: '90 Taler: wähle eine seltene Karte',
          outcomes: [
            'Er zählt zweimal nach und stellt dir eine Quittung aus. Dafür darfst du dir etwas aus dem Schuppen nehmen.',
          ],
        },
        {
          label: 'Dich zurückziehen',
          hint: '',
          outcomes: ['Du gehst rückwärts ins Watt. Er streicht dich aus der Liste.'],
        },
      ],
    },
    nameless: {
      title: 'Die Hallig der Namenlosen',
      text: 'Reihe um Reihe schiefer Holzkreuze, keines mit Namen. Zwischen ihnen brennt eine Laterne, die jemand frisch gefüllt hat. An einem Kreuz hängt ein Ring.',
      lore: '1854 legte Wulf Hansen Decker auf Sylt den Friedhof der Heimatlosen an, für Seeleute, die tot an den Strand trieben und die niemand kannte.',
      choices: [
        {
          label: 'Den Ring nehmen',
          hint: 'Erhalte den Ring der Namenlosen. Reue kommt in dein Deck.',
          outcomes: [
            'Er passt sofort. Auf der Innenseite steht ein Name, aber immer wenn du ihn lesen willst, ist es ein anderer.',
          ],
        },
        {
          label: 'Die Kreuze aufrichten',
          hint: '5 Treibholz: 12 maximales Leben',
          outcomes: [
            'Du stützt eines nach dem anderen und gibst jedem einen Namen, der dir einfällt. Beim Gehen hast du Rückenwind, aus jeder Richtung.',
          ],
        },
        {
          label: 'Den Kopf neigen und gehen',
          hint: '',
          outcomes: ['Hinter dir flackert die Laterne einmal. Es könnte ein Gruß sein.'],
        },
      ],
    },
  },
  /* True, checked against the sources in planning/phase-004-grain-of-truth.md */
  truths: {
    flood1362: {
      name: 'Die Flut von 1362',
      text: 'Die Grote Mandränke, das große Ertrinken, traf die Nordseeküste der Überlieferung nach um den 16. Januar 1362. Weite Teile Nordfrieslands gingen unter, auch Rungholt. Wie viele Menschen starben, weiß niemand: Die hohen Zahlen stammen aus viel späteren Chroniken.',
      more: 'Selbst das Jahr ist umstritten. Zeitgenössische Berichte aus Nordfriesland fehlen, und spätere Chronisten nannten auch 1300, 1338 oder 1354. Nur der Tag blieb meist gleich: der des heiligen Marcellus. Darum heißt sie auch Marcellusflut.\nDas Land war schon vorher geschwächt. Entwässerung und Torfabbau hatten es absinken lassen, ältere Fluten hatten die Priele vertieft, und nach der Pest von 1350 fehlten Menschen für die Deiche. Aus den Resten des Landes entstanden die ersten Halligen.',
    },
    rungholt: {
      name: 'Rungholt',
      text: 'Rungholt gab es wirklich. Im Watt bei der Hallig Südfall fanden Forscher Warften, einen Deich mit Hafen und Waren von weit her, sogar Keramik aus Spanien. 2023 entdeckten sie dort die Fundamente einer großen Kirche, etwa 40 mal 15 Meter.',
      more: 'Zwei Urkunden in Hamburg belegen den Namen: ein Testament von 1345 und eine Vereinbarung mit Hamburger Kaufleuten vom 1. Mai 1361, nur Monate vor der Flut. Eine goldene Stadt war Rungholt nicht. Es lebte von Vieh, Ackerbau, Salz und Handel, und Forscher schätzen heute 1.000 bis 1.300 Menschen.\nSie suchen bei Ebbe, mit Messgeräten, die den Boden durchleuchten, und mit Bohrkernen. Bis 2024 zählten sie 64 Warften. Die Zeit drängt, denn die Strömung trägt die Spuren ab.',
    },
    terps: {
      name: 'Warften',
      text: 'Warften sind Hügel, die Menschen aufgeschüttet haben. Auf den Halligen stehen die Häuser bis heute darauf. Bei Landunter ragen nur sie aus dem Wasser, und das geschieht jedes Jahr viele Male.',
      more: 'Zehn Halligen gibt es in Deutschland noch, und nur rund 230 Menschen leben dort. Hooge hat zehn Warften, auf Oland stehen alle Häuser auf einer einzigen.\nDie Sturmflut von 1962 änderte das Leben auf ihnen. Danach wurden die Warften verstärkt, und neue Häuser bekamen einen Schutzraum, der stehen bleiben soll, auch wenn die Wellen die Mauern eindrücken. Mit dem Meer steigen heute auch die Warften: Auf Hooge wird eine nach der anderen erhöht.',
    },
    freshWater: {
      name: 'Süßwasser auf der Hallig',
      text: 'Süßwasser war auf den Halligen kostbar. Man sammelte Regen: für das Vieh in einem Teich auf der Warft, dem Fething, und in einer Zisterne, dem Sod. Hallig Hooge bekommt erst seit 1968 Trinkwasser vom Festland.',
      more: 'Der Fething war drei bis vier Meter tief und sammelte, was vom Himmel und von den Dächern kam. Der Sod war eine flaschenförmige Grube, mit Grassoden oder Ziegeln verkleidet. Ein Holzdeckel hielt das Salzwasser draußen.\nGegen eine schwere Flut half der Deckel nicht. 1825 lief das Meer auf Hooge in Fethinge und Brunnen, und viele Tiere, die die Flut überlebt hatten, starben danach, weil Süßwasser fehlte.',
    },
    spadeLaw: {
      name: 'Das Spatenrecht',
      text: '„Wer nicht will deichen, der muss weichen“ war lange geltendes Recht. Wer sein Stück Deich nicht mehr unterhalten konnte, steckte einen Spaten hinein. Wer ihn herauszog, bekam das Land und mit ihm die Pflicht, den Deich zu erhalten.',
      more: 'Aufgeben konnte man nicht von heute auf morgen. In der Gegend von Bremen lud das Gericht den Säumigen neunmal, bevor der Spaten im Deich stand. Noch 1754 gab es dort ein großes Spatengericht. Erst im 19. Jahrhundert zahlten alle gemeinsam in eine Kasse, statt dass jeder sein eigenes Stück flickte.\nGeblieben ist die Deichschau: Jeden Herbst wird der Deich abgegangen, und alle Mängel müssen vor den Winterstürmen behoben sein.',
    },
    saltPeat: {
      name: 'Salz aus Torf',
      text: 'Die Hexe ist erfunden, das Salz nicht: Im Mittelalter gewann man es in Nordfriesland aus Torf. Dafür grub man das Land ab, und es lag immer tiefer. Forscher sehen darin einen Grund, warum die Flut von 1362 so viel davon nahm.',
      more: 'Das Meer hatte alte Moore überflutet, und der Torf sog sich mit Salz voll. Man grub ihn aus und verbrannte ihn. In der Asche blieb das Salz zurück.\nForscher fanden die Spuren davon vor allem bei den nördlichen Halligen. Bei Rungholt grub man den Torf eher ab, um an den fruchtbaren Boden darunter zu kommen. Die Folge war dieselbe: Das Land lag schließlich kaum höher als das Hochwasser und war auf seine Deiche angewiesen.',
    },
    bogBodies: {
      name: 'Moorleichen',
      text: 'Im Moor fehlt der Sauerstoff, und seine Säuren gerben die Haut. Darum bleiben Tote dort manchmal über zweitausend Jahre erhalten. Das „Mädchen von Windeby“ aus Schleswig-Holstein lebte vor rund 1900 Jahren und war, wie sich später zeigte, männlich.',
      more: 'Über 700 Moorleichen kennt man aus Europa, die meisten aus den Niederlanden, Norddeutschland und Dänemark. Manche wurden erdrosselt oder erstochen, als Strafe, als Opfer oder bei einem Mord. Andere hat man wohl einfach dort begraben.\nTorfstecher fanden den Toten von Windeby 1952. Lange hielt man ihn für eine hingerichtete Ehebrecherin. Heute weiß man: Es war ein Junge von etwa 14 Jahren, der oft gehungert hatte. Wahrscheinlich starb er an einer schweren Entzündung im Kiefer.',
    },
    strand: {
      name: 'Die Insel Strand',
      text: 'Der Wolf ist erfunden, die Insel Strand gab es wirklich. In der Nacht auf den 12. Oktober 1634 zerriss die Burchardiflut sie, und über 6.000 Menschen ertranken allein dort. Nordstrand und Pellworm sind Reste von ihr.',
      more: 'Der Baumeister Jan Leeghwater erlebte die Nacht mit und schrieb sie auf. Er floh mit seinem Sohn über den Deich in ein höher gelegenes Gutshaus, in dem 38 Menschen Schutz suchten. Am Morgen waren die Hütten ringsum verschwunden, mit allen, die darin gewesen waren.\nAuf Strand brachen die Deiche an 44 Stellen. Das Land lag so tief, dass das Wasser nicht mehr ablief. Wer seinen Deich nicht wieder aufbauen konnte, verlor den Boden, und der Herzog gab ihn an Geldgeber aus den Niederlanden. 1654 entstand der erste neue Koog.',
    },
    whaling: {
      name: 'Walfang',
      text: 'Viele Männer von den nordfriesischen Inseln fuhren früher auf Walfang. Matthias Petersen aus Föhr soll im 17. Jahrhundert 373 Wale gefangen haben. Mit den Knochen, die die Schiffe mitbrachten, baute man auf den Inseln Zäune und Torbögen.',
      more: 'Matthias Petersen ging mit etwa zwölf Jahren zur See, mit etwa zwanzig führte er ein eigenes Schiff. Auf seiner letzten Fahrt 1702 brachten französische Kaperfahrer es auf. 8.000 Reichstaler kostete die Freiheit. Im selben Jahr starben zwei seiner Söhne im Kampf mit einem französischen Kaperschiff.\nSein Grabstein steht in Süderende auf Föhr. Er erzählt sein Leben auf Latein, und über dem Wappen sieht man das Glück und einen Wal. In der Kirche hängen zwei Leuchter, die er mit seinem Bruder stiftete.',
    },
    bells: {
      name: 'Die Glocken unter dem Meer',
      text: 'Bei ruhiger See, so heißt es, hört man die Glocken von Rungholt. Alle sieben Jahre soll die Stadt in der Johannisnacht sogar unversehrt auftauchen. Die Türme mit den goldenen Hähnen stammen aus Theodor Storms „Eine Halligfahrt“, und auch dort hat der Schiffer die Glocken nie gehört.',
      more: 'Versunkene Orte, deren Glocken noch läuten, gibt es auch anderswo in den Sagen, zum Beispiel Vineta in der Ostsee.\nFür Rungholt ist immerhin sicher, dass dort Kirchen standen. Die größte lag auf einer Warft in der Mitte, war etwa so lang wie die Kirche von Breklum auf dem Festland und hatte wohl einen Turm. Gefunden haben sie Messgeräte, keine Ohren: Zu sehen sind nur noch Spuren im Boden.',
    },
    sow: {
      name: 'Die Sau im Krankenbett',
      text: 'Betrunkene Bauern, so erzählt die Sage, legten in Rungholt eine Sau ins Bett und wollten einen Priester zwingen, ihr die Sterbesakramente zu geben. Zur Strafe verschlang das Meer die Stadt. Aufgeschrieben wurde das erst rund dreihundert Jahre nach der Flut.',
      more: 'Der Priester, so geht es weiter, floh in die Kirche und betete. In der Nacht warnte ihn ein Traum, und er verließ die Insel gerade noch rechtzeitig.\nAnton Heimreich schrieb die Geschichte im 17. Jahrhundert auf, als die Flut von 1634 noch allen in den Knochen saß. Neu war sie wohl nicht: Schon der Mönch Caesarius von Heisterbach erzählte im Mittelalter fast dasselbe, aber über eine viel ältere Flut.',
    },
    blankeHans: {
      name: 'Der Blanke Hans',
      text: 'So nennt man an der Küste die stürmische Nordsee. „Trotz nun, blanke Hans“ soll ihr ein Deichgraf zugerufen haben, als sein neuer Deich fertig war. Kurz darauf brach der Deich in der Flut von 1634. Bekannt wurde der Name durch Liliencrons Ballade über Rungholt.',
      more: 'Woher der Name kommt, weiß niemand genau. „Blank“ könnte das Weiß der Gischt meinen oder auch „nackt“, und Hans hieß früher fast jeder.\nDer prahlende Deichgraf soll aus Risum gekommen sein. Aufgeschrieben hat die Geschichte Anton Heimreich in seiner „Nordfriesischen Chronik“ von 1666, mehr als dreißig Jahre nach der Flut. Ob der Satz je gefallen ist, lässt sich nicht mehr prüfen.',
    },
    whiteHorse: {
      name: 'Der Schimmelreiter',
      text: 'So heißt eine Novelle von Theodor Storm aus dem Jahr 1888. Der Deichgraf Hauke Haien reitet darin nach einem Deichbruch in die Flut und spukt seither auf dem Deich. Storm griff dafür eine Sage auf, die er in seiner Jugend gelesen hatte.',
      more: 'Es war Storms letzte Novelle. Hauke Haien, der Sohn eines Kleinbauern, rechnet lieber, als zu reden, und baut einen neuen Deich nach eigenen Plänen. Im Dorf hält man ihn für einen, der mit dem Teufel im Bund steht, und seinen Schimmel für ein wiederbelebtes Gerippe.\nEin Vorbild gab es auch: Hans Momsen, der sich Mathematik selbst beibrachte und Landmesser und Deichvogt wurde. Die Sage, die Storm als Junge gelesen hatte, fand er übrigens nie wieder.',
    },
    gonger: {
      name: 'Der Gonger',
      text: 'Auf Sylt und Amrum erzählte man: Wer auf See stirbt, kommt nachts nach Hause, in den Kleidern, in denen er starb. Er löscht das Licht und hinterlässt eine Spur aus Salzwasser, bis die Familie an ihn denkt. Karl Müllenhoff nahm den Gonger 1845 in seine Sammlung von Sagen auf.',
      more: 'Nicht nur Ertrunkene finden keine Ruhe. Zum Gonger wurde auch, wer unschuldig ermordet worden war, wer Gott gelästert oder sich selbst verflucht hatte, und wer heimlich Grenzsteine versetzte.\nDer Ertrunkene aber will niemandem schaden. Er kommt, um seinen Tod zu melden, und legt sich nachts auf die Decke eines Schlafenden. Der Name ist mit dem Wort „Wiedergänger“ verwandt.',
    },
    nisPuk: {
      name: 'Nis Puk',
      text: 'Von dem Hauskobold mit der roten Mütze erzählt man in Nordfriesland und Süddänemark. Er wohnt in Haus oder Stall und erwartet Grütze mit Butter. In einer Sage glaubt er, die Butter fehle, und erschlägt vor Wut die Kuh.',
      more: 'Die Butter lag nur ganz unten in der Schüssel. Als Nis Puk sie findet, tut es ihm leid. Er lädt sich die tote Kuh auf den Rücken, trägt sie zu einem anderen Hof, auf dem eine gleiche steht, und tauscht die beiden aus.\nEr fegt, drischt und füttert das Vieh, und das Heu dafür stiehlt er gern beim Nachbarn. Loswerden kann man ihn kaum: Zieht die Familie um, sitzt er schon im Besen auf dem letzten Wagen.',
    },
    ekke: {
      name: 'Ekke Nekkepenn',
      text: 'Ekke Nekkepenn ist ein Meermann aus Sylter Sagen. Er will Inge aus Rantum heiraten, und frei kommt sie nur, wenn sie seinen Namen herausfindet. Christian Peter Hansen machte ihn 1858 bekannt und hat ihn dabei wohl zum Teil selbst erfunden.',
      more: 'Inge hört den Namen, weil Ekke Nekkepenn ihn vor Freude selbst singt, in einem Berg bei Hörnum. Das erinnert nicht zufällig an Rumpelstilzchen: Hansen verband dieses Märchen mit einer Sage vom Wassermann.\nSeine Frau Rahn lässt Ekke auf dem Meeresgrund Salz mahlen. Dabei entsteht ein Strudel, der Schiffe in die Tiefe zieht. Auch Theodor Storm kannte den Namen und gab ihn in der „Regentrude“ einem Feuermann.',
    },
    klabautermann: {
      name: 'Der Klabautermann',
      text: 'Seeleute erzählten von einem kleinen Schiffsgeist, der Lecks abdichtet und Wasser aus dem Rumpf pumpt. Sehen wollte ihn trotzdem niemand: Er zeigt sich erst, wenn das Schiff verloren ist.',
      more: 'Woher er kommt, erzählte man so: Wurde ein Kind, das ungetauft gestorben war, unter einem Baum begraben, ging seine Seele in das Holz über. Baute man daraus ein Schiff, fuhr sie als Klabautermann mit.\nSein Name kommt wohl vom Kalfatern, dem Abdichten der Planken. Heinrich Heine hörte auf Norderney von ihm. Ein Kapitän, so erzählte man dort, hielt ihm in der Kajüte einen Platz frei und bot ihm das beste Essen an.',
    },
    willOTheWisp: {
      name: 'Irrlichter',
      text: 'Lichter über dem Moor hielt man für die Seelen von Toten oder für Kobolde, die Wanderer ins Verderben locken. Heute vermutet man dahinter meist Faulgas, das in Blasen aufsteigt und sich entzündet.',
      more: 'Wie sich das Gas entzündet, war lange ein Rätsel. 2025 filmten Forscher um Richard Zare von der Universität Stanford winzige Blitze zwischen Gasbläschen, die im Wasser aufsteigen. Sie bringen das Methan zu einem kühlen, blauvioletten Leuchten, ganz ohne Funken von außen.\nManches Irrlicht war vielleicht auch nur ein Glühwürmchen oder ein leuchtender Pilz.',
    },
    shoreLaw: {
      name: 'Strandrecht',
      text: 'Wem gehört, was das Meer anspült? Darüber stritt man an der Küste jahrhundertelang. 1238 einigte sich Hamburg mit dem Land Wursten an der Wesermündung: Der Finder durfte Strandgut nur behalten, wenn niemand den Schiffbruch überlebt hatte.',
      more: 'Man kann sich denken, wie gefährlich eine solche Regel für Überlebende war. 1874 bekam das Deutsche Reich eine Strandungsordnung: Strandvögte leiteten die Bergung, und der Eigentümer erhielt sein Gut zurück, wenn er die Kosten bezahlte. Sie galt bis 1990.\nDass Strandräuber Schiffe mit falschen Lichtern auf Grund lockten, erzählt man sich an vielen Küsten. Sichere Belege dafür gibt es nicht, und eine Laterne am Strand ist vom Meer aus kaum zu sehen.',
    },
    gravestones: {
      name: 'Sprechende Grabsteine',
      text: 'Auf dem Friedhof von Nebel auf Amrum stehen 152 alte Grabsteine, die ganze Leben erzählen: Herkunft, Hochzeit, Kinder, Beruf und was einem auf See geschah. Reicht der Platz nicht, geht es auf der Rückseite weiter.',
      more: 'Die Steine stammen aus den Jahren 1678 bis 1858. Die größten sind etwa zwei Meter hoch und 800 Kilogramm schwer. Viele zeigen Schiffe, oft als Bild für die Reise durch das Leben.\nBillig war das nicht: Jeder Buchstabe kostete Geld, und so erzählen die längsten Texte von den Kapitänen, die auf Walfang reich geworden waren. Ärmere Leute bekamen eine schlichte Platte oder ein Holzkreuz.',
    },
    harkOlufs: {
      name: 'Hark Olufs',
      text: 'Der Kapitän ist erfunden, die Gefahr war echt. 1724 überfielen Piraten aus Algier ein Schiff auf dem Weg von Nantes nach Hamburg. An Bord war Hark Olufs aus Amrum, noch keine sechzehn. Er wurde in Algier als Sklave verkauft.',
      more: 'Seine Familie konnte das Lösegeld nicht aufbringen, und die dänische Kasse für solche Fälle lehnte ab: Das Schiff war unter Hamburger Flagge gefahren.\nHark Olufs kam zum Bey von Constantine, wurde dort Schatzmeister und befehligte später sogar die Reiterei. 1735 ließ man ihn als Dank für seine Dienste frei. Er kehrte nach Amrum zurück, schrieb sein Leben auf und starb 1754. Sein Grabstein steht noch immer in Nebel.',
    },
    stormGlass: {
      name: 'Das Sturmglas',
      text: 'Ein Glasrohr, darin Kampfer, Alkohol, Wasser und Salze: Wachsen Kristalle, kommt Sturm. Im 19. Jahrhundert machte der britische Admiral Robert FitzRoy das Sturmglas bekannt. Heute weiß man, dass es fast nur auf die Temperatur antwortet.',
      more: 'Erfunden hat FitzRoy es nicht. Wer es war, wusste schon er nicht mehr, in England gab es solche Gläser da seit über hundert Jahren. Nach schweren Stürmen im Jahr 1859 bekamen viele kleine Fischerorte in Großbritannien ein Sturmglas, in das man vor dem Auslaufen sehen sollte.\nSchon 1863 nannte es ein Forscher ein schlechtes Thermometer. 2008 bestätigte das eine Studie aus Japan: Nur Wärme und Kälte lassen die Kristalle wachsen.',
    },
    mermaid: {
      name: 'Das Meerweib von Edam',
      text: 'Eine Flut durchbrach 1403 in Holland den Deich, und danach, so erzählt man, fanden Mädchen aus Edam im Wasser eine fremde Frau. Sie sprach, aber niemand verstand sie. Man nahm sie mit und zog ihr Kleider an.',
      more: 'Später soll sie nach Haarlem gekommen sein. Dort lebte sie noch viele Jahre, und weil sie Ehrfurcht vor dem Kreuz zeigte, begrub man sie auf dem Kirchhof.\nAufgeschrieben wurde das am Ende des 15. Jahrhunderts, und von einem Fischschwanz war noch keine Rede. Den bekam sie erst 1645 in einem Buch, das sie beim Spinnen zeigt. Am Stadttor von Edam erinnerte eine Tafel an sie, bis man es 1836 abriss.',
    },
    hagStone: {
      name: 'Der Hühnergott',
      text: 'So heißt ein Stein mit einem natürlichen Loch. Wer einen findet, hat Glück, sagt man an der Küste. In Russland hängte man solche Steine auf den Hof, damit der Hausgeist Kikimora den Hühnern nichts tat.',
      more: 'Steine mit Loch galten in vielen Ländern als Schutz. In Großbritannien heißen sie Hexensteine. An einer Schnur über dem Bett oder über dem Pferd sollten sie Albträume fernhalten.\nWoher das Loch kam, erklärte man sich mit Schlangen, die den Stein mit ihrem Speichel oder ihren Zungen durchbohrt haben sollten. In Wahrheit war es das Wasser.',
    },
    mejerMap: {
      name: 'Mejers Karte',
      text: 'Kein Bild zeigt Rungholt, wie es war. Die bekannteste Karte zeichnete Johannes Mejer aus Husum im 17. Jahrhundert, rund dreihundert Jahre nach der Flut. Sie soll Nordfriesland im Jahr 1240 zeigen, mit allem Land, das später unterging.',
      more: 'Woher Mejer das wissen wollte, ist unklar. Angeblich hatte er eine alte Vorlage, aber niemand kennt sie. Die Küsten seiner eigenen Zeit vermaß er wirklich, für die alten Zeiten verließ er sich auf Schätzungen und darauf, was man ihm erzählte.\n1652 erschienen seine Karten in einer großen Landesbeschreibung. Der Verlag Blaeu in Amsterdam übernahm sie in seinen Atlas, und so wanderte Rungholt auf Karten in aller Welt. Genau ist seine Karte nicht: Rungholt liegt darauf weiter nördlich, als Andreas Busch es später im Watt fand.',
    },
    busch: {
      name: 'Der Bauer, der Rungholt suchte',
      text: 'Andreas Busch war Landwirt auf Nordstrand. 1921 stieß er im Watt bei der Hallig Südfall auf Spuren von Rungholt: Warften, Brunnen, Wege, Gräben und sogar Pflugfurchen. Er suchte weiter bis zu seinem Tod im Jahr 1972.',
      more: 'Die Strömung hatte freigelegt, was jahrhundertelang unter dem Schlick lag, und nahm es oft bald wieder mit. Busch vermaß und kartierte darum, was er sah. Aus den Resten von rund hundert Brunnen schätzte er, dass dort mindestens 1.500 Menschen gelebt hatten.\nSein wichtigster Fund waren 1922 die Balken von zwei hölzernen Sielen, durch die das Wasser bei Ebbe aus dem Land ablief. Schätze fand er nie.',
    },
    finds: {
      name: 'Funde aus dem Watt',
      text: 'Im Museum in Husum liegt, was das Watt bei Rungholt hergegeben hat: einfache Krüge, aber auch ein vergoldeter Dolch aus Spanien, eine maurische Vase und eine Pilgerrassel aus Zinn. Rund ein Drittel der gefundenen Keramik kam von weit her.',
      more: 'Sogar einen Schädel gab das Watt frei, und nach Funden aus Rungholt hat man den Kopf eines Mannes nachgebildet.\nZu einer Flöte aus Ton erzählt man eine eigene Geschichte: Im Zweiten Weltkrieg soll ein abgeschossener englischer Pilot auf ihr gespielt haben, bis die Gräfin, die allein mit ihren Leuten auf Südfall lebte, ihn hörte und versteckte.\nSelbst suchen darf man dort nicht. Das Gebiet ist seit 1973 geschützt, und wer zufällig etwas findet, muss es melden.',
    },
    church: {
      name: 'Die Kirche im Watt',
      text: '2023 fanden Forscher bei der Hallig Südfall eine Kirche, ohne einen Stein davon zu sehen. Sie zogen Messgeräte über den Schlick, und auf dem Bildschirm erschien ein Grundriss: etwa 40 mal 15 Meter, mit einer runden Apsis.',
      more: 'Danach gruben sie nach. Viel Zeit bleibt dafür nicht, denn das geht nur bei Ebbe, in einem Metallrahmen von einem Meter Seitenlänge. In sieben solchen Löchern kamen geformte Ziegel, Metall und mittelalterliche Keramik zutage.\nDie Kirche stand auf einer Warft, die zu einer zwei Kilometer langen Kette gehört. Wahrscheinlich war sie eine der Hauptkirchen der Edomsharde, des Bezirks, zu dem Rungholt gehörte. In der Nähe fand man noch zwei kleinere.',
    },
    will: {
      name: 'Das Testament von 1345',
      text: 'Auf der Rückseite eines Hamburger Testaments von 1345 steht eine Adresse: „Edomsharde, Kirchspiel Rungholt, Richter, Ratsleute, Geschworene, Thedo Bonisson samt Erben“. Eine ältere Erwähnung von Rungholt kennt man nicht.',
      more: 'Jahrhundertelang wusste niemand davon. Der Historiker Albert Panten entdeckte die Zeilen im Hamburger Staatsarchiv, wo das Testament noch heute liegt.\nSie verraten mehr, als man denkt: Rungholt hatte eine eigene Kirche, denn es war ein Kirchspiel. Es gab Richter und Ratsleute, und es gab mindestens eine Familie mit Verbindungen nach Hamburg. Siebzehn Jahre später war alles fort.',
    },
    harbour: {
      name: 'Das Siel von Rungholt',
      text: 'Um 1880 sah ein Fischer große Balken im Watt und hielt sie für ein Wrack. Erst 1922 wurde klar: Es waren zwei hölzerne Siele, mit denen Rungholt sein Land entwässerte. Auch ein Hafen ist nachgewiesen.',
      more: 'Andreas Busch vermaß beide zwischen 1922 und 1929 und hielt sie für Schleusen. Das ältere Siel war gut 20 Meter lang und entstand wohl um 1200. Irgendwann wurde es undicht, und man flickte es.',
    },
    ballad: {
      name: 'Trutz, blanke Hans',
      text: '„Heut bin ich über Rungholt gefahren“, beginnt die Ballade, die Rungholt berühmt machte. Detlev von Liliencron schrieb sie 1882, als er auf Pellworm in der Verwaltung arbeitete. Ihr Titel ist ein Spottruf an die Nordsee.',
      more: 'Bei Liliencron liegt ein Ungeheuer auf dem Grund des Ozeans. Sechs Stunden atmet es ein und sechs Stunden aus, so entstehen Ebbe und Flut. Einmal in jedem Jahrhundert holt es tief Luft:\n„Ein einziger Schrei – die Stadt ist versunken, und Hunderttausende sind ertrunken.“\nDas ist Dichtung. In Rungholt lebten eher tausend Menschen, und so reich wie das alte Rom war es nie. Selbst das Alter der Ruinen wechselt: In manchen Ausgaben ging die Stadt vor fünfhundert Jahren unter, in anderen vor sechshundert.',
    },
    daily: {
      name: 'Alltag in Rungholt',
      text: 'Im Winter lief man Schlittschuh, auf Kufen aus Knochen. Gekocht wurde in bronzenen Töpfen mit drei Beinen, den Grapen. Und wer es sich leisten konnte, trank aus einem Horn mit Beschlägen aus Metall. All das hat das Watt wieder freigegeben.',
      more: 'Auch eine kleine Waage kam zutage, dazu Gewandspangen, große Kessel und Schwerter. Ein reines Bauerndorf war Rungholt also nicht. Mit Salz wurde gehandelt, vermutlich auch mit Wolle und Bernstein.\nZwei Pilgerzeichen aus Aachen zeigen, dass jemand von der Küste die weite Reise dorthin gemacht hat.\nVier Pferdeschädel erzählen vom Ende: Die Tiere sind wahrscheinlich 1362 ertrunken.',
    },
    seaDyke: {
      name: 'Der Deich von Rungholt',
      text: 'Nur etwa zwei Meter hoch war der Deich, der Rungholt vor der Nordsee schützte. Seine Spuren sieht man noch im Watt. An manchen Stellen stecken Pfähle im Boden: Dort war er gebrochen, und man hatte ihn geflickt.',
      more: 'Hinter dem Deich lag das Land wie in einer Schüssel. Gräben durchzogen es und sammelten das Regenwasser, und durch Siele lief es bei Ebbe ins Meer. Stieg die Flut, mussten sie geschlossen sein.\nAm Deich lag auch der Hafen, den Forscher 2017 südlich der Hallig Südfall nachwiesen. Er war das Tor für Waren aus dem Rheinland und sogar aus Spanien.',
    },
    sodHouses: {
      name: 'Häuser und Brunnen aus Gras',
      text: 'Steine gibt es in der Marsch nicht. In Rungholt baute man darum mit Grassoden: dicke Wände für die Häuser und runde Brunnen, innen etwa einen Meter weit. Rund hundert dieser Brunnen hat man im Watt gezählt.',
      more: 'Ein Brunnen reichte wohl für zwei bis drei Haushalte. Wenn die Strömung den Schlick wegspült, taucht so ein Ring aus Soden manchmal wieder auf, mitten im Meeresboden.\nVon den Häusern bleibt weniger. Ein Grundriss war innen nicht einmal vier Meter breit, seine Wände aber waren 75 Zentimeter dick. Aus gebrannten Ziegeln baute man nur das Wichtigste, zum Beispiel die große Kirche.',
    },
  },
  floods: {
    1362: {
      name: 'Die erste Grote Mandränke',
      text: 'Sie nahm der Überlieferung nach Rungholt und weite Teile Nordfrieslands.',
    },
    1634: {
      name: 'Die Burchardiflut',
      text: 'Sie zerriss die Insel Strand. Nordstrand und Pellworm blieben übrig.',
    },
    1717: {
      name: 'Die Weihnachtsflut',
      text: 'In der Nacht auf den 25. Dezember brachen Deiche von den Niederlanden bis Dänemark. Rund 13.000 Menschen ertranken.',
    },
    1825: {
      name: 'Die Halligflut',
      text: 'Auf den Halligen ertranken 74 Menschen. Von 339 Häusern blieben nur 27 bewohnbar.',
    },
    1962: {
      name: 'Die Flut von Hamburg',
      text: 'In Hamburg starben 315 Menschen. Auf den Halligen baute man danach Schutzräume.',
    },
  },
  /* Below the pictures drawn after old originals */
  originals: {
    rungholt: 'Nach der Karte von Joan Blaeu, 1662',
    strand: 'Nach dem alten Kupferstich „Die erschreckliche Wasser-Fluth“',
    klabautermann: 'Nach dem Bild von Anton von Werner in „Zur See“, 1885',
    mejerMap: 'Ausschnitt nach Johannes Mejers „Landtcarte Von dem Alten Nortfrieslande Anno 1240“',
    will: 'Nach der Rückseite des Testaments von 1345',
    busch: 'Hier liegen die versunkenen Warften, rund um die Hallig Südfall',
  },
  turningPoints: [
    {
      title: 'Das Meerweib im Netz',
      text: 'Hinter dem erstarrten Schlick liegt ein Fischerboot auf dem Trockenen. Im Netz eine Frau mit Augen wie Priele. Die Fischer streiten schon über den Preis.\n\n„Sie singt die Flut herbei“, sagt der eine. „Sie singt, weil ihr sie festhaltet“, sagst du. In ihrem Haar hängt ein Stück Bronze, grün vom Salz.',
      choices: [
        {
          label: 'Das Netz zerschneiden',
          hint: 'See +1. Momme begleitet dich.',
          outcomes: [
            'Sie gleitet in den letzten Priel. Kurz darauf taucht ein Seehund auf und weicht dir nicht mehr von der Seite.',
          ],
        },
        {
          label: 'Den Fischern recht geben',
          hint: 'Küste +1. 130 Taler, Ole begleitet dich.',
          outcomes: [
            'Das Geld ist schwer und riecht nach Tran. Ihr Schmied Ole packt seinen Hammer ein: „Bei dir ist wenigstens was los.“',
          ],
        },
        {
          label: 'Um die Bronze bitten',
          hint: '1 Glockensplitter. Verliere 8 maximales Leben.',
          outcomes: [
            'Sie legt dir die Bronze in die Hand und nimmt dafür etwas Wärme mit. „Sammle sie“, flüstert sie. „Die Stimme unter dem Turm gehört niemandem.“',
          ],
        },
      ],
    },
    {
      title: 'Der offene Koog',
      text: 'Der Sturm hat den Deich aufgerissen. Im Koog dahinter brennen noch Lichter. Die Menschen schlafen, und das Wasser sucht schon die Lücke.\n\nEs ist altes Land. Deine Großeltern haben es der See abgenommen. Die See hat es nicht vergessen.',
      choices: [
        {
          label: 'Den Deich flicken',
          hint: 'Küste +1. Verliere bis zu 5 Treibholz, Pastor Hark begleitet dich.',
          outcomes: [
            'Ihr steht bis zum Morgen im Schlamm. Der Pastor hat als Einziger nicht gebetet, sondern geschaufelt. Er kommt mit.',
          ],
        },
        {
          label: 'Die Leute wecken und das Land aufgeben',
          hint: 'See +1. Ekke Nekkepenn begleitet dich.',
          outcomes: [
            'Der letzte Karren rollt vom Koog, als das Wasser kommt, beinahe sanft. Ein bärtiger Mann steht darin bis zur Brust und zieht den Hut.',
          ],
        },
        {
          label: 'Die Sturmglocke läuten, bis sie springt',
          hint: '1 Glockensplitter. Reue kommt in dein Deck.',
          outcomes: [
            'Alle wachen auf. Nicht alle schaffen es. Du hebst einen Splitter der geborstenen Glocke auf und zählst im Gehen die Lichter.',
          ],
        },
      ],
    },
    {
      title: 'Das Logbuch',
      text: 'In der Kajüte des größten Wracks liegt ein trockenes Buch. Der letzte Eintrag ist aus Rungholt, vom Tag der Flut.\n\n„Der Deichherr hat die See besteuert. Er ließ ihr die Stimme nehmen und in Bronze gießen, damit sie ihm gehorche. Nun schlägt die Glocke, und draußen antwortet etwas.“',
      choices: [
        {
          label: 'Das Buch zur Küste schicken',
          hint: 'Küste +1. Verbessere 3 Karten.',
          outcomes: [
            'Wer weiß, wie man die See bindet, kann es wieder tun. Die Deichbauer schicken dir ihre besten Werkzeuge.',
          ],
        },
        {
          label: 'Das Buch der See zurückgeben',
          hint: 'See +1. Ein seltenes Relikt.',
          outcomes: [
            'Die Seiten lösen sich, und die Tinte zieht davon wie ein Fischschwarm. Etwas bleibt auf dem Sand zurück. Ein Geschenk.',
          ],
        },
        {
          label: 'Den Einband aufschneiden',
          hint: '1 Glockensplitter. Verliere 100 Taler, oder 10 maximales Leben, wenn du sie nicht hast.',
          outcomes: [
            'Im Leder steckt Bronze. Der tote Kapitän hält die Hand auf, und du zahlst. Man zahlt hier draußen immer.',
          ],
        },
      ],
    },
    {
      title: 'Das Angebot',
      text: 'Hinter dem Wald fällt das Land ab, und da liegt es. Giebel, Gassen, ein Turm. Am Stadttor wartet ein Mann in Gold, nass bis auf die Knochen.\n\n„Ich bin der Deichherr“, sagt er. „Hilf mir, die Glocke ein letztes Mal zu schlagen. Dann gehorcht die See für immer.“ Hinter dir, sehr weit weg, beginnt es zu rauschen.',
      choices: [
        {
          label: '„Die Küste muss leben.“',
          hint: 'Küste +1. 20 maximales Leben.',
          outcomes: [
            'Er lächelt mit zu vielen Zähnen und tritt zur Seite. Das Rauschen klingt jetzt zornig.',
          ],
        },
        {
          label: '„Gib ihr die Stimme zurück.“',
          hint: 'See +1. Wähle eine seltene Karte.',
          outcomes: [
            'Sein Lächeln verschwindet. Das Tor fällt zu, aber das Rauschen hinter dir schiebt es wieder auf.',
          ],
        },
        {
          label: 'Ihm den Ring vom Finger reißen',
          hint: '1 Glockensplitter. Zwei Lasten kommen in dein Deck.',
          outcomes: [
            'Unter dem Gold ist Bronze. Er schreit nicht. Er zählt. Und du spürst jede Zahl.',
          ],
        },
      ],
    },
  ],
  endings: {
    dyke: {
      name: 'Der letzte Deich',
      text: 'Der Blanke Hans zerbricht an dir wie an keinem Deich zuvor. Die Flut kommt, und sie bleibt stehen, eine Handbreit unter der Krone.\n\nAn der Küste feiern sie drei Tage. Die Kinder lernen deinen Namen und dann das Deichen. Nur nachts, wenn es sehr still ist, fehlt etwas. Die Glocken läuten nicht mehr. Die See hat aufgehört zu reden.',
    },
    sea: {
      name: 'Was der See gehört',
      text: 'Der Deichherr sinkt in sein eigenes Gold. Die Glocke löst sich vom Balken, und im Fallen wird aus Bronze ein Lied.\n\nDie Flut holt Rungholt zurück, und mit ihm jedes Feld, das ihr einmal abgenommen wurde. Die Menschen ziehen auf die Warften und bauen Boote statt Deiche. Es ist weniger Land. Es ist ein guter Fang.',
    },
    watch: {
      name: 'Die Wache am Priel',
      text: 'Der Blanke Hans weicht, aber er geht nicht. Ihr seht euch lange an, du auf dem Turm, er am Horizont.\n\nEiner muss bleiben, der beide Sprachen spricht. Du hängst die letzte Laterne ins Glockenhaus. Seitdem gibt es zweimal am Tag Ebbe und Flut, pünktlich und maßvoll, und manchmal winkt jemand aus dem Watt.',
    },
    voice: {
      name: 'Die Stimme unter dem Turm',
      text: 'Du setzt die Splitter in den Riss. Ein letzter Schlag, und die Glocke ist keine Glocke mehr. Sie ist, was sie immer war: eine Stimme, sechshundert Jahre lang festgehalten.\n\nRungholt atmet aus. Die Ertrunkenen legen ihre Werkzeuge hin. Die Flut kommt herein wie jemand, der nach Hause kommt, und hebt dich behutsam auf die nächste Hallig. Im Watt liegt am Morgen nichts. Kein Turm, kein Gold. Nur ein Ton in der Luft, den man gern hört.',
    },
  },
  achievements: {
    mudPrince: { name: 'Aus dem Schlick', text: 'Besiege den Schlickfürsten' },
    wrecks: { name: 'Wrackbergung', text: 'Besiege die Wrackmutter' },
    win: { name: 'Trockenen Fußes', text: 'Beende eine Kampagne' },
    winWarden: { name: 'Spatenrecht', text: 'Gewinne als Deichwacht' },
    winWrecker: { name: 'Strandrecht', text: 'Gewinne als Strandräuberin' },
    winRinger: { name: 'Geläut', text: 'Gewinne als Glöcknerin' },
    winPilot: { name: 'Hohe See', text: 'Gewinne als Lotsin' },
    winRider: { name: 'Bis zuletzt', text: 'Gewinne als Schimmelreiter' },
    allEndings: { name: 'Vier Lieder', text: 'Erlebe alle vier Enden' },
    allLanterns: { name: 'Drei Lichter', text: 'Gewinne, ohne eine Laterne zu verlieren' },
    smallDeck: { name: 'Leichtes Gepäck', text: 'Gewinne mit höchstens 20 Karten' },
    largeDeck: { name: 'Schwere Ladung', text: 'Gewinne mit mindestens 45 Karten' },
    unscathed: {
      name: 'Unberührt',
      text: 'Besiege einen Boss, ohne in diesem Kampf Leben zu verlieren',
    },
    groundSwell: { name: 'Grundsee', text: 'Verursache mindestens 100 Schaden in einer Runde' },
    village: { name: 'Dorfgründung', text: 'Errichte 6 Bauten in einer Kampagne' },
    storm4: { name: 'Windstärke neun', text: 'Gewinne auf Sturmstufe 4 oder höher' },
    storm8: { name: 'Trutz, Blanke Hans', text: 'Gewinne auf Sturmstufe 8' },
    bellFounder: { name: 'Dreizehn Schläge', text: 'Besiege den Glockengießer' },
    whiteHorse: { name: 'Aus dem Sattel', text: 'Besiege den Schimmelreiter' },
    allIsles: { name: 'Auf keiner Karte', text: 'Betritt alle versteckten Halligen' },
  },
} satisfies Record<string, unknown> & {
  heroes: Record<HeroId, Named>;
  cards: Record<CardId, Named>;
  status: Record<StatusId, Named>;
  relics: Record<RelicId, Named>;
  brews: Record<BrewId, Named>;
  companions: Record<CompanionId, Named & { about: string }>;
  buildings: Record<BuildingId, Named>;
  omens: Record<OmenId, Named>;
  enemies: Record<EnemyId, { name: string; moves: string[] }>;
  events: Record<EventId, EventTexts>;
  isles: Record<IsleId, EventTexts & { lore: string }>;
  truths: Record<TruthId, Named & { more: string }>;
  floods: Record<FloodYear, Named>;
  originals: Record<OriginalId, string>;
  endings: Record<EndingId, Named>;
  achievements: Record<AchievementId, Named>;
};

export default de;
export type Texts = typeof de;
