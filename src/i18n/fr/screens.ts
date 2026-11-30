/**
 * Les écrans plein cadre (titre, pause, question avant de recommencer,
 * jardin des souvenirs), la ligne de la carte, le bandeau de la partie de
 * test, les boutons de zoom, la carte du monde.
 */

export const screens = {
  title: {
    play: 'Jouer',
    resume: 'Continuer',
    /** Le (i) du pitch : toute l'histoire, ou de nouveau les deux phrases. */
    story: 'Toute l’histoire',
    storyLess: 'Moins d’histoire',
    /** La carte « Continuer » : où en est la partie sauvegardée, lue sans la charger. */
    save: {
      day: (day: number): string => `Jour ${day}`,
      colonists: (count: number): string => `${count} colon${count > 1 ? 's' : ''}`,
      chapter: (chapter: number): string => `Chapitre ${chapter}`,
      afterSignal: 'Après le Signal',
      /** Depuis quand la partie attend. */
      ago: (minutes: number): string =>
        minutes < 1 ? 'à l’instant' : minutes < 60 ? `il y a ${minutes} min` : minutes < 60 * 24 ? `il y a ${Math.floor(minutes / 60)} h` : `il y a ${Math.floor(minutes / (60 * 24))} j`,
    },
    newGame: 'Nouvelle partie',
    /** Le bouton du jardin, avec ses graines. */
    garden: (seeds: number): string => `Jardin · ${seeds}`,
    gardenLabel: 'Jardin des souvenirs',
    record: (nights: number): string =>
      `Record après le Signal : ${nights} nuit${nights > 1 ? 's' : ''} tenue${nights > 1 ? 's' : ''}`,
    bests: (wave: number, kills: number): string =>
      `Record : nuit ${wave} atteinte · ${kills} mutant${kills > 1 ? 's' : ''} abattu${kills > 1 ? 's' : ''}`,
    controls: {
      move: 'Glissez le pouce pour marcher (ZQSD / flèches sur PC)',
      harvest: 'Passez près des arbres et des rochers pour récolter',
      deliver: 'Foncez dans un chantier pour le livrer',
    },
    /** Ce que l'écran titre dit, discrètement, d'une sauvegarde qu'il n'a pas pu reprendre. */
    oldSave: 'Ancienne sauvegarde d’une autre version : nouvelle partie.',
    corruptSave: 'Sauvegarde illisible : nouvelle partie.',
    /** Un lien vers une autre carte que celle de la sauvegarde. */
    linkedMap: (seed: string): string => `Le lien mène à la carte n° ${seed} : « Nouvelle partie » pour la jouer.`,
    /** La signature au pied de l'écran titre, et le lien vers la documentation. */
    signature: 'Un produit Hermez',
    docs: 'Documentation',
  },
  daily: {
    /** Le bouton de l'écran titre : la carte de la date UTC du jour, la même pour tous. */
    button: 'Carte du jour',
    /** Dans une partie du jour, le bouton qui ramène à la partie principale. */
    back: 'Partie principale',
    today: (date: string): string => `Carte du jour · ${date}`,
    best: (score: number): string => `Meilleur score du jour : ${score}`,
    mods: {
      drought: { name: 'Sécheresse', text: 'Les puits donnent deux fois moins d’eau.' },
      scarceWood: { name: 'Bois rare', text: 'Les arbres donnent moitié moins de bois.' },
      fastMutants: { name: 'Mutants rapides', text: 'Les mutants marchent un tiers plus vite.' },
      smallColony: { name: 'Colonie de 6', text: 'Six ouvriers au départ, pas dix.' },
      slowDrills: { name: 'Foreuses lentes', text: 'Chaque minerai prend une moitié de temps de plus.' },
    },
  },
  /** L'application de bureau seulement (Steam Deck) : fermer le jeu, depuis l'écran titre ou la pause. */
  quit: 'Quitter',
  pause: {
    title: 'Pause',
    text: 'Les mutants attendent, eux aussi.',
    resume: 'Reprendre',
    settings: 'Réglages',
    titleScreen: 'Écran titre',
    restart: 'Recommencer',
  },
  confirmRestart: {
    title: 'Recommencer ?',
    text: 'Votre colonie sera perdue : la mairie, le sac, les enfants, tout.',
    confirm: 'Recommencer',
  },
  garden: {
    title: 'Jardin des souvenirs',
    text: 'Chaque colonie tombée laisse des graines. Plantées ici, elles aident toutes les colonies suivantes.',
    back: 'Retour',
    seeds: (seeds: number): string => `${seeds} graine${seeds > 1 ? 's' : ''}`,
    planted: 'Planté',
    plant: (perk: string, cost: number): string => `Planter ${perk} pour ${cost} graines`,
    pure: 'Partie pure — sans bonus, pour les défis',
  },
  seed: {
    /** `seed` : déjà mis en forme, milliers séparés. */
    map: (seed: string): string => `Carte n° ${seed}`,
    share: 'Partager cette carte',
    copied: 'Lien copié !',
    copyFailed: 'Copie impossible',
  },
  test: {
    banner: (scenario: string): string => `Partie de test · ${scenario}`,
  },
  /** La carte du monde : son bouton (raccourci M), son titre, sa croix et le geste à faire. */
  worldMap: {
    open: 'Carte du monde (M)',
    title: 'Carte du monde',
    close: 'Fermer la carte (Échap)',
    hint: 'Glissez pour parcourir · touchez pour y aller',
    /** La légende des régions (`data/regions.ts`). */
    regions: { conquered: 'Conquise', open: 'À conquérir', locked: 'Verrouillée' },
  },
  zoom: {
    zoomIn: 'Zoomer',
    recenter: 'Revenir sur Adam',
    zoomOut: 'Dézoomer',
  },
  /** Le nom de la carte Route, pour l'image de sa vignette. */
  /** L'écran d'un onglet dépassé : la partie a été reprise dans un autre onglet. */
  tabLock: {
    title: 'Partie ouverte ailleurs',
    body: 'Cette partie est jouée dans un autre onglet. Pour ne pas écraser sa progression, celui-ci a cessé de sauvegarder.',
    take: 'Reprendre la main ici',
  },
};
