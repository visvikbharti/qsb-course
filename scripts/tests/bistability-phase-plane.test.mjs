// Widget 3 pinned against analytical facts of the symmetric toggle switch
// du/dt = alpha/(1+v^n) - u, dv/dt = alpha/(1+u^n) - v:
//  - fixed points are the roots of u(1+(alpha/(1+u^n))^n) = alpha; the
//    symmetric one solves u(1+u^n) = alpha;
//  - at n = 2 the pitchfork sits exactly at alpha_c = 2 (slope product
//    n u^n/(1+u^n) = 1 with u(1+u^n) = alpha gives u = 1, alpha = 2), so the
//    count of fixed points transitions 3 -> 1 between alpha = 5 and 1.2;
//  - basins are mirror images across the diagonal (the separatrix);
//  - near a fixed point RK4 reproduces the linearised solution
//    delta(t) = eps * e^(lambda t) * e_lambda,  lambda = -1 + sqrt(AB).
//
// Reference constants (scipy is broken in this env — same values from pure
// python bisection, python3 -c "...bisect g(u)=u*(1+(a/(1+u**n))**n)-a..."):
//   alpha=5, n=2:  u-roots 0.208712152522, 1.515980227693, 4.791287847478
//                  slope products 0.16, 1.942143, 0.16
//   alpha=1.2,n=2: single root u = v = 0.760374590172
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findFixedPoints,
  fixedPointResidual,
  attractors,
  classifyBasin,
  basinGrid,
  toggleParams,
  toggleRHS,
  rk4,
} from '../../src/components/widgets/bistability-phase-plane/model.js';

const REF_U_BISTABLE = [0.208712152522, 1.515980227693, 4.791287847478];
const REF_U_MONO = 0.760374590172;

test('fixed-point finder: 3 points at (alpha=5, n=2), 1 at (alpha=1.2, n=2), all with |RHS| < 1e-8', () => {
  const cases = [
    { alpha: 5, n: 2, expected: 3 },
    { alpha: 1.2, n: 2, expected: 1 },
  ];
  for (const { alpha, n, expected } of cases) {
    const fps = findFixedPoints(alpha, n);
    assert.equal(fps.length, expected, `alpha=${alpha}: got ${fps.length} fixed points`);
    const rhs = toggleRHS(toggleParams(alpha, n));
    for (const { u, v } of fps) {
      const [du, dv] = rhs(0, [u, v]);
      assert.ok(Math.hypot(du, dv) < 1e-8, `|RHS| = ${Math.hypot(du, dv)} at (${u}, ${v})`);
    }
  }
  // pin locations against the reference roots
  const fps5 = findFixedPoints(5, 2);
  fps5.forEach((p, i) => {
    assert.ok(Math.abs(p.u - REF_U_BISTABLE[i]) < 1e-9, `root ${i}: ${p.u}`);
  });
  assert.ok(Math.abs(findFixedPoints(1.2, 2)[0].u - REF_U_MONO) < 1e-9);
  // stability pattern: outer stable, symmetric middle unstable
  assert.deepEqual(fps5.map((p) => p.stable), [true, false, true]);
  // the symmetric point solves u(1+u^n) = alpha
  const sym = fps5[1];
  assert.ok(Math.abs(sym.u - sym.v) < 1e-9);
  assert.ok(Math.abs(sym.u * (1 + sym.u ** 2) - 5) < 1e-8);
});

test('basin classification: (5,0.5) and (0.5,5) differ; symmetric starts map to symmetric attractors', () => {
  const alpha = 5;
  const n = 2;
  const att = attractors(alpha, n);
  assert.equal(att.length, 2);
  const bA = classifyBasin(5, 0.5, alpha, n, att);
  const bB = classifyBasin(0.5, 5, alpha, n, att);
  assert.notEqual(bA, bB, 'the two seed states must land in different basins');
  // symmetric starts (a,b) and (b,a) must reach mirror-image attractors
  for (const [a, b] of [[5, 0.5], [3.1, 0.4], [2.0, 1.1], [0.2, 4.4]]) {
    const k1 = att[classifyBasin(a, b, alpha, n, att)];
    const k2 = att[classifyBasin(b, a, alpha, n, att)];
    assert.ok(
      Math.abs(k1.u - k2.v) < 1e-9 && Math.abs(k1.v - k2.u) < 1e-9,
      `start (${a},${b}) -> (${k1.u},${k1.v}) but mirror start -> (${k2.u},${k2.v})`,
    );
  }
  // the separatrix is the diagonal: off-diagonal grid cells classify by sign(u-v)
  const grid = basinGrid(alpha, n, 8);
  const highU = grid.att.findIndex((p) => p.u > p.v);
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 8; i++) {
      if (i === j) continue; // cell centre on the separatrix: ambiguous by construction
      const want = i > j ? highU : 1 - highU;
      assert.equal(grid.cells[j * 8 + i], want, `cell (${i},${j})`);
    }
  }
});

test('bifurcation: fixed-point count transitions 3 -> 1 as alpha falls from 5 to 1.2 at n=2', () => {
  const counts = [];
  for (let alpha = 5; alpha >= 1.2 - 1e-9; alpha -= 0.05) {
    counts.push(findFixedPoints(alpha, 2).length);
  }
  assert.equal(counts[0], 3);
  assert.equal(counts[counts.length - 1], 1);
  // exactly one 3 -> 1 transition, no re-entry
  const switches = counts.filter((c, i) => i > 0 && c !== counts[i - 1]).length;
  assert.equal(switches, 1, `counts along alpha: ${counts.join(',')}`);
  // and it happens at the analytical pitchfork alpha_c = 2 (n=2)
  assert.equal(findFixedPoints(2.05, 2).length, 3);
  assert.equal(findFixedPoints(1.95, 2).length, 1);
  // residual g is the right function: g(u*) = 0 at a known root
  assert.ok(Math.abs(fixedPointResidual(REF_U_MONO, 1.2, 2)) < 1e-9);
});

test('RK4 matches the linearised analytical solution near a stable fixed point', () => {
  const alpha = 5;
  const n = 2;
  const fp = attractors(alpha, n)[1]; // high-u attractor
  const A = (alpha * n * fp.v ** (n - 1)) / (1 + fp.v ** n) ** 2;
  const B = (alpha * n * fp.u ** (n - 1)) / (1 + fp.u ** n) ** 2;
  const s = Math.sqrt(A * B);
  const lambda = -1 + s; // slow eigenvalue, eigenvector (sqrt(A), -sqrt(B))
  const e = [Math.sqrt(A), -Math.sqrt(B)];
  const eps = 1e-6;
  const t1 = 1;
  const { y } = rk4(
    toggleRHS(toggleParams(alpha, n)),
    [fp.u + eps * e[0], fp.v + eps * e[1]],
    0,
    t1,
    0.01,
  );
  const end = y[y.length - 1];
  const decay = Math.exp(lambda * t1);
  for (const [i, key] of [[0, 'u'], [1, 'v']]) {
    const got = end[i] - fp[key];
    const want = eps * e[i] * decay;
    assert.ok(
      Math.abs(got - want) < 1e-4 * Math.abs(want),
      `component ${key}: rk4 deviation ${got}, linearised ${want}`,
    );
  }
});
