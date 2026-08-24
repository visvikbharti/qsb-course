// Widget 5 pinned against its analytical solution:
// dX/dt = beta - alpha X  =>  X(t) = ss + (x0 - ss) e^{-alpha t}, ss = beta/alpha.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  simulateExpression,
  expressionAnalytical,
  responseTime,
} from '../../src/components/widgets/expression-kinetics/model.js';

test('RK4 trajectory matches the exact solution to 1e-6 (relative)', () => {
  const beta = 20;
  const alpha = 1.3;
  const { t, x } = simulateExpression(beta, alpha, 10, 0.02, 0);
  for (let i = 0; i < t.length; i += 25) {
    const exact = expressionAnalytical(beta, alpha, 0, t[i]);
    assert.ok(
      Math.abs(x[i] - exact) <= 1e-6 * Math.max(1, Math.abs(exact)),
      `t=${t[i]}: rk4=${x[i]} exact=${exact}`,
    );
  }
});

test('steady state is beta/alpha and is actually reached', () => {
  const { x, ss } = simulateExpression(9, 3, 20, 0.02, 0);
  assert.equal(ss, 3);
  assert.ok(Math.abs(x[x.length - 1] - 3) < 1e-9);
});

test('response time is ln2/alpha and does not depend on beta', () => {
  assert.ok(Math.abs(responseTime(2) - Math.LN2 / 2) < 1e-15);
  // The trajectory crosses half of steady state at t = ln2/alpha, any beta:
  for (const beta of [5, 50]) {
    const alpha = 0.7;
    const th = responseTime(alpha);
    const atHalf = expressionAnalytical(beta, alpha, 0, th);
    assert.ok(Math.abs(atHalf - 0.5 * (beta / alpha)) < 1e-12);
  }
});
