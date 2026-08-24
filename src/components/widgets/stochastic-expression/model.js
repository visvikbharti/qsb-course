// Widget 2 model: stochastic (bursty) gene expression.
//
// Bursty birth–death process for mRNA copy number n, time in units of the
// mRNA lifetime 1/gamma (gamma = 1):
//   - bursts arrive as a Poisson process with rate f (bursts per lifetime);
//   - each burst adds k transcripts, k geometric on {0,1,2,...} with mean b:
//       P(k) = (1/(1+b)) * (b/(1+b))^k;
//   - each transcript decays independently at rate gamma = 1.
//
// With this exact parameterisation the steady state is negative binomial with
// r = f and success probability p = 1/(1+b):
//   P(n) = C(n+f-1, n) * p^f * (1-p)^n
//   mean = f*b,  variance = f*b*(1+b),  Fano factor = variance/mean = 1 + b.
// (Generating-function derivation: (1-z)G' = -f(Q(z)-1)G with geometric
// Q(z) = (1-q)/(1-qz), q = b/(1+b), gives G(z) = ((1-q)/(1-qz))^f exactly.)
import { mulberry32 } from '../../../lib/dynamics/rng.js';

export const GAMMA = 1;

/** Analytical steady-state mean, f*b. */
export function nbMean(f, b) {
  return f * b;
}

/** Analytical steady-state variance, f*b*(1+b). */
export function nbVariance(f, b) {
  return f * b * (1 + b);
}

/** Analytical Fano factor, 1 + b (independent of f). */
export function nbFano(b) {
  return 1 + b;
}

/**
 * Negative-binomial pmf P(0..nMax) with r = f, p = 1/(1+b), via the stable
 * recurrence P(n+1) = P(n) * (f+n)/(n+1) * b/(1+b).
 */
export function nbPmf(f, b, nMax) {
  const p = 1 / (1 + b);
  const q = b / (1 + b);
  const pmf = new Array(nMax + 1);
  pmf[0] = Math.pow(p, f);
  for (let n = 0; n < nMax; n++) pmf[n + 1] = (pmf[n] * (f + n) * q) / (n + 1);
  return pmf;
}

/** Smallest n whose NB cdf reaches `prob` (for choosing plot ranges). */
export function nbQuantile(f, b, prob) {
  const cap = Math.ceil(nbMean(f, b) + 20 * Math.sqrt(nbVariance(f, b))) + 20;
  const pmf = nbPmf(f, b, cap);
  let cdf = 0;
  for (let n = 0; n <= cap; n++) {
    cdf += pmf[n];
    if (cdf >= prob) return n;
  }
  return cap;
}

/** One geometric burst size on {0,1,2,...} with mean b. */
export function sampleBurst(rng, b) {
  const q = b / (1 + b);
  const u = 1 - rng(); // in (0,1]: never log(0)
  return Math.floor(Math.log(u) / Math.log(q));
}

/**
 * Exact Gillespie/SSA simulation of the bursty birth–death process.
 * Two channels: burst (propensity f, adds a geometric number of transcripts)
 * and decay (propensity n*GAMMA, removes one transcript). After `burnIn`
 * lifetimes, the copy number is recorded every `spacing` lifetimes until
 * `nSamples` steady-state samples (≈ cells) are collected.
 *
 * Returns { samples, mean, variance, fano, fracBelowHalfMean } where
 * fracBelowHalfMean is the fraction of samples strictly below f*b/2.
 */
export function simulateBursty(
  f,
  b,
  { seed = 1, nSamples = 2000, burnIn = 10, spacing = 1 } = {},
) {
  const rng = mulberry32(seed);
  let n = Math.round(f * b); // start near the mean; burn-in erases the choice
  let t = 0;
  let nextSample = burnIn;
  const samples = new Array(nSamples);
  let i = 0;
  while (i < nSamples) {
    const total = f + n * GAMMA;
    const dt = -Math.log(1 - rng()) / total;
    // record every sample time the process sits through before this event
    while (i < nSamples && t + dt >= nextSample) {
      samples[i++] = n;
      nextSample += spacing;
    }
    t += dt;
    if (rng() * total < f) n += sampleBurst(rng, b);
    else n -= 1; // n >= 1 here: with n = 0 the burst channel always wins
  }

  const half = nbMean(f, b) / 2;
  let sum = 0;
  let sumSq = 0;
  let below = 0;
  for (let k = 0; k < nSamples; k++) {
    const s = samples[k];
    sum += s;
    sumSq += s * s;
    if (s < half) below++;
  }
  const mean = sum / nSamples;
  const variance = sumSq / nSamples - mean * mean;
  return {
    samples,
    mean,
    variance,
    fano: mean > 0 ? variance / mean : 0,
    fracBelowHalfMean: below / nSamples,
  };
}

/**
 * Bin non-negative integer samples into nBins bins of width binWidth starting
 * at 0 (values past the last bin are clipped into it). Returns fractions,
 * summing to 1.
 */
export function binSamples(samples, binWidth, nBins) {
  const out = new Array(nBins).fill(0);
  for (const s of samples) out[Math.min(nBins - 1, Math.floor(s / binWidth))] += 1;
  return out.map((c) => c / samples.length);
}

/** Aggregate a pmf (index = copy number) into the same bins as binSamples. */
export function binPmf(pmf, binWidth, nBins) {
  const out = new Array(nBins).fill(0);
  for (let n = 0; n < pmf.length; n++) {
    out[Math.min(nBins - 1, Math.floor(n / binWidth))] += pmf[n];
  }
  return out;
}

/** Total variation distance 0.5*sum|p_i - q_i| (missing entries are 0). */
export function tvDistance(p, q) {
  const len = Math.max(p.length, q.length);
  let s = 0;
  for (let i = 0; i < len; i++) s += Math.abs((p[i] ?? 0) - (q[i] ?? 0));
  return s / 2;
}
