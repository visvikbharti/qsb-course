// Widget 8: multiple testing simulator. m simultaneous one-sided z-tests with
// a chosen fraction of true effects; the sorted p-value plot shows the BH
// step-up line and the Bonferroni threshold, and a counts panel tallies
// discoveries, false discoveries, realised FDP and misses per procedure.
import React, { useMemo, useState } from 'react';
import { applyProcedure, perTestPower, simulateTests, tally } from './model.js';
import {
  Axes,
  COLORS,
  MARGIN,
  SegButtons,
  Slider,
  Toggle,
  fmtTick,
  linePath,
  plotScales,
  scale,
} from '../ui';

const W = 640;
const H = 360;
const ALPHA = 0.05;
// Log-ish ladder for the number of tests (the slider moves over the index).
const M_STEPS = [10, 20, 50, 100, 200, 500, 1000, 2000];

type Procedure = 'none' | 'bonferroni' | 'bh';
const PROC_LABEL: Record<Procedure, string> = {
  none: 'no correction',
  bonferroni: 'Bonferroni',
  bh: 'Benjamini–Hochberg',
};

export default function MultipleTesting() {
  const [mIdx, setMIdx] = useState(5); // M_STEPS[5] = 500
  const [pi1, setPi1] = useState(0.1); // fraction of true effects
  const [mu, setMu] = useState(2.8); // true-effect z shift
  const [proc, setProc] = useState<Procedure>('none');
  const [zoom, setZoom] = useState(true); // y axis 0–0.1 vs 0–1
  const [seed, setSeed] = useState(1);

  const m = M_STEPS[mIdx];

  const tests = useMemo(() => simulateTests(m, pi1, mu, seed), [m, pi1, mu, seed]);
  const pvals = useMemo(() => tests.map((t) => t.p), [tests]);
  const rejected = useMemo(() => applyProcedure(pvals, proc, ALPHA), [pvals, proc]);
  const counts = useMemo(() => tally(tests, rejected), [tests, rejected]);
  const sorted = useMemo(() => {
    const order = pvals.map((_, i) => i).sort((a, b) => pvals[a] - pvals[b]);
    return order.map((idx, r) => ({
      rank: r + 1,
      p: pvals[idx],
      isTrue: tests[idx].isTrue,
      rej: rejected[idx],
    }));
  }, [pvals, tests, rejected]);

  const pMax = zoom ? 0.1 : 1;
  const { x, y } = plotScales(W, H, [0, m], [0, pMax]);
  const sx = scale(x);
  const sy = scale(y);

  const visible = sorted.filter((d) => d.p <= pMax);
  const hidden = m - visible.length;
  const r = m <= 100 ? 3 : m <= 500 ? 2.4 : 1.8;

  const thrBonf = ALPHA / m;
  const nullCount = m - counts.trueEffects;
  const expectedFP = nullCount * ALPHA;
  const power = perTestPower(mu, ALPHA);

  const thrStroke = (p: Procedure) => (proc === p ? COLORS.unstable : COLORS.muted);
  const thrWidth = (p: Procedure) => (proc === p ? 1.75 : 1);
  const thrDash = (p: Procedure) => (proc === p ? undefined : '5 4');

  const fdpText = counts.discoveries > 0 ? `${(100 * counts.fdp).toFixed(0)}%` : '—';

  return (
    <div>
      <div className="flex flex-wrap gap-x-8 gap-y-3 mb-3 items-end">
        <Slider
          label="Tests m"
          value={mIdx}
          min={0}
          max={M_STEPS.length - 1}
          step={1}
          onChange={setMIdx}
          format={(v) => String(M_STEPS[v])}
        />
        <Slider
          label="True-effect fraction π₁"
          value={pi1}
          min={0}
          max={0.3}
          step={0.01}
          onChange={setPi1}
          format={(v) => v.toFixed(2)}
        />
        <Slider
          label="Effect size μ"
          value={mu}
          min={1}
          max={5}
          step={0.1}
          onChange={setMu}
          format={(v) => v.toFixed(1)}
          unit={`→ power ${(100 * power).toFixed(0)}%`}
        />
        <SegButtons<Procedure>
          label="Correction"
          options={[
            { value: 'none', label: 'none' },
            { value: 'bonferroni', label: 'Bonferroni' },
            { value: 'bh', label: 'BH (FDR)' },
          ]}
          value={proc}
          onChange={setProc}
        />
        <Toggle label="zoom to p ≤ 0.1" checked={zoom} onChange={setZoom} />
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="px-2.5 py-1 text-sm rounded border border-grid bg-card text-ink hover:bg-accent-soft"
        >
          new draw
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
        <div className="rounded border border-grid bg-card px-3 py-1.5">
          <div className="num text-xl" style={{ color: COLORS.accent }}>
            {counts.discoveries}
          </div>
          <div className="text-xs text-ink-muted">discoveries (of {m} tests)</div>
        </div>
        <div className="rounded border border-grid bg-card px-3 py-1.5">
          <div className="num text-xl" style={{ color: COLORS.unstable }}>
            {counts.falseDiscoveries}
          </div>
          <div className="text-xs text-ink-muted">
            false discoveries — expect ≈{expectedFP.toFixed(1)} uncorrected
          </div>
        </div>
        <div className="rounded border border-grid bg-card px-3 py-1.5">
          <div className="num text-xl text-ink">{fdpText}</div>
          <div className="text-xs text-ink-muted">realised FDP (false ÷ discoveries)</div>
        </div>
        <div className="rounded border border-grid bg-card px-3 py-1.5">
          <div className="num text-xl" style={{ color: COLORS.nullcline }}>
            {counts.misses}
          </div>
          <div className="text-xs text-ink-muted">misses (of {counts.trueEffects} true effects)</div>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Sorted p-values for ${m} tests with ${counts.trueEffects} true effects under ${PROC_LABEL[proc]}: ${counts.discoveries} discoveries, ${counts.falseDiscoveries} false discoveries, ${counts.misses} missed true effects, realised false discovery proportion ${counts.discoveries > 0 ? (100 * counts.fdp).toFixed(0) : 0} percent.`}
        className="w-full h-auto"
      >
        <Axes x={x} y={y} xLabel="rank i (p-values sorted ascending)" yLabel="p-value p₍ᵢ₎" />

        {/* uncorrected threshold p = alpha */}
        <line
          x1={MARGIN.left}
          x2={W - MARGIN.right}
          y1={sy(ALPHA)}
          y2={sy(ALPHA)}
          stroke={thrStroke('none')}
          strokeWidth={thrWidth('none')}
          strokeDasharray={thrDash('none')}
        />
        <text x={MARGIN.left + 6} y={sy(ALPHA) - 5} fontSize={11} fill={thrStroke('none')} className="num">
          α = 0.05
        </text>

        {/* Bonferroni threshold p = alpha/m */}
        <line
          x1={MARGIN.left}
          x2={W - MARGIN.right}
          y1={sy(thrBonf)}
          y2={sy(thrBonf)}
          stroke={thrStroke('bonferroni')}
          strokeWidth={thrWidth('bonferroni')}
          strokeDasharray={thrDash('bonferroni')}
        />
        <text
          x={(MARGIN.left + W - MARGIN.right) / 2}
          y={sy(thrBonf) - 5}
          textAnchor="middle"
          fontSize={11}
          fill={thrStroke('bonferroni')}
          className="num"
        >
          Bonferroni α/m = {fmtTick(thrBonf)}
        </text>

        {/* BH step-up line p = alpha * i / m */}
        <path
          d={linePath(
            [
              [0, 0],
              [m, ALPHA],
            ],
            x,
            y,
          )}
          fill="none"
          stroke={thrStroke('bh')}
          strokeWidth={thrWidth('bh')}
          strokeDasharray={thrDash('bh')}
        />
        <text
          x={W - MARGIN.right - 6}
          y={sy(ALPHA) + 14}
          textAnchor="end"
          fontSize={11}
          fill={thrStroke('bh')}
          className="num"
        >
          BH line α·i/m
        </text>

        {/* sorted p-values */}
        {visible.map((d) => (
          <circle
            key={d.rank}
            cx={sx(d.rank)}
            cy={sy(d.p)}
            r={r}
            fill={d.isTrue ? COLORS.nullcline : COLORS.muted}
            fillOpacity={d.isTrue ? 0.95 : 0.6}
            stroke={d.rej ? COLORS.accent : 'none'}
            strokeWidth={d.rej ? 1.5 : 0}
          />
        ))}
        {hidden > 0 && (
          <text
            x={W - MARGIN.right - 6}
            y={MARGIN.top + 12}
            textAnchor="end"
            fontSize={11}
            fill={COLORS.muted}
            className="num"
          >
            {hidden} of {m} p-values above 0.1 not shown
          </text>
        )}

        {/* legend */}
        <g aria-hidden="true">
          <circle cx={MARGIN.left + 14} cy={MARGIN.top + 10} r={3.5} fill={COLORS.nullcline} />
          <text x={MARGIN.left + 22} y={MARGIN.top + 13.5} fontSize={11} fill={COLORS.muted}>
            true effect
          </text>
          <circle cx={MARGIN.left + 94} cy={MARGIN.top + 10} r={3.5} fill={COLORS.muted} fillOpacity={0.6} />
          <text x={MARGIN.left + 102} y={MARGIN.top + 13.5} fontSize={11} fill={COLORS.muted}>
            null
          </text>
          <circle
            cx={MARGIN.left + 144}
            cy={MARGIN.top + 10}
            r={3.5}
            fill="none"
            stroke={COLORS.accent}
            strokeWidth={1.5}
          />
          <text x={MARGIN.left + 152} y={MARGIN.top + 13.5} fontSize={11} fill={COLORS.muted}>
            rejected
          </text>
        </g>
      </svg>

      <p className="text-sm text-ink-muted mt-2">
        With no correction, push m up: false discoveries track (m−m₁)·α — run enough
        null tests and “discoveries” are guaranteed. Switch to Bonferroni, then BH,
        and watch the trade: the ringed false positives vanish but the miss count
        climbs. “New draw” shows which of this is luck and which is structure.
      </p>
    </div>
  );
}
