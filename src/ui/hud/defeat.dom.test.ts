// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { World } from '../../sim/world.ts';
import { LocalBest } from '../../storage/localBest.ts';
import type { SaveStorage } from '../../storage/localSave.ts';
import { Defeat } from './defeat.ts';

function memoryStorage(): SaveStorage {
  const data = new Map<string, string>();

  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v), removeItem: (k) => void data.delete(k) };
}

describe('Defeat — records', () => {
  it('signale un record battu, puis plus rien quand il tient', () => {
    const bests = new LocalBest(memoryStorage());
    const world = new World(1);
    const defeat = new Defeat(world, bests);

    world.night = 3;
    world.kills = 12;
    defeat.show();
    expect(defeat.root.querySelector('.overlay-record-title')).not.toBeNull();
    expect(bests.load()).toEqual({ wave: 3, kills: 12 });

    world.kills = 5;
    defeat.show();
    expect(defeat.root.querySelector('.overlay-record-title')).toBeNull();
    expect(bests.load()).toEqual({ wave: 3, kills: 12 });
    defeat.dispose();
  });
});
