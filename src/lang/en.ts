/* English texts, same structure as de.ts. */
import type { Texts } from './de.ts';

const en: Texts = {
  locale: 'en-GB',
  name: 'English',
  title: 'Ebb & Toll: The Bells of Rungholt',
  start: {
    intro:
      'The sea has gone as far as the horizon. You have three lanterns and a deck full of cards until it comes back.',
    play: 'New campaign',
    resume: (hero, chapter) => `Continue: ${hero}, chapter ${chapter}`,
    chronicle: 'Chronicle',
    settings: 'Settings',
    language: 'Language',
    version: (v) => `Version ${v}`,
  },
  setup: {
    title: 'Who walks out?',
    life: (n) => `${n} life.`,
    locked: {
      warden: '',
      wrecker: 'Defeat the boss of the first chapter to unlock this class.',
      ringer: 'Defeat the boss of the third chapter to unlock this class.',
      pilot: 'Defeat the Bell Founder to unlock this class.',
      rider: 'Defeat the Rider on the White Horse in chapter 2 to unlock this class.',
    },
    omens: 'Omens of this night',
    storm: (n) => `Storm level ${n}`,
    lower: 'Lower the storm level',
    raise: 'Raise the storm level',
    stormLocked: 'Win with this class to open higher levels.',
    go: 'Walk out',
    endsRun: 'This ends your current campaign.',
    prologue: 'Defiance, Blanke Hans',
  },
  common: { back: 'Back', next: 'Continue', close: 'Close', skip: 'Skip', menu: 'Menu' },
  bar: {
    life: { name: 'Life', text: 'When it drops to 0, a lantern goes out.' },
    thalers: { name: 'Thalers', text: 'For merchants and some encounters.' },
    wood: { name: 'Driftwood', text: 'For building on your terp between the chapters.' },
    lanterns: {
      name: 'Lanterns',
      text: 'With each defeat one goes out, and the chapter starts again. Without a lantern, the campaign ends.',
    },
    deck: (n) => `Deck ${n}`,
    drink: 'Click to drink.',
    onlyInFight: 'Only in a fight.',
  },
  card: {
    attack: 'Attack',
    skill: 'Skill',
    power: 'Power',
    burden: 'Burden',
    ebb: 'Ebb',
    flood: 'Flood',
    gallop: 'Gallop',
    fades: 'Fades.',
    now: 'Now',
    cost: (n) => `Costs ${n}.`,
    rarities: { 0: 'Starting card', 1: 'Common', 2: 'Uncommon', 3: 'Rare' },
    anyClass: 'for all classes',
    made: { name: 'Created', text: 'only for this fight' },
    useless: 'only gets in your way',
  },
  terms: {
    block: { name: 'Block', text: 'Absorbs damage. Expires at the start of your next turn.' },
    loot: {
      name: 'Loot',
      text: 'What the Wrecker collects. After the fight, each Loot left brings 2 thalers.',
    },
    chime: { name: 'Chime', text: 'At 6 Chime the bell strikes: 16 damage to all enemies.' },
    undertow: {
      name: 'Undertow',
      text: 'The Pilot gains 3 when the tide turns. Her cards turn the tide at most twice per turn.',
    },
    momentum: {
      name: 'Momentum',
      text: 'Each card gives the Rider 1, up to 12. Attacks deal 1 more damage for each, once per card to every enemy. At the end of the turn it is halved. With fewer than 3 cards it is all gone, as the dots show.',
    },
    gallop: { name: 'Gallop', text: 'Only works while you have at least 5 Momentum.' },
    fades: { name: 'Fades', text: 'After it was played, the card is gone for this fight.' },
    ebb: { name: 'Ebb', text: 'Only works while it is ebb.' },
    flood: { name: 'Flood', text: 'Only works while it is flood.' },
  },
  oneStake: 'Stake',
  fight: {
    tide: { name: 'Tide', text: 'Ebb and flood take turns. The dots show the turns left.' },
    energy: { name: 'Energy', text: 'At the start of each turn you have 3 again.' },
    fog: { name: 'Fog', text: 'In the first turn you see no intentions.' },
    sluice: 'Open the sluice',
    turnTide: 'Turn the tide',
    pause: (n) => `Then rests for ${n} turns.`,
    ready: 'ready',
    readyTip: { name: 'Ready', text: 'Click to call. Costs no energy.' },
    resting: (n) => `${n} left`,
    restingTip: (n) => ({
      name: 'Resting',
      text: n === 1 ? 'Ready again next turn.' : `Ready again in ${n} turns.`,
    }),
    drawPile: 'Draw pile',
    discard: 'Discard',
    faded: 'Faded',
    end: 'End turn',
    moves: {
      turnsTide: 'Turns the tide',
      attacks: (hits) => (hits > 1 ? `Attacks ${hits} times` : 'Attacks'),
      block: 'Gains block',
      heals: 'Heals',
      player: (list) => `You gain ${list}`,
      self: (list) => `Gains ${list}`,
      allies: (list) => `All enemies gain ${list}`,
      adds: (n, card) => `Puts ${n} × ${card} into your discard pile`,
      summons: 'Calls for help',
    },
    floodBonus: (percent) => `${percent}% more damage at flood.`,
    ebbBonus: (percent) => `${percent}% more damage at ebb.`,
    rages: 'Changes its behaviour at half life.',
    ordinary: 'Nothing special.',
    effects: {
      blocked: 'blocked',
      ward: 'Ward',
      risen: 'Dead Man’s Lantern',
      rage: 'Rage!',
      flood: 'The flood comes',
      ebb: 'Ebb',
      bell: 'Bell strike',
    },
    thalers: (n) => `+${n} thalers`,
  },
  hints: [
    'Above each enemy you see what it does next. A blade with a number is damage. Your block absorbs it, but expires at the start of your next turn.',
    'Cards cost energy. Drag a card onto an enemy or into the field. You can also click one after the other, in any order. Or press the number keys, and E ends the turn.',
    'At the top you see the tide. Some cards only work at ebb or flood, and some enemies are stronger then. The dots show how many turns it stays.',
  ],
  lessons: {
    cards:
      'The frame shows how rare a card is: grey is common, blue uncommon, gold rare. You do not have to take one: with a small deck, you draw your best cards more often.',
    relic:
      'A relic works by itself until the campaign ends. Your relics are at the top left. Hover over one to read what it does.',
    companion:
      'Companions join you in every fight and are never used up. At first only one comes along. Once you know several, you can switch here for free before each fight.',
    call: 'Your companion helps when you call: click the glowing button above your hero. It costs no energy. Afterwards they rest for a few turns, so feel free to call early.',
    terp: 'You come here after every chapter. Each building is paid for with driftwood. What you do not spend, you keep for the next time.',
  },
  touch: {
    drink: 'Tap to drink.',
    readyTip: { name: 'Ready', text: 'Tap to call. Costs no energy.' },
    playing:
      'Cards cost energy. Tap a card to read it, then an enemy or the card again. You can also drag it onto an enemy or into the field.',
    relic:
      'A relic works by itself until the campaign ends. Your relics are at the top. Tap one to read what it does. For cards, brews and enemies, press and hold.',
    call: 'Your companion helps when you call: tap the glowing button above your hero. It costs no energy. Afterwards they rest for a few turns, so feel free to call early.',
    changeCompanion: 'tap to switch',
    addCompanion: 'tap to take along',
    upgradeHint: 'You see the cards as they will be. Press and hold one to read how it is now.',
    cardsIntro:
      'The frame shows how rare a card is, the colour around the cost its class. Press and hold a card to read both.',
    calling: 'In a fight, tap the button above your hero. It costs no energy.',
  },
  truth: {
    title: 'Grain of truth',
    history: 'History',
    legend: 'Legend',
    more: 'Read more',
    sources: 'Sources',
  },
  understood: 'Got it',
  places: {
    fight: { name: 'Fight', text: 'Thalers, driftwood and a card.' },
    event: { name: 'Event', text: 'Someone or something crosses your path.' },
    monster: { name: 'Monster', text: 'A hard fight. Brings a relic and 3 driftwood.' },
    merchant: {
      name: 'Merchant',
      text: 'Cards, relics, brews, and someone who takes cards off you.',
    },
    campfire: { name: 'Campfire', text: 'Rest or upgrade a card.' },
    chest: { name: 'Chest', text: 'A relic and thalers.' },
  },
  map: {
    boss: 'The boss of this chapter.',
    way: 'Your way',
    scales: {
      name: 'Coast and sea',
      text: 'Your decisions tip the scales. In the end they decide who faces you in Rungholt.',
    },
    coast: (n) => `Coast ${n}`,
    sea: (n) => `Sea ${n}`,
    shards: { name: 'Bell shards', text: 'Three of them lead to a hidden ending.' },
    shardCount: (n) => `Bell shards ${n} of 3`,
    companions: 'Companions',
    companionsAlong: (n, room) => `${n} of ${room} with you`,
    changeCompanion: 'click to switch',
    addCompanion: 'click to take along',
    along: 'with you',
    places: 'Places',
    terp: 'Terp',
    omen: 'Omen',
    boardwalk: (n) => `Lay a boardwalk (${n} left)`,
    isle: {
      name: 'Unknown hallig',
      text: 'It is on no chart. A detour: afterwards, your way goes on from here.',
    },
    isleTitle: 'A way across the flats',
    isleText:
      'The water has laid open the way to a hallig that is on no chart. If you walk past, the sea takes it back. Such ways show more often after a victory at ebb.',
  },
  campfire: {
    title: 'Campfire',
    text: 'Dry wood, a spot out of the wind. For an hour, the flats are only sand.',
    rest: 'Rest',
    restHint: (n) => `Heal ${n} life`,
    noRest: 'The Ship’s Wheel gives you no rest',
    sharpen: 'Sharpen your tools',
    sharpenHint: 'Upgrade 1 card',
    leave: 'Walk on',
    healed: (n) => `Healed ${n} life`,
  },
  merchant: {
    title: 'Merchant',
    remove: (price) => `Remove a card for ${price} thalers`,
    leave: 'Move on',
    noRoom: 'No room for another brew',
    tooExpensive: 'You do not have enough thalers',
  },
  terp: {
    title: 'Your terp',
    wood: (n) => `${n} driftwood`,
    text: 'It is dry up here. What you build helps you for the rest of this campaign. There is not enough wood for everything.',
    built: 'built',
    leave: (chapter) => `Set out: ${chapter}`,
  },
  rewards: {
    chest: 'Flotsam',
    fight: 'Victory',
    boss: 'Chapter complete',
    thalers: (n) => `${n} thalers`,
    loot: (n) => `${n} thalers from Loot left over`,
    wood: (n) => `${n} driftwood`,
    noRelic: '80 thalers instead of a relic',
    takeCard: 'Add a card to your deck.',
    noCard: 'Take no card',
    chooseCard: 'Choose a card',
    chooseRelic: 'Choose a relic',
    bossRelic: 'What the boss leaves behind',
    noRelicTaken: 'Take none',
  },
  tasks: {
    upgrade: 'Upgrade a card',
    remove: 'Remove a card',
    duplicate: 'Duplicate a card',
    left: (title, n) => `${title}, ${n} left`,
    upgradeHint: 'You see the cards as they will be. Hover over one to read how it is now.',
    none: 'No fitting card.',
  },
  piles: {
    deck: 'Your deck',
    draw: 'Draw pile',
    discard: 'Discard pile',
    faded: 'Faded',
    empty: 'There is nothing here.',
  },
  defeat: {
    title: 'A lantern goes out',
    text: (lanterns) =>
      `You come to at the start of the chapter, with the deck you had then and full life. ${lanterns === 1 ? 'Only one light is left.' : `${lanterns} lights are left.`} The way ahead looks different.`,
  },
  end: {
    death: {
      name: 'The Last Lantern',
      text: 'The light goes out, and the flats are only a sound. Somewhere a bell tolls, very patiently.\n\nOn the terp, someone lights three new lanterns.',
    },
    fights: 'fights won',
    turns: 'turns',
    best: 'damage in the best turn',
    cards: 'cards in the deck',
    memories: (n) => `${n} memories for the chronicle.`,
    unlocked: (list) => `Newly unlocked: ${list}`,
    storm: (n, hero) => `Storm level ${n} is open for the ${hero}.`,
    home: 'Back to the terp',
  },
  settings: {
    title: 'Settings',
    sound: (on) => (on ? 'Sound on' : 'Sound off'),
    backgroundSound: (on) => `Music in the background: ${on ? 'on' : 'off'}`,
    speed: (fast) => (fast ? 'Speed: fast' : 'Speed: normal'),
    hints: 'Show the introduction again',
    save: 'Saved game',
    saveText:
      'The game saves after every move in this browser. With the code, you can take everything to another computer.',
    code: 'Code of the saved game',
    paste: 'Paste a code here',
    create: 'Create code',
    load: 'Load code',
    home: 'To the title',
    giveUp: 'Give up the campaign',
  },
  rulebook: {
    title: 'Rulebook',
    goal: 'You walk through five chapters. On the map you choose your way from place to place, and at the end of each chapter a boss awaits. Along the way, your deck gets better.',
    fight: 'Fight',
    turn: [
      {
        name: 'Turn',
        text: 'You draw 5 cards and have 3 energy to play them. What is left goes to the discard pile. Then the enemies act.',
      },
      {
        name: 'Draw pile',
        text: 'When it is empty, the discard pile is shuffled and becomes the new draw pile.',
      },
      {
        name: 'Intention',
        text: 'Above each enemy you see what it does next. A blade with a number is damage.',
      },
    ],
    tide: {
      name: 'Tide',
      text: 'Ebb and flood take turns. Some cards only work at one of them, and some enemies are stronger then.',
    },
    brews: {
      name: 'Brews',
      text: 'Work once and cost no energy. You can carry 3.',
    },
    cards: 'Cards',
    cardsIntro:
      'The frame shows how rare a card is, the colour around the cost its class. Hover over a card to read both.',
    frames: { 1: 'Grey frame, also on starting cards.', 2: 'Blue frame.', 3: 'Golden frame.' },
    onlyFor: 'Only this class finds them.',
    forAll: { name: 'All classes', text: 'Every class can find them.' },
    types: {
      attack: 'Deals damage.',
      skill: 'Everything else, for example block or new cards.',
      power: 'Works until the end of the fight. You play it only once.',
      burden: 'Does not help and takes the place of other cards. Merchants take it off you.',
    },
    upgraded: {
      name: 'Upgraded',
      text: 'A + after the name. Each card can be upgraded once.',
    },
    companions: 'Companions',
    companionRules: [
      {
        name: 'Taking along',
        text: 'One comes with you, with the Boathouse two. On the map you switch for free.',
      },
      {
        name: 'Calling',
        text: 'In a fight, click the button above your hero. It costs no energy.',
      },
      {
        name: 'Resting',
        text: 'After helping, they rest for 3 or 4 turns. In the next fight they are ready at once.',
      },
    ],
    places: 'Places',
    terp: {
      name: 'Terp',
      text: 'After each chapter. With driftwood you build what helps you for the rest of the campaign.',
    },
    supplies: 'What you carry',
    relics: { name: 'Relics', text: 'Work by themselves until the campaign ends.' },
    statuses: 'Statuses',
  },
  giveUp: {
    title: 'Really give up?',
    text: 'The campaign ends here. You still get memories for the chronicle.',
    yes: 'Give up',
    no: 'Keep playing',
  },
  chronicle: {
    title: 'Chronicle',
    level: (n, all) => `Level ${n} of ${all}`,
    memories: (n) => `${n} memories.`,
    next: (n, list) => `${n} more until: ${list}.`,
    moreChoice: 'more choice',
    complete: 'Everything is unlocked.',
    endings: 'Endings',
    untold: 'Not told yet',
    isles: (n, all) => `Hidden halligen, ${n} of ${all}`,
    unfound: { name: 'Not found yet', text: 'The flats do not show it to everyone.' },
    truths: (n, all) => `Grain of truth, ${n} of ${all}`,
    truthsIntro:
      'Much in the game was real, or people have been telling it for a long time. What you come across is collected here.',
    floods: 'The great storm floods',
    unfoundFlood: 'Not discovered yet',
    truthsLeft: (n) => `${n} more to discover.`,
    heroes: 'Classes',
    hero: (wins, storm) => `${wins} ${wins === 1 ? 'win' : 'wins'}, storm level ${storm} open`,
    achievements: (n, all) => `Achievements, ${n} of ${all}`,
  },
  toasts: {
    achievement: (name) => `Achievement: ${name}`,
    hero: (name) => `New class: ${name}`,
    isle: 'The water lays open an old way',
    isleFound: (name) => `New in the chronicle: ${name}`,
    copied: 'Code copied',
    marked: 'Code selected, copy it with Ctrl+C',
    loaded: 'Saved game loaded',
    unreadable: 'This code cannot be read',
    unplayable: 'You cannot play this card',
    noEnergy: 'Not enough energy',
  },
  changelog: {
    title: 'What’s new?',
    back: 'Back',
    unread: 'Unread',
    unreadCount: (n) => `${n} unread`,
    today: 'Today',
    yesterday: 'Yesterday',
    newer: 'Newer',
    older: 'Older',
    page: (n, all) => `Page ${n} of ${all}`,
  },
  update: { text: 'There is a new version.', reload: 'Reload' },
  legal: { imprint: 'Imprint', privacy: 'Privacy' },

  heroes: {
    warden: {
      name: 'Dyke Warden',
      text: 'Tough and patient. Piles up block, drives Stakes into the mud and lets enemies break on them.',
    },
    wrecker: {
      name: 'Wrecker',
      text: 'Fast and greedy. Collects Loot to spend in the fight or turn into money afterwards, and corrodes enemies with Salt.',
    },
    ringer: {
      name: 'Bell Ringer',
      text: 'Builds up Chime until a bell strike hits all enemies. Lets cards reverberate and fade.',
    },
    pilot: {
      name: 'Pilot',
      text: 'Turns the tide when it suits her. Each change gives her Undertow, which she turns into damage or block.',
    },
    rider: {
      name: 'Rider on the White Horse',
      text: 'Lives from speed. Each card gives him Momentum for harder attacks, but whoever stands still loses it.',
    },
  },
  cards: {
    strike: { name: 'Strike', text: '{d0} damage.' },
    guard: { name: 'Guard', text: '{b0} block.' },
    spadeThrust: { name: 'Spade Thrust', text: '{d0} damage. {1} Breach.' },
    laySod: { name: 'Lay Sod', text: '{b0} block. [E:{b1} more block.]' },
    sandbags: { name: 'Sandbags', text: '{b0} block. [F:Draw 1 card.]' },
    stakeThrust: { name: 'Stake Thrust', text: '{d0} damage. Gain {1} Stakes.' },
    shoulderCharge: { name: 'Shoulder Charge', text: '{d0} damage. {b1} block.' },
    clodOfClay: { name: 'Clod of Clay', text: '{d0} damage. {1} Numb.' },
    pileDriver: { name: 'Pile Driver', text: '{d0} damage. [E:{1} Breach.]' },
    dykeInspection: { name: 'Dyke Inspection', text: '{b0} block. Draw 1 card.' },
    floodWall: { name: 'Flood Wall', text: '{b0} block. [F:{b1} more block.]' },
    sweepingBlow: { name: 'Sweeping Blow', text: '{d0} damage to all enemies.' },
    dykeBreach: { name: 'Dyke Breach', text: 'Damage equal to your block.' },
    palisade: { name: 'Palisade', text: 'Gain {0} Stakes.' },
    turf: { name: 'Turf', text: 'At the end of each turn: {0} block.' },
    lawOfTheSpade: { name: 'Law of the Spade', text: '{d0} damage. If this kills: {1} thalers.' },
    dykeOrDepart: { name: 'Dyke or Depart', text: 'All enemies: {0} Numb. {b1} block.' },
    raiseTheTerp: { name: 'Raise the Terp', text: 'Double your block.' },
    mudTrench: { name: 'Mud Trench', text: '{0} Breach. {1} Numb.' },
    stormWatch: { name: 'Storm Watch', text: '{b0} block. Next turn: 1 energy.' },
    counterPressure: {
      name: 'Counter-pressure',
      text: 'All enemies take {0} times the damage of your Stakes.',
    },
    offshoreWind: { name: 'Offshore Wind', text: '[E:{0} energy.] [F:{b1} block.]' },
    theGoldenRing: { name: 'The Golden Ring', text: 'Your block no longer expires.' },
    whiteHorseRide: {
      name: 'White Horse Ride',
      text: '{d0} damage to all. Gain block equal to the damage that gets through.',
    },
    dykeOfTheCentury: { name: 'Dyke of the Century', text: '{b0} block.' },
    dykeSacrifice: { name: 'Dyke Sacrifice', text: 'Lose 5 life. {0} energy. Draw {1} cards.' },
    solidGround: {
      name: 'Solid Ground',
      text: 'When a card gives you block: {0} damage to a random enemy.',
    },
    oakStakes: { name: 'Oak Stakes', text: '{d0} damage, {1} times. Each hit: 1 Stakes.' },
    nightWatch: {
      name: 'Night Watch',
      text: '{b0} block and 1 Stakes for each living enemy, then {b0} block.',
    },
    grapplingHook: { name: 'Grappling Hook', text: '{d0} damage. {1} Loot.' },
    throwSalt: { name: 'Throw Salt', text: '{0} Salt.' },
    shortKnife: { name: 'Short Knife', text: '{d0} damage. [E:{d1} more damage.]' },
    doubleCut: { name: 'Double Cut', text: '{d0} damage, twice.' },
    plunder: { name: 'Plunder', text: '{d0} damage. {1} Loot.' },
    brine: { name: 'Brine', text: 'All enemies: {0} Salt.' },
    duckAway: { name: 'Duck Away', text: '{b0} block. Draw 1 card.' },
    falseLight: { name: 'False Light', text: '{0} Numb. {b1} block.' },
    saltInTheWound: {
      name: 'Salt in the Wound',
      text: '{d0} damage. If the target has Salt: once more.',
    },
    kitbag: { name: 'Kitbag', text: 'Draw {0} cards. Discard 1 random card.' },
    fence: { name: 'Fence', text: 'Spend 3 Loot: {0} energy, draw {1}. Otherwise: 2 Loot.' },
    flotsam: { name: 'Flotsam', text: 'At the start of each turn: {0} Loot.' },
    smugglersPath: { name: 'Smugglers’ Path', text: '{b0} block. Spend all Loot: {1} block each.' },
    payday: { name: 'Payday', text: '{d0} damage. Spend all Loot: {1} damage each.' },
    pickle: { name: 'Pickle', text: 'Multiply the Salt on the target by {0}.' },
    causticSurf: {
      name: 'Caustic Surf',
      text: 'At the start of each turn all enemies gain {0} Salt, [F:twice as much.]',
    },
    fogBank: { name: 'Fog Bank', text: '{b0} block. [F:All enemies: {1} Numb.]' },
    ambush: { name: 'Ambush', text: '{d0} damage. [E:2 energy.]' },
    nimbleFingers: { name: 'Nimble Fingers', text: 'After every 3 cards in a turn: draw 1.' },
    keelhaul: { name: 'Keelhaul', text: '{d0} damage, 3 times.' },
    bribe: { name: 'Bribe', text: 'Spend 3 Loot: {0} Breach and {0} Numb. Otherwise: 1 Breach.' },
    rightOfWreck: {
      name: 'Right of Wreck',
      text: 'For every {0} Loot you hold: attacks deal 1 more damage.',
    },
    saltDesert: {
      name: 'Salt Desert',
      text: 'The Salt of all enemies acts {0} times at once, without going down.',
    },
    lastRaid: {
      name: 'Last Raid',
      text: '{d0} damage for each card you played this turn, including this one.',
    },
    boardAndSeize: { name: 'Board and Seize', text: '{d0} damage. If this kills: {1} thalers.' },
    blackSails: { name: 'Black Sails', text: 'At the start of each turn: 1 energy.' },
    goldFever: { name: 'Gold Fever', text: '{0} Loot. Then double your Loot.' },
    saltCrystal: {
      name: 'Salt Crystal',
      text: '{d0} damage. All enemies: {1} Salt. [F:Draw 1 card.]',
    },
    toll: { name: 'Toll', text: '{d0} damage. {1} Chime.' },
    hum: { name: 'Hum', text: '{0} Chime.' },
    clapperBlow: { name: 'Clapper Blow', text: '{d0} damage. {1} Chime.' },
    ringOut: { name: 'Ring Out', text: '{0} Chime. Draw 1 card.' },
    bronzeShield: { name: 'Bronze Shield', text: '{b0} block. {1} Chime.' },
    dissonance: { name: 'Dissonance', text: 'All enemies: {d0} damage and {1} Numb.' },
    scale: { name: 'Scale', text: '{d0} damage, 3 times.' },
    calmBeforeTheStorm: { name: 'Calm Before the Storm', text: '{b0} block. [E:{1} Chime.]' },
    echoOfTheFlood: { name: 'Echo of the Flood', text: '{d0} damage. [F:Once more.]' },
    vespers: { name: 'Vespers', text: '{b0} block. Heal {1}.' },
    deathKnell: { name: 'Death Knell', text: '{d0} damage. If this kills: 6 Chime.' },
    reverberation: { name: 'Reverberation', text: 'Your next card is played twice.' },
    stormBells: { name: 'Storm Bells', text: '{d0} damage to all. {1} Chime.' },
    resonance: { name: 'Resonance', text: 'Bell strikes deal {0} more damage.' },
    hourBell: { name: 'Hour Bell', text: 'At the start of each turn: {0} Chime.' },
    canon: { name: 'Canon', text: 'Draw {0} cards. {1} Chime.' },
    bronzeSkin: { name: 'Bronze Skin', text: 'Each bell strike: {0} block.' },
    wardingWords: { name: 'Warding Words', text: '{0} Ward. {b1} block.' },
    fallSilent: { name: 'Fall Silent', text: '{b0} block. Use up all Chime: {1} block each.' },
    bellCasting: { name: 'Bell Casting', text: 'Upgrade all cards in your hand for this fight.' },
    ghostChoir: { name: 'Ghost Choir', text: 'Take {0} Notes into your hand.' },
    tideSong: { name: 'Tide Song', text: 'The tide turns. {0} Chime.' },
    hora: { name: 'Hora', text: 'Trigger {0} bell strikes.' },
    requiem: { name: 'Requiem', text: 'All enemies: {d0} damage, and {1} for each faded card.' },
    eternalTone: { name: 'Eternal Tone', text: 'The first card of each turn is played twice.' },
    twelveStrokes: { name: 'Twelve Strokes', text: '{d0} damage to random enemies, {1} times.' },
    memento: {
      name: 'Memento',
      text: 'Take 1 Note into your hand. Whenever a card fades: {0} Chime.',
    },
    note: { name: 'Note', text: '{0} Chime.' },
    oarStroke: { name: 'Oar Stroke', text: '{d0} damage. [E:{1} more.]' },
    turnOfTheStream: { name: 'Turn of the Stream', text: '{b0} block. The tide turns.' },
    rapids: { name: 'Rapids', text: '{d0} damage. Spend all Undertow: {1} more for each.' },
    risingWater: { name: 'Rising Water', text: '{b0} block. [F:Draw 1 card.]' },
    fallingWater: { name: 'Falling Water', text: '{d0} damage. [E:{1} Breach.]' },
    soundingLine: { name: 'Sounding Line', text: 'Draw {0} card. {1} Undertow.' },
    withyStrike: { name: 'Withy Strike', text: '{d0} damage twice. [E:Once more.]' },
    heaveTo: { name: 'Heave To', text: '{b0} block. {1} Undertow.' },
    wake: { name: 'Wake', text: '{d0} damage to all. [F:{1} block for each enemy.]' },
    castOff: { name: 'Cast Off', text: '{d0} damage. Costs 0 if the tide has turned this turn.' },
    makeFast: { name: 'Make Fast', text: '{b0} block. The tide stays 1 turn longer.' },
    slackWater: { name: 'Slack Water', text: 'The tide turns. Draw {0} cards.' },
    undercurrent: {
      name: 'Undercurrent',
      text: '{b0} block. Spend all Undertow: {1} more for each.',
    },
    crossSea: { name: 'Cross Sea', text: '{d0} damage to all. [F:Then the tide turns.]' },
    pentUpWater: { name: 'Pent-up Water', text: '{0} Undertow. The tide stays {1} turns longer.' },
    shoal: { name: 'Shoal', text: '{0} Breach. [E:{1} Numb.]' },
    pilotage: { name: 'Pilotage', text: 'Spend up to {0} Undertow: 1 energy for every 2.' },
    counterCurrent: {
      name: 'Countercurrent',
      text: '{d0} damage, {1} more for each turn of the tide in this fight.',
    },
    localWaters: { name: 'Local Waters', text: 'When the tide turns: {0} block.' },
    secondStream: { name: 'Second Stream', text: 'When the tide turns: {0} more Undertow.' },
    breakers: { name: 'Breakers', text: 'When the tide turns: {0} damage to all.' },
    maelstrom: {
      name: 'Maelstrom',
      text: '{d0} damage to all. Spend all Undertow: {1} more for each.',
    },
    neapTide: { name: 'Neap Tide', text: 'This turn, cards work as at ebb and flood at once.' },
    moonTurn: { name: 'Turn of the Moon', text: 'The tide turns twice. Draw {0} cards.' },
    throughTheStorm: {
      name: 'Through the Storm',
      text: '{d0} damage. Costs 1 less for each turn of the tide in this fight.',
    },
    mistressOfTheTide: {
      name: 'Mistress of the Tide',
      text: 'Once per turn, you can turn the tide.',
    },
    homePort: {
      name: 'Home Port',
      text: 'Your block does not expire entirely: {0} remain for each Undertow.',
    },
    cropStroke: { name: 'Riding Crop', text: '{d0} damage. [G:{1} more.]' },
    trotOn: { name: 'Trot On', text: '{b0} block. {1} Momentum.' },
    rideUp: { name: 'Ride Up', text: '{d0} damage.' },
    hoofbeat: { name: 'Hoofbeat', text: '{d0} damage twice.' },
    stayInTheSaddle: { name: 'Stay in the Saddle', text: '{b0} block. [G:Draw 1 card.]' },
    dykeCrest: { name: 'Dyke Crest', text: '{b0} block, 1 more for each Momentum.' },
    flankRide: { name: 'Flank Ride', text: '{d0} damage to all.' },
    callOut: { name: 'Call Out', text: 'Draw {0} card. {1} Momentum.' },
    glancingBlow: { name: 'Glancing Blow', text: '{d0} damage. [G:{1} Breach.]' },
    swerve: { name: 'Swerve', text: '{b0} block. {1} Momentum.' },
    pursue: {
      name: 'Pursue',
      text: '{d0} damage. Costs 0 if you have already played 3 cards this turn.',
    },
    drawRein: { name: 'Draw Rein', text: '{b0} block. Spend all Momentum: {1} more for each.' },
    whipCrack: { name: 'Crack of the Whip', text: 'All enemies: {0} Numb. [G:Also {1} Breach.]' },
    rideDown: { name: 'Ride Down', text: '{d0} damage. Momentum counts {1} times.' },
    catchBreath: {
      name: 'Catch Breath',
      text: '{b0} block. Next turn: 1 energy. You keep all Momentum this time.',
    },
    overTheDitch: { name: 'Over the Ditch', text: '{b0} block. Draw {1} cards.' },
    aboutTurn: {
      name: 'About Turn',
      text: '{0} Momentum. Discard your hand and draw as many cards.',
    },
    thunderingHooves: {
      name: 'Thundering Hooves',
      text: '{0} damage to all for each card this turn (at most 10), without Momentum.',
    },
    firmSeat: { name: 'Firm Seat', text: 'Your third card each turn gives {0} block.' },
    spray: {
      name: 'Spray',
      text: 'At the end of each turn: damage to all equal to your Momentum.',
    },
    digInTheSpurs: { name: 'Dig In the Spurs', text: 'Lose 2 life. {0} Momentum. Draw {1}.' },
    overTheDyke: {
      name: 'Over the Dyke',
      text: '{d0} damage. Costs 1 less for every 2 cards you have played this turn.',
    },
    oneWithTheHorse: {
      name: 'One with the Horse',
      text: '{0} Momentum. The Gallop already begins at 3 Momentum.',
    },
    tireless: { name: 'Tireless', text: 'At the end of the turn you only lose 2 Momentum.' },
    raceTheFlood: { name: 'Race the Flood', text: 'Draw {0} cards. 1 energy. [G:1 more energy.]' },
    intoTheBreach: {
      name: 'Into the Breach',
      text: 'Lose 4 life. {d0} damage. Spend all Momentum: {1} more for each.',
    },
    lastOnTheDyke: { name: 'Last on the Dyke', text: '{b0} block, {1} more for each Momentum.' },
    lanternLight: { name: 'Lantern Light', text: 'Draw {0} cards.' },
    turnOfTheTide: { name: 'Turn of the Tide', text: 'The tide turns. Draw {0}.' },
    sailorsYarn: {
      name: 'Sailor’s Yarn',
      text: 'Take a random card of your class into your hand. It costs 0.',
    },
    atAnchor: { name: 'At Anchor', text: '{b0} block. Next turn: draw 1 more card.' },
    stonesThrow: { name: 'Stone’s Throw', text: '{d0} damage.' },
    carawaySchnapps: { name: 'Caraway Schnapps', text: 'Heal {0}.' },
    squall: { name: 'Squall', text: '{d0} damage to all. [F:Once more.]' },
    compass: { name: 'Compass', text: 'When the tide turns: draw {0}.' },
    mudflatWalker: { name: 'Mudflat Walker', text: '[E:Attacks deal {0} more damage.]' },
    seaLegs: { name: 'Sea Legs', text: '[F:Cards give {0} more block.]' },
    springTide: {
      name: 'Spring Tide',
      text: '{d0} damage to all. The flood comes and stays for 3 turns.',
    },
    furyOfTheSea: { name: 'Fury of the Sea', text: '{0} Strength.' },
    eyeOfTheStorm: { name: 'Eye of the Storm', text: '{b0} block. {1} Strength and {1} Footing.' },
    driftNet: {
      name: 'Drift Net',
      text: '{b0} block. Take a random card from the discard pile into your hand.',
    },
    bowWave: { name: 'Bow Wave', text: '{d0} damage. [F:{b1} block.]' },
    sandbank: { name: 'Sandbank', text: '{b0} block. [E:1 energy.]' },
    dropBallast: {
      name: 'Drop Ballast',
      text: '{b0} block. All Burdens in your hand fade: draw {1} for each.',
    },
    twoFaces: { name: 'Two Faces', text: '[E:{d0} damage.] [F:{b1} block.]' },
    driftwoodClub: {
      name: 'Driftwood Club',
      text: '{d0} damage, 1 more for each driftwood you own (at most 10).',
    },
    overboard: { name: 'Overboard', text: 'A random card in your hand fades. Draw {0} cards.' },
    beachFire: { name: 'Beach Fire', text: 'Whenever a card fades: {0} block.' },
    allHandsOnDeck: {
      name: 'All Hands on Deck',
      text: '{d0} damage for each other card in your hand.',
    },
    callAcrossTheFlats: {
      name: 'Call Across the Flats',
      text: 'Your companions are ready again at once. Draw {0} card.',
    },
    lastLight: { name: 'Last Light', text: '{b0} block. At half life or less: {b1} more block.' },
    lunarPull: { name: 'Lunar Pull', text: 'When the tide turns: {0} Strength.' },
    mud: { name: 'Mud', text: 'Cannot be played. Only for this fight.' },
    wetBoots: { name: 'Wet Boots', text: 'No effect. Only for this fight.' },
    regret: {
      name: 'Regret',
      text: 'Cannot be played. In your hand at the end of the turn: lose 2 life.',
    },
    oldDebt: { name: 'Old Debt', text: 'Cannot be played.' },
    homesickness: { name: 'Homesickness', text: 'No effect.' },
  },
  status: {
    strength: { name: 'Strength', text: 'Attacks deal 1 more damage per point.' },
    footing: { name: 'Footing', text: 'Cards give 1 more block per point.' },
    breach: {
      name: 'Breach',
      text: 'Takes 50% more damage from attacks. Goes down by 1 each turn.',
    },
    numb: { name: 'Numb', text: 'Deals 25% less damage. Goes down by 1 each turn.' },
    brittle: { name: 'Brittle', text: 'Cards give 25% less block. Goes down by 1 each turn.' },
    salt: {
      name: 'Salt',
      text: 'Loses that much life at the start of the turn, ignoring block. Then goes down by 1.',
    },
    stakes: { name: 'Stakes', text: 'Attackers take that much damage for each hit.' },
    ward: { name: 'Ward', text: 'Cancels the next harmful status.' },
    mending: {
      name: 'Mending',
      text: 'Heals that much at the start of the turn. Then goes down by 1.',
    },
    turf: { name: 'Turf', text: 'Block at the end of each turn.' },
    goldenRing: { name: 'Golden Ring', text: 'Block does not expire.' },
    reserve: { name: 'Reserve', text: 'Additional energy next turn.' },
    foresight: { name: 'Foresight', text: 'Draws more cards next turn.' },
    solidGround: { name: 'Solid Ground', text: 'Block from cards hurts a random enemy.' },
    flotsam: { name: 'Flotsam', text: 'Loot at the start of each turn.' },
    surf: {
      name: 'Caustic Surf',
      text: 'All enemies gain Salt each turn, twice as much at flood.',
    },
    nimble: { name: 'Nimble Fingers', text: 'After every 3 cards in a turn: draw 1.' },
    wreckRight: { name: 'Right of Wreck', text: 'For every that much Loot: 1 more attack damage.' },
    blackSails: { name: 'Black Sails', text: 'Additional energy each turn.' },
    reverb: { name: 'Reverberation', text: 'The next card is played twice.' },
    resonance: { name: 'Resonance', text: 'Bell strikes deal more damage.' },
    hourBell: { name: 'Hour Bell', text: 'Chime at the start of each turn.' },
    bronzeSkin: { name: 'Bronze Skin', text: 'Block with each bell strike.' },
    eternalTone: { name: 'Eternal Tone', text: 'The first card of each turn is played twice.' },
    memento: { name: 'Memento', text: 'Chime when a card fades.' },
    beachFire: { name: 'Beach Fire', text: 'Block when a card fades.' },
    lunarPull: { name: 'Lunar Pull', text: 'Strength when the tide turns.' },
    compass: { name: 'Compass', text: 'Draws cards when the tide turns.' },
    flatsWalker: { name: 'Mudflat Walker', text: 'More attack damage at ebb.' },
    seaLegs: { name: 'Sea Legs', text: 'More block at flood.' },
    localWaters: { name: 'Local Waters', text: 'Block when the tide turns.' },
    secondStream: { name: 'Second Stream', text: 'More Undertow when the tide turns.' },
    breakers: { name: 'Breakers', text: 'Damage to all enemies when the tide turns.' },
    neapTide: { name: 'Neap Tide', text: 'This turn, cards work as at ebb and flood at once.' },
    mistressOfTheTide: {
      name: 'Mistress of the Tide',
      text: 'You can turn the tide once per turn.',
    },
    homePort: {
      name: 'Home Port',
      text: 'At the start of each turn, you keep this much block for each Undertow.',
    },
    firmSeat: { name: 'Firm Seat', text: 'Block for the third card each turn.' },
    spray: { name: 'Spray', text: 'At the end of the turn, your Momentum hits all enemies.' },
    catchBreath: { name: 'Catch Breath', text: 'You keep all Momentum at the end of this turn.' },
    oneWithTheHorse: {
      name: 'One with the Horse',
      text: 'The Gallop already begins at 3 Momentum.',
    },
    tireless: { name: 'Tireless', text: 'At the end of the turn you only lose 2 Momentum.' },
  },
  relics: {
    heirloomSpade: { name: 'Heirloom Spade', text: 'Start each fight with 8 block and 1 Stakes.' },
    wreckersLamp: {
      name: 'Wrecker’s Lamp',
      text: 'Start each fight with 2 Loot, 5 block and 1 additional card. All enemies gain 1 Numb.',
    },
    tuningFork: { name: 'Tuning Fork', text: 'Start each fight with 3 Chime and 8 block.' },
    soundingPole: { name: 'Sounding Pole', text: 'Start each fight with 4 Undertow and 10 block.' },
    silverSpur: { name: 'Silver Spur', text: 'Start each fight with 2 Momentum and 5 block.' },
    amber: { name: 'Amber', text: 'After each fight: heal 4.' },
    horseshoe: { name: 'Horseshoe', text: 'Start each fight with 1 Strength.' },
    whalebone: { name: 'Whalebone', text: 'Start each fight with 1 Footing.' },
    conch: { name: 'Conch', text: 'Start of the fight: all enemies gain 1 Breach.' },
    potOfTar: { name: 'Pot of Tar', text: 'Every third turn: 8 block.' },
    seaChest: { name: 'Sea Chest', text: '120 thalers at once.' },
    shipsBiscuit: { name: 'Ship’s Biscuit', text: '10 maximum life at once.' },
    tideClock: { name: 'Tide Clock', text: 'When the tide turns: 4 block.' },
    gullFeather: { name: 'Gull Feather', text: 'In the first turn: draw 2 more cards.' },
    rustyNail: { name: 'Rusty Nail', text: 'Start of the fight: 3 Stakes.' },
    saltBarrel: { name: 'Salt Barrel', text: 'Start of the fight: all enemies gain 3 Salt.' },
    ironHand: { name: 'Iron Hand', text: 'Every tenth attack deals double damage.' },
    foghorn: { name: 'Foghorn', text: 'When the flood comes: all enemies gain 1 Numb.' },
    sandpiper: { name: 'Sandpiper', text: 'When the ebb comes: draw 1 card and gain 1 energy.' },
    caulkingHammer: { name: 'Caulking Hammer', text: 'Play 3 attacks in one turn: 1 Strength.' },
    trainOilLamp: {
      name: 'Train Oil Lamp',
      text: 'When a fight reaches its fourth turn: 2 energy.',
    },
    coralComb: { name: 'Coral Comb', text: 'Each time you play a Power: draw 1.' },
    hagStone: { name: 'Hag Stone', text: 'The first time you lose life in a fight: 12 block.' },
    boneDice: { name: 'Bone Dice', text: 'Card rewards show 1 more card.' },
    dykeLedger: {
      name: 'Dyke Ledger',
      text: 'If you have no block at the end of the turn: 7 block.',
    },
    brassButton: {
      name: 'Brass Button',
      text: 'When you defeat an enemy: 1 energy and 5 thalers.',
    },
    deadMansLantern: {
      name: 'Dead Man’s Lantern',
      text: 'The first time you die in a chapter, you rise again with 40% life.',
    },
    churchSilver: {
      name: 'Church Silver',
      text: 'For every 100 thalers you own: 1 Strength at the start of the fight (at most 4).',
    },
    heartOfTheSea: { name: 'Heart of the Sea', text: 'At flood you draw 1 more card each turn.' },
    parishBookOf1362: {
      name: 'Parish Book of 1362',
      text: 'Start of the fight: 2 Ward and 2 Mending.',
    },
    stormGlass: {
      name: 'Storm Glass',
      text: 'Each fight starts with 2 Strength, but also with 1 Breach on you.',
    },
    klabautermann: { name: 'Klabautermann', text: 'The first card of each fight is played twice.' },
    crownOfMud: {
      name: 'Crown of Mud',
      text: '1 more energy per turn. All enemies have 1 Strength.',
    },
    shipsWheel: {
      name: 'Ship’s Wheel',
      text: '1 more energy per turn. You can no longer rest at campfires.',
    },
    shroud: { name: 'Shroud', text: 'Draw 2 more cards each turn. Your maximum life drops by 15.' },
    sealOfEdomsharde: {
      name: 'Seal of Edomsharde',
      text: '1 more energy per turn. Fights no longer bring you thalers.',
    },
    sunkenAnvil: { name: 'Sunken Anvil', text: 'Upgrade 6 random cards at once.' },
    moonstone: { name: 'Moonstone', text: 'Each turn in which the tide turns: 2 energy.' },
    eyeOfTheDeep: { name: 'Eye of the Deep', text: '30 maximum life. Heal 6 after each fight.' },
    biikeEmber: {
      name: 'Biike Ember',
      text: 'If it is ebb at the start of your turn: 4 damage to all enemies.',
    },
    bailiffsStaff: { name: 'Staff of the Beach Bailiff', text: 'When the tide turns: 1 Strength.' },
    ringOfTheNameless: {
      name: 'Ring of the Nameless',
      text: 'If you have at most half your life at the start of your turn: 6 block.',
    },
  },
  brews: {
    doubleGrain: { name: 'Double Grain', text: '3 Strength in this fight.' },
    stiffGrog: { name: 'Stiff Grog', text: 'Heal 20% of your life.' },
    teaPunch: { name: 'Tea Punch', text: '2 energy.' },
    codLiverOil: { name: 'Cod Liver Oil', text: '18 block.' },
    squidInk: { name: 'Squid Ink', text: 'All enemies: 3 Numb.' },
    jellyfishJuice: { name: 'Jellyfish Juice', text: 'All enemies: 9 Salt.' },
    powderFlask: { name: 'Powder Flask', text: '22 damage to all enemies.' },
    bottledFlood: { name: 'Bottled Flood', text: 'The tide turns. Draw 3 cards.' },
  },
  companions: {
    nisPuk: {
      name: 'Nis Puk',
      text: 'Draw 2 cards.',
      about: 'A house goblin in a red cap. All he wants is porridge with butter.',
    },
    wiebke: {
      name: 'Wiebke, mudflat guide',
      text: 'The tide turns. 5 block.',
      about: 'On first-name terms with every tideway.',
    },
    ole: {
      name: 'Ole, blacksmith',
      text: 'Block: 8 plus 4 per chapter.',
      about: 'Talks little. Hammers a lot.',
    },
    momme: {
      name: 'Momme, seal',
      text: 'All enemies: 1 Numb and 1 Breach.',
      about: 'Has a look that makes even ghosts hesitate.',
    },
    ekke: {
      name: 'Ekke Nekkepenn',
      text: 'All enemies take 6 damage per chapter.',
      about: 'The merman of the legends. Only follows those who respect the sea.',
    },
    hark: {
      name: 'Pastor Hark',
      text: 'Removes your harmful statuses. 1 Ward, heal 3.',
      about: 'Preaches against the wind, and sometimes the wind listens.',
    },
    piet: {
      name: 'Piet, hallig stork',
      text: 'Fetches 1 random card from your discard pile. 1 energy.',
      about: 'An oystercatcher. Brings everything back, just not always the right thing.',
    },
    gesche: {
      name: 'Gesche Thedsen, merchant',
      text: 'Discard your hand and draw as many cards.',
      about: 'Trades in everything. Most recently in seats on a boat.',
    },
    jelle: {
      name: 'Jelle with the flute',
      text: 'The tide stays as it is for 2 more turns.',
      about: 'Plays against the wind. So far it is a draw.',
    },
  },
  buildings: {
    smithy: { name: 'Smithy', text: 'At every stop on the terp: upgrade 2 cards.' },
    chapel: { name: 'Chapel', text: 'At every stop on the terp: remove 1 card.' },
    smokehouse: { name: 'Smokehouse', text: '15 maximum life at once, healed.' },
    beacon: { name: 'Beacon', text: 'Start each fight with 1 more energy.' },
    netHut: { name: 'Net Hut', text: 'Draw 2 more cards in the first turn.' },
    herbGarden: { name: 'Herb Garden', text: 'After each fight: heal 4.' },
    generalStore: { name: 'General Store', text: 'Merchants charge 30% less.' },
    sluice: { name: 'Sluice', text: 'Once per fight you can turn the tide.' },
    boathouse: { name: 'Boathouse', text: 'Two companions join you instead of one.' },
    boardwalk: { name: 'Boardwalk', text: 'Twice per chapter: go to any place in the next row.' },
  },
  omens: {
    racingTides: {
      name: 'Racing Tides',
      text: 'The tide turns every turn. You start with a Tide Clock.',
    },
    denseFog: {
      name: 'Dense Fog',
      text: 'You see no intentions in the first turn of a fight. Fights bring 50% more thalers.',
    },
    leanYear: {
      name: 'Lean Year',
      text: 'Resting heals only half as much. You start with 200 more thalers.',
    },
    oldDebts: { name: 'Old Debts', text: 'Two Burdens in your deck. In return, a rare relic.' },
    fullNets: {
      name: 'Full Nets',
      text: 'You start with 4 more random cards. Rewards show 1 more card.',
    },
    breedingSeason: {
      name: 'Breeding Season',
      text: 'Monsters have 20% more life, but leave two relics behind.',
    },
    barrenCoast: {
      name: 'Barren Coast',
      text: 'Two Strikes and two Guards are missing. No merchant takes cards off you.',
    },
    buildingSeason: {
      name: 'Building Season',
      text: 'You find twice as much driftwood, but 30% fewer thalers.',
    },
  },
  storms: [
    'Calm sea',
    'Monsters have 15% more life',
    'Enemies deal 8% more damage',
    '25% fewer thalers',
    'You start with Homesickness in your deck',
    'Bosses have 15% more life',
    'Between chapters you heal only 60%',
    'One lantern fewer',
    'All enemies: 10% more life and damage',
  ],
  enemies: {
    shoreCrab: { name: 'Shore Crab', moves: ['Pinch', 'Shell up'] },
    lugworm: { name: 'Lugworm', moves: ['Rear up', 'Spit mud'] },
    stormGull: { name: 'Storm Gull', moves: ['Dive', 'Screech'] },
    lionsManeJelly: { name: 'Lion’s Mane Jelly', moves: ['Sting', 'Pulse'] },
    gonger: { name: 'Gonger', moves: ['Cold hand', 'Lament', 'Grasp'] },
    oldEdibleCrab: { name: 'Old Edible Crab', moves: ['Hold tight', 'Close shell', 'Scissor cut'] },
    lostWalker: { name: 'The Lost Walker', moves: ['Walk in circles', 'Drag', 'Cry for help'] },
    mudPrince: {
      name: 'The Mud Prince',
      moves: ['Mud sling', 'Swell', 'Devour', 'Flow apart', 'Maelstrom', 'Devour', 'Harden'],
    },
    dykeRat: { name: 'Dyke Rat', moves: ['Gnaw', 'Undermine', 'Bite'] },
    plunderer: { name: 'Plunderer', moves: ['Sabre', 'Cover', 'Spur on'] },
    saltWitch: { name: 'Salt Witch', moves: ['Curse', 'Salt spike', 'Healing brew'] },
    drownedOx: { name: 'Drowned Ox', moves: ['Snort', 'Horns', 'Trample'] },
    tidewayEel: { name: 'Tideway Eel', moves: ['Coil', 'Lash'] },
    riderOnTheWhiteHorse: {
      name: 'The Rider on the White Horse',
      moves: ['Ride up', 'Hooves', 'Crack of the whip'],
    },
    skeletonHorse: {
      name: 'The Skeleton of Jevershallig',
      moves: ['Rear up', 'Hooves', 'Bone kick'],
    },
    burrowerKing: { name: 'Burrower King', moves: ['Call the pack', 'Gnaw through', 'Frenzy'] },
    stormMother: {
      name: 'The Storm Mother',
      moves: [
        'Gusts',
        'Pile up clouds',
        'Lightning',
        'Wall of rain',
        'Storm surge',
        'Hail',
        'Eye of the storm',
        'Thunderclap',
      ],
    },
    drownedSailor: { name: 'Drowned Sailor', moves: ['Boarding axe', 'Shanty', 'Anchor chain'] },
    giantClam: { name: 'Giant Clam', moves: ['Snap shut', 'Close', 'Pearl shot'] },
    stingray: { name: 'Stingray', moves: ['Sting', 'Burrow', 'Burst out'] },
    youngKraken: { name: 'Young Kraken', moves: ['Tentacles', 'Ink', 'Strangle'] },
    privateerCaptain: { name: 'Privateer Captain', moves: ['Command', 'Pistol', 'Rapier'] },
    figurehead: { name: 'The Figurehead', moves: ['Song', 'Ram', 'Splinters', 'Hardwood'] },
    diver: { name: 'The Diver', moves: ['Catch breath', 'Lead boot', 'Harpoon'] },
    motherOfWrecks: {
      name: 'Mother of Wrecks',
      moves: [
        'Tentacles',
        'Sea of ink',
        'Crush',
        'Armour of wrecks',
        'Brood',
        'All arms',
        'Whirlpool',
        'Crush',
      ],
    },
    beachBailiff: {
      name: 'The Beach Bailiff',
      moves: ['Beach toll', 'Seizure', 'Boathook', 'Clear the beach'],
    },
    bogOak: { name: 'Bog Oak', moves: ['Roots', 'Bark', 'Branch blow'] },
    willOTheWisp: { name: 'Will-o’-the-Wisp', moves: ['Dazzle', 'Burn', 'Lure'] },
    bogBody: { name: 'Bog Body', moves: ['Noose', 'Memory', 'Embrace'] },
    antlerGhost: { name: 'Antler Ghost', moves: ['Paw the ground', 'Antlers', 'Charge'] },
    leech: { name: 'Leech', moves: ['Suck', 'Latch on'] },
    rootWoman: { name: 'The Root Woman', moves: ['Sprout', 'Thorn lash', 'Crush', 'Bloom'] },
    wolfOfStrand: { name: 'The Wolf of Strand', moves: ['Howl', 'Tear', 'Throat bite'] },
    monkInTheMire: {
      name: 'The Monk in the Mire',
      moves: [
        'Litany',
        'Scourge',
        'Confession',
        'Judgement',
        'Black mass',
        'Anathema',
        'Scourge',
        'Fall to hell',
      ],
    },
    drownedGuard: { name: 'Drowned Guard', moves: ['Halberd', 'Shield wall', 'Thrust'] },
    facelessMerchant: {
      name: 'Faceless Merchant',
      moves: ['Promissory note', 'Greed', 'Settling up'],
    },
    choirOfTheDrowned: { name: 'Choir of the Drowned', moves: ['Kyrie', 'Crescendo', 'Amen'] },
    towerEel: { name: 'Tower Eel', moves: ['Entwine', 'Lightning strike', 'Shed skin'] },
    organ: { name: 'The Organ', moves: ['All stops', 'Deep note', 'Tutti', 'Prelude'] },
    hangmanOfRungholt: { name: 'The Hangman of Rungholt', moves: ['Sharpen', 'Axe', 'Chain'] },
    blankeHans: {
      name: 'Blanke Hans',
      moves: [
        'Breaker',
        'Crest',
        'Run up',
        'Undertow',
        'Great drowning',
        'Surf',
        'Ground swell',
        'Ebb current',
      ],
    },
    dykeLordOfRungholt: {
      name: 'The Dyke Lord of Rungholt',
      moves: ['Tithe', 'City wall', 'Sceptre', 'Guards!', 'Pride', 'Defiance', 'Edict', 'Sceptre'],
    },
    voiceBeneathTheTower: {
      name: 'The Voice Beneath the Tower',
      moves: [
        'First stroke',
        'Reverberation',
        'Boom',
        'Swell',
        'Midnight',
        'Cracked',
        'Grave knell',
        'Memory',
      ],
    },
    townGuard: { name: 'Town Guard', moves: ['Halberd', 'Shield wall', 'Thrust'] },
    merchantOfRungholt: { name: 'Merchant', moves: ['Promissory note', 'Greed', 'Settlement'] },
    cantor: { name: 'Cantor', moves: ['Kyrie', 'Crescendo', 'Amen'] },
    reveller: { name: 'Reveller', moves: ['Throw a jug', 'One more', 'Stagger'] },
    leapingWave: { name: 'Leaping Wave', moves: ['Break', 'Backwash', 'Swell'] },
    sowInNightcap: {
      name: 'The Sow in the Nightcap',
      moves: ['Root about', 'Back to bed', 'Run through the room', 'Grunt'],
    },
    tideGate: {
      name: 'The Tide Gate',
      moves: ['Give way', 'Let in the sea', 'Slam', 'Creak'],
    },
    bellFounder: {
      name: 'The Bell Founder',
      moves: [
        'Stoke the fire',
        'Hot bronze',
        'Hammering',
        'The great hammer',
        'Sound the alarm',
        'Close the mould',
        'Glowing slag',
        'The last stroke',
      ],
    },
  },
  chapters: [
    'The Tidal Flats',
    'The Halligen',
    'The Field of Wrecks',
    'The Sunken Forest',
    'Rungholt',
  ],
  lastNight: {
    name: 'The Last Night',
    fork: 'A bell strikes thirteen. On the way to the forest stands a gate that was not there yesterday. Behind it there is a smell of beer and fresh bread, and someone is laughing. It is the 16th of January 1362.',
    morning:
      'The water closes over the town, and over you. When it lets go of you, six hundred years have passed. Before you lie the same gables, the same alleys, the same tower. At the town gate waits a man in gold, soaked to the bone.\n\n“I am the Dyke Lord,” he says. “Help me strike the bell one last time. Then the sea will obey for ever.” Behind you, very far away, a roar begins.',
    water: [
      {
        name: 'Water: at the dyke',
        text: 'It still holds. The water rises on your way through the town.',
      },
      { name: 'Water: in the alleys', text: 'Fights begin at flood.' },
      {
        name: 'Water: at the church door',
        text: 'Fights begin at flood. It lasts one turn longer, and ebb only a single one.',
      },
    ],
    traces: {
      gesche: 'One stall is empty. The sign still says “Thedsen”.',
      jelle: 'A clay flute is stuck between two stones. The wind still knows three notes.',
    },
  },
  prologue:
    'In January 1362 the great flood took the town of Rungholt. Ever since, people on the Halligen say, you can hear its bells when the sea is calm.\n\nTonight the sea has gone. Not as it does at every ebb. It is gone as far as the horizon, and the bells are ringing louder than ever before. Everyone here knows what that means: whatever draws back so far comes back higher.\n\nYou take three lanterns and walk out. Somewhere out there, Rungholt lies dry. And somebody is ringing.',
  events: {
    tideway: {
      title: 'A tideway blocks the path',
      text: 'The water is narrow, but fast. On the far side lies a chest, broken open.',
      choices: [
        {
          label: 'Wade through',
          hint: 'Lose 8 life, 70 thalers',
          outcomes: ['The current pulls off one of your boots. The thalers are real.'],
        },
        {
          label: 'Wait for the ebb',
          hint: 'Heal 10',
          outcomes: ['You sit in the sand and eat bread. Waiting has rarely been so sensible.'],
        },
      ],
    },
    porridge: {
      title: 'Someone has eaten the porridge',
      text: 'A creature sits at your camp, barely knee-high, in a red cap. “There was no butter in it,” it says reproachfully.',
      choices: [
        {
          label: 'Find some butter',
          hint: '40 thalers. Nis Puk joins you.',
          outcomes: ['He counts the flakes of butter. Then he climbs into your hood.'],
        },
        {
          label: 'Chase him away',
          hint: 'A random card is upgraded',
          outcomes: [
            'He vanishes in a huff. In the morning your tools are polished bright, though with your shirt.',
          ],
        },
      ],
    },
    footprints: {
      title: 'Footprints on the flats',
      text: 'A woman stands barefoot in the mud and listens. “Wrong way,” she says without turning round. “Unless you want to die, then it is right.”',
      choices: [
        {
          label: 'Ask her to guide you',
          hint: 'Wiebke joins you',
          outcomes: ['“Ten paces behind me. And no singing.”'],
        },
        {
          label: 'Ask for a short cut',
          hint: '4 driftwood, 30 thalers',
          outcomes: ['The path leads past a smashed jetty. You take what you can carry.'],
        },
      ],
    },
    altar: {
      title: 'An altar of flotsam',
      text: 'Someone has built an altar from planks, bottles and bones. It is warm.',
      choices: [
        {
          label: 'Sacrifice a card',
          hint: 'Remove 1 card',
          outcomes: ['The flame takes what you give.'],
        },
        {
          label: 'Sacrifice blood',
          hint: 'Lose 12 life, gain a relic',
          outcomes: [
            'The altar drinks. Suddenly something lies among the bones that was not there before.',
          ],
        },
        { label: 'Walk on', hint: '', outcomes: ['Behind you the fire goes out.'] },
      ],
    },
    sealedChest: {
      title: 'A sealed chest',
      text: 'The seal shows a tower. Something knocks inside, very politely.',
      choices: [
        {
          label: 'Open it',
          hint: 'A relic. Perhaps also a Burden.',
          outcomes: [
            'A treasure and a promissory note. Your name is now at the bottom of it.',
            'Only a crab. It leaves, and the treasure is yours.',
          ],
        },
        {
          label: 'Sell it as it is',
          hint: '60 thalers',
          outcomes: ['The buyer asks no questions. The chest knocks after him.'],
        },
      ],
    },
    freshWater: {
      title: 'Fresh water',
      text: 'A well in the middle of all the salt, and its water is sweet. Coins glitter at the bottom.',
      choices: [
        {
          label: 'Drink',
          hint: 'Heal 25% of your life',
          outcomes: ['It tastes of rain and of home.'],
        },
        {
          label: 'Take the coins',
          hint: '90 thalers, Homesickness enters your deck',
          outcomes: ['Every coin was a wish. You hear them for a while yet.'],
        },
        {
          label: 'Throw in a coin yourself',
          hint: '25 thalers for 5 maximum life',
          outcomes: ['You tell no one what you wished for.'],
        },
      ],
    },
    forge: {
      title: 'The forge in the hull',
      text: 'A forge burns inside a capsized ship. The smith has no eyes, but good hands.',
      choices: [
        {
          label: 'Give him work',
          hint: '50 thalers: upgrade 2 cards',
          outcomes: ['“Hold still,” he says, and means the iron.'],
        },
        {
          label: 'Hammer it yourself',
          hint: 'Lose 5 life, upgrade 1 card',
          outcomes: ['Crooked, but sharp.'],
        },
      ],
    },
    deadGamblers: {
      title: 'Cards with the dead',
      text: 'Three drowned men sit around a barrel. The fourth seat is free. “Stake’s fifty,” bubbles the fat one.',
      choices: [
        {
          label: 'Join in',
          hint: 'Stake 50 thalers, with luck get 140 back',
          outcomes: [
            'You win. They clap, it sounds like wet sails.',
            'You lose. “Again tomorrow,” says the fat one. He has been saying it for a long time.',
          ],
        },
        {
          label: 'Play for a card',
          hint: 'Swap a random card for a rare one',
          outcomes: ['{0} stays on the barrel. {1} is yours now.'],
        },
        { label: 'Decline politely', hint: '', outcomes: ['They go on shuffling.'] },
      ],
    },
    children: {
      title: 'Children on the sandbank',
      text: 'Two children are building a dyke of sand. They are wet and do not feel the cold. “Will it hold?” asks the smaller one.',
      choices: [
        {
          label: 'Help them build',
          hint: 'Coast +1, lose 1 driftwood',
          outcomes: [
            'It holds. The children run off across the flats, laughing, and leave no footprints.',
          ],
        },
        {
          label: '“The sea is coming anyway.”',
          hint: 'Sea +1',
          outcomes: ['The smaller one nods gravely. “Then we’ll build her a door.”'],
        },
        {
          label: 'Give them bread',
          hint: 'Lose 20 thalers, heal 15',
          outcomes: ['They break it into three pieces. The biggest is for you.'],
        },
      ],
    },
    pilot: {
      title: 'The pilot without a ship',
      text: '“I know every way,” says the pilot. “For a little wood I will show you one that you should remember.”',
      choices: [
        {
          label: 'Give him wood',
          hint: '4 driftwood: choose 1 of 3 uncommon cards',
          outcomes: ['He draws in the sand with his finger. You never forget it.'],
        },
        {
          label: 'Listen to him',
          hint: 'Gain a brew',
          outcomes: ['The story is long, but he keeps topping you up.'],
        },
      ],
    },
    stillPool: {
      title: 'The still pool',
      text: 'A pool as smooth as glass. Your reflection raises its hand a moment too soon.',
      choices: [
        {
          label: 'Reach in',
          hint: 'Duplicate a card',
          outcomes: ['The reflection hands something up to you.'],
        },
        {
          label: 'Smash the image',
          hint: 'Remove 1 card, lose 6 life',
          outcomes: ['Shards of water cut, too.'],
        },
      ],
    },
    peddler: {
      title: 'The woman with the tray',
      text: '“Spirits, string, destiny,” she calls out across the empty flats. She seems surprised that someone answers.',
      choices: [
        {
          label: 'Spirits',
          hint: '30 thalers for 2 brews',
          outcomes: ['Home-made. The bottles show it.'],
        },
        {
          label: 'Destiny',
          hint: '110 thalers for a relic',
          outcomes: ['“No returns,” she says.'],
        },
        { label: 'Nothing', hint: '', outcomes: ['“That’s everyone’s favourite,” she sighs.'] },
      ],
    },
    siren: {
      title: 'Singing behind the dune',
      text: 'Someone is singing your name. Very beautifully. A little too often.',
      choices: [
        {
          label: 'Follow the singing',
          hint: 'Lose 15 life, choose a rare card',
          outcomes: ['You wake up with your face in the water. At least you know the song now.'],
        },
        {
          label: 'Sing along',
          hint: 'Sea +1, heal 12',
          outcomes: ['In two parts it sounds less dangerous.'],
        },
        {
          label: 'Cover your ears',
          hint: '',
          outcomes: ['You hum something out of tune and walk faster.'],
        },
      ],
    },
    refugees: {
      title: 'A family on the run',
      text: 'A cart is stuck in the mud. On it, a cupboard, a goat and four people who cannot go on.',
      choices: [
        {
          label: 'Pull the cart free',
          hint: 'Coast +1, lose 6 life, a secret gift',
          outcomes: ['The grandmother slips you a bottle. “Not before dinner,” she says.'],
        },
        {
          label: 'Trade for the cupboard',
          hint: '5 driftwood for 30 thalers',
          outcomes: [
            'Without the cupboard the cart rolls. The goat looks at you as if it knew something.',
          ],
        },
      ],
    },
    register: {
      title: 'The register',
      text: 'A parish register, open on a stone. Today’s page is still empty. A quill lies ready.',
      choices: [
        {
          label: 'Enter your name',
          hint: 'Lose 10 maximum life, a rare relic',
          outcomes: ['The ink is warm. You are in good company now.'],
        },
        {
          label: 'Strike out a name',
          hint: 'Remove 2 cards',
          outcomes: ['Somewhere someone sighs with relief. You feel lighter.'],
        },
      ],
    },
    twelveStrokes: {
      title: 'Twelve strokes',
      text: 'The bell strikes twelve, though it is not even evening. At the thirteenth stroke, time stands still.',
      choices: [
        {
          label: 'Use the time',
          hint: 'Upgrade 2 cards',
          outcomes: [
            'You sharpen, mend and practise. Then the drop that hung in the air finishes falling.',
          ],
        },
        {
          label: 'Sleep in the silence',
          hint: 'Heal completely, Homesickness enters your deck',
          outcomes: ['You dream of a kitchen with a light on. Waking up hurts.'],
        },
      ],
    },
    twoLights: {
      title: 'Two lights',
      text: 'On the left a warm light, on the right a cold one. Both are beckoning.',
      choices: [
        {
          label: 'Follow the warm one',
          hint: 'Safe or costly',
          outcomes: [
            'A charcoal burner’s hut, and the soup is real.',
            'A will-o’-the-wisp. Of course it is a will-o’-the-wisp.',
          ],
        },
        {
          label: 'Follow the cold one',
          hint: 'Dangerous, but worth it',
          outcomes: ['A grave with a burning candle. The dead man has kept something for you.'],
        },
        {
          label: 'Stay in the dark',
          hint: '4 driftwood',
          outcomes: ['You stumble over a whole stack of planks. A kind of luck, too.'],
        },
      ],
    },
    market: {
      title: 'The market of Rungholt',
      text: 'The stalls are laid, the traders smile, and no one is breathing. Everything costs the same: something of you.',
      choices: [
        {
          label: 'Pay with strength',
          hint: '12 maximum life for 2 relics',
          outcomes: ['They wrap everything in seaweed.'],
        },
        {
          label: 'Pay with gold',
          hint: 'All thalers: heal completely, upgrade 3 cards',
          outcomes: ['For the first time in centuries, the till rings.'],
        },
        {
          label: 'Overturn everything',
          hint: 'Coast +1 or Sea +1, whichever weighs more with you',
          outcomes: ['The traders watch you go. One applauds.'],
        },
      ],
    },
    lookout: {
      title: 'The old lookout',
      text: 'A ladder of whalebone leads up to a scaffold. You should be able to see far from up there.',
      choices: [
        {
          label: 'Climb up',
          hint: 'May work: a choice of 2 relics. May go wrong.',
          outcomes: [
            'You see Rungholt. And two things that someone forgot up there.',
            'The seventh rung was not one.',
          ],
        },
        {
          label: 'Dismantle the scaffold',
          hint: '5 driftwood',
          outcomes: ['Good wood. The view would only have frightened you.'],
        },
      ],
    },
    ownGrave: {
      title: 'A grave with your name',
      text: 'The stone is old, the name is yours. The date has weathered away, but the flowers are fresh.',
      choices: [
        {
          label: 'Dig',
          hint: 'Gain Regret and 15 maximum life',
          outcomes: ['The coffin is empty except for your boots. They fit.'],
        },
        {
          label: 'Water the flowers',
          hint: 'Heal 20',
          outcomes: ['It is the proper thing to do.'],
        },
      ],
    },
    sickbed: {
      title: 'A patient in bed',
      text: 'The farmers have waved you in, in a hurry: someone is dying here and needs the last rites. Something grunts under the blanket. The sow wears a nightcap and smells of beer. Nobody laughs, everybody waits.',
      choices: [
        {
          label: 'Give the last rites',
          hint: '120 thalers, Regret joins your deck',
          outcomes: ['Now they laugh. They pay well. Outside, it is suddenly very quiet.'],
        },
        {
          label: 'Refuse',
          hint: 'Coast +1, lose 8 life, remove 1 card',
          outcomes: [
            'They throw you down the stairs. At the bottom you get up, lighter than before.',
          ],
        },
        {
          label: 'Let the sow out',
          hint: 'Sea +1, lose 14 life, gain a relic',
          outcomes: [
            'She runs through the farmers, through the door and over your foot. What she was sleeping on is still in the bed.',
          ],
        },
        {
          label: 'Let Pastor Hark see her',
          hint: 'Only with Pastor Hark: heal 30',
          outcomes: [
            '“The sow is well,” he says. “You are the ones in a bad way.” Then he pulls you outside. Someone took that advice once before, and lived.',
          ],
        },
      ],
    },
    sunkenTowers: {
      title: 'Golden cocks in the deep',
      text: 'A skipper takes you across the deep water. Below the boat, towers rise from the green twilight, with golden cocks on their tips. Then bells ring. “Never heard a thing in all my days,” says the skipper.',
      choices: [
        {
          label: 'Listen',
          hint: 'Sea +1, upgrade 1 card',
          outcomes: ['The bells ring for nobody. You listen all the same, and they notice.'],
        },
        {
          label: 'Dive down',
          hint: 'Lose 12 life, gain a relic',
          outcomes: [
            'The cock turns to look at you. You grab what lies beneath it and swim up faster than you swam down.',
          ],
        },
        {
          label: 'Believe the skipper',
          hint: 'Heal 15',
          outcomes: ['He shares his bread with you. He chews very loudly for as long as it rings.'],
        },
      ],
    },
    lastShip: {
      title: 'The last ship',
      text: 'A cog lies in the harbour, half loaded. A merchant from Hamburg waves a contract from May. “Tonight, and not a day later!” At the rail stands the pilot, and she is not looking at him but at the water. “It has been rising since noon,” she says. “It should have turned long ago.”',
      choices: [
        {
          label: 'Load the goods',
          hint: '150 thalers, Old Debt joins your deck',
          outcomes: [
            'Salt, wool, barrels. The merchant pays at once and has you sign something. The small print is very small.',
          ],
        },
        {
          label: 'Bring people on board',
          hint: 'Sea +1, lose 10 life, remove 1 card',
          outcomes: [
            'The merchant shouts until the first barrel hits the water. Then he moves over. You throw something overboard too.',
          ],
        },
        {
          label: 'Ask the pilot about the water',
          hint: 'Upgrade 2 cards',
          outcomes: [
            '“You need not be stronger than the sea,” she says. “Only more punctual.” She shows you what she watches for.',
          ],
        },
      ],
    },
    sluiceGate: {
      title: 'The tide gate',
      text: 'Two wings of oak, and behind them the whole weight of the North Sea. The gatekeeper has stopped his ears with wax. “She is knocking,” he says, far too loudly. “For hours. Very politely.”',
      choices: [
        {
          label: 'Wedge the gate shut',
          hint: 'Coast +1, lose 4 driftwood, the water sinks by one level',
          outcomes: ['The beams groan, but they hold. Outside, the knocking goes on, only softer.'],
        },
        {
          label: 'Open the gate',
          hint: 'Sea +1, choose a rare card, the water rises by one level',
          outcomes: [
            'The sea comes in like a guest who has waited a long time. She has brought something.',
          ],
        },
        {
          label: 'Take some loose beams',
          hint: '3 driftwood',
          outcomes: ['“We still need those!” shouts the gatekeeper. He is right.'],
        },
      ],
    },
    lastMass: {
      title: 'The last mass',
      text: 'The great church is fuller than ever. Candles, incense, wet coats. Everyone sings a little too loudly, so as not to hear the other sound. The silver stands on the altar, and nobody is watching it.',
      choices: [
        {
          label: 'Pocket the silver',
          hint: 'Gain a relic, Regret joins your deck',
          outcomes: [
            'In a few hours it will belong to the sea anyway. That is what you tell yourself, at least.',
          ],
        },
        {
          label: 'Join the prayer',
          hint: 'Remove 2 cards',
          outcomes: ['You kneel among strangers. When you get up, you have left something behind.'],
        },
        {
          label: 'Send the people to the terps',
          hint: '12 maximum life',
          outcomes: [
            'Most of them stay seated. One pew gets up, then another. A child squeezes your hand in passing.',
          ],
        },
      ],
    },
    dreamer: {
      title: 'The priest who had a dream',
      text: 'A priest runs barefoot down the alley, his coat inside out. “They called me to a sow,” he says. “To a sow! I prayed, and then I dreamed. It was very wet.” Behind the windows, someone laughs.',
      choices: [
        {
          label: 'Warn the town with him',
          hint: 'Coast +1, lose 8 life, gain a relic',
          outcomes: [
            'You knock at every door. Out of some flies a jug, out of one something useful.',
          ],
        },
        {
          label: 'Go up to the high terp with him',
          hint: 'Heal 30, Homesickness joins your deck',
          outcomes: ['It is dry up there, and he shares his bread. He does not look back. You do.'],
        },
      ],
    },
    heiress: {
      title: 'Thedo’s heiress',
      text: 'A counting house full of crates. Among them a woman who reckons faster than she talks. “Gesche Thedsen. My father stands in a will in Hamburg, I stand in the water.” She shuts the book. “I trade in everything. Today in seats on a boat. All I need is the boat.”',
      choices: [
        {
          label: 'Give her a place at your side',
          hint: 'Gesche comes with you',
          outcomes: [
            '“Done.” She spits in her hand and shakes on it. She does not look at the counting house again.',
          ],
        },
        {
          label: 'Buy something from her',
          hint: 'Lose 80 thalers, gain a relic',
          outcomes: ['She bites every thaler. “A good deal,” she says. “The last one.”'],
        },
      ],
    },
    flute: {
      title: 'A flute in the wind',
      text: 'On the highest terp sits a boy, playing a clay flute against the storm. Whenever he plays, the water stands still. Whenever he takes a breath, it comes a little closer.',
      choices: [
        {
          label: 'Take him along',
          hint: 'Jelle comes with you',
          outcomes: ['“Can I go on playing on the way?” You ask him to.'],
        },
        {
          label: 'Listen',
          hint: 'Heal 20',
          outcomes: ['It is a song without an end. You leave before he gets tired.'],
        },
      ],
    },
  },
  isles: {
    birds: {
      title: 'The Hallig of Birds',
      text: 'The sky is white with birds, and all of them are scolding you. Only one stands still in the grass, black and white, with a red beak. It eyes your hood as if it wanted to move in.',
      lore: 'On the halligen Hooge, Langeneß and Oland, about 14,000 pairs of coastal birds breed every year. People there jokingly call the oystercatcher the hallig stork.',
      choices: [
        {
          label: 'Offer it your shoulder',
          hint: 'Lose 6 maximum life. Piet joins you.',
          outcomes: [
            'First it tests you with its beak, thoroughly. Then it sits, and you have a hallig stork.',
          ],
        },
        {
          label: 'Collect eggs',
          hint: 'Heal 25, Regret joins your deck',
          outcomes: [
            'For the first time in days, you eat your fill. Behind you it grows quieter. That is worse than the scolding.',
          ],
        },
        {
          label: 'Leave quietly',
          hint: '',
          outcomes: ['You place every foot with care. An egg that you nearly step on peeps.'],
        },
      ],
    },
    biike: {
      title: 'The Biike Hallig',
      text: 'On the hallig burns a fire as high as a house. People dance around it and wave to ships that stopped sailing long ago. “Throw in what weighs you down,” someone calls. “Or take what you need.”',
      lore: 'On 21 February, the Biike fires still burn in North Frisia today. In the 17th and 18th centuries, the festival belonged above all to the seafarers who went whaling.',
      choices: [
        {
          label: 'Reach into the embers',
          hint: 'Lose 14 life, gain the Biike Ember',
          outcomes: [
            'It hurts exactly as much as you would think. The ember in your pocket does not get any colder.',
          ],
        },
        {
          label: 'Put more wood on',
          hint: '4 driftwood: remove 2 cards',
          outcomes: [
            'The flames take the wood, and then what you throw in after it. Nobody asks what it was.',
          ],
        },
        {
          label: 'Walk on',
          hint: '',
          outcomes: ['From the edge of the flats you look back once more. No fire. Only water.'],
        },
      ],
    },
    bailiff: {
      title: 'The Hallig of the Beach Bailiff',
      text: 'Crates, barrels, masts, everything neatly stacked and labelled. Before it stands a man with a boathook and water running from his boots. “Whatever washes ashore belongs to the sovereign,” he says and looks at you. “You washed ashore.”',
      lore: 'A beach bailiff led the salvage of stranded ships and did the paperwork. A single case could fill hundreds of pages.',
      choices: [
        {
          label: 'Object',
          hint: 'A hard fight. The Beach Bailiff leaves his staff behind.',
          outcomes: ['He closes his book and puts it somewhere dry. Then he raises the boathook.'],
        },
        {
          label: 'Pay the beach toll',
          hint: '90 thalers: choose a rare card',
          outcomes: [
            'He counts it twice and writes you a receipt. In return, you may take something from the shed.',
          ],
        },
        {
          label: 'Withdraw',
          hint: '',
          outcomes: ['You walk backwards into the flats. He crosses you off the list.'],
        },
      ],
    },
    nameless: {
      title: 'The Hallig of the Nameless',
      text: 'Row upon row of crooked wooden crosses, none with a name. Between them burns a lantern that someone has just filled. A ring hangs on one of the crosses.',
      lore: 'In 1854, Wulf Hansen Decker laid out the Cemetery of the Homeless on Sylt, for seafarers who washed ashore dead and whom nobody knew.',
      choices: [
        {
          label: 'Take the ring',
          hint: 'Gain the Ring of the Nameless. Regret joins your deck.',
          outcomes: [
            'It fits at once. There is a name on the inside, but whenever you try to read it, it is a different one.',
          ],
        },
        {
          label: 'Set the crosses upright',
          hint: '5 driftwood: 12 maximum life',
          outcomes: [
            'You prop up one after the other and give each a name that comes to mind. When you leave, the wind is at your back, from every direction.',
          ],
        },
        {
          label: 'Bow your head and go',
          hint: '',
          outcomes: ['Behind you, the lantern flickers once. It might be a greeting.'],
        },
      ],
    },
  },
  /* True, checked against the sources in planning/phase-004-grain-of-truth.md */
  truths: {
    flood1362: {
      name: 'The Flood of 1362',
      text: 'The Grote Mandränke, the great drowning, is said to have struck the North Sea coast around 16 January 1362. Large parts of North Frisia were lost, Rungholt among them. Nobody knows how many people died: the high numbers come from much later chronicles.',
      more: 'Even the year is disputed. There are no reports from North Frisia from that time, and later chroniclers also named 1300, 1338 or 1354. Only the day mostly stayed the same: that of Saint Marcellus. That is why it is also called St Marcellus’ flood.\nThe land had been weakened before. Draining it and digging peat had made it sink, older floods had deepened the tidal channels, and after the plague of 1350 there were too few people for the dykes. The first halligen formed from what was left of the land.',
    },
    rungholt: {
      name: 'Rungholt',
      text: 'Rungholt really existed. In the mudflats near Hallig Südfall, researchers found terps, a dyke with a harbour and goods from far away, even pottery from Spain. In 2023 they discovered the foundations of a large church there, about 40 by 15 metres.',
      more: 'Two documents in Hamburg bear the name: a will from 1345 and an agreement with Hamburg merchants from 1 May 1361, only months before the flood. Rungholt was no golden city. It lived on cattle, farming, salt and trade, and researchers now estimate 1,000 to 1,300 people.\nThey search at low tide, with instruments that look into the ground and with drill cores. By 2024 they had counted 64 terps. Time is short, because the currents wear the traces away.',
    },
    terps: {
      name: 'Terps',
      text: 'Terps are mounds that people have raised. On the halligen, the houses still stand on them today. When the land floods, only the terps rise out of the water, and that happens many times every year.',
      more: 'Germany still has ten halligen, and only about 230 people live there. Hooge has ten terps, while on Oland all the houses stand on a single one.\nThe flood of 1962 changed life on them. Afterwards the terps were reinforced, and new houses were given a shelter that is meant to stand even if the waves break the walls. Today the terps rise with the sea: on Hooge they are being raised one after another.',
    },
    freshWater: {
      name: 'Fresh Water on a Hallig',
      text: 'Fresh water was precious on the halligen. People collected rain: for the cattle in a pond on the terp, the Fething, and in a cistern, the Sod. Hallig Hooge has only had drinking water from the mainland since 1968.',
      more: 'The Fething was three to four metres deep and collected whatever came from the sky and the roofs. The Sod was a pit shaped like a bottle, lined with turf or bricks. A wooden lid kept the salt water out.\nAgainst a severe flood the lid was no help. In 1825 the sea ran into the ponds and wells on Hooge, and many animals that had survived the flood died afterwards for lack of fresh water.',
    },
    spadeLaw: {
      name: 'The Law of the Spade',
      text: '“Who will not dyke must depart” was the law for a long time. Those who could no longer maintain their stretch of the dyke stuck a spade into it. Whoever pulled it out got the land, and with it the duty to keep up the dyke.',
      more: 'Nobody could give up from one day to the next. Around Bremen, the court summoned a defaulter nine times before the spade stood in the dyke. As late as 1754 a great spade court was held there. Only in the 19th century did everybody pay into a common fund, instead of each mending a stretch of their own.\nThe dyke inspection has remained: every autumn people walk along the dyke, and all faults have to be mended before the winter storms.',
    },
    saltPeat: {
      name: 'Salt from Peat',
      text: 'The witch is made up, the salt is not: in the Middle Ages, people in North Frisia won it from peat. To do so they dug away the land, which came to lie lower and lower. Researchers see this as one reason why the flood of 1362 took so much of it.',
      more: 'The sea had flooded old bogs, and the peat soaked up its salt. People dug it out and burned it. The salt stayed behind in the ash.\nResearchers found the traces of this mostly around the northern halligen. Near Rungholt, people rather dug the peat away to reach the fertile soil beneath. The result was the same: in the end the land lay hardly higher than high tide and depended on its dykes.',
    },
    bogBodies: {
      name: 'Bog Bodies',
      text: 'There is no oxygen in a bog, and its acids tan the skin. That is why the dead are sometimes preserved there for more than two thousand years. The “Windeby Girl” from Schleswig-Holstein lived about 1,900 years ago and, as it later turned out, was male.',
      more: 'More than 700 bog bodies are known from Europe, most of them from the Netherlands, northern Germany and Denmark. Some were strangled or stabbed, as a punishment, as a sacrifice or in a murder. Others were probably just buried there.\nPeat cutters found the body of Windeby in 1952. For a long time it was taken for an executed adulteress. Today we know that it was a boy of about 14 who had often gone hungry. He probably died of a severe infection of the jaw.',
    },
    strand: {
      name: 'The Island of Strand',
      text: 'The wolf is made up, but the island of Strand was real. In the night to 12 October 1634, the Burchardi flood tore it apart, and more than 6,000 people drowned there alone. Nordstrand and Pellworm are what is left of it.',
      more: 'The engineer Jan Leeghwater lived through that night and wrote it down. With his son he fled across the dyke to a manor on higher ground, where 38 people sought shelter. In the morning the huts all around were gone, with everyone who had been inside.\nOn Strand the dykes broke in 44 places. The land lay so low that the water no longer drained away. Those who could not rebuild their dyke lost their soil, and the duke gave it to investors from the Netherlands. The first new polder was made in 1654.',
    },
    whaling: {
      name: 'Whaling',
      text: 'Many men from the North Frisian islands once went whaling. Matthias Petersen from Föhr is said to have caught 373 whales in the 17th century. With the bones that the ships brought home, people on the islands built fences and archways.',
      more: 'Matthias Petersen went to sea at about twelve and commanded a ship of his own at about twenty. On his last voyage in 1702, French privateers seized it. Freedom cost 8,000 Reichsthalers. In the same year two of his sons died in a fight with a French privateer.\nHis gravestone stands in Süderende on Föhr. It tells his life in Latin, and its coat of arms shows Fortune and a whale. In the church hang two chandeliers that he donated with his brother.',
    },
    bells: {
      name: 'The Bells beneath the Sea',
      text: 'When the sea is calm, they say, you can hear the bells of Rungholt. Every seven years, on St John’s night, the city is even said to rise unharmed. The towers with the golden weathercocks come from Theodor Storm’s “Eine Halligfahrt”, and there, too, the boatman has never heard the bells.',
      more: 'Sunken places whose bells still ring appear in other legends too, such as Vineta in the Baltic Sea.\nWhat is certain is that Rungholt had churches. The largest lay on a terp in the middle, was about as long as the church of Breklum on the mainland and probably had a tower. It was found by instruments, not by ear: all that is left are traces in the ground.',
    },
    sow: {
      name: 'The Sow in the Sickbed',
      text: 'Drunken farmers in Rungholt, the legend says, put a sow to bed and tried to force a priest to give her the last rites. As a punishment, the sea swallowed the city. It was only written down some three hundred years after the flood.',
      more: 'The priest, the story goes on, fled to the church and prayed. That night a dream warned him, and he left the island just in time.\nAnton Heimreich wrote the story down in the 17th century, when the flood of 1634 was still fresh in everyone’s mind. It was probably not new: in the Middle Ages, the monk Caesarius of Heisterbach had already told almost the same, but about a much older flood.',
    },
    blankeHans: {
      name: 'Blanke Hans',
      text: 'This is what people on the coast call the stormy North Sea. A dyke reeve is said to have shouted “Defy us now, blanke Hans” at it when his new dyke was finished. Soon after, the dyke broke in the flood of 1634. Liliencron’s ballad about Rungholt made the name famous.',
      more: 'Nobody knows exactly where the name comes from. “Blank” may mean the white of the spray, or “naked”, and almost everybody used to be called Hans.\nThe boasting dyke reeve is said to have come from Risum. Anton Heimreich wrote the story down in his “Nordfriesische Chronik” of 1666, more than thirty years after the flood. Whether the words were ever spoken can no longer be checked.',
    },
    whiteHorse: {
      name: 'The Rider on the White Horse',
      text: 'This is a novella by Theodor Storm from 1888. In it, the dyke reeve Hauke Haien rides into the flood after a dyke has broken, and has haunted the dyke ever since. Storm took up a legend that he had read in his youth.',
      more: 'It was Storm’s last novella. Hauke Haien, the son of a small farmer, would rather calculate than talk, and builds a new dyke to his own plans. The village believes that he is in league with the devil, and that his white horse is a skeleton come back to life.\nThere was a real model too: Hans Momsen, who taught himself mathematics and became a land surveyor and dyke bailiff. The legend that Storm had read as a boy, by the way, he never found again.',
    },
    gonger: {
      name: 'The Gonger',
      text: 'On Sylt and Amrum people used to say: whoever dies at sea comes home at night in the clothes they died in. They put out the light and leave a trail of salt water, until the family remembers them. Karl Müllenhoff included the gonger in his collection of legends in 1845.',
      more: 'The drowned are not the only ones who find no rest. Those who had been murdered without guilt, who had blasphemed or cursed themselves, or who had secretly moved boundary stones became gongers too.\nThe drowned, however, mean no harm. They come to report their death, and lie down at night on the blanket of someone asleep. The name is related to the German word “Wiedergänger”, one who walks again.',
    },
    nisPuk: {
      name: 'Nis Puk',
      text: 'The house goblin with the red cap is known in North Frisia and southern Denmark. He lives in the house or the barn and expects porridge with butter. In one legend he thinks the butter is missing and kills the cow in a rage.',
      more: 'The butter was only at the very bottom of the bowl. When Nis Puk finds it, he is sorry. He takes the dead cow on his back, carries it to another farm where one just like it stands, and swaps the two.\nHe sweeps, threshes and feeds the cattle, and he likes to steal the hay for it from the neighbours. There is hardly a way to get rid of him: when the family moves house, he is already sitting in the broom on the last wagon.',
    },
    ekke: {
      name: 'Ekke Nekkepenn',
      text: 'Ekke Nekkepenn is a merman from the legends of Sylt. He wants to marry Inge from Rantum, and she only goes free if she finds out his name. Christian Peter Hansen made him known in 1858, and probably invented part of him.',
      more: 'Inge hears the name because Ekke Nekkepenn sings it himself for joy, inside a hill near Hörnum. It is no accident that this recalls Rumpelstiltskin: Hansen combined that tale with a legend about a merman.\nEkke has his wife Rahn grind salt at the bottom of the sea. This makes a whirlpool that drags ships into the deep. Theodor Storm knew the name too, and gave it to a man of fire in “The Rain Maiden”.',
    },
    klabautermann: {
      name: 'The Klabautermann',
      text: 'Sailors told of a little ship’s spirit who stops leaks and pumps water out of the hold. Still, nobody wanted to see him: he only shows himself when the ship is lost.',
      more: 'This is how people explained where he came from: if a child that had died unbaptised was buried under a tree, its soul passed into the wood. When a ship was built from it, the soul sailed along as a Klabautermann.\nHis name probably comes from caulking, the sealing of the planks. Heinrich Heine heard of him on the island of Norderney. One captain, people said there, kept a place free for him in his cabin and offered him the best food.',
    },
    willOTheWisp: {
      name: 'Will-o’-the-Wisps',
      text: 'People took lights over the bog for the souls of the dead, or for goblins that lure wanderers to their doom. Today they are mostly thought to be marsh gas that rises in bubbles and catches fire.',
      more: 'How the gas catches fire was a riddle for a long time. In 2025, researchers around Richard Zare of Stanford University filmed tiny flashes between gas bubbles rising in water. They make the methane glow with a cool, blue and violet light, without any spark from outside.\nSome will-o’-the-wisps may also just have been a glow-worm or a shining mushroom.',
    },
    shoreLaw: {
      name: 'The Law of the Shore',
      text: 'Who owns what the sea washes up? People on the coast argued about that for centuries. In 1238 Hamburg came to terms with the Land of Wursten at the mouth of the Weser: finders could only keep what was washed ashore if nobody had survived the shipwreck.',
      more: 'It is easy to imagine how dangerous such a rule was for survivors. In 1874 the German Empire got a law on strandings: beach bailiffs led the salvage, and the owners got their goods back if they paid the costs. It was in force until 1990.\nThat wreckers lured ships aground with false lights is a story told on many coasts. There is no clear evidence for it, and a lantern on the beach can hardly be seen from the sea.',
    },
    gravestones: {
      name: 'Talking Gravestones',
      text: 'In the churchyard of Nebel on Amrum stand 152 old gravestones that tell whole lives: origins, marriage, children, trade and what happened at sea. If there was not enough room, the story goes on at the back.',
      more: 'The stones date from 1678 to 1858. The largest are about two metres tall and weigh 800 kilograms. Many show ships, often as an image for the voyage through life.\nThis was not cheap: every letter cost money, and so the longest texts tell of captains who had grown rich from whaling. Poorer people got a plain slab or a wooden cross.',
    },
    harkOlufs: {
      name: 'Hark Olufs',
      text: 'The captain is made up, the danger was real. In 1724 pirates from Algiers seized a ship on its way from Nantes to Hamburg. On board was Hark Olufs from Amrum, not yet sixteen. He was sold in Algiers as a slave.',
      more: 'His family could not raise the ransom, and the Danish fund for such cases refused: the ship had sailed under the flag of Hamburg.\nHark Olufs came to the Bey of Constantine, became his treasurer and later even commanded the cavalry. In 1735 he was set free as thanks for his service. He returned to Amrum, wrote down his life and died in 1754. His gravestone still stands in Nebel.',
    },
    stormGlass: {
      name: 'The Storm Glass',
      text: 'A glass tube with camphor, alcohol, water and salts: when crystals grow, a storm is coming. In the 19th century the British admiral Robert FitzRoy made the storm glass popular. Today we know that it hardly responds to anything but temperature.',
      more: 'FitzRoy did not invent it. Even he no longer knew who had, as such glasses had been made in England for more than a hundred years. After severe storms in 1859, many small fishing villages in Britain were given a storm glass to look at before setting sail.\nAs early as 1863, a researcher called it a poor thermometer. In 2008 a study from Japan confirmed it: only warmth and cold make the crystals grow.',
    },
    mermaid: {
      name: 'The Mermaid of Edam',
      text: 'In 1403 a flood broke the dyke in Holland, and afterwards, people say, girls from Edam found a strange woman in the water. She spoke, but nobody understood her. They took her along and dressed her in clothes.',
      more: 'Later she is said to have come to Haarlem. She lived there for many years, and because she showed respect for the cross, she was buried in the churchyard.\nThis was written down at the end of the 15th century, and there was no mention of a fish’s tail. She only got that in 1645, in a book that shows her spinning. A plaque on the city gate of Edam recalled her until the gate was pulled down in 1836.',
    },
    hagStone: {
      name: 'The Hag Stone',
      text: 'This is a stone with a natural hole. Finding one brings luck, people say on the coast. In German it is called “Hühnergott”, chicken god: in Russia such stones were hung up in the yard so that the house spirit Kikimora would not harm the chickens.',
      more: 'Stones with a hole were thought to protect people in many countries. In Britain they are also called witch stones. On a string above the bed or above a horse, they were meant to keep nightmares away.\nPeople explained the hole with snakes that were said to have pierced the stone with their saliva or their tongues. In truth it was the water.',
    },
    mejerMap: {
      name: 'Mejer’s Map',
      text: 'No picture shows Rungholt as it was. The best-known map was drawn by Johannes Mejer from Husum in the 17th century, some three hundred years after the flood. It is meant to show North Frisia in the year 1240, with all the land that was lost later.',
      more: 'How Mejer could know this is unclear. He is said to have had an old original, but nobody knows it. He really did survey the coasts of his own time, but for the old days he relied on estimates and on what people told him.\nIn 1652 his maps appeared in a large description of the country. The publisher Blaeu in Amsterdam took them over into his atlas, and so Rungholt travelled the world on maps. His map is not exact: it has Rungholt further north than where Andreas Busch later found it in the mudflats.',
    },
    busch: {
      name: 'The Farmer Who Searched for Rungholt',
      text: 'Andreas Busch was a farmer on Nordstrand. In 1921 he came across traces of Rungholt in the mudflats near Hallig Südfall: terps, wells, paths, ditches and even plough furrows. He went on searching until his death in 1972.',
      more: 'The currents had laid bare what had been under the mud for centuries, and often soon carried it off again. So Busch measured and mapped what he saw. From the remains of about a hundred wells he estimated that at least 1,500 people had lived there.\nHis most important find, in 1922, were the beams of two wooden sluices through which the water ran off the land at low tide. He never found any treasure.',
    },
    finds: {
      name: 'Finds from the Mudflats',
      text: 'The museum in Husum keeps what the mudflats near Rungholt have given back: simple jugs, but also a gilded dagger from Spain, a Moorish vase and a pilgrim’s rattle made of tin. About a third of the pottery found there came from far away.',
      more: 'The mudflats even gave up a skull, and the head of a man from Rungholt has been reconstructed.\nA clay flute has a story of its own: in the Second World War, an English pilot who had been shot down is said to have played it until the countess, who lived on Südfall with only her household, heard him and hid him.\nYou may not search there yourself. The area has been protected since 1973, and whoever finds something by chance has to report it.',
    },
    church: {
      name: 'The Church in the Mudflats',
      text: 'In 2023 researchers found a church near Hallig Südfall without seeing a single stone of it. They pulled instruments across the mud, and a ground plan appeared on the screen: about 40 by 15 metres, with a round apse.',
      more: 'After that they dug. There is not much time for it, because it only works at low tide, inside a metal frame one metre wide. Seven such holes brought up shaped bricks, metal and medieval pottery.\nThe church stood on a terp that belongs to a chain two kilometres long. It was probably one of the main churches of the Edomsharde, the district that Rungholt belonged to. Two smaller ones were found nearby.',
    },
    will: {
      name: 'The Will of 1345',
      text: 'On the back of a Hamburg will from 1345 there is an address: “Edomsharde, parish of Rungholt, judges, councillors, jurors, Thedo Bonisson and heirs”. No older mention of Rungholt is known.',
      more: 'For centuries nobody knew about it. The historian Albert Panten discovered the lines in the state archive in Hamburg, where the will is still kept.\nThey tell more than one might think: Rungholt had a church of its own, because it was a parish. There were judges and councillors, and there was at least one family with ties to Hamburg. Seventeen years later all of it was gone.',
    },
    harbour: {
      name: 'The tide gates of Rungholt',
      text: 'Around 1880, a fisherman saw large beams in the mudflats and took them for a wreck. Only in 1922 did it become clear that they were two wooden sluices with which Rungholt drained its land. A harbour has been found as well.',
      more: 'Andreas Busch measured both between 1922 and 1929 and took them for locks. The older one was a good 20 metres long and was probably built around 1200. At some point it began to leak and was patched up.',
    },
    ballad: {
      name: 'Trutz, blanke Hans',
      text: '“Today I travelled over Rungholt” is how the ballad begins that made Rungholt famous. Detlev von Liliencron wrote it in 1882, when he worked in the administration of the island of Pellworm. Its title is a taunt at the North Sea: defy us, blanke Hans.',
      more: 'In Liliencron’s poem, a monster lies at the bottom of the ocean. It breathes in for six hours and out for six hours, and that makes the tides. Once in every century it takes a deep breath:\n“A single scream – the city has sunk, and hundreds of thousands have drowned.”\nThis is poetry. Rungholt had more like a thousand people, and it was never as rich as ancient Rome. Even the age of the ruins varies: in some editions the city went down five hundred years ago, in others six hundred.',
    },
    daily: {
      name: 'Everyday Life in Rungholt',
      text: 'In winter people went skating on runners made of bone. They cooked in bronze pots with three legs, called Grapen. And those who could afford it drank from a horn with metal fittings. The mudflats have given all of this back.',
      more: 'A small pair of scales came to light too, along with brooches, large cauldrons and swords. So Rungholt was not just a farming village. Salt was traded there, and probably wool and amber as well.\nTwo pilgrim badges from Aachen show that somebody from the coast made the long journey there.\nFour horse skulls tell of the end: the animals probably drowned in 1362.',
    },
    seaDyke: {
      name: 'The Dyke of Rungholt',
      text: 'The dyke that protected Rungholt from the North Sea was only about two metres high. Its traces can still be seen in the mudflats. In some places there are stakes in the ground: there it had broken, and people had mended it.',
      more: 'Behind the dyke the land lay as if in a bowl. Ditches ran through it and gathered the rainwater, which flowed into the sea through sluices at low tide. When the tide rose, they had to be closed.\nThe harbour lay at the dyke too. Researchers found evidence of it south of Hallig Südfall in 2017. It was the gate for goods from the Rhineland and even from Spain.',
    },
    sodHouses: {
      name: 'Houses and Wells Made of Grass',
      text: 'There is no stone in the marshes. So in Rungholt people built with sods of turf: thick walls for the houses, and round wells about one metre wide inside. Around a hundred of these wells have been counted in the mudflats.',
      more: 'One well was probably enough for two or three households. When the currents wash the mud away, such a ring of turf sometimes appears again, in the middle of the sea floor.\nLess is left of the houses. One ground plan was not even four metres wide inside, but its walls were 75 centimetres thick. Only the most important buildings were made of fired brick, such as the large church.',
    },
  },
  floods: {
    1362: {
      name: 'The first Grote Mandränke',
      text: 'It is said to have taken Rungholt and large parts of North Frisia.',
    },
    1634: {
      name: 'The Burchardi flood',
      text: 'It tore the island of Strand apart. Nordstrand and Pellworm were left.',
    },
    1717: {
      name: 'The Christmas flood',
      text: 'In the night to 25 December, dykes broke from the Netherlands to Denmark. Around 13,000 people drowned.',
    },
    1825: {
      name: 'The Hallig flood',
      text: '74 people drowned on the halligen. Of 339 houses, only 27 could still be lived in.',
    },
    1962: {
      name: 'The flood of Hamburg',
      text: '315 people died in Hamburg. On the halligen, shelters were built afterwards.',
    },
  },
  /* Below the pictures drawn after old originals */
  originals: {
    rungholt: 'After the map by Joan Blaeu, 1662',
    strand: 'After the old engraving “Die erschreckliche Wasser-Fluth”',
    klabautermann: 'After the picture by Anton von Werner in “Zur See”, 1885',
    mejerMap: 'Detail after Johannes Mejer’s “Landtcarte Von dem Alten Nortfrieslande Anno 1240”',
    will: 'After the back of the will from 1345',
    busch: 'This is where the sunken terps lie, around Hallig Südfall',
  },
  turningPoints: [
    {
      title: 'The Mermaid in the Net',
      text: 'Behind the hardened mud lies a fishing boat, high and dry. In its net, a woman with eyes like tideways. The fishermen are already arguing over the price.\n\n“She sings the flood in,” says one. “She sings because you are holding her,” you say. In her hair hangs a piece of bronze, green with salt.',
      choices: [
        {
          label: 'Cut the net',
          hint: 'Sea +1. Momme joins you.',
          outcomes: [
            'She slips into the last tideway. Soon after, a seal surfaces and never leaves your side again.',
          ],
        },
        {
          label: 'Side with the fishermen',
          hint: 'Coast +1. 130 thalers, Ole joins you.',
          outcomes: [
            'The money is heavy and smells of train oil. Ole, their blacksmith, packs his hammer: “At least there is something going on with you.”',
          ],
        },
        {
          label: 'Ask for the bronze',
          hint: '1 bell shard. Lose 8 maximum life.',
          outcomes: [
            'She places the bronze in your hand and takes some warmth in return. “Collect them,” she whispers. “The voice beneath the tower belongs to no one.”',
          ],
        },
      ],
    },
    {
      title: 'The Open Koog',
      text: 'The storm has torn open the dyke. In the koog behind it, lights are still burning. The people are asleep, and the water is already looking for the gap.\n\nIt is old land. Your grandparents took it from the sea. The sea has not forgotten.',
      choices: [
        {
          label: 'Mend the dyke',
          hint: 'Coast +1. Lose up to 5 driftwood, Pastor Hark joins you.',
          outcomes: [
            'You stand in the mud until morning. The pastor was the only one who did not pray, but shovelled. He is coming along.',
          ],
        },
        {
          label: 'Wake the people and give up the land',
          hint: 'Sea +1. Ekke Nekkepenn joins you.',
          outcomes: [
            'The last cart rolls out of the koog as the water comes, almost gently. A bearded man stands in it up to his chest and doffs his hat.',
          ],
        },
        {
          label: 'Ring the storm bell until it cracks',
          hint: '1 bell shard. Regret enters your deck.',
          outcomes: [
            'Everyone wakes up. Not everyone makes it. You pick up a shard of the burst bell and count the lights as you go.',
          ],
        },
      ],
    },
    {
      title: 'The Logbook',
      text: 'In the cabin of the largest wreck lies a dry book. The last entry is from Rungholt, from the day of the flood.\n\n“The Dyke Lord has taxed the sea. He had its voice taken and cast in bronze, so that it would obey him. Now the bell tolls, and out there something answers.”',
      choices: [
        {
          label: 'Send the book to the coast',
          hint: 'Coast +1. Upgrade 3 cards.',
          outcomes: [
            'Whoever knows how the sea was bound can do it again. The dyke builders send you their best tools.',
          ],
        },
        {
          label: 'Give the book back to the sea',
          hint: 'Sea +1. A rare relic.',
          outcomes: [
            'The pages come loose, and the ink drifts away like a shoal of fish. Something stays behind on the sand. A gift.',
          ],
        },
        {
          label: 'Cut open the binding',
          hint: '1 bell shard. Lose 100 thalers, or 10 maximum life if you do not have them.',
          outcomes: [
            'There is bronze in the leather. The dead captain holds out his hand, and you pay. One always pays out here.',
          ],
        },
      ],
    },
    {
      title: 'The Offer',
      text: 'Behind the forest the land falls away, and there it lies. Gables, alleys, a tower. At the town gate waits a man in gold, soaked to the bone.\n\n“I am the Dyke Lord,” he says. “Help me toll the bell one last time. Then the sea will obey for ever.” Behind you, very far away, a rushing begins.',
      choices: [
        {
          label: '“The coast must live.”',
          hint: 'Coast +1. 20 maximum life.',
          outcomes: [
            'He smiles with too many teeth and steps aside. The rushing sounds angry now.',
          ],
        },
        {
          label: '“Give her back her voice.”',
          hint: 'Sea +1. Choose a rare card.',
          outcomes: [
            'His smile disappears. The gate slams shut, but the rushing behind you pushes it open again.',
          ],
        },
        {
          label: 'Tear the ring from his finger',
          hint: '1 bell shard. Two Burdens enter your deck.',
          outcomes: [
            'There is bronze beneath the gold. He does not scream. He counts. And you feel every number.',
          ],
        },
      ],
    },
  ],
  endings: {
    dyke: {
      name: 'The Last Dyke',
      text: 'Blanke Hans breaks on you as on no dyke before. The flood comes, and it stops, a hand’s breadth below the crest.\n\nOn the coast they celebrate for three days. The children learn your name, and then how to build dykes. Only at night, when it is very quiet, something is missing. The bells no longer ring. The sea has stopped talking.',
    },
    sea: {
      name: 'What Belongs to the Sea',
      text: 'The Dyke Lord sinks into his own gold. The bell comes off its beam, and as it falls the bronze becomes a song.\n\nThe flood takes Rungholt back, and with it every field that was ever taken from it. The people move to the terps and build boats instead of dykes. It is less land. It is a good catch.',
    },
    watch: {
      name: 'The Watch at the Tideway',
      text: 'Blanke Hans gives way, but he does not leave. You look at each other for a long time, you on the tower, he on the horizon.\n\nSomeone who speaks both languages has to stay. You hang the last lantern in the belfry. Since then there has been ebb and flood twice a day, punctual and in moderation, and sometimes someone waves from the flats.',
    },
    voice: {
      name: 'The Voice Beneath the Tower',
      text: 'You set the shards into the crack. One last stroke, and the bell is no longer a bell. It is what it always was: a voice, held captive for more than six hundred years.\n\nRungholt breathes out. The drowned lay down their tools. The flood comes in like someone coming home, and lifts you gently onto the nearest Hallig. In the morning there is nothing on the flats. No tower, no gold. Only a tone in the air that one likes to hear.',
    },
  },
  achievements: {
    mudPrince: { name: 'Out of the Mud', text: 'Defeat the Mud Prince' },
    wrecks: { name: 'Salvage', text: 'Defeat the Mother of Wrecks' },
    win: { name: 'Dry-shod', text: 'Complete a campaign' },
    winWarden: { name: 'Law of the Spade', text: 'Win as the Dyke Warden' },
    winWrecker: { name: 'Right of Wreck', text: 'Win as the Wrecker' },
    winRinger: { name: 'Peal', text: 'Win as the Bell Ringer' },
    winPilot: { name: 'High Seas', text: 'Win as the Pilot' },
    winRider: { name: 'To the Last', text: 'Win as the Rider on the White Horse' },
    allEndings: { name: 'Four Songs', text: 'See all four endings' },
    allLanterns: { name: 'Three Lights', text: 'Win without losing a lantern' },
    smallDeck: { name: 'Travelling Light', text: 'Win with at most 20 cards' },
    largeDeck: { name: 'Heavy Cargo', text: 'Win with at least 45 cards' },
    unscathed: { name: 'Unscathed', text: 'Defeat a boss without losing life in that fight' },
    groundSwell: { name: 'Ground Swell', text: 'Deal at least 100 damage in one turn' },
    village: { name: 'Founding a Village', text: 'Put up 6 buildings in one campaign' },
    storm4: { name: 'Force Nine', text: 'Win at storm level 4 or higher' },
    storm8: { name: 'Defiance, Blanke Hans', text: 'Win at storm level 8' },
    bellFounder: { name: 'Thirteen Strokes', text: 'Defeat the Bell Founder' },
    whiteHorse: { name: 'Unhorsed', text: 'Defeat the Rider on the White Horse' },
    allIsles: { name: 'On No Chart', text: 'Set foot on all hidden halligen' },
  },
};

export default en;
