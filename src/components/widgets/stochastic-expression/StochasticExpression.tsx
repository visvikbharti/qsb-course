// Widget 2: stochastic gene expression. A seeded Gillespie simulation of
// bursty transcription across 2000 cells, histogrammed against the exact
// negative-binomial steady state — with "the mean" drawn as one line so
// students see how little of the population it can describe.
import React, { useMemo, useState } from 'react';
import {
  binPmf,
  binSamples,
  nbFano,
  nbMean,
  nbPmf,
  nbQuantile,
  nbVariance,
  simulateBursty,
} from './model.js';
import { Axes, COLORS, MARGIN, Slider, linePath, plotScales, scale } from '../ui';

const W = 640;
const H = 360;
const N_CELLS = 2000;

const fmtVal = (v: number) => (v >= 100 ? v.toFixed(0) : v.toFixed(1));

export default function StochasticExpression() {
  const [f, setF] = useState(2); // bursts per mRNA lifetime
  const [b, setB] = useState(10); // mean transcripts per burst
  const [seed, setSeed] = useState(1);

  const sim = useMemo(
    () => simulateBursty(f, b, { seed, nSamples: N_CELLS }),
    [f, b, seed],
  );

  const mean = nbMean(f, b);
  const fano = nbFano(b);

  const { binWidth, bars, pmfBins, xEnd } = useMemo(() => {
    const xMax = Math.max(10, nbQuantile(f, b, 0.999));
    const bw = Math.max(1, Math.ceil((xMax + 1) / 72));
    const nBins = Math.ceil((xMax + 1) / bw);
    // pmf far enough out that the clipped tail mass matches the clipped samples
    const extent = Math.max(
      nBins * bw,
      Math.ceil(nbMean(f, b) + 10 * Math.sqrt(nbVariance(f, b))),
    );
    return {
      binWidth: bw,
      bars: binSamples(sim.samples, bw, nBins),
      pmfBins: binPmf(nbPmf(f, b, extent), bw, nBins),
      xEnd: nBins * bw,
    };
  }, [f, b, sim]);

  const yMax = Math.max(...bars, ...pmfBins) * 1.12;
  const { x, y } = plotScales(W, H, [0, xEnd], [0, yMax]);
  const sx = scale(x);
  const sy = scale(y);

  // analytical pmf as a stepped line over the same bins
  const stepPts: Array<[number, number]> = [];
  pmfBins.forEach((p, i) => {
    stepPts.push([i * binWidth, p], [(i + 1) * binWidth, p]);
  });

  const pctBelow = (100 * sim.fracBelowHalfMean).toFixed(0);
  const meanNearLegend = sx(mean) > W - MARGIN.right - 175;

  return (
    <div>
      <div className="flex flex-wrap gap-x-8 gap-y-3 mb-3 items-end">
        <Slider
          label="Burst frequency f"
          value={f}
          min={0.2}
          max={20}
          step={0.1}
          onChange={setF}
          format={(v) => v.toFixed(1)}
          unit="bursts / lifetime"
        />
        <Slider
          label="Mean burst size b"
          value={b}
          min={1}
          max={50}
          step={1}
          onChange={setB}
          unit="transcripts"
        />
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="px-2.5 py-1 text-sm rounded border border-grid bg-card text-ink hover:bg-accent-soft"
        >
          re-run (new seed)
        </button>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Histogram of mRNA copy number across ${N_CELLS} simulated cells at burst frequency ${f.toFixed(1)} per lifetime and mean burst size ${b}. Analytical mean ${fmtVal(mean)}, Fano factor ${fano.toFixed(1)}; ${pctBelow} percent of cells lie below half the mean.`}
        className="w-full h-auto"
      >
        <Axes
          x={x}
          y={y}
          xLabel={`mRNA copies per cell${binWidth > 1 ? ` (bins of ${binWidth})` : ''}`}
          yLabel="fraction of cells"
        />
        {/* population histogram from the SSA */}
        {bars.map((p, i) => {
          if (p <= 0) return null;
          const x0 = sx(i * binWidth);
          const x1 = sx((i + 1) * binWidth);
          const gap = x1 - x0 > 3 ? 0.6 : 0;
          return (
            <rect
              key={i}
              x={x0 + gap}
              y={sy(p)}
              width={Math.max(0.5, x1 - x0 - 2 * gap)}
              height={sy(0) - sy(p)}
              fill={COLORS.accent}
              fillOpacity={0.6}
            />
          );
        })}
        {/* exact negative-binomial steady state, stepped over the same bins */}
        <path
          d={linePath(stepPts, x, y)}
          fill="none"
          stroke={COLORS.nullcline}
          strokeWidth={2}
        />
        {/* the mean: one prominent line */}
        <line
          x1={sx(mean)}
          x2={sx(mean)}
          y1={sy(0)}
          y2={MARGIN.top + 6}
          stroke={COLORS.unstable}
          strokeWidth={2}
        />
        <text
          x={meanNearLegend ? sx(mean) - 6 : sx(mean) + 6}
          y={MARGIN.top + 40}
          textAnchor={meanNearLegend ? 'end' : 'start'}
          fontSize={11}
          fill={COLORS.unstable}
        >
          the mean
        </text>
        {/* legend */}
        <g aria-hidden="true">
          <rect
            x={W - MARGIN.right - 152}
            y={MARGIN.top + 2}
            width={12}
            height={9}
            fill={COLORS.accent}
            fillOpacity={0.6}
          />
          <text x={W - MARGIN.right - 136} y={MARGIN.top + 10} fontSize={11} fill={COLORS.muted}>
            {N_CELLS} cells (SSA)
          </text>
          <line
            x1={W - MARGIN.right - 152}
            x2={W - MARGIN.right - 140}
            y1={MARGIN.top + 21}
            y2={MARGIN.top + 21}
            stroke={COLORS.nullcline}
            strokeWidth={2}
          />
          <text x={W - MARGIN.right - 136} y={MARGIN.top + 25} fontSize={11} fill={COLORS.muted}>
            negative binomial
          </text>
        </g>
      </svg>

      <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm mt-2">
        <span className="text-ink-muted">
          mean = f·b = <span className="num text-ink">{fmtVal(mean)}</span> (sampled{' '}
          <span className="num">{fmtVal(sim.mean)}</span>)
        </span>
        <span className="text-ink-muted">
          Fano factor = 1 + b = <span className="num text-ink">{fano.toFixed(1)}</span> (sampled{' '}
          <span className="num">{sim.fano.toFixed(1)}</span>)
        </span>
        <span className="text-ink-muted">
          <span className="num text-ink">{pctBelow}%</span> of cells below half the mean
        </span>
      </div>

      <p className="text-sm text-ink-muted mt-2">
        Drag f low and b high: cells pile up near zero and &ldquo;the mean&rdquo; stands in
        near-empty territory — it describes almost nobody. Rebuild the same mean with high f and
        small b and the population finally clusters around it: the Fano factor 1 + b depends only
        on burst size, never on burst frequency.
      </p>
    </div>
  );
}
