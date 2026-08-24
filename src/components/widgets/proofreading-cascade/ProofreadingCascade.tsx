// Widget 4: kinetic proofreading cascade. Choose the number of proofreading
// steps m and the per-step discrimination f; watch the error fraction drop
// below the equilibrium limit by a factor f per step — and read the energy
// bill for each step on the tradeoff panel.
import React, { useMemo, useState } from 'react';
import { cascade, errorFraction, costPerCorrect, passesPerCorrect, M_MAX } from './model.js';
import { Axes, COLORS, MARGIN, SegButtons, Slider, fmtTick, linePath, plotScales, scale } from '../ui';

const W = 640;
const H = 360;

// Both panels share a fixed log10(error) span so that moving f visibly
// changes the SLOPE of the cascade, not the axes.
const LOG_ETA_DOMAIN: [number, number] = [-15, 0];
const ETA_DECADES = [0, -3, -6, -9, -12, -15];
// Right panel: log10(wasted hydrolyses per correct product), 1 .. 1e12.
const LOG_COST_DOMAIN: [number, number] = [0, 12];
const COST_DECADES = [0, 3, 6, 9, 12];

// Real-biology anchors for the left panel (order-of-magnitude error rates).
const ANCHORS = [
  { eta: 1e-4, label: 'ribosome ~1e-4' },
  { eta: 1e-8, label: 'DNA pol + exo ~1e-8' },
];

const M_OPTIONS = ['0', '1', '2', '3', '4'].map((v) => ({ value: v, label: v }));

function fmtCount(v: number): string {
  if (v < 1e5) return Math.round(v).toLocaleString('en-US');
  return v.toExponential(1).replace('e+', 'e');
}

