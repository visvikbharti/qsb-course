// Widget 6: negative autoregulation vs simple regulation. Both circuits are
// matched to the same steady state (the only fair comparison); the NAR curve
// produces flat-out early, throttles as X nears K, and reaches half its
// plateau several-fold sooner. The speed-up ratio is the headline number.
import React, { useMemo, useState } from 'react';
import { simulateComparison } from './model.js';
import { Axes, COLORS, MARGIN, Slider, Toggle, linePath, plotScales, scale } from '../ui';

const W = 640;
const H = 360;

export default function AutoregulationComparison() {
  const [alpha, setAlpha] = useState(1); // shared degradation, 1 / hr
  const [K, setK] = useState(20); // NAR repression coefficient, molecules
  const [match, setMatch] = useState(true); // match steady states (fair)

  const sim = useMemo(() => simulateComparison(alpha, K, { match }), [alpha, K, match]);

  const tEnd = sim.t[sim.t.length - 1];
  const yMax = Math.max(sim.simpleSS, sim.narSS) * 1.2;
  const { x, y } = plotScales(W, H, [0, tEnd], [0, yMax]);
  const sx = scale(x);
  const sy = scale(y);

  // The model integrates on a fine grid for accurate t½; every 3rd point is
  // plenty for a smooth path.
  const stride = Math.max(1, Math.ceil(sim.t.length / 500));
  const simplePts: Array<[number, number]> = [];
  const narPts: Array<[number, number]> = [];
  for (let i = 0; i < sim.t.length; i += stride) {
    simplePts.push([sim.t[i], sim.simple[i]]);
    narPts.push([sim.t[i], sim.nar[i]]);
  }
  const last = sim.t.length - 1;
  simplePts.push([sim.t[last], sim.simple[last]]);
  narPts.push([sim.t[last], sim.nar[last]]);

  const halfSimpleY = sy(sim.simpleSS / 2);
  const halfNarY = sy(sim.narSS / 2);

  const ariaLabel = match
    ? `Two circuits rising to the same steady state ${sim.narSS.toFixed(1)} molecules. Negative autoregulation reaches half its plateau at ${sim.tHalfNar.toFixed(2)} hours, simple regulation at ${sim.tHalfSimple.toFixed(2)} hours: a ${sim.speedup.toFixed(1)}-fold speed-up.`
    : `Two circuits with different steady states: simple regulation plateaus at ${sim.simpleSS.toFixed(1)} molecules, negative autoregulation at ${sim.narSS.toFixed(1)}. With unequal targets the response-time comparison is meaningless.`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-3">
        <Toggle label="match steady states" checked={match} onChange={setMatch} />
        <Slider
          label="Degradation α"
          value={alpha}
          min={0.2}
          max={3}
          step={0.05}
          onChange={setAlpha}
          format={(v) => v.toFixed(2)}
          unit="/hr"
        />
        <Slider
          label="Repression K"
          value={K}
          min={5}
          max={50}
          step={1}
          onChange={setK}
          unit="molec"
        />
      </div>

      <div className="mb-2 text-sm" aria-live="polite">
        {match ? (
          <>
            <span className="text-ink-muted">speed-up t½(simple) ⁄ t½(NAR) = </span>
            <span className="num text-2xl font-semibold" style={{ color: COLORS.accent }}>
              {sim.speedup.toFixed(1)}×
            </span>
          </>
        ) : (
          <span className="font-medium" style={{ color: COLORS.unstable }}>
            different steady states — comparison meaningless
          </span>
        )}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="w-full h-auto">
        <Axes x={x} y={y} xLabel="time (hr)" yLabel="X (molecules)" />

        {/* steady-state line(s), dashed */}
        <line
          x1={MARGIN.left}
          x2={W - MARGIN.right}
          y1={sy(sim.narSS)}
          y2={sy(sim.narSS)}
          stroke={COLORS.accent}
          strokeDasharray="6 4"
          strokeWidth={1}
        />
        <text
          x={W - MARGIN.right - 4}
          y={sy(sim.narSS) - 6}
          textAnchor="end"
          fontSize={11}
          fill={match ? COLORS.ink : COLORS.accent}
          className="num"
        >
          {match ? `shared X_ss = ${sim.narSS.toFixed(1)}` : `NAR X_ss = ${sim.narSS.toFixed(1)}`}
        </text>
        {!match && (
          <>
            <line
              x1={MARGIN.left}
              x2={W - MARGIN.right}
              y1={sy(sim.simpleSS)}
              y2={sy(sim.simpleSS)}
              stroke={COLORS.muted}
              strokeDasharray="6 4"
              strokeWidth={1}
            />
            <text
              x={W - MARGIN.right - 4}
              y={sy(sim.simpleSS) - 6}
              textAnchor="end"
              fontSize={11}
              fill={COLORS.muted}
              className="num"
            >
              simple X_ss = {sim.simpleSS.toFixed(1)}
            </text>
          </>
        )}

        {/* trajectories */}
        <path d={linePath(simplePts, x, y)} fill="none" stroke={COLORS.muted} strokeWidth={2.25} />
        <path d={linePath(narPts, x, y)} fill="none" stroke={COLORS.accent} strokeWidth={2.25} />

        {/* t1/2 tick marks: each curve crossing half of ITS OWN plateau */}
        <line
          x1={sx(sim.tHalfNar)}
          x2={sx(sim.tHalfNar)}
          y1={halfNarY - 7}
          y2={halfNarY + 7}
          stroke={COLORS.accent}
          strokeWidth={2}
        />
        <text
          x={sx(sim.tHalfNar)}
          y={halfNarY - 11}
          textAnchor="middle"
          fontSize={11}
          fill={COLORS.accent}
          className="num"
        >
          t½ = {sim.tHalfNar.toFixed(2)}
        </text>
        <line
          x1={sx(sim.tHalfSimple)}
          x2={sx(sim.tHalfSimple)}
          y1={halfSimpleY - 7}
          y2={halfSimpleY + 7}
          stroke={COLORS.muted}
          strokeWidth={2}
        />
        <text
          x={sx(sim.tHalfSimple)}
          y={halfSimpleY + 20}
          textAnchor="middle"
          fontSize={11}
          fill={COLORS.muted}
          className="num"
        >
          t½ = {sim.tHalfSimple.toFixed(2)}
        </text>

        {/* legend */}
        <g aria-hidden="true">
          <line x1={MARGIN.left + 12} x2={MARGIN.left + 36} y1={MARGIN.top + 10} y2={MARGIN.top + 10} stroke={COLORS.accent} strokeWidth={2.25} />
          <text x={MARGIN.left + 42} y={MARGIN.top + 14} fontSize={11} fill={COLORS.ink}>
            negative autoregulation
          </text>
          <line x1={MARGIN.left + 12} x2={MARGIN.left + 36} y1={MARGIN.top + 28} y2={MARGIN.top + 28} stroke={COLORS.muted} strokeWidth={2.25} />
          <text x={MARGIN.left + 42} y={MARGIN.top + 32} fontSize={11} fill={COLORS.ink}>
            simple regulation
          </text>
        </g>
      </svg>

      <p className="text-sm text-ink-muted mt-2">
        With the toggle ON, β of the simple circuit is set to α·X_ss so both circuits
        aim at the <em>same</em> plateau — the only fair comparison, since each t½ is
        measured against its own steady state and a lower target is trivially reached
        sooner. Slide K down: the NAR circuit produces flat-out early, then throttles
        as X approaches K, beating the exponential by an ever larger factor.
      </p>
    </div>
  );
}
