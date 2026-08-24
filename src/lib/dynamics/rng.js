// Small seeded PRNG (mulberry32) so stochastic widgets are reproducible in
// tests and honest in the browser: same seed, same trajectory.

/** @param {number} seed @returns {() => number} uniform [0,1) generator */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Exponential variate with rate `lambda`. */
export function randExp(rng, lambda) {
  return -Math.log(1 - rng()) / lambda;
}
