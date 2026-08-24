// Widget 2 pinned against the analytical steady state of the bursty
// birth–death process: bursts at rate f (per mRNA lifetime), geometric burst
// size on {0,1,...} with mean b, first-order decay (gamma = 1). Steady state
// is negative binomial with r = f, p = 1/(1+b):
//   mean = f*b, variance = f*b*(1+b), Fano factor = 1+b.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  nbPmf,
  nbMean,
  nbVariance,
  nbFano,
  simulateBursty,
  binSamples,
  binPmf,
  tvDistance,
} from '../../src/components/widgets/stochastic-expression/model.js';

// Reference values from scipy (same NB convention: pmf(k; r, p)):
// /usr/local/bin/python3 -c "from scipy.stats import nbinom;
//   print(repr(nbinom.pmf(0, 2, 1/11)), repr(nbinom.pmf(20, 2, 1/11)),
//         repr(nbinom.pmf(5, 8, 1/4)), repr(nbinom.pmf(0, 0.5, 1/21)))"
const SCIPY = {
  pmf0_f2_b10: 0.008264462809917352,
  pmf20_f2_b10: 0.02579765445047121,
  pmf5_f8_b3: 0.002867817878723148,
  pmf0_f05_b20: 0.2182178902359924,
};

test('NB pmf normalises to 1 and matches closed-form mean/variance', () => {
  for (const [f, b] of [
    [2, 10],
    [8, 3],
    [0.5, 20],
  ]) {
    // 40 sd out: far enough that even the n^2-weighted geometric tail is < 1e-9
    const nMax = Math.ceil(nbMean(f, b) + 40 * Math.sqrt(nbVariance(f, b))) + 50;
    const pmf = nbPmf(f, b, nMax);
    let sum = 0;
    let m1 = 0;
    let m2 = 0;
    for (let n = 0; n <= nMax; n++) {
      sum += pmf[n];
      m1 += n * pmf[n];
      m2 += n * n * pmf[n];
    }
    assert.ok(Math.abs(sum - 1) < 1e-6, `f=${f} b=${b}: sum=${sum}`);
    const mean = nbMean(f, b);
    const variance = nbVariance(f, b);
    assert.ok(Math.abs(m1 - mean) < 1e-6 * mean, `f=${f} b=${b}: mean=${m1}`);
    assert.ok(
      Math.abs(m2 - m1 * m1 - variance) < 1e-5 * variance,
      `f=${f} b=${b}: var=${m2 - m1 * m1}`,
    );
    assert.ok(Math.abs(variance / mean - nbFano(b)) < 1e-12);
  }
});

test('NB pmf values pinned against scipy.stats.nbinom', () => {
  const rel = (a, r) => Math.abs(a - r) / r;
  assert.ok(rel(nbPmf(2, 10, 25)[0], SCIPY.pmf0_f2_b10) < 1e-12);
  assert.ok(rel(nbPmf(2, 10, 25)[20], SCIPY.pmf20_f2_b10) < 1e-12);
  assert.ok(rel(nbPmf(8, 3, 10)[5], SCIPY.pmf5_f8_b3) < 1e-12);
  assert.ok(rel(nbPmf(0.5, 20, 5)[0], SCIPY.pmf0_f05_b20) < 1e-12);
});

test('seeded SSA: sample mean within 5% and Fano within 10% of analytical', () => {
  for (const [f, b] of [
    [2, 10],
    [8, 3],
  ]) {
    const sim = simulateBursty(f, b, { seed: 42, nSamples: 20000, burnIn: 20, spacing: 2 });
    const mean = nbMean(f, b);
    const fano = nbFano(b);
    assert.ok(
      Math.abs(sim.mean - mean) < 0.05 * mean,
      `f=${f} b=${b}: sample mean ${sim.mean} vs ${mean}`,
    );
    assert.ok(
      Math.abs(sim.fano - fano) < 0.1 * fano,
      `f=${f} b=${b}: sample Fano ${sim.fano} vs ${fano}`,
    );
  }
});

test('SSA histogram vs analytical pmf: total variation distance < 0.05', () => {
  const f = 2;
  const b = 3;
  const sim = simulateBursty(f, b, { seed: 7, nSamples: 20000, burnIn: 20, spacing: 2 });
  const nMax = Math.ceil(nbMean(f, b) + 12 * Math.sqrt(nbVariance(f, b)));
  const nBins = nMax + 1; // integer-resolution bins, tail clipped into the last
  const empirical = binSamples(sim.samples, 1, nBins);
  const analytical = binPmf(nbPmf(f, b, nMax), 1, nBins);
  const tv = tvDistance(empirical, analytical);
  assert.ok(tv < 0.05, `TV distance ${tv}`);
});

test('binning helpers conserve probability mass', () => {
  const sim = simulateBursty(3, 5, { seed: 1, nSamples: 2000 });
  const hist = binSamples(sim.samples, 4, 12);
  assert.ok(Math.abs(hist.reduce((a, v) => a + v, 0) - 1) < 1e-12);
  const binned = binPmf(nbPmf(3, 5, 200), 4, 12);
  const total = nbPmf(3, 5, 200).reduce((a, v) => a + v, 0);
  assert.ok(Math.abs(binned.reduce((a, v) => a + v, 0) - total) < 1e-12);
});
