// Widget 5 model: production–degradation kinetics, dX/dt = beta - alpha X.
// Re-exports the shared library so the widget and its test run identical code.
import { rk4 } from '../../../lib/dynamics/rk4.js';
import { expressionRHS, responseTime } from '../../../lib/dynamics/models.js';

export {
  expressionRHS,
  expressionAnalytical,
  responseTime,
} from '../../../lib/dynamics/models.js';
export { rk4 } from '../../../lib/dynamics/rk4.js';

/**
 * Simulate the approach to steady state.
 * Returns { t, x, ss, thalf }: trajectory, steady state, response time.
 */
export function simulateExpression(beta, alpha, t1 = 10, dt = 0.02, x0 = 0) {
  const { t, y } = rk4(expressionRHS(beta, alpha), [x0], 0, t1, dt);
  return {
    t,
    x: y.map((s) => s[0]),
    ss: beta / alpha,
    thalf: responseTime(alpha),
  };
}
