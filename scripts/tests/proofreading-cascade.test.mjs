// Widget 4 pinned against the analytical Hopfield 1974 bound: with an
// equilibrium (off-rate) discrimination factor f per encounter, the minimum
// error fraction after m irreversible proofreading steps is
//     eta(m) = f^-(m+1)      (m = 0 is the equilibrium limit 1/f).
// Cost and delay come from the near-bound operating point stated in
// model.js: the CORRECT substrate is retained with probability p = 1/f per
// stage, a discard at any stage restarts the attempt, and each discard cycle
// hydrolyses (at least) one high-energy phosphate.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  errorFraction,
  costPerCorrect,
  passesPerCorrect,
  cascade,
  retentionCorrect,
  M_MAX,
} from '../../src/components/widgets/proofreading-cascade/model.js';

test('eta(m) equals f^-(m+1) exactly, m = 0..4, two f values', () => {
  for (const f of [100, 10]) {
    for (let m = 0; m <= 4; m++) {
      // Same closed form evaluated here: equality must be bit-exact.
      assert.equal(errorFraction(m, f), f ** (-(m + 1)), `f=${f} m=${m}`);
    }
  }
  // Decimal-literal pins (each is exactly representable as evaluated):
  assert.equal(errorFraction(0, 100), 0.01); // equilibrium limit 1/f
  assert.equal(errorFraction(3, 100), 1e-8); // DNA-pol-like accuracy
  assert.equal(errorFraction(0, 10), 0.1);
  assert.equal(errorFraction(2, 10), 0.001);
});

test('error decreases and cost/delay increase monotonically with m', () => {
  for (const f of [10, 100, 1000]) {
    const casc = cascade(f, M_MAX);
    assert.equal(casc.length, M_MAX + 1);
    for (let m = 1; m <= M_MAX; m++) {
      assert.ok(casc[m].eta < casc[m - 1].eta, `eta not decreasing: f=${f} m=${m}`);
      assert.ok(casc[m].cost > casc[m - 1].cost, `cost not increasing: f=${f} m=${m}`);
      assert.ok(casc[m].passes > casc[m - 1].passes, `passes not increasing: f=${f} m=${m}`);
    }
    // Equilibrium discrimination is free and takes a single pass.
    assert.equal(casc[0].cost, 0);
    assert.equal(casc[0].passes, 1);
  }
});

test('m = 2, f = 100: eta = 1e-6 exactly; cost matches the hand-derived case', () => {
  // Hand derivation, m = 2, f = 100:
  //   Per-stage retention of the CORRECT substrate at the near-bound
  //   operating point (model.js assumption 3): p = 1/f = 0.01.
  //   One binding attempt must pass BOTH stages; a discard at either stage
  //   restarts from scratch, so
  //     P(attempt completes) = p^2 = 0.01^2 = 1e-4.
  //   Attempts per correct product are geometric with mean 1/1e-4 = 10,000
  //   (the delay: expected passes). Every failed attempt ends in exactly one
  //   discard cycle, at one hydrolysed phosphate each:
  //     cost = 10,000 - 1 = 9,999 extra hydrolyses per correct product.
  //   Error at the bound: eta = f^-(m+1) = 100^-3 = 1e-6.
  assert.equal(errorFraction(2, 100), 1e-6);
  assert.equal(retentionCorrect(100), 0.01);
  assert.equal(passesPerCorrect(2, 100), 10000);
  assert.equal(costPerCorrect(2, 100), 9999);
  // And the general closed forms behind it:
  assert.equal(costPerCorrect(2, 100), passesPerCorrect(2, 100) - 1);
  assert.equal(passesPerCorrect(2, 100), 1 / retentionCorrect(100) ** 2);
});
