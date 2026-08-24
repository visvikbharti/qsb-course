// Widget 7 model: feed-forward loops with AND logic at the target Z.
//   X is a binary input signal u(t) in {0, 1}.
//   Y:            dY/dt = beta_y u(t) - alpha_y Y
//   Z (coherent   C1):  dZ/dt = beta_z u(t) H_act(Y)  - alpha_z Z
//   Z (incoherent I1):  dZ/dt = beta_z u(t) H_rep(Y)  - alpha_z Z
// H_act / H_rep are steep Hill functions (h = 8) rather than hard steps so the
// right-hand side stays smooth and RK4 keeps its order. The threshold is
// Kyz = Y_ss / 2, so under a step the Y arm "fires" at t = ln 2 / alpha_y
// after the ON edge — the sign-sensitive delay of the coherent FFL.
// The input u(t) is piecewise constant, so simulateFFL integrates segment by
// segment between switch times: the discontinuity never falls inside an RK4
// step and each segment's RHS is smooth.
import { rk4 } from '../../../lib/dynamics/rk4.js';

export const DEFAULTS = { betaY: 1, alphaY: 1, betaZ: 1, alphaZ: 1, hill: 8 };

/** Steady state of Y under sustained input u = 1. */
export function yss(p = DEFAULTS) {
  return p.betaY / p.alphaY;
}

/** Activation/repression threshold of the Y -> Z arm: half of Y_ss. */
export function kyz(p = DEFAULTS) {
  return 0.5 * yss(p);
}

/** Steep Hill activation, H(K) = 1/2 exactly. */
export function hillAct(y, K, h) {
  const a = Math.max(y, 0) ** h;
  const b = K ** h;
  return a / (a + b);
}

/** Steep Hill repression, Hrep(K) = 1/2 exactly. */
export function hillRep(y, K, h) {
  const b = K ** h;
  return b / (Math.max(y, 0) ** h + b);
}

// ---- Binary inputs ---------------------------------------------------------
// An input is { u: (t) => 0|1, switches: number[] }: u is right-continuous
// (the new value holds AT the switch time) and starts at 0.

function makeInput(switches) {
  const u = (t) => {
    let n = 0;
    for (const s of switches) {
      if (s <= t + 1e-12) n += 1;
      else break;
    }
    return n % 2 === 1 ? 1 : 0;
  };
  return { u, switches };
}

/** Step ON at tOn, stays on. */
export function stepInput(tOn = 0) {
  return makeInput([tOn]);
}

/** ON at tOn, OFF at tOff (a single long pulse: shows both edges). */
export function singlePulseInput(tOn, tOff) {
  return makeInput([tOn, tOff]);
}

/** Square wave: ON at tOn, 50% duty, given period, until tEnd. */
export function pulseTrainInput(period, tEnd, tOn = 0) {
  const half = period / 2;
  const switches = [];
  for (let k = 0; tOn + k * half < tEnd; k++) switches.push(tOn + k * half);
  return makeInput(switches);
}

/** Step-trace points [(t, u)] with doubled points at edges, for plotting. */
export function inputTrace(input, tEnd) {
  const pts = [[0, input.u(0)]];
  for (const s of input.switches) {
    if (s <= 0 || s >= tEnd) continue;
    pts.push([s, input.u(s - 1e-9)], [s, input.u(s)]);
  }
  pts.push([tEnd, input.u(tEnd)]);
  return pts;
}

// ---- Simulation ------------------------------------------------------------

/**
 * Integrate the FFL from (Y, Z) = (0, 0) over [0, tEnd].
 * mode: 'coherent' (C1, Y activates Z) or 'incoherent' (I1, Y represses Z).
 * Returns { t, y, z, u, prodZ, K, params }: trajectories, sampled input,
 * the Z production rate beta_z u H(Y) at each sample, and the threshold.
 */
export function simulateFFL(input, mode, params = DEFAULTS, tEnd = 14, dt = 0.02) {
  const p = { ...DEFAULTS, ...params };
  const K = kyz(p);
  const gate =
    mode === 'incoherent' ? (y) => hillRep(y, K, p.hill) : (y) => hillAct(y, K, p.hill);

  const bounds = [0, ...input.switches.filter((s) => s > 0 && s < tEnd), tEnd];
  const t = [0];
  const yArr = [0];
  const zArr = [0];
  let state = [0, 0];
  for (let s = 0; s < bounds.length - 1; s++) {
    const uVal = input.u(bounds[s]); // constant on [bounds[s], bounds[s+1])
    const rhs = (_t, [y, z]) => [
      p.betaY * uVal - p.alphaY * y,
      p.betaZ * uVal * gate(y) - p.alphaZ * z,
    ];
    const seg = rk4(rhs, state, bounds[s], bounds[s + 1], dt);
    for (let i = 1; i < seg.t.length; i++) {
      t.push(seg.t[i]);
      yArr.push(seg.y[i][0]);
      zArr.push(seg.y[i][1]);
    }
    state = seg.y[seg.y.length - 1];
  }
  const uArr = t.map((ti) => input.u(ti));
  const prodZ = t.map((ti, i) => p.betaZ * input.u(ti) * gate(yArr[i]));
  return { t, y: yArr, z: zArr, u: uArr, prodZ, K, params: p };
}

/** Exact Y for a step ON at tOn (Y(0) = 0): Y = Y_ss (1 - e^{-alpha_y (t-tOn)}). */
export function yStepExact(t, tOn, p = DEFAULTS) {
  if (t < tOn) return 0;
  return yss(p) * (1 - Math.exp(-p.alphaY * (t - tOn)));
}

/**
 * Delay from the ON edge at tOn until Z production first crosses half its
 * maximum (beta_z / 2). With u = 1 that crossing is exactly Y = Kyz, so for
 * Kyz = Y_ss/2 the ideal answer is ln 2 / alpha_y. Linear interpolation
 * between samples; NaN if production never crosses.
 */
export function onsetDelay(t, prodZ, tOn, betaZ) {
  const thr = 0.5 * betaZ;
  for (let i = 1; i < t.length; i++) {
    if (t[i] > tOn && prodZ[i - 1] < thr && prodZ[i] >= thr) {
      const f = (thr - prodZ[i - 1]) / (prodZ[i] - prodZ[i - 1]);
      return t[i - 1] + f * (t[i] - t[i - 1]) - tOn;
    }
  }
  return NaN;
}
