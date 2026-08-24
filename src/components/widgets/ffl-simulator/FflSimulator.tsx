// Widget 7: feed-forward loop simulator. Coherent C1 vs incoherent I1 (both
// AND logic at Z), single step vs pulse-train input. Three stacked panels on
// one shared time axis: X (input step trace), Y (intermediate), Z (output).
// The coherent + step case annotates the ON delay ln 2/alpha_Y and the
// delay-free OFF edge.
import React, { useMemo, useState } from 'react';
import {
  DEFAULTS,
  inputTrace,
  kyz,
  pulseTrainInput,
  simulateFFL,
  singlePulseInput,
} from './model.js';
import {
  Axes,
  COLORS,
  MARGIN,
  SegButtons,
  Slider,
  Toggle,
  fmtTick,
  linePath,
  scale,
  ticks,
  type Scale,
} from '../ui';

const W = 640;
const H = 402;
const T_ON = 1; // ON edge of the input
const T_OFF = 8; // OFF edge in single-step mode
// Vertical extents of the three aligned mini-panels (pixel rows).
const PANEL_X = { top: 14, bottom: 70 };
const PANEL_Y = { top: 96, bottom: 214 };
const PANEL_Z = { top: 240, bottom: 358 };

type Circuit = 'coherent' | 'incoherent';

/** Minimal frame for the upper mini-panels (the bottom panel uses Axes). */
function MiniPanel({
  x,
  y,
  label,
  yTicks,
  xTickVals,
}: {
  x: Scale;
  y: Scale;
  label: string;
  yTicks: number[];
  xTickVals: number[];
}) {
  const sx = scale(x);
  const sy = scale(y);
  const [x0, x1] = x.range;
  const [yBottom, yTop] = y.range;
  return (
    <g aria-hidden="true">
      {xTickVals.map((t) => (
        <line key={'gx' + t} x1={sx(t)} x2={sx(t)} y1={yBottom} y2={yTop} stroke={COLORS.grid} strokeWidth={1} />
      ))}
      {yTicks.map((t) => (
        <line key={'gy' + t} x1={x0} x2={x1} y1={sy(t)} y2={sy(t)} stroke={COLORS.grid} strokeWidth={1} />
      ))}
      <line x1={x0} x2={x1} y1={yBottom} y2={yBottom} stroke={COLORS.ink} strokeWidth={1.25} />
      <line x1={x0} x2={x0} y1={yBottom} y2={yTop} stroke={COLORS.ink} strokeWidth={1.25} />
      {yTicks.map((t) => (
        <text key={'ty' + t} x={x0 - 8} y={sy(t) + 3.5} textAnchor="end" fontSize={11} fill={COLORS.muted} className="num">
          {fmtTick(t)}
        </text>
      ))}
      <text
        x={x0 - 40}
        y={(yBottom + yTop) / 2}
        textAnchor="middle"
        fontSize={12}
        fill={COLORS.ink}
        transform={`rotate(-90 ${x0 - 40} ${(yBottom + yTop) / 2})`}
      >
        {label}
      </text>
    </g>
  );
}

