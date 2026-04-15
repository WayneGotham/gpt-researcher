export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/**
 * Distributes n points evenly on a sphere surface using the Fibonacci
 * (golden angle) algorithm. Returns plain objects to avoid importing Three.js
 * in potentially server-rendered contexts.
 */
export function fibonacciSphere(n: number, radius: number): Vec3[] {
  const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle ≈ 2.399 rad
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2;       // -1 → +1
    const r = Math.sqrt(1 - y * y);          // radius at this latitude
    const theta = phi * i;
    return {
      x: Math.cos(theta) * r * radius,
      y: y * radius,
      z: Math.sin(theta) * r * radius,
    };
  });
}
