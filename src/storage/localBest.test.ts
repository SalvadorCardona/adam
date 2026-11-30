import { describe, expect, it } from 'vitest';
import { BEST_KEY, LocalBest } from './localBest.ts';
import type { SaveStorage } from './localSave.ts';

function memoryStorage(): SaveStorage & { data: Map<string, string> } {
  const data = new Map<string, string>();

  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: (key) => void data.delete(key),
  };
}

const hostile: SaveStorage = {
  getItem: () => {
    throw new DOMException('refusé', 'SecurityError');
  },
  setItem: () => {
    throw new DOMException('plein', 'QuotaExceededError');
  },
  removeItem: () => {
    throw new DOMException('refusé', 'SecurityError');
  },
};

describe('LocalBest', () => {
  it('part de zéro', () => {
    expect(new LocalBest(memoryStorage()).load()).toEqual({ wave: 0, kills: 0 });
  });

  it('garde ce qui bat le record, chiffre par chiffre', () => {
    const best = new LocalBest(memoryStorage());

    expect(best.offer(4, 10).beaten).toEqual({ wave: true, kills: true });
    expect(best.offer(3, 25)).toEqual({ best: { wave: 4, kills: 25 }, beaten: { wave: false, kills: true } });
    expect(best.offer(3, 25).beaten).toEqual({ wave: false, kills: false });
    expect(best.load()).toEqual({ wave: 4, kills: 25 });
  });

  it('ne compte pas un zéro pour un record', () => {
    expect(new LocalBest(memoryStorage()).offer(0, 0).beaten).toEqual({ wave: false, kills: false });
  });

  it('relit une valeur illisible comme zéro', () => {
    const storage = memoryStorage();

    storage.data.set(BEST_KEY, '{oups');
    expect(new LocalBest(storage).load()).toEqual({ wave: 0, kills: 0 });
    storage.data.set(BEST_KEY, '{"wave":-2,"kills":"x"}');
    expect(new LocalBest(storage).load()).toEqual({ wave: 0, kills: 0 });
  });

  it('ne lève jamais, sans stockage ou avec un stockage hostile', () => {
    for (const best of [new LocalBest(null), new LocalBest(hostile)]) {
      expect(best.load()).toEqual({ wave: 0, kills: 0 });
      expect(best.offer(5, 5).beaten).toEqual({ wave: false, kills: false });
    }
  });
});
