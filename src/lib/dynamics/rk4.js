// Fixed-step classical Runge–Kutta (RK4) integrator. Plain ESM so both the
// browser islands and `node --test` import the same code — every widget's
// dynamics are tested against an analytical solution in scripts/tests/.

/**
 * Integrate dy/dt = f(t, y) from t0 to t1.
 * @param {(t: number, y: number[]) => number[]} f  derivative function
 * @param {number[]} y0  initial state
 * @param {number} t0
 * @param {number} t1
 * @param {number} dt  fixed step (last step is shortened to land on t1)
 * @returns {{t: number[], y: number[][]}} trajectory, y[i] is the state at t[i]
 */
export function rk4(f, y0, t0, t1, dt) {
  const ts = [t0];
  const ys = [y0.slice()];
  let t = t0;
  let y = y0.slice();
  while (t < t1 - 1e-12) {
    const h = Math.min(dt, t1 - t);
    y = rk4Step(f, t, y, h);
    t += h;
    ts.push(t);
    ys.push(y);
  }
  return { t: ts, y: ys };
}

/** One RK4 step of size h. */
export function rk4Step(f, t, y, h) {
  const k1 = f(t, y);
  const k2 = f(t + h / 2, y.map((yi, i) => yi + (h / 2) * k1[i]));
  const k3 = f(t + h / 2, y.map((yi, i) => yi + (h / 2) * k2[i]));
  const k4 = f(t + h, y.map((yi, i) => yi + h * k3[i]));
  return y.map((yi, i) => yi + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}