export default function ProofreadingCascade() {
  const [mStr, setMStr] = useState('2');
  const [logF, setLogF] = useState(2); // log10 f, slider 1..3 => f = 10..1000
  const m = Number(mStr);
  const f = Math.round(10 ** logF); // rounded so the display IS the model input

  const points = useMemo(() => cascade(f, M_MAX), [f]);
  const eta = errorFraction(m, f);
  const cost = costPerCorrect(m, f);
  const passes = passesPerCorrect(m, f);

  // ---- left panel: error vs number of steps (log y) ----
  const L = plotScales(W, H, [-0.3, M_MAX + 0.3], LOG_ETA_DOMAIN);
  const lx = scale(L.x);
  const ly = scale(L.y);
  const errPts: Array<[number, number]> = points.map((p) => [p.m, Math.log10(p.eta)]);
  const eqY = ly(Math.log10(1 / f)); // equilibrium limit f^-1

  // ---- right panel: tradeoff, error (log x) vs cost (log y) ----
  const R = plotScales(W, H, LOG_ETA_DOMAIN, LOG_COST_DOMAIN);
  const rx = scale(R.x);
  const ry = scale(R.y);
  // m = 0 has cost 0 (equilibrium is free): clamp it to the axis floor and
  // annotate it, rather than pretending 0 sits on a log axis.
  const costPts: Array<[number, number]> = points.map((p) => [
    Math.log10(p.eta),
    Math.max(Math.log10(Math.max(p.cost, 1)), 0),
  ]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-3">
        <SegButtons
          label="proofreading steps m"
          options={M_OPTIONS}
          value={mStr}
          onChange={setMStr}
        />
        <Slider
          label="discrimination per step f"
          value={logF}
          min={1}
          max={3}
          step={0.05}
          onChange={setLogF}
          format={(v) => String(Math.round(10 ** v))}
          unit="×"
        />
      </div>

      <div className="flex flex-wrap gap-x-8 gap-y-1 mb-3 text-sm">
        <span className="text-ink-muted">
          error <span className="num text-ink">{eta.toExponential(0)}</span>
        </span>
        <span className="text-ink-muted">
          wasted hydrolyses / correct product{' '}
          <span className="num text-ink">{fmtCount(cost)}</span>
        </span>
        <span className="text-ink-muted">
          passes / correct product <span className="num text-ink">{fmtCount(passes)}</span>
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* -------- left: error rate vs steps -------- */}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Error fraction versus proofreading steps at discrimination f = ${f}: equilibrium limit ${(1 / f).toExponential(0)}, current m = ${m} gives error ${eta.toExponential(0)}`}
          className="w-full h-auto"
        >
          <Axes
            x={L.x}
            y={L.y}
            xLabel="proofreading steps m"
            yLabel="error fraction η (log)"
            xTicks={[0, 1, 2, 3, 4]}
            yTicks={[]}
          />
          {/* decade gridlines + labels (log axis drawn by hand) */}
          {ETA_DECADES.map((d) => (
            <g key={'d' + d}>
              <line
                x1={MARGIN.left}
                x2={W - MARGIN.right}
                y1={ly(d)}
                y2={ly(d)}
                stroke={COLORS.grid}
                strokeWidth={1}
              />
              <text
                x={MARGIN.left - 8}
                y={ly(d) + 3.5}
                textAnchor="end"
                fontSize={11}
                fill={COLORS.muted}
                className="num"
              >
                {fmtTick(10 ** d)}
              </text>
            </g>
          ))}
          {/* real-biology anchors */}
          {ANCHORS.map((a) => (
            <g key={a.label}>
              <line
                x1={MARGIN.left}
                x2={W - MARGIN.right}
                y1={ly(Math.log10(a.eta))}
                y2={ly(Math.log10(a.eta))}
                stroke={COLORS.muted}
                strokeWidth={1}
                strokeDasharray="2 5"
                opacity={0.7}
              />
              <text
                x={MARGIN.left + 6}
                y={ly(Math.log10(a.eta)) + 12}
                fontSize={11}
                fill={COLORS.muted}
              >
                {a.label}
              </text>
            </g>
          ))}
          {/* equilibrium limit f^-1 */}
          <line
            x1={MARGIN.left}
            x2={W - MARGIN.right}
            y1={eqY}
            y2={eqY}
            stroke={COLORS.unstable}
            strokeWidth={1.25}
            strokeDasharray="6 4"
          />
          <text
            x={W - MARGIN.right - 6}
            y={eqY - 6}
            textAnchor="end"
            fontSize={11}
            fill={COLORS.unstable}
          >
            equilibrium limit 1/f = {(1 / f).toExponential(0)}
          </text>
          {/* cascade */}
          <path d={linePath(errPts, L.x, L.y)} fill="none" stroke={COLORS.accent} strokeWidth={2} />
          {points.map((p) => (
            <circle
              key={'e' + p.m}
              cx={lx(p.m)}
              cy={ly(Math.log10(p.eta))}
              r={p.m === m ? 6.5 : 4}
              fill={p.m === m ? COLORS.accent : '#fff'}
              stroke={COLORS.accent}
              strokeWidth={2}
            />
          ))}
          <text
            x={m >= 3 ? lx(m) - 10 : lx(m) + 10}
            y={ly(Math.log10(eta)) - 8}
            textAnchor={m >= 3 ? 'end' : 'start'}
            fontSize={11}
            fill={COLORS.accent}
            className="num"
          >
            η = {eta.toExponential(0)}
          </text>
        </svg>

        {/* -------- right: tradeoff, error vs energy cost -------- */}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Accuracy–energy tradeoff at f = ${f}: reaching error ${eta.toExponential(0)} with m = ${m} steps wastes ${fmtCount(cost)} hydrolyses per correct product`}
          className="w-full h-auto"
        >
          <Axes
            x={R.x}
            y={R.y}
            xLabel="error fraction η (log)"
            yLabel="wasted hydrolyses per correct product (log)"
            xTicks={[]}
            yTicks={[]}
          />
          {ETA_DECADES.map((d) => (
            <g key={'x' + d}>
              <line
                x1={rx(d)}
                x2={rx(d)}
                y1={H - MARGIN.bottom}
                y2={MARGIN.top}
                stroke={COLORS.grid}
                strokeWidth={1}
              />
              <text
                x={rx(d)}
                y={H - MARGIN.bottom + 16}
                textAnchor="middle"
                fontSize={11}
                fill={COLORS.muted}
                className="num"
              >
                {fmtTick(10 ** d)}
              </text>
            </g>
          ))}
          {COST_DECADES.map((d) => (
            <g key={'y' + d}>
              <line
                x1={MARGIN.left}
                x2={W - MARGIN.right}
                y1={ry(d)}
                y2={ry(d)}
                stroke={COLORS.grid}
                strokeWidth={1}
              />
              <text
                x={MARGIN.left - 8}
                y={ry(d) + 3.5}
                textAnchor="end"
                fontSize={11}
                fill={COLORS.muted}
                className="num"
              >
                {fmtTick(10 ** d)}
              </text>
            </g>
          ))}
          <path
            d={linePath(costPts, R.x, R.y)}
            fill="none"
            stroke={COLORS.nullcline}
            strokeWidth={2}
          />
          {points.map((p, i) => (
            <g key={'c' + p.m}>
              <circle
                cx={rx(costPts[i][0])}
                cy={ry(costPts[i][1])}
                r={p.m === m ? 6.5 : 4}
                fill={p.m === m ? COLORS.nullcline : '#fff'}
                stroke={COLORS.nullcline}
                strokeWidth={2}
              />
              <text
                x={p.m === 0 ? rx(costPts[i][0]) - 9 : rx(costPts[i][0]) + 9}
                y={ry(costPts[i][1]) - 7}
                textAnchor={p.m === 0 ? 'end' : 'start'}
                fontSize={11}
                fill={p.m === m ? COLORS.nullcline : COLORS.muted}
                className="num"
              >
                {p.m === 0 ? 'm=0 (free)' : `m=${p.m}`}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <p className="text-sm text-ink-muted mt-2">
        Step m up one notch at a time: each step buys a factor f in accuracy
        (left, straight line on the log axis) but multiplies the wasted
        hydrolyses and repeated passes by f (right). At f = 100 the ribosome’s
        ~10⁻⁴ needs one proofreading step; DNA polymerase’s ~10⁻⁸ needs three —
        equilibrium binding alone (m = 0, free) can never beat the dashed 1/f line.
      </p>
    </div>
  );
}
