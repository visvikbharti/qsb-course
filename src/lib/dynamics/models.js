// Core model definitions shared by widgets and their tests. Pure functions,
// plain ESM. Each model that has a closed-form solution also exports it so
// scripts/tests/ can pin the RK4 integration against the analytical result.

// ---- Simple expression kinetics: dX/dt = beta - alpha * X ------------------

export function expressionRHS(beta, alpha) {
  return (_t, [x]) => [beta - alpha * x];
}

/** Analytical solution of dX/dt = beta - alpha X with X(0) = x0. */
export function expressionAnalytical(beta, alpha, x0, t) {
  const ss = beta / alpha;
  return ss + (x0 - ss) * Math.exp(-alpha * t);
}

/** Response time: time to reach halfway from x0 to steady state. */
export function responseTime(alpha) {
  return Math.LN2 / alpha;
}

// ---- Genetic toggle switch (Gardner, Cantor & Collins 2000 form) -----------
// du/dt = a1 / (1 + v^n) - u ;  dv/dt = a2 / (1 + u^n) - v
// With a1 = a2 = 5, n = 2 the symmetric fixed point is unstable and the
// system is bistable (slope product at the symmetric point ≈ 1.93 > 1).

export const TOGGLE = { a1: 5, a2: 5, n: 2 };

export function toggleRHS({ a1, a2, n } = TOGGLE) {
  return (_t, [u, v]) => [a1 / (1 + v ** n) - u, a2 / (1 + u ** n) - v];
}

/** u-nullcline: u = a1/(1+v^n), returned as u for a given v. */
export function toggleNullclineU(v, { a1, n } = TOGGLE) {
  return a1 / (1 + v ** n);
}

/** v-nullcline: v = a2/(1+u^n), returned as v for a given u. */
export function toggleNullclineV(u, { a2, n } = TOGGLE) {
  return a2 / (1 + u ** n);
}

/** Numerically locate the stable fixed points by damped iteration. */
export function toggleFixedPoints(params = TOGGLE) {
  const fps = [];
  for (const seed of [
    [params.a1, 0],
    [0, params.a2],
  ]) {
    let [u, v] = seed;
    for (let i = 0; i < 200; i++) {
      u = 0.5 * u + 0.5 * toggleNullclineU(v, params);
      v = 0.5 * v + 0.5 * toggleNullclineV(u, params);
    }
    fps.push([u, v]);
  }
  return fps; // [high-u/low-v, low-u/high-v]
}
