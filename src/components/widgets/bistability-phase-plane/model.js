// Widget 3 model: bistability phase plane for the genetic toggle switch
// (Gardner, Cantor & Collins 2000 form, symmetric: a1 = a2 = alpha):
//   du/dt = alpha / (1 + v^n) - u
//   dv/dt = alpha / (1 + u^n) - v
// Reuses the shared toggle-switch definitions; adds live fixed-point finding
// (scan + bisection), linear stability, and basin-of-attraction classification.
// Pure plain ESM — imported by both the React island and the node test.
import { rk4Step } from '../../../lib/dynamics/rk4.js';
import { toggleRHS } from '../../../lib/dynamics/models.js';

export {
  toggleRHS,
  toggleNullclineU,
  toggleNullclineV,
} from '../../../lib/dynamics/models.js';
export { rk4, rk4Step } from '../../../lib/dynamics/rk4.js';

/** Parameter object for the shared toggle library (symmetric switch). */
export function toggleParams(alpha, n) {
  return { a1: alpha, a2: alpha, n };
}

/**
 * Upper edge of the phase-plane domain [0, domainMax]^2. The box is forward
 * invariant: on u = alpha + 1, du/dt <= alpha - u < 0 (same for v), so every
 * trajectory started inside stays inside and every fixed point has
 * u, v <= alpha.
 */
export function domainMax(alpha) {
  return alpha + 1;
}

/**
 * Fixed points solve u = alpha/(1+v^n) with v = alpha/(1+u^n), i.e. the roots
 * of g(u) = u * (1 + (alpha/(1+u^n))^n) - alpha on [0, domainMax].
 */
export function fixedPointResidual(u, alpha, n) {
  const v = alpha / (1 + u ** n);
  return u * (1 + v ** n) - alpha;
}

/**
 * Find ALL fixed points: scan u for sign changes of g, refine each bracket by
 * bisection, classify stability from the Jacobian
 *   J = [[-1, -A], [-B, -1]],  A = alpha n v^(n-1)/(1+v^n)^2,
 *                              B = alpha n u^(n-1)/(1+u^n)^2,
 * eigenvalues -1 ± sqrt(AB): stable iff the slope product A·B < 1.
 * Returns [{u, v, stable, slopeProduct}] sorted by ascending u.
 */
export function findFixedPoints(alpha, n, uMax = domainMax(alpha), scanN = 800) {
  const g = (u) => fixedPointResidual(u, alpha, n);
  const roots = [];
  let uPrev = 0;
  let gPrev = g(0); // = -alpha < 0
  for (let i = 1; i <= scanN; i++) {
    const u = (uMax * i) / scanN;
    const gu = g(u);
    if (gPrev === 0) {
      roots.push(uPrev);
    } else if (gPrev * gu < 0) {
      // bisection: keep [lo, hi] a sign-change bracket
      let lo = uPrev;
      let hi = u;
      let gLo = gPrev;
      for (let k = 0; k < 100; k++) {
        const mid = 0.5 * (lo + hi);
        const gm = g(mid);
        if (gLo * gm <= 0) hi = mid;
        else {
          lo = mid;
          gLo = gm;
        }
      }
      roots.push(0.5 * (lo + hi));
    }
    uPrev = u;
    gPrev = gu;
  }
  // dedupe (a root landing exactly on a scan node could bracket twice)
  const uniq = roots.filter((r, i) => i === 0 || r - roots[i - 1] > 1e-9);
  return uniq.map((u) => {
    const v = alpha / (1 + u ** n);
    const A = (alpha * n * v ** (n - 1)) / (1 + v ** n) ** 2;
    const B = (alpha * n * u ** (n - 1)) / (1 + u ** n) ** 2;
    const slopeProduct = A * B;
    return { u, v, stable: slopeProduct < 1, slopeProduct };
  });
}

/** The stable fixed points (attractors), ascending u. */
export function attractors(alpha, n) {
  return findFixedPoints(alpha, n).filter((p) => p.stable);
}

/**
 * Classify the basin of (u0, v0): integrate to convergence, return the index
 * (into `att`, ascending u) of the nearest attractor. `att` defaults to the
 * attractors of (alpha, n) but should be precomputed when classifying many
 * points.
 */
export function classifyBasin(u0, v0, alpha, n, att = attractors(alpha, n)) {
  // With 0 or 1 attractors every start classifies to index 0 — skip the
  // integration (it can cost 900 full RK4 steps per point right at the
  // pitchfork, where convergence to the lone weakly-attracting point is slow).
  if (att.length < 2) return 0;
  const rhs = toggleRHS(toggleParams(alpha, n));
  const dt = 0.15;
  const nearest = (s) => {
    let best = 0;
    let bestD = Infinity;
    let secondD = Infinity;
    for (let i = 0; i < att.length; i++) {
      const d = Math.hypot(s[0] - att[i].u, s[1] - att[i].v);
      if (d < bestD) {
        secondD = bestD;
        bestD = d;
        best = i;
      } else if (d < secondD) {
        secondD = d;
      }
    }
    return { best, bestD, secondD };
  };
  let s = [u0, v0];
  let res = nearest(s);
  for (let i = 0; i < 900; i++) {
    s = rk4Step(rhs, 0, s, dt);
    res = nearest(s);
    // captured: unambiguously close to one attractor
    if (res.bestD < 0.1 && (att.length < 2 || res.bestD < 0.2 * res.secondD)) break;
    const [du, dv] = rhs(0, s);
    if (Math.hypot(du, dv) < 1e-7) break; // converged (e.g. onto the saddle)
  }
  return res.best;
}

/**
 * Basin-of-attraction map: classify a gridN × gridN grid of initial
 * conditions (cell centres) over [0, uMax]^2. Returns
 *   { att, cells, gridN, uMax }
 * with cells[j * gridN + i] = attractor index for the cell at column i
 * (u direction), row j (v direction). One attractor => every cell is 0.
 */
export function basinGrid(alpha, n, gridN = 40, uMax = domainMax(alpha)) {
  const att = attractors(alpha, n);
  const cells = new Uint8Array(gridN * gridN);
  const d = uMax / gridN;
  for (let j = 0; j < gridN; j++) {
    for (let i = 0; i < gridN; i++) {
      const u0 = (i + 0.5) * d;
      const v0 = (j + 0.5) * d;
      cells[j * gridN + i] = classifyBasin(u0, v0, alpha, n, att);
    }
  }
  return { att, cells, gridN, uMax };
}
