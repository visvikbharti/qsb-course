// Widget 1: pseudoreplication. One synthetic dataset with a TRUE group
// difference of zero, analysed twice side by side: Welch t-test on every cell
// ("cells as n", wrong) and on animal means ("animals as n", right). The
// wrong analysis manufactures significance from between-animal noise.
import React, { useMemo, useState } from 'react';
import { generateDataset, analyzeDataset } from './model.js';
import { Axes, COLORS, MARGIN, SegButtons, Slider, plotScales, scale } from '../ui';

const W = 640;
const H = 360;
const SIGMA_CELL = 1; // fixed within-animal (cell-to-cell) SD, a.u.
const BASELINE = 10; // true mean of BOTH groups — the null is true
const GROUP_X = [0.27, 0.73]; // cluster centres in x-domain [0, 1]

type Unit = 'cells' | 'animals';

// Palette rule: colours only from COLORS. Groups get the two curve colours;
// animals within a group are told apart by their own x-column (one cluster
// per animal), not by hue.
const GROUP_COLOR = [COLORS.accent, COLORS.nullcline];

function fmtP(p: number): string {
  return p < 1e-3 ? p.toExponential(2) : p.toFixed(3);
}

function AnalysisCard({
  title,
  sub,
  res,
  highlighted,
  wrongWhenSignificant,
}: {
  title: string;
  sub: string;
  res: { t: number; df: number; p: number; n1: number };
  highlighted: boolean;
  wrongWhenSignificant: boolean;
}) {
  const significant = res.p < 0.05;
  const wrongSig = wrongWhenSignificant && significant;
  const borderColor = wrongSig ? COLORS.unstable : highlighted ? COLORS.accent : COLORS.grid;
  const verdictColor = wrongSig ? COLORS.unstable : COLORS.ink;
  return (
    <div
      className={
        'flex-1 min-w-[15rem] rounded border-2 p-3 transition-opacity ' +
        (highlighted ? '' : 'opacity-60')
      }
      style={{ borderColor }}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h4 className="font-medium text-ink">{title}</h4>
        <span className="text-sm font-medium" style={{ color: verdictColor }}>
          {significant ? '“significant”' : 'not significant'}
        </span>
      </div>
      <p className="text-xs text-ink-muted mt-0.5">{sub}</p>
      <div className="num text-sm mt-2 grid grid-cols-2 gap-x-6 gap-y-0.5">
        <span className="text-ink-muted">n per group</span>
        <span className="text-ink text-right">{res.n1}</span>
        <span className="text-ink-muted">t</span>
        <span className="text-ink text-right">{res.t.toFixed(2)}</span>
        <span className="text-ink-muted">df</span>
        <span className="text-ink text-right">{res.df.toFixed(1)}</span>
        <span className="text-ink-muted">p (two-sided)</span>
        <span
          className="text-right"
          style={{ color: wrongSig ? COLORS.unstable : COLORS.ink, fontWeight: wrongSig ? 600 : 400 }}
        >
          {fmtP(res.p)}
        </span>
      </div>
      {wrongSig && (
        <p className="text-xs mt-2" style={{ color: COLORS.unstable }}>
          The true difference is zero — this “effect” is animal-to-animal noise,
          counted {res.n1} times over.
        </p>
      )}
    </div>
  );
}

