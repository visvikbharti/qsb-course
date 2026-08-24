// Widget 1 model: pseudoreplication. One hierarchical dataset (animals within
// groups, cells within animals), two Welch t-tests: one that wrongly treats
// every cell as an independent observation, one that correctly treats animal
// means as the unit of replication. All math lives here, plain ESM, so the
// React island and the node test run identical code.
import { mulberry32 } from '../../../lib/dynamics/rng.js';

export { mulberry32 } from '../../../lib/dynamics/rng.js';

/**
 * Standard normal variate via Box–Muller from a seeded uniform generator.
 * Uses two uniforms per draw (the spare is discarded so the stream of values
 * is a simple deterministic function of the rng state).
 */
export function randNorm(rng) {
  const u1 = 1 - rng(); // in (0, 1], avoids log(0)
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

/**
 * Generate one hierarchical dataset with two groups (control, treated).
 * Each group has `nAnimals` animals; each animal's latent mean is drawn
 * N(groupMean, sigmaAnimal), and its `nCells` measured cells are drawn
 * N(animalMean, sigmaCell). The true group difference is `delta`
 * (default 0: the null is TRUE — any "significance" is manufactured).
 *
 * Returns { groups: [{ name, animals: [{ latentMean, cells: number[] }] }] }.
 */
export function generateDataset({
  nAnimals,
  nCells,
  sigmaAnimal,
  sigmaCell,
  delta = 0,
  baseline = 10,
  seed = 1,
}) {
  const rng = mulberry32(seed);
  const groups = ['control', 'treated'].map((name, gi) => {
    const groupMean = baseline + (gi === 1 ? delta : 0);
    const animals = [];
    for (let a = 0; a < nAnimals; a++) {
      const latentMean = groupMean + sigmaAnimal * randNorm(rng);
      const cells = [];
      for (let c = 0; c < nCells; c++) {
        cells.push(latentMean + sigmaCell * randNorm(rng));
      }
      animals.push({ latentMean, cells });
    }
    return { name, animals };
  });
  return { groups };
}

/** Sample mean and unbiased (n−1) variance. */
export function meanVar(xs) {
  const n = xs.length;
  let m = 0;
  for (const x of xs) m += x;
  m /= n;
  let v = 0;
  for (const x of xs) v += (x - m) * (x - m);
  v /= n - 1;
  return { n, mean: m, variance: v };
}

/** All cell values of a group, flattened (the "cells as n" sample). */
export function allCells(group) {
  const out = [];
  for (const a of group.animals) for (const c of a.cells) out.push(c);
  return out;
}

/** Observed per-animal means of a group (the "animals as n" sample). */
export function animalMeans(group) {
  return group.animals.map((a) => meanVar(a.cells).mean);
}

/**
 * Welch's two-sample t-test (unequal variances) with the Welch–Satterthwaite
 * degrees of freedom and a two-sided p-value.
 * Returns { t, df, p, n1, n2, mean1, mean2 }.
 */
export function welchTTest(xs, ys) {
  const a = meanVar(xs);
  const b = meanVar(ys);
  const v1 = a.variance / a.n; // squared standard errors
  const v2 = b.variance / b.n;
  const t = (a.mean - b.mean) / Math.sqrt(v1 + v2);
  const df = ((v1 + v2) * (v1 + v2)) / ((v1 * v1) / (a.n - 1) + (v2 * v2) / (b.n - 1));
  return { t, df, p: tTwoSidedP(t, df), n1: a.n, n2: b.n, mean1: a.mean, mean2: b.mean };
}

/**
 * Both analyses of the same dataset:
 *   cells   — Welch t-test on every cell value (n = A·C per group; WRONG:
 *             cells from one animal share that animal's offset).
 *   animals — Welch t-test on observed animal means (n = A per group; right).
 */
export function analyzeDataset(ds) {
  const [g0, g1] = ds.groups;
  return {
    cells: welchTTest(allCells(g0), allCells(g1)),
    animals: welchTTest(animalMeans(g0), animalMeans(g1)),
  };
}

// ---- Student t p-value via the regularized incomplete beta ------------------

// Log-gamma, Lanczos approximation (g = 7, 9 coefficients); |rel err| < 1e-13
// for the positive arguments used here.
const LANCZOS = [
  676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61502916214059, 12.507343278686905, -0.13857109526572012,
  9.9843695780195716e-6, 1.5056327351493116e-7,
];

export function lgamma(z) {
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
  z -= 1;
  let x = 0.99999999999980993;
  for (let i = 0; i < LANCZOS.length; i++) x += LANCZOS[i] / (z + i + 1);
  const t = z + LANCZOS.length - 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

// Continued fraction for the incomplete beta (modified Lentz's method,
// Numerical Recipes "betacf").
function betacf(a, b, x) {
  const EPS = 3e-14;
  const FPMIN = 1e-300;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}

/** Regularized incomplete beta I_x(a, b). */
export function betaIncReg(a, b, x) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const front = Math.exp(
    lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x),
  );
  // Use the continued fraction directly where it converges fast; otherwise
  // use the symmetry I_x(a,b) = 1 − I_{1−x}(b,a).
  if (x < (a + 1) / (a + b + 2)) return (front * betacf(a, b, x)) / a;
  return 1 - (front * betacf(b, a, 1 - x)) / b;
}

/**
 * Two-sided p-value for Student's t statistic with `df` degrees of freedom:
 * P(|T| ≥ |t|) = I_{df/(df+t²)}(df/2, 1/2).
 */
export function tTwoSidedP(t, df) {
  return betaIncReg(df / 2, 0.5, df / (df + t * t));
}
