// Widget 7 pinned against the FFL analytical results (registry testedAgainst:
// sign-sensitive delay of the coherent AND-gate FFL = ln 2/alpha_Y of the
// intermediate node; no delay on the OFF step).
//  1. Y obeys dY/dt = beta_y u(t) - alpha_y Y exactly:
//     Y(t) = Y_ss (1 - e^{-alpha_y (t - tOn)}) after a step ON at tOn.
//  2. Coherent C1 with Kyz = Y_ss/2: Z production turns on when Y crosses
//     Kyz, i.e. at delay ln 2/alpha_y after the ON edge (the Hill gate with
//     h = 8 crosses half-max exactly at Y = Kyz, so the 2% tolerance covers
//     grid interpolation and Hill-vs-step differences). On the OFF edge the
//     AND gate cuts production immediately: Z decays from the very next step.
//  3. Incoherent I1 under sustained input: Z pulses — interior maximum, then
//     relaxes to the plateau (beta_z/alpha_z) K^h/(K^h + Y_ss^h) = 1/257.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULTS,
  hillRep,
  kyz,
  onsetDelay,
  simulateFFL,
  singlePulseInput,
  stepInput,
  yss,
  yStepExact,
} from '../../src/components/widgets/ffl-simulator/model.js';

test('Y trajectory matches its exact step response to 1e-6 (relative)', () => {
  const p = { ...DEFAULTS, betaY: 2, alphaY: 1.3 };
  const tOn = 1;
  const sim = simulateFFL(stepInput(tOn), 'coherent', p, 10, 0.02);
  for (let i = 0; i < sim.t.length; i += 17) {
    const exact = yStepExact(sim.t[i], tOn, p);
    assert.ok(
      Math.abs(sim.y[i] - exact) <= 1e-6 * Math.max(1, Math.abs(exact)),
      `t=${sim.t[i]}: rk4=${sim.y[i]} exact=${exact}`,
    );
  }
});

test('coherent C1: Z production turns on at ln2/alpha_Y within 2%', () => {
  for (const alphaY of [1, 2]) {
    const p = { ...DEFAULTS, alphaY };
    const sim = simulateFFL(stepInput(0), 'coherent', p, 6, 0.005);
    const d = onsetDelay(sim.t, sim.prodZ, 0, p.betaZ);
    const ideal = Math.LN2 / alphaY;
    assert.ok(Number.isFinite(d), 'production onset detected');
    assert.ok(Math.abs(d - ideal) <= 0.02 * ideal, `delay=${d} ideal=${ideal}`);
  }
});

test('coherent C1: on input OFF, Z decay begins within one dt', () => {
  const dt = 0.01;
  const tOff = 6;
  const sim = simulateFFL(singlePulseInput(0, tOff), 'coherent', DEFAULTS, 10, dt);
  const i = sim.t.findIndex((t) => Math.abs(t - tOff) < 1e-9);
  assert.ok(i > 0 && i < sim.t.length - 1, 'OFF edge lands on the grid');
  assert.ok(sim.z[i] > 0.9, 'Z had reached near steady state before OFF');
  // First sample after the OFF edge already decays — and by exactly the pure
  // exponential e^{-alpha_z dt}, since AND logic zeroes production at once.
  assert.ok(sim.z[i + 1] < sim.z[i], 'Z decreasing immediately after OFF');
  const expected = sim.z[i] * Math.exp(-DEFAULTS.alphaZ * (sim.t[i + 1] - sim.t[i]));
  assert.ok(
    Math.abs(sim.z[i + 1] - expected) <= 1e-6 * expected,
    `z after OFF=${sim.z[i + 1]} pure decay=${expected}`,
  );
});

test('incoherent I1: sustained input gives a pulse (interior max, lower plateau)', () => {
  const sim = simulateFFL(stepInput(0), 'incoherent', DEFAULTS, 12, 0.01);
  let iPeak = 0;
  for (let j = 1; j < sim.z.length; j++) if (sim.z[j] > sim.z[iPeak]) iPeak = j;
  const zPeak = sim.z[iPeak];
  const zEnd = sim.z[sim.z.length - 1];
  assert.ok(iPeak > 0 && iPeak < sim.z.length - 1, 'maximum is interior');
  assert.ok(zPeak > 0.3 && zPeak < 0.7, `peak ${zPeak} is order (1 - e^{-ln2}) = 0.5`);
  assert.ok(zEnd < zPeak, 'plateau below peak');
  assert.ok(zPeak > 5 * zEnd, `pulse is pronounced: peak ${zPeak} vs plateau ${zEnd}`);
  // Analytical plateau: (beta_z/alpha_z) * K^h/(K^h + Y_ss^h)
  //   = (0.5^8)/(0.5^8 + 1) = 1/257 ≈ 0.00389105…
  const plateau =
    (DEFAULTS.betaZ / DEFAULTS.alphaZ) * hillRep(yss(DEFAULTS), kyz(DEFAULTS), DEFAULTS.hill);
  assert.ok(Math.abs(plateau - 1 / 257) < 1e-15);
  assert.ok(Math.abs(zEnd - plateau) < 1e-3, `end ${zEnd} vs plateau ${plateau}`);
});
