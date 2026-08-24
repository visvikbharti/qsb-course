// Widget 8 pinned against the analytical results named in the registry:
// false-positive count over m null tests against the Binomial(m, alpha)
// expectation, and Bonferroni family-wise error against 1 - (1 - alpha/m)^m.
// The erf/Phi implementation (Abramowitz & Stegun 7.1.26) is pinned against
// scipy reference values, and Benjamini–Hochberg against a hand-worked
// step-up example.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  erfAS,
  phi,
  pOneSided,
  normQuantile,
  perTestPower,
  simulateTests,
  rejectNone,
  rejectBonferroni,
  rejectBH,
  applyProcedure,
  tally,
  bonferroniFWER,
} from '../../src/components/widgets/multiple-testing/model.js';

const ALPHA = 0.05;

// ---------------------------------------------------------------------------
// (1) erf / Phi against scipy. A&S 7.1.26 guarantees |error| <= 1.5e-7.
// Reference values:
//   python3 -c "from scipy.special import erf; print(repr(erf(0.1)))"   -> 0.1124629160182849
//   python3 -c "from scipy.special import erf; print(repr(erf(0.5)))"   -> 0.5204998778130465
//   python3 -c "from scipy.special import erf; print(repr(erf(1.0)))"   -> 0.8427007929497149
//   python3 -c "from scipy.special import erf; print(repr(erf(2.0)))"   -> 0.9953222650189527
//   python3 -c "from scipy.special import erf; print(repr(erf(-1.5)))"  -> -0.9661051464753107
//   python3 -c "from scipy.stats import norm; print(repr(norm.cdf(1.96)))"  -> 0.9750021048517795
//   python3 -c "from scipy.stats import norm; print(repr(norm.cdf(-2.3)))"  -> 0.010724110021675809
//   python3 -c "from scipy.stats import norm; print(repr(norm.sf(2.8)))"    -> 0.0025551303304381395
//   python3 -c "from scipy.stats import norm; print(repr(norm.sf(3.5)))"    -> 0.00023262907903552504
//   python3 -c "from scipy.stats import norm; print(repr(norm.ppf(0.95)))"  -> 1.6448536269514722
test('A&S 7.1.26 erf and Phi match scipy to the documented 1.5e-7', () => {
  const TOL = 1.5e-7;
  const erfRefs = [
    [0.1, 0.1124629160182849],
    [0.5, 0.5204998778130465],
    [1.0, 0.8427007929497149],
    [2.0, 0.9953222650189527],
    [-1.5, -0.9661051464753107],
  ];
  for (const [x, ref] of erfRefs) {
    assert.ok(Math.abs(erfAS(x) - ref) <= TOL, `erf(${x}) = ${erfAS(x)}, scipy ${ref}`);
  }
  assert.ok(Math.abs(phi(0) - 0.5) <= TOL); // A&S poly at t=1 sums to 1 - 1e-9
  assert.ok(Math.abs(phi(1.96) - 0.9750021048517795) <= TOL);
  assert.ok(Math.abs(phi(-2.3) - 0.010724110021675809) <= TOL);
  assert.ok(Math.abs(pOneSided(2.8) - 0.0025551303304381395) <= TOL);
  assert.ok(Math.abs(pOneSided(3.5) - 0.00023262907903552504) <= TOL);
  // quantile by bisection on the approximate Phi: error ~ 1.5e-7 / pdf(z)
  assert.ok(Math.abs(normQuantile(0.95) - 1.6448536269514722) <= 5e-6);
  // per-test power at alpha=0.05, mu=2.8:
  //   python3 -c "from scipy.stats import norm; print(repr(norm.sf(norm.ppf(0.95)-2.8)))"
  //   -> 0.8759847545501248
  assert.ok(Math.abs(perTestPower(2.8, ALPHA) - 0.8759847545501248) <= 1e-5);
});

// ---------------------------------------------------------------------------
// (2) All-null experiment, no correction: false positives ~ Binomial(m, alpha),
// so the mean count over many draws must be close to m * alpha.
test('pi1 = 0, no correction: mean false positives within 15% of m*alpha', () => {
  const m = 500;
  const nDraws = 300;
  let totalFP = 0;
  for (let seed = 1; seed <= nDraws; seed++) {
    const tests = simulateTests(m, 0, 2.8, seed);
    assert.ok(tests.every((t) => !t.isTrue), 'pi1=0 must produce no true effects');
    const rejected = rejectNone(tests.map((t) => t.p), ALPHA);
    const c = tally(tests, rejected);
    assert.equal(c.falseDiscoveries, c.discoveries); // every discovery is false
    totalFP += c.falseDiscoveries;
  }
  const meanFP = totalFP / nDraws;
  const expected = m * ALPHA; // 25
  assert.ok(
    Math.abs(meanFP - expected) <= 0.15 * expected,
    `mean FP ${meanFP} vs Binomial expectation ${expected}`,
  );
});

