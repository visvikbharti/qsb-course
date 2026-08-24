// Widget 5: Simple expression kinetics. Production and degradation sliders,
// live curve, response time marked. Deliberately simple — the first widget
// students touch.
import React, { useMemo, useState } from 'react';
import { simulateExpression } from './model.js';
import { Axes, COLORS, MARGIN, Slider, linePath, plotScales, scale } from '../ui';

const W = 640;
const H = 360;
const T_END = 10;

export default function ExpressionKinetics() {
  const [beta, setBeta] = useState(20); // production, molecules / hr
  const [alpha, setAlpha] = useState(1); // degradation, 1 / hr

  const sim = useMemo(() => simulateExpression(beta, alpha, T_END, 0.02), [beta, alpha]);

  const yMax = Math.max(40, sim.ss * 1.25);
  const { x, y } = plotScales(W, H, [0, T_END], [0, yMax]);
  const sx = scale(x);
  const sy = scale(y);

  const pts: Array<[number, number]> = sim.t.map((t, i) => [t, sim.x[i]]);
  const halfY = sim.ss / 2;

  return (
    <div>
      <div className="flex flex-wrap gap-x-8 gap-y-3 mb-3">
        <Slider
          label="Production β"
          value={beta}
          min={2}
          max={60}
          step={1}
          onChange={setBeta}
          unit="molec/hr"
        />
        <Slider
          label="Degradation α"
          value={alpha}
          min={0.1}
          max={4}
          step={0.05}
          onChange={setAlpha}
          format={(v) => v.toFixed(2)}
          unit="/hr"
        />
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Protein level rising to steady state ${sim.ss.toFixed(1)} with response time ${sim.thalf.toFixed(2)} hours`}
        className="w-full h-auto"
      >
        <Axes x={x} y={y} xLabel="time (hr)" yLabel="X (molecules)" />
        {/* steady state */}
        <line
          x1={MARGIN.left}
          x2={W - MARGIN.right}
          y1={sy(sim.ss)}
          y2={sy(sim.ss)}
          stroke={COLORS.muted}
          strokeDasharray="6 4"
          strokeWidth={1}
        />
        <text x={W - MARGIN.right - 4} y={sy(sim.ss) - 6} textAnchor="end" fontSize={11} fill={COLORS.muted} className="num">
          X_ss = β/α = {sim.ss.toFixed(1)}
        </text>
        {/* response time marker: t1/2 = ln2 / alpha */}
        <line
          x1={sx(sim.thalf)}
          x2={sx(sim.thalf)}
          y1={sy(0)}
          y2={sy(halfY)}
          stroke={COLORS.unstable}
          strokeDasharray="4 3"
          strokeWidth={1.25}
        />
        <line
          x1={sx(0)}
          x2={sx(sim.thalf)}
          y1={sy(halfY)}
          y2={sy(halfY)}
          stroke={COLORS.unstable}
          strokeDasharray="4 3"
          strokeWidth={1.25}
        />
        <text x={sx(sim.thalf) + 5} y={sy(0) - 8} fontSize={11} fill={COLORS.unstable} className="num">
          t½ = ln2/α = {sim.thalf.toFixed(2)} hr
        </text>
        {/* trajectory */}
        <path d={linePath(pts, x, y)} fill="none" stroke={COLORS.accent} strokeWidth={2.25} />
      </svg>

      <p className="text-sm text-ink-muted mt-2">
        Move each slider and watch which feature it changes: β moves the plateau,
        α moves <em>both</em> the plateau and how fast you get there. The response
        time t½ = ln 2⁄α never depends on β.
      </p>
    </div>
  );
}
