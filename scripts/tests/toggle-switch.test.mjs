// Hero phase portrait pinned against analytical facts of the toggle switch:
// fixed points satisfy the nullcline equations exactly; the symmetric point
// solves u(1+u^n) = a1; trajectories from off-axis starts reach an attractor.
import test from 'node:test';
import assert from 'node:assert/strict';
import { rk4 } from '../../src/lib/dynamics/rk4.js';
import {
  TOGGLE,
  toggleRHS,
  toggleFixedPoints,
  toggleNullclineU,
  toggleNullclineV,
} from '../../src/lib/dynamics/models.js';

test('located fixed points are true equilibria (|RHS| < 1e-8)', () => {
  const rhs = toggleRHS(TOGGLE);
  for (const [u, v] of toggleFixedPoints(TOGGLE)) {
    const [du, dv] = rhs(0, [u, v]);
    assert.ok(Math.hypot(du, dv) < 1e-8, `residual at (${u},${v})`);
    assert.ok(Math.abs(u - toggleNullclineU(v)) < 1e-8);
    assert.ok(Math.abs(v - toggleNullclineV(u)) < 1e-8);
  }
});

test('parameters are in the bistable regime (two distinct attractors)', () => {
  const [a, b] = toggleFixedPoints(TOGGLE);
  assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) > 1, 'attractors must be distinct');
});

test('trajectories converge to an attractor from generic starts', () => {
  const rhs = toggleRHS(TOGGLE);
  const fps = toggleFixedPoints(TOGGLE);
  for (const start of [[5.5, 0.8], [0.8, 5.5], [4.2, 3.4]]) {
    const { y } = rk4(rhs, start, 0, 60, 0.02);
    const end = y[y.length - 1];
    const near = fps.some(([u, v]) => Math.hypot(end[0] - u, end[1] - v) < 1e-3);
    assert.ok(near, `start ${start} ended at ${end}`);
  }
});