// ---------------------------------------------------------------------------
// (3) Bonferroni controls the family-wise error rate. Analytically, over m
// independent nulls FWER = 1 - (1 - alpha/m)^m (= 0.048773 for m = 500,
// alpha = 0.05); the observed rate must sit within binomial noise of that and
// under the guarantee alpha + 3*sqrt(alpha(1-alpha)/nDraws).
test('Bonferroni FWER matches 1-(1-alpha/m)^m and stays under alpha + 3 SE', () => {
  const m = 500;
  const nDraws = 300;
  let famErrors = 0;
  for (let seed = 1; seed <= nDraws; seed++) {
    const tests = simulateTests(m, 0, 2.8, seed);
    const rejected = rejectBonferroni(tests.map((t) => t.p), ALPHA);
    if (rejected.some(Boolean)) famErrors++;
  }
  const fwer = famErrors / nDraws;
  const bound = ALPHA + 3 * Math.sqrt((ALPHA * (1 - ALPHA)) / nDraws);
  assert.ok(fwer <= bound, `observed FWER ${fwer} exceeds ${bound}`);
  const exact = bonferroniFWER(m, ALPHA); // 0.04877295372841917
  assert.ok(Math.abs(exact - 0.04877295372841917) < 1e-15);
  const se = Math.sqrt((exact * (1 - exact)) / nDraws);
  assert.ok(
    Math.abs(fwer - exact) <= 3 * se,
    `observed FWER ${fwer} vs analytical ${exact} (3 SE = ${3 * se})`,
  );
});

// ---------------------------------------------------------------------------
// (4) Benjamini–Hochberg on a hand-worked example. m = 10, alpha = 0.05, so
// the step-up thresholds alpha*i/m are 0.005, 0.010, 0.015, ..., 0.050.
//   sorted p:  0.010  0.013  0.014  0.190  0.350  0.500  0.630  0.670  0.750  0.810
//   threshold: 0.005  0.010  0.015  0.020  ...
//   p_(1) = 0.010 > 0.005 (fails its own line)
//   p_(2) = 0.013 > 0.010 (fails its own line)
//   p_(3) = 0.014 <= 0.015  <-- largest k satisfying p_(k) <= alpha*k/m is k = 3
//   p_(4..10) all far above their lines.
// Step-up therefore rejects EXACTLY the three smallest p-values, including the
// two that fail their own thresholds. Bonferroni (p < 0.005) rejects none of
// them; no-correction (p < 0.05) rejects the same three.
test('BH step-up reproduces the worked example exactly', () => {
  // Deliberately shuffled input order to check the mask maps back correctly.
  const pvals = [0.190, 0.013, 0.500, 0.010, 0.810, 0.014, 0.630, 0.350, 0.750, 0.670];
  const bh = rejectBH(pvals, ALPHA);
  const expected = pvals.map((p) => p <= 0.014);
  assert.deepEqual(bh, expected, 'BH must reject exactly {0.010, 0.013, 0.014}');
  assert.equal(bh.filter(Boolean).length, 3);
  // Bonferroni threshold 0.05/10 = 0.005: nothing rejected.
  assert.deepEqual(
    rejectBonferroni(pvals, ALPHA),
    new Array(10).fill(false),
  );
  // No correction: the same three (all other p >= 0.19).
  assert.deepEqual(rejectNone(pvals, ALPHA), expected);
});

test('BH edge cases: empty rejection set, ties at the threshold', () => {
  // All p-values above every line: reject nothing.
  const high = [0.3, 0.5, 0.7, 0.9];
  assert.deepEqual(rejectBH(high, ALPHA), [false, false, false, false]);
  // Tie exactly on the k=2 line (alpha*2/10 = 0.010): both rejected.
  const tied = [0.010, 0.010, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9];
  assert.deepEqual(
    rejectBH(tied, ALPHA).filter(Boolean).length,
    2,
  );
});

// ---------------------------------------------------------------------------
// Structural checks: determinism, true-effect count, procedure nesting.
test('simulation is seed-deterministic with floor(pi1*m) true effects', () => {
  const a = simulateTests(500, 0.1, 2.8, 42);
  const b = simulateTests(500, 0.1, 2.8, 42);
  assert.deepEqual(a, b);
  assert.equal(a.filter((t) => t.isTrue).length, 50);
  const c = simulateTests(500, 0.1, 2.8, 43);
  assert.notDeepEqual(a, c);
  // All p-values in (0, 1].
  assert.ok(a.every((t) => t.p > 0 && t.p <= 1));
});

test('Bonferroni rejections are always a subset of BH rejections', () => {
  for (let seed = 1; seed <= 25; seed++) {
    const tests = simulateTests(300, 0.1, 2.8, seed);
    const pvals = tests.map((t) => t.p);
    const bonf = applyProcedure(pvals, 'bonferroni', ALPHA);
    const bh = applyProcedure(pvals, 'bh', ALPHA);
    for (let i = 0; i < pvals.length; i++) {
      assert.ok(!bonf[i] || bh[i], `seed ${seed}: Bonferroni rejects i=${i} but BH does not`);
    }
  }
});

test('tally counts add up', () => {
  const tests = simulateTests(500, 0.1, 2.8, 7);
  const rejected = applyProcedure(tests.map((t) => t.p), 'bh', ALPHA);
  const c = tally(tests, rejected);
  assert.equal(c.trueEffects, 50);
  assert.equal(c.discoveries - c.falseDiscoveries + c.misses, c.trueEffects);
  assert.ok(c.fdp >= 0 && c.fdp <= 1);
});
