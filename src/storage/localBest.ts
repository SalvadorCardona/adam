/**
 * Les records de l'appareil : la meilleure vague atteinte et le plus grand
 * nombre de mutants abattus en une colonie. Une clé du `localStorage` à part
 * (comme le jardin et le record du Signal), que « Recommencer » n'efface pas.
 * Le bilan de défaite les propose, l'écran titre les affiche.
 *
 * Chaque accès au stockage peut lever, et aucun ne doit empêcher de jouer.
 */

import type { SaveStorage } from './localSave.ts';

/** La clé des records — distincte de `SAVE_KEY`, `GARDEN_KEY` et `RECORD_KEY`. */
export const BEST_KEY = 'adam:best';

export interface Best {
  /** La nuit la plus lointaine atteinte. */
  wave: number;
  /** Le plus de mutants abattus en une colonie. */
  kills: number;
}

/** Ce qu'une colonie a fait, et lequel de ses deux chiffres bat le record d'avant. */
export interface BestOutcome {
  best: Best;
  /** Vrai pour un chiffre battu — pas pour un premier chiffre à zéro. */
  beaten: { wave: boolean; kills: boolean };
}

const NONE: Best = { wave: 0, kills: 0 };

function count(value: unknown): number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0 ? value : 0;
}

export class LocalBest {
  private readonly storage: SaveStorage | null;

  public constructor(storage: SaveStorage | null) {
    this.storage = storage;
  }

  /** Le `localStorage` du navigateur, s'il est joignable. */
  public static browser(): LocalBest {
    try {
      return new LocalBest(globalThis.localStorage ?? null);
    } catch {
      return new LocalBest(null);
    }
  }

  /** Les records, ou zéro partout s'il n'y en a pas ou qu'ils ne se relisent pas. */
  public load(): Best {
    try {
      const raw = this.storage?.getItem(BEST_KEY);

      if (!raw) return { ...NONE };

      const data: unknown = JSON.parse(raw);

      if (typeof data !== 'object' || data === null) return { ...NONE };

      const { wave, kills } = data as Record<string, unknown>;

      return { wave: count(wave), kills: count(kills) };
    } catch {
      return { ...NONE };
    }
  }

  /** Garde ce qui bat les records. Renvoie les records d'après et ce qui a été battu. */
  public offer(wave: number, kills: number): BestOutcome {
    const before = this.load();
    const beaten = { wave: count(wave) > before.wave, kills: count(kills) > before.kills };
    const best = { wave: beaten.wave ? wave : before.wave, kills: beaten.kills ? kills : before.kills };

    if (!this.storage || (!beaten.wave && !beaten.kills)) return { best: before, beaten: { wave: false, kills: false } };

    try {
      this.storage.setItem(BEST_KEY, JSON.stringify(best));
      return { best, beaten };
    } catch {
      return { best: before, beaten: { wave: false, kills: false } };
    }
  }
}
