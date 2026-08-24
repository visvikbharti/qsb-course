// Widget 8 model: multiple hypothesis testing. Seeded simulation of m
// simultaneous one-sided z-tests — floor(pi1*m) true effects with z ~ N(mu,1),
// the rest null with p ~ Uniform(0,1) — plus the three decision procedures
// (no correction, Bonferroni, Benjamini–Hochberg step-up) implemented exactly.
// Pure plain-ESM: imported by both the React island and the node test.
import { mulberry32 } from '../../../lib/dynamics/rng.js';

// ---- Normal distribution --------------------------------------------------

/**
 * Error function via Abramowitz & Stegun 7.1.26 (max abs error 1.5e-7).
 * Pinned against scipy.special.erf in scripts/tests/multiple-testing.test.mjs.
 */
export function erfAS(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  // a1..a5 from A&S 7.1.26, Horner form.
  const poly =
    t *
    (0.254829592 +
      t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  return sign * (1 - poly * Math.exp(-ax * ax));
}

/** Standard normal CDF Phi(z). */
export function phi(z) {
  return 0.5 * (1 + erfAS(z / Math.SQRT2));
}

/** One-sided (upper tail) p-value for a z-score: p = 1 - Phi(z). */
export function pOneSided(z) {
  const p = 1 - phi(z);
  // A&S keeps erf < 1, but clamp defensively so downstream sorting never
  // sees p outside (0, 1].
  return Math.min(1, Math.max(p, 1e-16));
}

/** Standard normal quantile by bisection on phi (error ~1e-6, set by A&S). */
export function normQuantile(q) {
  let lo = -12;
  let hi = 12;
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    if (phi(mid) < q) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Power of a single one-sided level-alpha z-test when the true shift is mu. */
export function perTestPower(mu, alpha) {
  return 1 - phi(normQuantile(1 - alpha) - mu);
}

/** Standard normal variate via Box–Muller (two uniforms per call). */
export function randNormal(rng) {
  const u1 = 1 - rng(); // in (0,1]: avoids log(0)
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

// ---- Simulation -----------------------------------------------------------

/**
 * Draw one seeded "experiment": m tests, the first floor(pi1*m) of which carry
 * a true effect (z ~ N(mu,1), one-sided p), the rest null (p ~ Uniform(0,1)).
 * Returns an array of { p, isTrue } in draw order.
 */
export function simulateTests(m, pi1, mu, seed) {
  const rng = mulberry32(seed);
  const nTrue = Math.floor(pi1 * m + 1e-9);
  const tests = [];
  for (let i = 0; i < m; i++) {
    if (i < nTrue) {
      tests.push({ p: pOneSided(mu + randNormal(rng)), isTrue: true });
    } else {
      tests.push({ p: rng(), isTrue: false });
    }
  }
  return tests;
}

// ---- Decision procedures ---------------------------------------------------
// Each takes the p-values in draw order and returns a boolean "rejected" mask
// aligned with that order.

/** No correction: reject every p < alpha. */
export function rejectNone(pvals, alpha) {
  return pvals.map((p) => p < alpha);
}

/** Bonferroni: reject every p < alpha / m. Controls FWER at <= alpha. */
export function rejectBonferroni(pvals, alpha) {
  const thr = alpha / pvals.length;
  return pvals.map((p) => p < thr);
}

/**
 * Benjamini–Hochberg step-up: sort p ascending, find the largest k with
 * p_(k) <= alpha * k / m, reject the k smallest p-values (all of them, even
 * those above their own line — that is the "step-up"). Controls FDR at
 * <= pi0 * alpha for independent tests.
 */
export function rejectBH(pvals, alpha) {
  const m = pvals.length;
  const order = pvals.map((_, i) => i).sort((a, b) => pvals[a] - pvals[b]);
  let k = -1; // index into order[]; -1 = reject nothing
  for (let r = 0; r < m; r++) {
    if (pvals[order[r]] <= (alpha * (r + 1)) / m) k = r;
  }
  const rejected = new Array(m).fill(false);
  for (let r = 0; r <= k; r++) rejected[order[r]] = true;
  return rejected;
}

/** Dispatch on procedure name: 'none' | 'bonferroni' | 'bh'. */
export function applyProcedure(pvals, procedure, alpha) {
  if (procedure === 'bonferroni') return rejectBonferroni(pvals, alpha);
  if (procedure === 'bh') return rejectBH(pvals, alpha);
  return rejectNone(pvals, alpha);
}

// ---- Bookkeeping ----------------------------------------------------------

/**
 * Confusion counts for one draw + one rejection mask:
 * discoveries, falseDiscoveries, misses (true effects not rejected),
 * trueEffects (= floor(pi1*m)), and the realised false-discovery proportion
 * FDP = falseDiscoveries / max(discoveries, 1).
 */
export function tally(tests, rejected) {
  let discoveries = 0;
  let falseDiscoveries = 0;
  let misses = 0;
  let trueEffects = 0;
  for (let i = 0; i < tests.length; i++) {
    if (tests[i].isTrue) trueEffects++;
    if (rejected[i]) {
      discoveries++;
      if (!tests[i].isTrue) falseDiscoveries++;
    } else if (tests[i].isTrue) {
      misses++;
    }
  }
  return {
    discoveries,
    falseDiscoveries,
    misses,
    trueEffects,
    fdp: discoveries > 0 ? falseDiscoveries / discoveries : 0,
  };
}

/** Analytical family-wise error rate of Bonferroni over m independent nulls. */
export function bonferroniFWER(m, alpha) {
  return 1 - (1 - alpha / m) ** m;
}
