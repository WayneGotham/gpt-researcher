import { generateAddress } from './format-btc';

export type Category = 'retail' | 'exchange' | 'whale' | 'lost' | 'unmined' | 'satoshi';

export interface ParticleData {
  id: number;
  category: Category;
  btcAmount: number;
  address: string;
  lastActive: Date | null;
}

// Category color map (normalized RGB for Three.js)
export const CATEGORY_COLORS: Record<Category, [number, number, number]> = {
  retail:   [0.969, 0.788, 0.282], // #F7C948 gold
  exchange: [0.227, 0.749, 0.659], // #3ABFA8 teal
  whale:    [0.910, 0.510, 0.227], // #E8823A orange
  lost:     [0.361, 0.302, 0.184], // #5C4D2F dark brown
  unmined:  [0.118, 0.102, 0.063], // #1E1A10 near-black
  satoshi:  [0.655, 0.545, 0.980], // #A78BFA purple
};

export const CATEGORY_HEX: Record<Category, string> = {
  retail:   '#F7C948',
  exchange: '#3ABFA8',
  whale:    '#E8823A',
  lost:     '#5C4D2F',
  unmined:  '#1E1A10',
  satoshi:  '#A78BFA',
};

export const CATEGORY_LABELS: Record<Category, string> = {
  retail:   'Retail',
  exchange: 'Exchange',
  whale:    'Whale',
  lost:     'Lost / Dormant',
  unmined:  'Unmined',
  satoshi:  "Satoshi's Wallets",
};

// Deterministic seeded random (LCG) — ensures consistent data on re-renders
function makeRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function randomBtc(rng: () => number, min: number, max: number): number {
  // Log-distributed so we get realistic spread of small and large wallets
  const logMin = Math.log(min + 0.0001);
  const logMax = Math.log(max);
  return Math.exp(logMin + rng() * (logMax - logMin));
}

function randomDate(rng: () => number, yearsAgo: number, yearsAgoMin = 0): Date {
  const now = Date.now();
  const msPerYear = 365.25 * 24 * 60 * 60 * 1000;
  const offset = (yearsAgoMin + rng() * (yearsAgo - yearsAgoMin)) * msPerYear;
  return new Date(now - offset);
}

/**
 * Generate all particle data for the sphere.
 * totalCount: 21000 for desktop, 10500 for mobile
 */
export function generateParticles(totalCount: number): ParticleData[] {
  const scale = totalCount / 21000;

  // Particle counts per category (proportional to spec)
  const counts: [Category, number][] = [
    ['retail',   Math.round(10500 * scale)],
    ['exchange', Math.round(4200  * scale)],
    ['whale',    Math.round(2100  * scale)],
    ['lost',     Math.round(2800  * scale)],
    ['unmined',  Math.round(1050  * scale)],
    ['satoshi',  Math.round(350   * scale)],
  ];

  const particles: ParticleData[] = [];

  for (const [category, count] of counts) {
    const rng = makeRng(category.charCodeAt(0) * 31337 + count);

    for (let i = 0; i < count; i++) {
      const id = particles.length;
      let btcAmount: number;
      let lastActive: Date | null;

      switch (category) {
        case 'retail':
          btcAmount = randomBtc(rng, 0.001, 10);
          lastActive = randomDate(rng, 2, 0);
          break;
        case 'exchange':
          btcAmount = randomBtc(rng, 500, 80000);
          lastActive = randomDate(rng, 0.5, 0);
          break;
        case 'whale':
          btcAmount = randomBtc(rng, 100, 10000);
          lastActive = randomDate(rng, 5, 0);
          break;
        case 'lost':
          btcAmount = randomBtc(rng, 1, 5000);
          lastActive = randomDate(rng, 15, 3); // 3–15 years ago
          break;
        case 'unmined':
          btcAmount = randomBtc(rng, 800, 2000); // future block rewards
          lastActive = null;
          break;
        case 'satoshi':
          btcAmount = randomBtc(rng, 20000, 100000);
          lastActive = randomDate(rng, 15, 14); // 2009–2010 era
          break;
      }

      particles.push({
        id,
        category,
        btcAmount,
        address: generateAddress(id * 7919 + category.charCodeAt(0)),
        lastActive,
      });
    }
  }

  // Shuffle so categories are interleaved on the sphere
  const shuffleRng = makeRng(42);
  for (let i = particles.length - 1; i > 0; i--) {
    const j = Math.floor(shuffleRng() * (i + 1));
    [particles[i], particles[j]] = [particles[j], particles[i]];
  }

  return particles;
}

/**
 * Compute the screen-space point size for a particle.
 * Returns a value in pixels at reference camera distance (14 units).
 */
export function particleSize(btcAmount: number): number {
  const logMax = Math.log(100001); // normalize against 100k BTC
  const norm = Math.log(btcAmount + 1) / logMax;
  return 2.5 + norm * 15.5; // 2.5px base, up to ~18px for large whales
}
