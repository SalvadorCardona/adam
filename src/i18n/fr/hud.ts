/**
 * Section `hud` du dictionnaire français : la quête, le conseil, l'horloge,
 * les bulles, les bandeaux, les écrans de victoire et de défaite. Le jeu
 * vouvoie le joueur ; les répliques d'Ève sont dans `content.eve`.
 *
 * Un nom d'objet, de bâtiment ou de météo glissé dans une phrase arrive tel
 * que le dictionnaire le donne (`t().items[id]`, avec sa majuscule) : c'est
 * ici qu'on le met en minuscules au milieu d'une phrase, avec l'article et
 * l'accord.
 */

import { BUILDINGS } from '../../data/buildings.ts';
import { LORE } from '../../data/lore.ts';

const HALL = LORE.buildings.townHall.name;
const NURSERY = LORE.buildings.nursery.name.toLowerCase();

/** « s » au pluriel : en français, 0 et 1 sont au singulier. */
const s = (n: number): string => (n > 1 ? 's' : '');

/** Un nom tel qu'on le lit au milieu d'une phrase : « Bois » → « bois ». */
const lower = (name: string): string => String(name).toLowerCase();

export const hud = {
  /** Le compteur de performances : images par seconde, durée d'un tick, réveils du scheduler par tick. */
  perf: (fps: number, tickMs: number, wakes: number): string =>
    `${fps.toFixed(0)} FPS · ${tickMs.toFixed(2).replace('.', ',')} ms/tick · ${wakes.toFixed(1).replace('.', ',')} réveils/tick`,
  /** Pourquoi un bâtiment armé ne se pose pas (`PlacementRejection`). */
  rejection: {
    occupied: 'Emplacement déjà occupé',
    terrain: 'Terrain non constructible',
    polluted: 'Terre polluée — une station de dépollution la nettoiera',
    radioactive: 'Terre radioactive — rien ne la nettoie, pas encore',
    outOfReach: 'Trop loin — rapprochez-vous',
    resource: 'Dégagez d’abord les arbres et rochers',
    onPlayer: 'Vous êtes sur l’emplacement',
    locked: 'Pas encore débloqué — il faut son plan, ou tenir encore une nuit',
    unique: 'Un seul par colonie — il y en a déjà un',
    shore: 'Le puits se pose au bord d’une rivière',
    nearHall: `Trop près de la mairie — l’antenne se dresse à ${BUILDINGS.antenna.hallDistance} cases au moins`,
    enemyZone: 'Une base mutante tient cette zone — abattez-la d’abord',
    unexplored: 'Zone inexplorée — allez-y d’abord',
    region: 'Région à conquérir — vainquez son gardien d’abord',
  },
  /** Pourquoi un arc n'a pas été forgé (`GearRejection`, hors `missing`). */
  gear: {
    outOfReach: 'Trop loin de la forge — rapprochez-vous',
    maxLevel: 'Vous avez déjà le meilleur arc',
    missingItems: 'Il manque de quoi forger cet arc — ni dans le sac, ni en ville',
  },
  /** Pourquoi un compagnon n'a pas été recruté (`RecruitRejection`, hors `missing`). */
  recruit: {
    outOfReach: 'Trop loin de la caserne — rapprochez-vous',
    busy: 'La caserne forme déjà une recrue',
    full: 'Troupe complète : cinq compagnons au plus',
    missingItems: 'Il manque de quoi équiper cette recrue — ni dans le sac, ni en ville',
  },
  /** Pourquoi une réparation n'a pas eu lieu (`RepairRejection`, hors `missing`). */
  repair: {
    outOfReach: 'Trop loin — rapprochez-vous',
    intact: 'Rien à réparer',
    noMaterial: 'Il faut du bois pour réparer — ni dans le sac, ni en ville',
  },
  /** D'où vient une vague, dit comme on le dirait. */
  from: {
    north: 'par le nord',
    northEast: 'par le nord-est',
    east: 'par l’est',
    southEast: 'par le sud-est',
    south: 'par le sud',
    southWest: 'par le sud-ouest',
    west: 'par l’ouest',
    northWest: 'par le nord-ouest',
  },
  /** Les points d'intérêt de la carte : ce qui flotte quand Adam en trouve un, et leur repère de bord. */
  discovery: {
    ruin: 'Ruine fouillée !',
    secret: 'Cachette trouvée !',
    plan: (building: string): string => `Plan trouvé : ${building}`,
    research: 'De quoi avancer la recherche',
    marker: { chest: 'Coffre', ruin: 'Ruine', secret: 'Cachette' },
  },
  /** L'élevage de cochons : les bulles de la boucle forêt → base. */
  pigs: {
    tamed: 'Le cochon vous suit ! Ramenez-le à l’élevage.',
    fledScare: 'Le cochon, effrayé, s’est enfui…',
    fledLost: 'Le cochon vous a perdu et s’est enfui…',
    penned: (pigs: number): string => `Un cochon rejoint l’élevage (${pigs})`,
    escaped: (count: number): string => (count > 1 ? `${count} cochons se sont échappés !` : 'Un cochon s’est échappé !'),
  },
  /** Les rencontres de la route (`data/encounters.ts`) : survivant blessé, marchand, biche dorée. */
  encounters: {
    following: 'Le survivant vous suit en boitant — direction la mairie !',
    fledScare: 'Le survivant, effrayé, s’est enfui…',
    fledLost: 'Le survivant vous a perdu : il attend là où il est.',
    joined: (name: string): string => `${name} rejoint la colonie : un ouvrier de plus !`,
    deerCaught: 'La biche dorée se laisse approcher !',
  },
  /** Les bulles empilées des événements. */
  toast: {
    /** Un objectif réussi en cours de chapitre : son nom, ce qu'il rapporte. */
    objectiveDone: (title: string, celebration: string): string => `Objectif réussi : ${title}. ${celebration}`,
    saveFailed: 'Sauvegarde impossible — le stockage du navigateur est plein ou bloqué',
    depositFar: 'Trop loin de la mairie — rapprochez-vous pour déposer',
    depositNoTown: 'Pas encore de ville : bâtissez d’abord la mairie',
    siteNothing: 'Rien dans le sac que ce chantier attende',
    supplyNothing: 'Rien dans le sac ni en ville que ce bâtiment attende',
    nurseryHungry: 'La nurserie attend de la nourriture pour le prochain enfant',
    chestEmpty: 'Le coffre est vide',
    bagFullTake: 'Sac plein — rien à prendre de plus',
    bagFullTown: 'Sac plein — allez déposer en ville',
    bagFullSite: 'Sac plein — allez livrer le chantier',
    bagFullDrop: 'Sac plein — tapez le sac, puis « Jeter »',
    upgradeMissing: 'Il manque de quoi payer — ni dans le sac, ni en ville',
    upgradeLocked: 'Ce niveau attend une recherche du labo',
    /** `building` : le nom de la décoration, avec sa majuscule. */
    decorRemoved: (building: string, toTown: boolean): string => `${building} retiré — ${toTown ? 'le coût retourne en ville' : 'le coût reste au sol'}`,
    /** `item` : le nom de l'objet, avec sa majuscule. */
    repairedFromTown: (amount: number, item: string): string => `Réparé avec ${amount} ${lower(item)} de la ville`,
    /** Ève prévient de la Reine alors qu'elle n'est pas encore arrivée. */
    eveRadio: (line: string): string => `Ève, par radio : ${line}`,
    dusk: 'La nuit tombe — rentrez !',
    dawn: (night: number): string => `L’aube ! Nuit ${night} survécue`,
    destroyed: (building: string): string => `${building} détruite`,
    /** `building` : le nom du bâtiment, avec sa majuscule. */
    siteCancelled: (building: string, toTown: boolean): string =>
      `Chantier annulé : ${building} — ${toTown ? 'le livré retourne en ville' : 'le livré reste au sol'}`,
    childBorn: (name: string): string => `${name} est né à la nurserie !`,
    mutantStunned: 'Un mutant assommé ! Touchez-le pour l’emmener à la clinique',
    patientFollowing: 'Il vous suit en boitillant — direction la clinique',
    patientAdmitted: 'Admis à la clinique : une nuit de soins',
    mutantHealed: 'Un ex-mutant sort de la clinique : un porteur de plus !',
    kidGrewUp: (name: string): string => `${name} a 14 ans, un ouvrier de plus`,
    /** Un ouvrier à bout : le temps qu'il lui reste. */
    starving: {
      hunger: (name: string, seconds: number): string => `${name} meurt de faim dans ${seconds} s — de la nourriture !`,
      thirst: (name: string, seconds: number): string => `${name} meurt de soif dans ${seconds} s — de l’eau !`,
    },
    workerStarved: {
      hunger: (name: string): string => `${name} est mort de faim`,
      thirst: (name: string): string => `${name} est mort de soif`,
    },
    /** Plusieurs morts en moins de 10 s : un seul toast. */
    workersStarved: (count: number, cause: 'hunger' | 'thirst' | 'mixed'): string =>
      `${count} colons sont morts ${cause === 'hunger' ? 'de faim' : cause === 'thirst' ? 'de soif' : 'de faim ou de soif'}`,
    /** Le bouton du toast de deuil : la caméra va là où ils sont tombés. */
    see: 'Voir',
    /** Un enfant affamé ou assoiffé ne prend pas d'année : un message par besoin. */
    growthStunted: {
      hunger: (name: string): string => `${name} a faim : pas d’anniversaire cette aube`,
      thirst: (name: string): string => `${name} a soif : pas d’anniversaire cette aube`,
    },
    /** `weather` : le nom de la météo, avec sa majuscule ; `advice` : son conseil. */
    weatherSoon: (weather: string, seconds: number, advice: string): string => `${weather} dans ${seconds} s — ${advice}`,
    weatherEnded: (weather: string): string => `Fin : ${lower(weather)}`,
    knockedOut: 'Adam s’est évanoui — il se réveille à la mairie',
    eveArriving: 'Quelqu’un arrive à vélo…',
    eveArrived: 'Ève a rejoint la colonie !',
    caravanArriving: 'Une caravane de troc arrive au bord de la clairière',
    caravanLeaving: 'La caravane repart',
    /** Un objet de la liste de `storedAtHall` : « 3 bois » ; `item` avec sa majuscule. */
    storedItem: (amount: number, item: string): string => `${amount} ${lower(item)}`,
    /** `list` : « 3 bois, 2 pierre », ce qui n'est pas entré dans le sac. */
    storedAtHall: (list: string): string => `Sac plein : ${list} attend à la mairie`,
    tradeFar: 'Approchez-vous de la charrette',
    tradeMissing: 'Il manque de quoi payer cet échange',
    tradeDone: 'Cet échange est déjà fait',
    tradeGone: 'La caravane est repartie',
    planReceived: (building: string): string => `Plan reçu : ${building}`,
    toolReceived: (tool: string): string => `Outil reçu : ${tool}`,
    researchStarted: (research: string): string => `${research} : la recherche commence`,
    researchCompleted: (effect: string): string => `Recherche terminée — ${effect}`,
    /** `labels` : les bâtiments entrés au menu, déjà joints. */
    buildingsUnlocked: (n: number, labels: string): string =>
      n > 1 ? `Nouveaux bâtiments débloqués : ${labels}` : `Nouveau bâtiment débloqué : ${labels}`,
    researchBusy: 'La file de ce labo est pleine',
    researchTaken: 'Un autre labo mène déjà cette recherche',
    researchLocked: 'Il manque une recherche avant celle-ci',
    researchNothing: 'Rien dans le sac ni en ville que cette recherche attende',
    antennaRaised: (floor: number, night: number): string =>
      `Étage ${floor} debout ! La nuit ${night}, toutes les vagues marcheront sur l’antenne.`,
    antennaFell: (floor: number): string => `L’antenne a perdu un étage — elle retombe à l’étage ${floor}`,
    /** `gear` : l'arc qu'il faut, avec sa majuscule. */
    betterGear: (gear: string, level: number): string => `Il vous faut un meilleur équipement : ${gear} (niveau ${level}) — forgez-le à la forge`,
    enemyZone: (level: number): string => `Zone d’une base mutante (niveau ${level}) : ni récolte ni construction tant qu’elle tient`,
    baseDestroyed: (prestige: number): string => `Base mutante détruite ! +${prestige} Prestige, sa zone est libre`,
    /** `biome` et `guardian` : leurs noms, avec leur majuscule. */
    regionOpen: (biome: string, guardian: string): string => `${biome} à conquérir : vainquez son gardien, ${guardian}, pour y bâtir`,
    regionLocked: (biome: string, era: string): string => `${biome} verrouillée : il faut l’ère « ${era} » pour que son gardien se montre`,
    regionConquered: (biome: string, prestige: number): string => `${biome} conquise ! +${prestige} Prestige — on peut y bâtir`,
    baseShielded: 'Son chef la protège : abattez-le d’abord, le bouclier tombera avec lui',
    levelUp: (level: number, maxHp: number): string => `Niveau ${level} ! +${maxHp} PV max — choisissez un talent`,
    chiefDefeated: (prestige: number): string => `Chef de base abattu ! +${prestige} Prestige — la base n’a plus de bouclier`,
    /** `gear` : l'arc forgé, avec sa majuscule. */
    companionTraining: (label: string, seconds: number): string => `${label} en formation — ${seconds} s`,
    companionJoined: (label: string): string => `${label} rejoint Adam !`,
    companionDied: (label: string): string => `${label} est tombé — recrutez-en un autre à la caserne`,
    /** `tool` : la hache ou la pioche forgée, avec sa majuscule. */
    toolCrafted: (tool: string): string => `${tool} forgée : un coup rapporte une unité de plus`,
    gearCrafted: (gear: string, level: number): string => `${gear} forgé : vous entamez les bases de niveau ${level}`,
    survivors: (count: number): string =>
      count > 1
        ? `${count} survivants arrivent à l’appel de l’antenne : ${count} porteurs de plus`
        : 'Un survivant arrive à l’appel de l’antenne : un porteur de plus',
  },
  /** Ce qui monte du toit d'un bâtiment achevé, ou de la tête d'Adam. */
  float: {
    built: (building: string): string => `${building} bâtie !`,
    /** Un niveau atteint : son nom, tel quel. */
    upgraded: (level: string): string => `${level} !`,
    /** L'objet refusé à la récolte : il en a assez. */
    enough: 'assez',
    /** Le Prestige gagné, qui monte du bâtiment ou de l'ennemi. */
    prestige: (amount: number): string => `+${amount} Prestige`,
    /** L'expérience gagnée sur un ennemi abattu. */
    xp: (amount: number): string => `+${amount} XP`,
  },
  /** Le bandeau des vagues et de la Reine. */
  wave: {
    night: (night: number): string => `Nuit ${night}`,
    /** Le compteur sous la capsule de vague : abattus sur envoyés. */
    tally: (done: number, total: number): string => `${done} mutants abattus sur ${total}`,
    reinforcements: 'Renforts',
    /** `from` : « par le nord » (`from`). */
    queen: (from: string): string => `La Reine des flaques sort ${from} !`,
    /** `target` : le nom du bâtiment visé, avec sa majuscule — tous ceux que vise une vague sont féminins. */
    boss: (from: string, target: string): string => `Un gros mutant mène la charge ${from} : il vise la ${lower(target)} !`,
    /** `bases` : combien de bases lâchent les leurs ; `from` dit où est la plus proche. */
    mutants: (count: number, bases: number, from: string, target: string): string =>
      bases > 1
        ? `${count} mutants sortent de ${bases} bases, la plus proche ${from} : ils visent la ${lower(target)} !`
        : count > 1
          ? `${count} mutants arrivent ${from} : ils visent la ${lower(target)} !`
          : `${count} mutant arrive ${from} : il vise la ${lower(target)} !`,
    cleared: (night: number): string => `Nuit ${night} — vague repoussée !`,
    clearedText: 'Ramassez ce que les mutants ont lâché',
    queenSlain: 'La Reine des flaques est tombée !',
    queenSlainText: (night: number): string => `Nuit ${night} — son cœur radioactif est au sol`,
    queenNight: (night: number): string => `Nuit ${night} — la Reine des flaques`,
    /** `time` : « 1:05 ». */
    queenIn: (time: string): string => `Elle sort dans ${time}`,
    /** La capsule de l'annonce : « Vague dans 2:30 ». */
    soonShort: (time: string): string => `Vague dans ${time}`,
    /** Son détail : `from` dit où est la base de tête (« par le nord »), `leader` le chef qui la mène. */
    soon: (time: string, count: number, bases: number, from: string, leader: 'boss' | 'queen' | null): string =>
      `Vague dans ${time} : ${count} mutant${s(count)}` +
      (bases > 1 ? ` de ${bases} bases, la plus proche ${from}` : ` ${from}`) +
      (leader === 'queen' ? ', menés par la Reine des flaques' : leader === 'boss' ? ', menés par un gros mutant' : ''),
    /** Le bandeau de l'annonce, et la notification. */
    announced: (time: string, count: number, from: string): string =>
      `Une vague arrive dans ${time} : ${count} mutant${s(count)} ${from}. Préparez les défenses !`,
    notifyTitle: 'Vague en approche',
    /** `list` : « 6 bois, 6 pierre ». */
    bounty: (night: number, list: string): string => `Nuit ${night} repoussée — prime : ${list}`,
  },
  /** La quête en haut de l'écran. */
  quest: {
    chapter: (index: number, total: number): string => `Chapitre ${index}/${total}`,
    afterSignal: 'Après le Signal',
    defeat: 'Défaite',
    hallFallen: `La ${HALL.toLowerCase()} est tombée.`,
    attack: 'Attaque !',
    endless: 'Tenir le plus longtemps possible',
    /** La ligne de l'attaque : « Nuit 3 · 4 mutants ». */
    status: (night: number, mutants: number): string => `Nuit ${night} · ${mutants} mutant${s(mutants)}`,
    inhabitants: 'Habitants',
    kills: 'Mutants abattus',
    /** Le compteur d'ouvriers : « 6/10 », libres sur le total. */
    crew: (free: number, total: number): string => `${free} ouvrier${s(free)} libre${s(free)} sur ${total} — voir le détail`,
    noCrew: 'Aucun ouvrier pour l’instant.',
    assigned: 'Affectés',
    free: 'Libres',
    emptyPosts: 'Postes vides',
    portersBusy: 'Porteurs occupés',
    portersIdle: 'Porteurs en attente',
    nurseryPaused: `la ${NURSERY} est en pause`,
    nurseryWaits: (missing: number, item: string): string => `la ${NURSERY} attend ${missing} ${lower(item)}${s(missing)}`,
    babyIn: (time: string): string => `bébé dans ${time}`,
    /** Sous une ligne d'objectif dont le bâtiment n'est pas au menu : `cost`, « 8 bois, 4 pierres ». */
    labLock: (research: string, cost: string): string => `Au labo : ${research} (${cost})`,
    /** Un objet du coût d'une recherche : « 4 pierres », « 8 bois ». */
    labCost: (amount: number, item: string): string => `${amount} ${item.toLowerCase()}${amount > 1 && !/[sx]$/i.test(item) ? 's' : ''}`,
  },
  /** L'horloge du jour et de la nuit. */
  clock: {
    /** `left` : « 1:31 ». */
    night: (day: number, left: string): string => `Nuit ${day} · aube dans ${left}`,
    day: (day: number, left: string): string => `Jour ${day} · nuit dans ${left}`,
    /** Le numéro du jour, à côté du cadran. */
    short: (day: number): string => `J${day}`,
  },
  /** « Passer la nuit », à côté de l'horloge par nuit calme ; actif, le temps jusqu'à l'aube. */
  /** Les faveurs de l'aube (`ui/boonPanel.ts`) et leur capsule à côté de l'horloge. */
  /** Le défi du jour, dans la quête, et son toast. */
  /** Au crépuscule d'une nuit d'étoiles filantes (`data/starfall.ts`). */
  starfall: 'Ève : « Ce soir, il va pleuvoir des étoiles. Les éclats valent le détour ! »',
  daily: {
    title: 'Défi du jour',
    done: (label: string, prestige: number, streak: number): string =>
      `Défi du jour réussi : ${label} ! +${prestige} Prestige${streak > 1 ? ` · ${streak} jours d’affilée` : ''}`,
    /** La série en cours, à côté du titre. */
    streak: (days: number): string => `${days} d’affilée`,
  },
  boon: {
    title: 'Faveur de l’aube',
    lead: 'La nuit est tenue. Ève a déniché de quoi vous aider : choisissez une carte.',
    later: 'Plus tard',
    parcel: 'Colis',
    forTheDay: 'Pour la journée',
    /** La capsule, quand une faveur attend. */
    /** Le toast de l'aube, et son bouton. */
    ready: 'L’aube vous fait une faveur : choisissez une carte.',
    see: 'Voir',
    offer: 'Faveur de l’aube',
    /** Le toast, à la carte prise. */
    chosen: (label: string): string => `${label} !`,
  },
  /** Les talents d'Adam (`ui/talentPanel.ts`) : les cartes d'un niveau, la liste des talents pris, la capsule. */
  talent: {
    title: 'Talents d’Adam',
    lead: (level: number): string => `Niveau ${level} ! Choisissez un talent pour Adam.`,
    /** Plusieurs niveaux passés d'un coup : ce qui reste à choisir après celui-ci. */
    more: (count: number): string => `Encore ${count} talent${count > 1 ? 's' : ''} à choisir ensuite.`,
    later: 'Plus tard',
    close: 'Fermer',
    /** Sur une carte : combien de fois on l'a déjà pris, sur son maximum. */
    stack: (count: number, max: number): string => `Pris ${count}/${max}`,
    taken: 'Talents pris',
    none: 'Aucun talent pour l’instant : abattez des ennemis pour passer un niveau.',
    /** Un talent pris plusieurs fois, dans la liste. */
    times: (count: number): string => `×${count}`,
    /** La capsule, quand un talent attend. */
    offer: 'Talent à choisir',
    /** Le niveau d'Adam, quand on le touche. */
    open: 'Voir les talents d’Adam',
    see: 'Choisir',
    /** Le toast, au talent pris. */
    chosen: (label: string): string => `${label} !`,
  },
  /** La pile d'événements : le plus pressant, puis « +N » qui ouvre la liste. */
  events: {
    more: (count: number): string => `${count} autre${count > 1 ? 's' : ''} événement${count > 1 ? 's' : ''} — voir la liste`,
  },
  hasten: {
    idle: 'Passer la nuit',
    active: (left: string): string => `Aube dans ${left}`,
  },
  /** La Volée d'Adam (bouton du HUD) et le combo de nuit (capsule). */
  skill: {
    name: 'Volée',
    /** `keys` : « Espace » au clavier. */
    ready: (keys: string): string => `Volée : trois flèches en éventail, vers où vous marchez (${keys})`,
    cooling: (seconds: number): string => `Volée : prête dans ${seconds} s`,
    combo: (count: number, multiplier: string): string => `Combo ×${multiplier} · ${count}`,
    comboTip: 'Abattez les mutants d’affilée, sans qu’un bâtiment soit touché : le Prestige en bonus est versé à l’aube.',
    comboBroken: (count: number): string => `Combo perdu : un bâtiment est touché (${count} d’affilée)`,
    comboPaid: (prestige: number): string => `Combo de la nuit : +${prestige} Prestige`,
    cleanNight: (seconds: number): string => `Nuit nette ! L’aube vient dans ${seconds} s`,
    cleanPaid: 'Nuit nette',
  },
  /** La météo en capsule, sous la quête. */
  weather: {
    /** `weather` : son nom, avec sa majuscule. */
    soon: (weather: string, seconds: number): string => `${weather} dans ${seconds} s`,
  },
  /** L'alerte de nourriture ou d'eau, sous la population : la ville va en manquer. */
  needAlert: {
    soonShort: (minutes: number): string => `${minutes} min`,
    outShort: 'à sec',
    /** `who` : qui en manque déjà (`wanting`), vide si personne. */
    soon: (item: string, minutes: number, who: string): string =>
      `${item} : plus que ${minutes} min en ville${who ? ` — ${who}, taper pour voir` : ''}`,
    out: (item: string, who: string): string => `${item} : la ville n’en a plus${who ? ` — ${who}, taper pour voir` : ''}`,
    wanting: {
      hunger: (count: number): string => `${count} ${count > 1 ? 'ont' : 'a'} faim`,
      thirst: (count: number): string => `${count} ${count > 1 ? 'ont' : 'a'} soif`,
    },
  },
  /** La population : au travail, inactifs, au repos, enfants. */
  people: {
    working: (n: number): string => `${n} ouvrier${s(n)} au travail`,
    idle: (n: number): string => `${n} ouvrier${s(n)} inactif${s(n)}${n > 0 ? ' — taper pour en voir un' : ''}`,
    resting: (n: number): string => `${n} ouvrier${s(n)} au repos`,
    /** Le résumé de la bulle, lu par les lecteurs d'écran. */
    summary: (working: number, idle: number, resting: number): string =>
      `${working} au travail · ${idle} inactif${s(idle)} · ${resting} au repos`,
    children: (n: number): string => `${n} enfant${s(n)}`,
    /** L'Habitation : logés / ouvriers adultes. */
    housing: (housed: number, population: number): string =>
      `Habitation — ${housed} logé${s(housed)} sur ${population} habitant${s(population)}` +
      (population > housed ? ` : ${population - housed} dor${population - housed > 1 ? 'ment' : 't'} dehors, bâtissez une Maison` : ''),
    /** Le Bonheur de la ville : la note moyenne sur 100 ; la somme des bonheurs reste pour les objectifs. */
    happinessName: 'Bonheur de la ville',
    happiness: (total: number, average: number, unhappy: number): string =>
      `Bonheur de la ville : ${average}/100 en moyenne (total ${total}, ${unhappy} malheureux)`,
  },
  /** Les compagnons d'Adam, dans la bulle de la population. */
  army: {
    /** `n` compagnons sur `max`, `hp` points de vie sur `maxHp`, `training` recrues en formation. */
    label: (n: number, max: number, hp: number, maxHp: number, training: number): string =>
      `Compagnons : ${n}/${max} — santé ${hp}/${maxHp}` + (training > 0 ? ` (${training} en formation)` : ''),
  },
  /** Le sac et la ville, en version compacte. */
  stock: {
    bag: 'Sac',
    bagLabel: (total: number, capacity: number): string => `Ouvrir le sac : ${total} objets sur ${capacity}`,
    bagLabelTown: (total: number, capacity: number, town: number): string =>
      `Ouvrir le sac : ${total} objets sur ${capacity}, ${town} en ville`,
    town: 'Ville',
    toBuild: 'à bâtir',
    townTitle: 'Ville — le stock de la mairie, qui paie les constructions',
    /** Les libellés des icônes, au survol ou à l'appui long ; `item` : le nom de l'objet, avec sa majuscule. */
    bagTip: (total: number, capacity: number): string => `Sac — ${total} objet${s(total)} sur ${capacity}`,
    townTotal: (total: number): string => `Ville — ${total} objet${s(total)} en stock`,
    inBag: (item: string, amount: number): string => `${item} — ${amount} dans le sac`,
    inTown: (item: string, amount: number): string => `${item} — ${amount} en ville`,
    /** La même, quand l'objet monte ou baisse sur la dernière minute. */
    /** La ville en a assez : Adam n'en ramasse plus en passant. */
    inTownPlenty: (item: string, amount: number): string => `${item} — ${amount} en ville, assez : Adam n’en ramasse plus en passant`,
    inTownUp: (item: string, amount: number): string => `${item} — ${amount} en ville, en hausse`,
    inTownDown: (item: string, amount: number): string => `${item} — ${amount} en ville, en baisse`,
    wanted: (item: string, amount: number): string => `${item} — Ève en demande, ${amount} dans le sac`,
    prestige: 'Prestige',
    prestigeLabel: (amount: number): string => `Prestige : ${amount}`,
    /** Le niveau d'Adam, court, dans le bandeau de la ville. */
    level: (level: number): string => `Niv. ${level}`,
    levelTip: (level: number, into: number, needed: number, max: boolean): string =>
      max ? `Niveau ${level} (maximum)` : `Niveau ${level} — ${into} / ${needed} XP pour le suivant`,
  },
  hintBulb: 'Afficher le conseil',
  pause: 'Pause',
  /** Le bandeau d'un objectif réussi sans bandeau à lui. */
  objectiveDone: 'Objectif réussi !',
  chapterDone: 'Chapitre terminé !',
  victory: {
    refound: 'Fonder une nouvelle colonie',
    seeds: (seeds: number): string => `+${seeds} graine${s(seeds)}`,
    seedsHint: 'À planter au jardin des souvenirs : la nouvelle colonie partira avec ses bonus.',
    endless: 'Continuer sans fin',
    nights: 'Nuits tenues',
    kills: 'Mutants abattus',
    inhabitants: 'Habitants',
    buildings: 'Bâtiments',
    playTime: 'Temps de jeu',
  },
  death: {
    title: 'Vous êtes mort',
    countdown: (seconds: number): string => `Réapparition dans ${seconds} s`,
  },
  defeat: {
    title: `La ${HALL.toLowerCase()} est tombée`,
    text: 'Les mutants ont eu raison du premier toit de la colonie.',
    replay: 'Rejouer cette carte',
    fresh: 'Nouvelle carte',
    seeds: (seeds: number): string => `+${seeds} graine${s(seeds)}`,
    seedsHint: 'À planter au jardin des souvenirs, sur l’écran titre.',
    nights: 'Nuits survécues',
    kills: 'Mutants abattus',
    time: 'Temps tenu',
    wave: 'Nuit atteinte',
    newRecord: 'Nouveau record !',
    recordWave: (wave: number): string => `Meilleure nuit atteinte : ${wave}`,
    recordKills: (kills: number): string => `Plus de mutants abattus : ${kills}`,
  },
  /** Ce que `hint.ts` écrit lui-même ; les répliques d'Ève sont dans `content.eve.hints`. */
  hint: {
    /** `item` : le nom de l'objet, avec sa majuscule. */
    harvestPlenty: (item: string): string => `La ville a assez de ${lower(item)} — Adam n’en ramasse plus en passant`,
    harvestDeliver: (item: string): string => `Assez de ${lower(item)} dans le sac pour les chantiers — allez les livrer`,
    harvestNone: (item: string): string => `Assez de ${lower(item)} : aucun chantier n’en attend plus`,
    /** Un nom glissé dans une réplique d'Ève (`{item}`, `{building}`) : « bois », « mairie ». */
    inSentence: (name: string): string => lower(name),
    /** Le temps d'une attente, glissé dans `{time}`. */
    lessThanMinute: 'moins d’une minute',
    minutes: (minutes: number): string => `${minutes} minute${s(minutes)}`,
  },
  /** L'infobulle d'un habitant : « Lina, 12 ans · enfant, travaille dans 2 jours ». */
  person: {
    line: (name: string, age: number, occupation: string): string => `${name}, ${age} ans · ${occupation}`,
    child: 'enfant',
    childDays: (days: number): string => `enfant, travaille dans ${days} jour${s(days)}`,
    working: 'au travail',
    workingAt: (building: string): string => `au travail : ${building}`,
    idle: 'sans travail',
    home: 'à la maison',
    outside: 'endormi',
    /** Son moral, sous ses jauges : « content », « neutre », « malheureux ». */
    mood: { content: 'content', neutral: 'neutre', unhappy: 'malheureux' },
    moodLabel: (value: number): string => `Bonheur : ${value}/100 — une nuit dans un lit le fait monter, une nuit dehors baisser`,
    /** L'état d'un besoin, sous la ligne : « rassasié », « a faim », « affamé » ; « désaltéré », « a soif », « assoiffé ». */
    needs: {
      hunger: { sated: 'rassasié', wanting: 'a faim', deprived: 'affamé' },
      thirst: { sated: 'désaltéré', wanting: 'a soif', deprived: 'assoiffé' },
    },
  },
};
