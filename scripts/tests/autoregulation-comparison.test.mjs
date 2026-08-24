// Widget 6 pinned against analytical results (Rosenfeld–Elowitz–Alon 2002):
// the simple-regulation curve against its exact exponential solution, and the
// matched-steady-state construction against high-precision reference values.
//
// Reference constants below were generated with mpmath at 40 digits (the
// installed scipy is broken against numpy 2; the quadrature route is exact for
// a monotone 1-D autonomous ODE: t(L) = integral_0^L dx / f(x)):
//
// python3 -c "
// import mpmath as mp; mp.mp.dps = 40; h = 4
// xst = lambda bn,a,K: mp.findroot(lambda x: bn/(1+(x/K)**h)-a*x, bn/a/2)
// def thalf(bn,a,K):
//     ss = xst(bn,a,K)
//     return ss, mp.quad(lambda x: 1/(bn/(1+(x/K)**h)-a*x), [0, ss/2])
// for c in [(60,1,20),(60,1,5)]: print(c, thalf(*c))
// "
//   betaN=60 alpha=1 K=20: Xst = 22.659951317701305, tHalfNAR = 0.21484265472721656
//   betaN=60 alpha=1 K=5 : Xst =  7.9872622888073417, tHalfNAR = 0.075044201803141086
//   simple t1/2 = ln 2 / alpha = 0.69314718055994531 (alpha = 1)
//   => speed-up at K=5 is 9.236518797 (strong-autorepression limit: large).
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  simulateComparison,
  narSteadyState,
  expressionAnalytical,
  HILL,
  BETA_N,
} from '../../src/components/widgets/autoregulation-comparison/model.js';

test('simple-regulation trajectory matches the exact exponential to 1e-6 (relative)', () => {
  const alpha = 1.3;
  const K = 20;
  const sim = simulateComparison(alpha, K, { match: true });
  for (let i = 0; i < sim.t.length; i += 20) {
    const exact = expressionAnalytical(sim.betaS, alpha, 0, sim.t[i]);
    assert.ok(
      Math.abs(sim.simple[i] - exact) <= 1e-6 * Math.max(1, Math.abs(exact)),
      `t=${sim.t[i]}: rk4=${sim.simple[i]} exact=${exact}`,
    );
  }
});

test('matched steady states: plateaus equal within 1e-6, NAR strictly faster', () => {
  // K = 10 is well below the NAR steady state (Xst ~ 13.59 for betaN = 60,
  // alpha = 1), so the autorepression is engaged.
  const alpha = 1;
  const K = 10;
  const sim = simulateComparison(alpha, K, { match: true, t1: 25, dt: 0.01 });

  // The construction beta_s = alpha * Xst makes the plateaus identical.
  assert.ok(
    Math.abs(sim.simpleSS - sim.narSS) <= 1e-6 * sim.narSS,
    `simpleSS=${sim.simpleSS} narSS=${sim.narSS}`,
  );
  // Both trajectories actually arrive at that shared plateau.
  const last = sim.t.length - 1;
  assert.ok(Math.abs(sim.simple[last] - sim.narSS) <= 1e-6 * sim.narSS);
  assert.ok(Math.abs(sim.nar[last] - sim.narSS) <= 1e-6 * sim.narSS);

  // Autoregulation reaches half of the (same) steady state strictly sooner.
  assert.ok(
    sim.tHalfNar < sim.tHalfSimple,
    `tHalfNar=${sim.tHalfNar} not < tHalfSimple=${sim.tHalfSimple}`,
  );
});

test('steady state and t1/2 pinned against mpmath reference (default K = 20)', () => {
  assert.equal(HILL, 4);
  const ss = narSteadyState(BETA_N, 1, 20);
  assert.ok(Math.abs(ss - 22.659951317701305) < 1e-9, `Xst=${ss}`);

  const sim = simulateComparison(1, 20, { match: true });
  assert.ok(Math.abs(sim.tHalfNar - 0.21484265472721656) < 1e-4, `tHalfNar=${sim.tHalfNar}`);
  assert.ok(Math.abs(sim.tHalfSimple - Math.LN2) < 1e-4, `tHalfSimple=${sim.tHalfSimple}`);
});

test('strong repression (betaN=60, alpha=1, K=5): speed-up exceeds 2', () => {
  // Documented setting: K = 5 sits far below Xst ~ 7.99, deep in the
  // strong-autorepression regime; reference speed-up is 9.2365. dt = 1e-3 so
  // the linear interpolation of the very fast NAR crossing (t ~ 0.075) is
  // well resolved.
  const sim = simulateComparison(1, 5, { match: true, t1: 6, dt: 1e-3 });
  assert.ok(sim.speedup > 2, `speedup=${sim.speedup}`);
  assert.ok(Math.abs(sim.speedup - 9.236518797) < 1e-2, `speedup=${sim.speedup}`);
});

test('toggle OFF (beta_s = beta_n): steady states genuinely differ', () => {
  const sim = simulateComparison(1, 20, { match: false });
  assert.equal(sim.betaS, sim.betaN);
  assert.equal(sim.simpleSS, 60);
  assert.ok(Math.abs(sim.simpleSS - sim.narSS) > 1); // 60 vs ~22.66
});
