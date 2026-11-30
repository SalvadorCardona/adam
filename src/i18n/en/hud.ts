/**
 * Section `hud` du dictionnaire anglais : la quête, le conseil, l'horloge,
 * les bulles, les bandeaux, les écrans de victoire et de défaite.
 */

import { BUILDINGS } from '../../data/buildings.ts';
import type { Messages } from '../messages.ts';

/** « s » au pluriel : en anglais, tout sauf 1. */
const s = (n: number): string => (n === 1 ? '' : 's');

/** Un nom tel qu'on le lit au milieu d'une phrase : « Wood » → « wood ». */
const lower = (name: string): string => String(name).toLowerCase();

export const hud: Messages['hud'] = {
  perf: (fps, tickMs, wakes) => `${fps.toFixed(0)} FPS · ${tickMs.toFixed(2)} ms/tick · ${wakes.toFixed(1)} wakes/tick`,
  rejection: {
    occupied: 'Spot already taken',
    terrain: 'Can’t build on this ground',
    polluted: 'Polluted land — a cleanup station will make it clean',
    radioactive: 'Radioactive land — nothing cleans it, not yet',
    outOfReach: 'Too far — get closer',
    resource: 'Clear the trees and rocks first',
    onPlayer: 'You’re standing on the spot',
    locked: 'Not unlocked yet — you need its blueprint, or one more night',
    unique: 'Only one per colony — you already have one',
    shore: 'The well goes on a riverbank',
    nearHall: `Too close to the town hall — the antenna stands at least ${BUILDINGS.antenna.hallDistance} tiles away`,
    enemyZone: 'A mutant base holds this zone — take it down first',
    unexplored: 'Unexplored area — go there first',
    region: 'Unconquered region — defeat its guardian first',
  },
  gear: {
    outOfReach: 'Too far from the forge — get closer',
    maxLevel: 'You already have the best bow',
    missingItems: 'Not enough to forge this bow — not in the bag, not in town',
  },
  recruit: {
    outOfReach: 'Too far from the barracks — get closer',
    busy: 'The barracks is already training a recruit',
    full: 'Troop is full: five companions at most',
    missingItems: 'Not enough to equip this recruit — not in the bag, not in town',
  },
  repair: {
    outOfReach: 'Too far — get closer',
    intact: 'Nothing to repair',
    noMaterial: 'You need wood to repair — none in the bag, none in town',
  },
  from: {
    north: 'from the north',
    northEast: 'from the northeast',
    east: 'from the east',
    southEast: 'from the southeast',
    south: 'from the south',
    southWest: 'from the southwest',
    west: 'from the west',
    northWest: 'from the northwest',
  },
  /** Points of interest on the map: what floats when Adam finds one, and their edge marker. */
  discovery: {
    ruin: 'Ruin searched!',
    secret: 'Stash found!',
    plan: (building: string): string => `Blueprint found: ${building}`,
    research: 'Something for the research',
    marker: { chest: 'Chest', ruin: 'Ruin', secret: 'Stash' },
  },
  /** The pig pen: the toasts of the forest → base loop. */
  pigs: {
    tamed: 'The pig follows you! Lead it to the pig pen.',
    fledScare: 'The pig got scared and ran off…',
    fledLost: 'The pig lost you and ran off…',
    penned: (pigs: number): string => `A pig joins the pen (${pigs})`,
    escaped: (count: number): string => (count > 1 ? `${count} pigs got away!` : 'A pig got away!'),
  },
  /** The road encounters (`data/encounters.ts`): wounded survivor, trader, golden doe. */
  encounters: {
    following: 'The survivor limps after you — lead them to the town hall!',
    fledScare: 'The survivor got scared and ran off…',
    fledLost: 'The survivor lost you: they wait where they are.',
    joined: (name: string): string => `${name} joins the colony: one more worker!`,
    deerCaught: 'The golden doe lets you come close!',
  },
  toast: {
    objectiveDone: (title: string, celebration: string): string => `Goal complete: ${title}. ${celebration}`,
    saveFailed: 'Saving failed — browser storage is full or blocked',
    depositFar: 'Too far from the town hall — get closer to drop off',
    depositNoTown: 'No town yet: build the town hall first',
    siteNothing: 'Nothing in the bag this site needs',
    supplyNothing: 'Nothing in the bag or in town this building needs',
    nurseryHungry: 'The nursery needs food for the next child',
    chestEmpty: 'The chest is empty',
    bagFullTake: 'Bag full — no room to take more',
    bagFullTown: 'Bag full — go drop it off in town',
    bagFullSite: 'Bag full — go deliver to the site',
    bagFullDrop: 'Bag full — tap the bag, then "Drop"',
    upgradeMissing: 'Not enough to pay — not in the bag, not in town',
    upgradeLocked: 'This level is waiting for a lab research',
    decorRemoved: (building: string, toTown: boolean): string => `${building} removed — ${toTown ? 'the cost goes back to town' : 'the cost stays on the ground'}`,
    repairedFromTown: (amount: number, item: string): string => `Repaired with ${amount} ${lower(item)} from town`,
    eveRadio: (line: string): string => `Eve, on the radio: ${line}`,
    dusk: 'Night is falling — head home!',
    dawn: (night: number): string => `Dawn! Night ${night} survived`,
    destroyed: (building: string): string => `${building} destroyed`,
    siteCancelled: (building: string, toTown: boolean): string =>
      `Site cancelled: ${building} — ${toTown ? 'deliveries go back to town' : 'deliveries stay on the ground'}`,
    childBorn: (name: string): string => `${name} was born at the nursery!`,
    mutantStunned: 'A mutant knocked out! Touch it to take it to the clinic',
    patientFollowing: 'It limps along behind you — off to the clinic',
    patientAdmitted: 'Admitted to the clinic: one night of care',
    mutantHealed: 'An ex-mutant leaves the clinic: one more porter!',
    kidGrewUp: (name: string): string => `${name} is 14, one more worker`,
    starving: {
      hunger: (name: string, seconds: number): string => `${name} will starve in ${seconds} s — food!`,
      thirst: (name: string, seconds: number): string => `${name} will die of thirst in ${seconds} s — water!`,
    },
    workerStarved: {
      hunger: (name: string): string => `${name} starved to death`,
      thirst: (name: string): string => `${name} died of thirst`,
    },
    workersStarved: (count: number, cause: 'hunger' | 'thirst' | 'mixed'): string =>
      `${count} colonists ${cause === 'hunger' ? 'starved to death' : cause === 'thirst' ? 'died of thirst' : 'died of hunger or thirst'}`,
    see: 'Show',
    growthStunted: {
      hunger: (name: string): string => `${name} is hungry: no birthday this dawn`,
      thirst: (name: string): string => `${name} is thirsty: no birthday this dawn`,
    },
    weatherSoon: (weather: string, seconds: number, advice: string): string => `${weather} in ${seconds} s — ${advice}`,
    weatherEnded: (weather: string): string => `Over: ${lower(weather)}`,
    knockedOut: 'Adam passed out — he wakes up at the town hall',
    eveArriving: 'Someone’s coming by bike…',
    eveArrived: 'Eve has joined the colony!',
    caravanArriving: 'A trading caravan pulls up at the edge of the clearing',
    caravanLeaving: 'The caravan is leaving',
    storedItem: (amount: number, item: string): string => `${amount} ${lower(item)}`,
    storedAtHall: (list: string): string => `Bag full: ${list} waiting at the town hall`,
    tradeFar: 'Get closer to the cart',
    tradeMissing: 'Not enough to pay for this trade',
    tradeDone: 'This trade is already done',
    tradeGone: 'The caravan has left',
    planReceived: (building: string): string => `Blueprint received: ${building}`,
    toolReceived: (tool: string): string => `Tool received: ${tool}`,
    researchStarted: (research: string): string => `${research}: research begins`,
    researchCompleted: (effect: string): string => `Research complete — ${effect}`,
    buildingsUnlocked: (n, labels) => (n > 1 ? `New buildings unlocked: ${labels}` : `New building unlocked: ${labels}`),
    researchBusy: 'This lab’s queue is full',
    researchTaken: 'Another lab already has this research',
    researchLocked: 'Another research comes before this one',
    researchNothing: 'Nothing in the bag or in town this research needs',
    antennaRaised: (floor: number, night: number): string =>
      `Floor ${floor} is up! On night ${night}, every wave will march on the antenna.`,
    antennaFell: (floor: number): string => `The antenna lost a floor — back down to floor ${floor}`,
    betterGear: (gear: string, level: number): string => `You need better gear: ${gear} (level ${level}) — forge it at the forge`,
    enemyZone: (level: number): string => `Mutant base zone (level ${level}): no harvesting or building while it stands`,
    baseDestroyed: (prestige: number): string => `Mutant base destroyed! +${prestige} Prestige, its zone is free`,
    regionOpen: (biome: string, guardian: string): string => `${biome} to conquer: defeat its guardian, the ${guardian.toLowerCase()}, to build there`,
    regionLocked: (biome: string, era: string): string => `${biome} locked: its guardian shows up in the “${era}” era`,
    regionConquered: (biome: string, prestige: number): string => `${biome} conquered! +${prestige} Prestige — you can build there`,
    baseShielded: 'Its chief shields it: bring him down first, the shield falls with him',
    levelUp: (level: number, maxHp: number): string => `Level ${level}! +${maxHp} max HP — pick a talent`,
    chiefDefeated: (prestige: number): string => `Base chief defeated! +${prestige} Prestige — the base has lost its shield`,
    companionTraining: (label: string, seconds: number): string => `${label} in training — ${seconds} s`,
    companionJoined: (label: string): string => `${label} joins Adam!`,
    companionDied: (label: string): string => `${label} has fallen — recruit another at the barracks`,
    toolCrafted: (tool: string): string => `${tool} forged: each hit now yields one more unit`,
    gearCrafted: (gear: string, level: number): string => `${gear} forged: you can now damage level ${level} bases`,
    survivors: (count: number): string =>
      count > 1
        ? `${count} survivors answer the antenna’s call: ${count} more porters`
        : 'A survivor answers the antenna’s call: one more porter',
  },
  float: {
    built: (building: string): string => `${building} built!`,
    upgraded: (level: string): string => `${level}!`,
    enough: 'enough',
    prestige: (amount: number): string => `+${amount} Prestige`,
    /** Experience gained from a slain enemy. */
    xp: (amount: number): string => `+${amount} XP`,
  },
  wave: {
    night: (night: number): string => `Night ${night}`,
    /** Le compteur sous la capsule de vague : abattus sur envoyés. */
    tally: (done: number, total: number): string => `${done} of ${total} mutants down`,
    reinforcements: 'Reinforcements',
    queen: (from: string): string => `The Puddle Queen rises ${from}!`,
    boss: (from: string, target: string): string => `A big mutant leads the charge ${from}: it’s after the ${lower(target)}!`,
    mutants: (count: number, bases: number, from: string, target: string): string =>
      bases > 1
        ? `${count} mutants leave ${bases} bases, the closest ${from}: they’re after the ${lower(target)}!`
        : count > 1
          ? `${count} mutants coming ${from}: they’re after the ${lower(target)}!`
          : `${count} mutant coming ${from}: it’s after the ${lower(target)}!`,
    cleared: (night: number): string => `Night ${night} — wave repelled!`,
    clearedText: 'Pick up what the mutants dropped',
    queenSlain: 'The Puddle Queen has fallen!',
    queenSlainText: (night: number): string => `Night ${night} — her radioactive core is on the ground`,
    queenNight: (night: number): string => `Night ${night} — the Puddle Queen`,
    queenIn: (time: string): string => `She rises in ${time}`,
    soonShort: (time: string): string => `Wave in ${time}`,
    soon: (time: string, count: number, bases: number, from: string, leader: 'boss' | 'queen' | null): string =>
      `Wave in ${time}: ${count} mutant${s(count)}` +
      (bases > 1 ? ` from ${bases} bases, the closest ${from}` : ` ${from}`) +
      (leader === 'queen' ? ', led by the Puddle Queen' : leader === 'boss' ? ', led by a big mutant' : ''),
    announced: (time: string, count: number, from: string): string =>
      `A wave arrives in ${time}: ${count} mutant${s(count)} ${from}. Get the defenses ready!`,
    notifyTitle: 'Wave incoming',
    bounty: (night: number, list: string): string => `Night ${night} repelled — bounty: ${list}`,
  },
  quest: {
    chapter: (index: number, total: number): string => `Chapter ${index}/${total}`,
    afterSignal: 'After the Signal',
    defeat: 'Defeat',
    hallFallen: 'The town hall has fallen.',
    attack: 'Attack!',
    endless: 'Hold out as long as you can',
    status: (night: number, mutants: number): string => `Night ${night} · ${mutants} mutant${s(mutants)}`,
    inhabitants: 'Inhabitants',
    kills: 'Mutants defeated',
    crew: (free: number, total: number): string => `${free} free worker${s(free)} of ${total} — see details`,
    noCrew: 'No workers yet.',
    assigned: 'Assigned',
    free: 'Free',
    emptyPosts: 'Empty posts',
    portersBusy: 'Porters busy',
    portersIdle: 'Porters waiting',
    nurseryPaused: 'the nursery is paused',
    nurseryWaits: (missing: number, item: string): string => `the nursery needs ${missing} ${lower(item)}`,
    babyIn: (time: string): string => `baby in ${time}`,
    labLock: (research: string, cost: string): string => `At the lab: ${research} (${cost})`,
    labCost: (amount: number, item: string): string => `${amount} ${item.toLowerCase()}`,
  },
  clock: {
    night: (day: number, left: string): string => `Night ${day} · dawn in ${left}`,
    day: (day: number, left: string): string => `Day ${day} · night in ${left}`,
    short: (day: number): string => `D${day}`,
  },
  /** « Passer la nuit », à côté de l'horloge par nuit calme ; actif, le temps jusqu'à l'aube. */
  /** Au crépuscule d'une nuit d'étoiles filantes (`data/starfall.ts`). */
  starfall: 'Eve: “Stars will fall tonight. The shards are worth a detour!”',
  daily: {
    title: 'Daily challenge',
    done: (label: string, prestige: number, streak: number): string =>
      `Daily challenge done: ${label}! +${prestige} Prestige${streak > 1 ? ` · ${streak} days in a row` : ''}`,
    streak: (days: number): string => `${days} in a row`,
  },
  boon: {
    title: 'Dawn favour',
    lead: 'The night is held. Eve found something to help you: pick one card.',
    later: 'Later',
    parcel: 'Parcel',
    forTheDay: 'For the day',
    /** Le toast de l'aube, et son bouton. */
    ready: 'Dawn brings a favour: pick a card.',
    see: 'See',
    offer: 'Dawn favour',
    chosen: (label: string): string => `${label}!`,
  },
  talent: {
    title: 'Adam’s talents',
    lead: (level: number): string => `Level ${level}! Pick a talent for Adam.`,
    more: (count: number): string => `${count} more talent${count > 1 ? 's' : ''} to pick after this one.`,
    later: 'Later',
    close: 'Close',
    stack: (count: number, max: number): string => `Taken ${count}/${max}`,
    taken: 'Talents taken',
    none: 'No talent yet: defeat enemies to reach the next level.',
    times: (count: number): string => `×${count}`,
    offer: 'Talent to pick',
    open: 'See Adam’s talents',
    see: 'Pick',
    chosen: (label: string): string => `${label}!`,
  },
  /** The event stack: the most pressing one, then “+N” which opens the list. */
  events: {
    more: (count: number): string => `${count} more event${count > 1 ? 's' : ''} — show the list`,
  },
  hasten: {
    idle: 'Skip the night',
    active: (left: string): string => `Dawn in ${left}`,
  },
  /** Adam's Volley (HUD button) and the night combo (capsule). */
  skill: {
    name: 'Volley',
    ready: (keys: string): string => `Volley: three arrows in a fan, where you are walking (${keys})`,
    cooling: (seconds: number): string => `Volley: ready in ${seconds} s`,
    combo: (count: number, multiplier: string): string => `Combo ×${multiplier} · ${count}`,
    comboTip: 'Take down mutants back to back without a building being hit: the bonus Prestige is paid at dawn.',
    comboBroken: (count: number): string => `Combo lost: a building was hit (${count} in a row)`,
    comboPaid: (prestige: number): string => `Night combo: +${prestige} Prestige`,
    cleanNight: (seconds: number): string => `Clean night! Dawn comes in ${seconds} s`,
    cleanPaid: 'Clean night',
  },
  weather: {
    soon: (weather: string, seconds: number): string => `${weather} in ${seconds} s`,
  },
  needAlert: {
    soonShort: (minutes: number): string => `${minutes} min`,
    outShort: 'out',
    soon: (item: string, minutes: number, who: string): string => `${item}: only ${minutes} min left in town${who ? ` — ${who}, tap to see` : ''}`,
    out: (item: string, who: string): string => `${item}: the town has none left${who ? ` — ${who}, tap to see` : ''}`,
    wanting: {
      hunger: (count: number): string => `${count} hungry`,
      thirst: (count: number): string => `${count} thirsty`,
    },
  },
  people: {
    working: (n: number): string => `${n} worker${n === 1 ? '' : 's'} working`,
    idle: (n: number): string => `${n} idle worker${n === 1 ? '' : 's'}${n > 0 ? ' — tap to see one' : ''}`,
    resting: (n: number): string => `${n} worker${n === 1 ? '' : 's'} resting`,
    summary: (working: number, idle: number, resting: number): string => `${working} working · ${idle} idle · ${resting} resting`,
    children: (n: number): string => `${n} child${n === 1 ? '' : 'ren'}`,
    housing: (housed: number, population: number): string =>
      `Housing — ${housed} housed out of ${population} inhabitant${population === 1 ? '' : 's'}` +
      (population > housed ? `: ${population - housed} sleep${population - housed === 1 ? 's' : ''} outside, build a House` : ''),
    happinessName: 'Town happiness',
    happiness: (total: number, average: number, unhappy: number): string =>
      `Town happiness: ${average}/100 on average (total ${total}, ${unhappy} unhappy)`,
  },
  army: {
    label: (n: number, max: number, hp: number, maxHp: number, training: number): string =>
      `Companions: ${n}/${max} — health ${hp}/${maxHp}` + (training > 0 ? ` (${training} in training)` : ''),
  },
  stock: {
    bag: 'Bag',
    bagLabel: (total: number, capacity: number): string => `Open the bag: ${total} items out of ${capacity}`,
    bagLabelTown: (total: number, capacity: number, town: number): string =>
      `Open the bag: ${total} items out of ${capacity}, ${town} in town`,
    town: 'Town',
    toBuild: 'to build',
    townTitle: 'Town — the town hall stock, which pays for construction',
    bagTip: (total: number, capacity: number): string => `Bag — ${total} item${total === 1 ? '' : 's'} out of ${capacity}`,
    townTotal: (total: number): string => `Town — ${total} item${total === 1 ? '' : 's'} in stock`,
    inBag: (item: string, amount: number): string => `${item} — ${amount} in the bag`,
    inTown: (item: string, amount: number): string => `${item} — ${amount} in town`,
    inTownPlenty: (item: string, amount: number): string => `${item} — ${amount} in town, plenty: Adam stops picking it up`,
    inTownUp: (item: string, amount: number): string => `${item} — ${amount} in town, rising`,
    inTownDown: (item: string, amount: number): string => `${item} — ${amount} in town, falling`,
    wanted: (item: string, amount: number): string => `${item} — Eve needs it, ${amount} in the bag`,
    prestige: 'Prestige',
    prestigeLabel: (amount: number): string => `Prestige: ${amount}`,
    /** Adam's level, short, in the town banner. */
    level: (level: number): string => `Lv ${level}`,
    levelTip: (level: number, into: number, needed: number, max: boolean): string =>
      max ? `Level ${level} (maximum)` : `Level ${level} — ${into} / ${needed} XP to the next`,
  },
  hintBulb: 'Show the tip',
  pause: 'Pause',
  objectiveDone: 'Goal complete!',
  chapterDone: 'Chapter complete!',
  victory: {
    refound: 'Found a new colony',
    seeds: (seeds: number): string => `+${seeds} seed${s(seeds)}`,
    seedsHint: 'To plant in the memory garden: the new colony starts with its perks.',
    endless: 'Keep going forever',
    nights: 'Nights held',
    kills: 'Mutants defeated',
    inhabitants: 'Inhabitants',
    buildings: 'Buildings',
    playTime: 'Play time',
  },
  death: {
    title: 'You died',
    countdown: (seconds: number): string => `Respawning in ${seconds} s`,
  },
  defeat: {
    title: 'The town hall has fallen',
    text: 'The mutants got the better of the colony’s first roof.',
    replay: 'Replay this map',
    fresh: 'New map',
    seeds: (seeds: number): string => `+${seeds} seed${s(seeds)}`,
    seedsHint: 'To plant in the memory garden, on the title screen.',
    nights: 'Nights survived',
    kills: 'Mutants defeated',
    time: 'Time held',
    wave: 'Night reached',
    newRecord: 'New record!',
    recordWave: (wave: number): string => `Best night reached: ${wave}`,
    recordKills: (kills: number): string => `Most mutants defeated: ${kills}`,
  },
  hint: {
    harvestPlenty: (item: string): string => `The town has plenty of ${lower(item)} — Adam stops picking it up`,
    harvestDeliver: (item: string): string => `Enough ${lower(item)} in the bag for the sites — go deliver it`,
    harvestNone: (item: string): string => `Enough ${lower(item)}: no site needs any more`,
    inSentence: (name: string): string => lower(name),
    lessThanMinute: 'less than a minute',
    minutes: (minutes: number): string => `${minutes} minute${s(minutes)}`,
  },
  person: {
    line: (name: string, age: number, occupation: string): string => `${name}, ${age} · ${occupation}`,
    child: 'child',
    childDays: (days: number): string => `child, starts work in ${days} day${s(days)}`,
    working: 'working',
    workingAt: (building: string): string => `working: ${building}`,
    idle: 'no job',
    home: 'at home',
    outside: 'asleep',
    mood: { content: 'happy', neutral: 'neutral', unhappy: 'unhappy' },
    moodLabel: (value: number): string => `Happiness: ${value}/100 — a night in a bed raises it, a night outside lowers it`,
    needs: {
      hunger: { sated: 'well fed', wanting: 'hungry', deprived: 'starving' },
      thirst: { sated: 'not thirsty', wanting: 'thirsty', deprived: 'parched' },
    },
  },
};