export default function FflSimulator() {
  const [circuit, setCircuit] = useState<Circuit>('coherent');
  const [pulseTrain, setPulseTrain] = useState(false);
  const [period, setPeriod] = useState(6);

  const tEnd = pulseTrain ? Math.max(14, T_ON + 2 * period) : 14;

  const { sim, xPts } = useMemo(() => {
    const input = pulseTrain
      ? pulseTrainInput(period, tEnd, T_ON)
      : singlePulseInput(T_ON, T_OFF);
    return {
      sim: simulateFFL(input, circuit, DEFAULTS, tEnd, 0.02),
      xPts: inputTrace(input, tEnd) as Array<[number, number]>,
    };
  }, [circuit, pulseTrain, period, tEnd]);

  const K = kyz(DEFAULTS);
  const delay = Math.LN2 / DEFAULTS.alphaY;
  const tDelay = T_ON + delay;
  const showDelay = circuit === 'coherent' && !pulseTrain;

  const xScale: Scale = { domain: [0, tEnd], range: [MARGIN.left, W - MARGIN.right] };
  const yScaleX: Scale = { domain: [0, 1.3], range: [PANEL_X.bottom, PANEL_X.top] };
  const yScaleY: Scale = { domain: [0, 1.15], range: [PANEL_Y.bottom, PANEL_Y.top] };
  const yScaleZ: Scale = { domain: [0, 1.1], range: [PANEL_Z.bottom, PANEL_Z.top] };
  const sx = scale(xScale);
  const syY = scale(yScaleY);
  const xTickVals = ticks([0, tEnd]);

  const yPts: Array<[number, number]> = sim.t.map((t, i) => [t, sim.y[i]]);
  const zPts: Array<[number, number]> = sim.t.map((t, i) => [t, sim.z[i]]);
  const zPeak = Math.max(...sim.z);

  const inputDesc = pulseTrain
    ? `square-wave input with period ${period}`
    : 'a single step input';
  const aria =
    circuit === 'coherent'
      ? `Coherent C1 feed-forward loop with ${inputDesc}: aligned traces of input X, intermediate Y, and output Z. Z turns on ${delay.toFixed(2)} time units after X but turns off with no delay; Z peaks at ${zPeak.toFixed(2)}.`
      : `Incoherent I1 feed-forward loop with ${inputDesc}: aligned traces of input X, intermediate Y, and output Z. Z rises to a peak of ${zPeak.toFixed(2)} and then falls back toward a low plateau — a pulse generated from the input.`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-3">
        <SegButtons<Circuit>
          label="Circuit"
          value={circuit}
          onChange={setCircuit}
          options={[
            { value: 'coherent', label: 'Coherent C1' },
            { value: 'incoherent', label: 'Incoherent I1' },
          ]}
        />
        <Toggle label="Pulse-train input" checked={pulseTrain} onChange={setPulseTrain} />
        {pulseTrain && (
          <Slider
            label="Pulse period"
            value={period}
            min={2}
            max={20}
            step={1}
            onChange={setPeriod}
            unit="time units"
          />
        )}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria} className="w-full h-auto">
        {/* X input panel */}
        <MiniPanel x={xScale} y={yScaleX} label="X input" yTicks={[0, 1]} xTickVals={xTickVals} />
        <path d={linePath(xPts, xScale, yScaleX)} fill="none" stroke={COLORS.muted} strokeWidth={2} />

        {/* Y panel with the threshold K_yz */}
        <MiniPanel x={xScale} y={yScaleY} label="Y" yTicks={[0, 0.5, 1]} xTickVals={xTickVals} />
        <line
          x1={MARGIN.left}
          x2={W - MARGIN.right}
          y1={syY(K)}
          y2={syY(K)}
          stroke={COLORS.unstable}
          strokeDasharray="3 3"
          strokeWidth={1}
        />
        <text
          x={W - MARGIN.right - 4}
          y={syY(K) - 5}
          textAnchor="end"
          fontSize={11}
          fill={COLORS.unstable}
          className="num"
        >
          K_yz = {K.toFixed(1)}
        </text>
        <path d={linePath(yPts, xScale, yScaleY)} fill="none" stroke={COLORS.nullcline} strokeWidth={2} />

        {/* Z panel (full axes: shared time axis lives here) */}
        <Axes x={xScale} y={yScaleZ} xLabel="time (units of 1/α)" yLabel="Z output" xTicks={xTickVals} yTicks={[0, 0.5, 1]} />
        {showDelay && (
          <g>
            {/* ON delay: the moment Y crosses K_yz */}
            <line
              x1={sx(tDelay)}
              x2={sx(tDelay)}
              y1={PANEL_Y.top}
              y2={PANEL_Z.bottom}
              stroke={COLORS.unstable}
              strokeDasharray="5 4"
              strokeWidth={1.25}
            />
            <text x={sx(tDelay) + 6} y={PANEL_Z.top + 14} fontSize={11} fill={COLORS.unstable} className="num">
              delay = ln2/α_Y ≈ {delay.toFixed(2)}
            </text>
            {/* OFF edge: no delay */}
            <line
              x1={sx(T_OFF)}
              x2={sx(T_OFF)}
              y1={PANEL_Z.top}
              y2={PANEL_Z.bottom}
              stroke={COLORS.unstable}
              strokeDasharray="5 4"
              strokeWidth={1.25}
            />
            <text x={sx(T_OFF) + 6} y={PANEL_Z.top + 14} fontSize={11} fill={COLORS.unstable}>
              OFF: no delay
            </text>
          </g>
        )}
        <path d={linePath(zPts, xScale, yScaleZ)} fill="none" stroke={COLORS.accent} strokeWidth={2.25} />
      </svg>

      <p className="text-sm text-ink-muted mt-2">
        On Coherent C1 with the step, Z turns ON only ln 2⁄α_Y after X does (Y must
        first climb past K_yz) yet shuts OFF instantly — a sign-sensitive delay.
        Turn on the pulse train and shorten the period to watch the coherent loop
        filter brief inputs, then switch to Incoherent I1: a sustained step comes
        out as a pulse of Z.
      </p>
    </div>
  );
}