export default function PseudoreplicationDemo() {
  const [nAnimals, setNAnimals] = useState(4); // animals per group
  const [nCells, setNCells] = useState(20); // cells per animal
  const [sigmaAnimal, setSigmaAnimal] = useState(1.5); // between-animal SD
  const [seed, setSeed] = useState(5);
  const [unit, setUnit] = useState<Unit>('cells');

  const ds = useMemo(
    () =>
      generateDataset({
        nAnimals,
        nCells,
        sigmaAnimal,
        sigmaCell: SIGMA_CELL,
        delta: 0,
        baseline: BASELINE,
        seed,
      }),
    [nAnimals, nCells, sigmaAnimal, seed],
  );
  const res = useMemo(() => analyzeDataset(ds), [ds]);

  // y-domain from the data, padded
  const [yLo, yHi] = useMemo(() => {
    let lo = Infinity;
    let hi = -Infinity;
    for (const g of ds.groups)
      for (const a of g.animals)
        for (const c of a.cells) {
          if (c < lo) lo = c;
          if (c > hi) hi = c;
        }
    const pad = 0.08 * (hi - lo || 1);
    return [lo - pad, hi + pad];
  }, [ds]);

  const { x, y } = plotScales(W, H, [0, 1], [yLo, yHi]);
  const sx = scale(x);
  const sy = scale(y);

  const animalX = (gi: number, ai: number) =>
    GROUP_X[gi] + (nAnimals <= 1 ? 0 : (ai / (nAnimals - 1) - 0.5) * 0.32);
  // deterministic golden-ratio jitter, no rng needed
  const jitter = (ci: number) => ((ci * 0.6180339887) % 1 - 0.5) * 0.032;

  const cellsHighlighted = unit === 'cells';

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-3 mb-3">
        <Slider
          label="Animals per group A"
          value={nAnimals}
          min={3}
          max={8}
          step={1}
          onChange={setNAnimals}
        />
        <Slider
          label="Cells per animal C"
          value={nCells}
          min={5}
          max={50}
          step={1}
          onChange={setNCells}
        />
        <Slider
          label="Between-animal σ"
          value={sigmaAnimal}
          min={0}
          max={3}
          step={0.1}
          onChange={setSigmaAnimal}
          format={(v) => v.toFixed(1)}
          unit="a.u."
        />
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="px-3 py-1.5 text-sm rounded border border-grid bg-card text-ink hover:bg-accent-soft"
        >
          New dataset <span className="num text-ink-muted">#{seed}</span>
        </button>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Strip plot of ${2 * nAnimals} animals with ${nCells} cells each, true group difference zero. Cells-as-n Welch test: p ${fmtP(res.cells.p)}; animals-as-n: p ${fmtP(res.animals.p)}.`}
        className="w-full h-auto"
      >
        <Axes x={x} y={y} xTicks={[]} xLabel="" yLabel="measured value (a.u.)" />
        {/* true (equal) group mean */}
        <line
          x1={MARGIN.left}
          x2={W - MARGIN.right}
          y1={sy(BASELINE)}
          y2={sy(BASELINE)}
          stroke={COLORS.muted}
          strokeDasharray="6 4"
          strokeWidth={1}
        />
        <text
          x={W - MARGIN.right - 4}
          y={sy(BASELINE) - 5}
          textAnchor="end"
          fontSize={11}
          fill={COLORS.muted}
        >
          true mean of both groups
        </text>

        {ds.groups.map((g, gi) => (
          <g key={g.name}>
            {g.animals.map((a, ai) => {
              const cx = animalX(gi, ai);
              const color = GROUP_COLOR[gi];
              const mean = a.cells.reduce((s, v) => s + v, 0) / a.cells.length;
              return (
                <g key={ai}>
                  {a.cells.map((v, ci) => (
                    <circle
                      key={ci}
                      cx={sx(cx + jitter(ci))}
                      cy={sy(v)}
                      r={3}
                      fill={color}
                      fillOpacity={cellsHighlighted ? 0.8 : 0.18}
                    />
                  ))}
                  {/* observed animal mean */}
                  <line
                    x1={sx(cx - 0.022)}
                    x2={sx(cx + 0.022)}
                    y1={sy(mean)}
                    y2={sy(mean)}
                    stroke={color}
                    strokeWidth={cellsHighlighted ? 1.75 : 4}
                  />
                </g>
              );
            })}
            <text
              x={sx(GROUP_X[gi])}
              y={H - MARGIN.bottom + 18}
              textAnchor="middle"
              fontSize={12}
              fill={COLORS.ink}
            >
              {g.name}
            </text>
            <text
              x={sx(GROUP_X[gi])}
              y={H - MARGIN.bottom + 33}
              textAnchor="middle"
              fontSize={11}
              fill={COLORS.muted}
              className="num"
            >
              {nAnimals} animals × {nCells} cells
            </text>
          </g>
        ))}
      </svg>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-3 mb-2">
        <SegButtons<Unit>
          label="Unit of replication"
          value={unit}
          onChange={setUnit}
          options={[
            { value: 'cells', label: 'cells as n' },
            { value: 'animals', label: 'animals as n' },
          ]}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <AnalysisCard
          title="Cells as n"
          sub={`every cell treated as independent — n = ${nAnimals}·${nCells} = ${nAnimals * nCells} per group`}
          res={res.cells}
          highlighted={unit === 'cells'}
          wrongWhenSignificant
        />
        <AnalysisCard
          title="Animals as n"
          sub={`one mean per animal — n = ${nAnimals} per group`}
          res={res.animals}
          highlighted={unit === 'animals'}
          wrongWhenSignificant={false}
        />
      </div>

      <p className="text-sm text-ink-muted mt-2">
        Same points, two verdicts: cells from one animal share that animal&rsquo;s
        offset, so they are {nCells} copies of one observation, not {nCells} observations.
        Click <em>new dataset</em> a few times — cells-as-n keeps &ldquo;discovering&rdquo;
        effects that are not there. Drag between-animal σ to 0 and the two
        analyses finally agree.
      </p>
    </div>
  );
}
