// Widget 6 model: negative autoregulation speeds the response
// (Rosenfeld, Elowitz & Alon 2002).
//
//   simple regulation:        dX/dt = beta_s - alpha * X
//   negative autoregulation:  dX/dt = beta_n / (1 + (X/K)^h) - alpha * X, h = 4
//
// The fair comparison matches steady states: solve the NAR steady state Xst
// (bisection), then set beta_s = alpha * Xst so both circuits aim at the same
// plateau. Each circuit's response time is the time to reach half of ITS OWN
// steady state; the speed-up is t_half_simple / t_half_NAR.
import { rk4 } from '../../../lib/dynamics/rk4.js';
import { expressionRHS } from '../../../lib/dynamics/models.js';

export { expressionAnalytical, responseTime } from '../../../lib/dynamics/models.js';
export { rk4 } from '../../../lib/dynamics/rk4.js';

export const HILL = 4; // Hill coefficient h of the autorepression
export const BETA_N = 60; // default NAR maximal production (molecules / hr)

/** RHS of the negative-autoregulation circuit. */
export function narRHS(betaN, alpha, K, h = HILL) {
  return (_t, [x]) => [betaN / (1 + (x / K) ** h) - alpha * x];
}

/**
 * NAR steady state: the unique positive root of
 * beta_n / (1 + (x/K)^h) = alpha * x, found by bisection.
 * g(x) = beta_n/(1+(x/K)^h) - alpha*x is strictly decreasing on x >= 0 with
 * g(0) = beta_n > 0 and g(beta_n/alpha) <= 0, so the root is bracketed.
 */
export function narSteadyState(betaN, alpha, K, h = HILL, iters = 200) {
  let lo = 0;
  let hi = betaN / alpha;
  for (let i = 0; i < iters; i++) {
    const mid = 0.5 * (lo + hi);
    const g = betaN / (1 + (mid / K) ** h) - alpha * mid;
    if (g > 0) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

/**
 * Time at which a monotonically rising trajectory first reaches ss/2,
 * by linear interpolation between grid points. NaN if never reached.
 */
export function timeToHalf(t, x, ss) {
  const target = ss / 2;
  for (let i = 1; i < t.length; i++) {
    if (x[i] >= target) {
      const frac = (target - x[i - 1]) / (x[i] - x[i - 1]);
      return t[i - 1] + frac * (t[i] - t[i - 1]);
    }
  }
  return NaN;
}

/**
 * Integrate both circuits from X(0) = 0 and measure each one's response time.
 *
 * match = true  (fair): beta_s = alpha * Xst_NAR, both plateaus identical.
 * match = false (unfair): beta_s = beta_n, plateaus differ and the speed-up
 *                          ratio is meaningless.
 *
 * Returns { t, simple, nar, betaS, betaN, simpleSS, narSS,
 *           tHalfSimple, tHalfNar, speedup }.
 */
export function simulateComparison(alpha, K, opts = {}) {
  const {
    betaN = BETA_N,
    h = HILL,
    match = true,
    t1 = 6 / alpha,
    dt = t1 / 1500,
  } = opts;

  const narSS = narSteadyState(betaN, alpha, K, h);
  const betaS = match ? alpha * narSS : betaN;
  const simpleSS = betaS / alpha;

  const simpleSol = rk4(expressionRHS(betaS, alpha), [0], 0, t1, dt);
  const narSol = rk4(narRHS(betaN, alpha, K, h), [0], 0, t1, dt);

  const t = simpleSol.t;
  const simple = simpleSol.y.map((s) => s[0]);
  const nar = narSol.y.map((s) => s[0]);

  const tHalfSimple = timeToHalf(t, simple, simpleSS);
  const tHalfNar = timeToHalf(t, nar, narSS);

  return {
    t,
    simple,
    nar,
    betaS,
    betaN,
    simpleSS,
    narSS,
    tHalfSimple,
    tHalfNar,
    speedup: tHalfSimple / tHalfNar,
  };
}
