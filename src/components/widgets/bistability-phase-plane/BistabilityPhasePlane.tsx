// Widget 3: bistability phase plane of the symmetric genetic toggle switch.
// Nullclines and fixed points update live with the sliders; the two basins of
// attraction are shaded (recomputed on a debounce); a draggable initial
// condition releases an animated trajectory (same interaction pattern as the
// front-page hero: drag, or focus + arrow keys + Enter; reduced motion draws
// the whole path at once). Lower alpha and the two basins merge into one —
// bistability is a parameter regime, not a property of the equations.
import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  basinGrid,
  domainMax,
  findFixedPoints,
  rk4Step,
  toggleNullclineU,
  toggleNullclineV,
  toggleParams,
  toggleRHS,
} from './model.js';
import { Axes, COLORS, MARGIN, Slider, linePath, plotScales, scale } from '../ui';

const W = 560;
const H = 520; // square phase plane
const GRID_N = 40;

type FP = { u: number; v: number; stable: boolean; slopeProduct: number };
type Basins = { att: FP[]; cells: Uint8Array; gridN: number; uMax: number };

/** Basin tint: high-u basin accent-tinted, high-v basin nullcline-tinted. */
function tintFor(att: FP[], idx: number): string {
  if (att.length < 2) return COLORS.accent;
  return att[idx].u > att[idx].v ? COLORS.accent : COLORS.nullcline;
}

export default function BistabilityPhasePlane() {
  const [alpha, setAlpha] = useState(5); // synthesis rate a1 = a2
  const [n, setN] = useState(2); // cooperativity
  const dm = domainMax(alpha);

  const { x, y } = plotScales(W, H, [0, dm], [0, dm]);
  const sx = scale(x);
  const sy = scale(y);
  const inv = (px: number, py: number): [number, number] => [
    ((px - x.range[0]) / (x.range[1] - x.range[0])) * dm,
    ((py - y.range[0]) / (y.range[1] - y.range[0])) * dm,
  ];
  const clamp = (a: number) => Math.min(dm, Math.max(0, a));

  const rhs = useMemo(() => toggleRHS(toggleParams(alpha, n)), [alpha, n]);
  const fps: FP[] = useMemo(() => findFixedPoints(alpha, n), [alpha, n]);
  const nStable = fps.filter((p) => p.stable).length;

  // Basins: recompute after the sliders settle (debounced), not per input event.
  const [basins, setBasins] = useState<Basins | null>(null);
  const firstBasin = useRef(true);
  useEffect(() => {
    const delay = firstBasin.current ? 0 : 250;
    firstBasin.current = false;
    const id = window.setTimeout(() => setBasins(basinGrid(alpha, n, GRID_N)), delay);
    return () => window.clearTimeout(id);
  }, [alpha, n]);

  // Draggable initial condition + animated trajectory (hero pattern).
  const [point, setPoint] = useState<[number, number]>([4.6, 3.9]);
  const [trail, setTrail] = useState<Array<[number, number]>>([]);
  const [dragging, setDragging] = useState(false);
  const raf = useRef<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const stopAnim = () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  };

  const release = (from: [number, number]) => {
    stopAnim();
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dt = 0.02;
    if (reduced) {
      // No animation: compute the whole trajectory and draw it at once.
      let s = from.slice() as [number, number];
      const path: Array<[number, number]> = [s.slice() as [number, number]];
      for (let i = 0; i < 2000; i++) {
        s = rk4Step(rhs, 0, s, dt) as [number, number];
        path.push(s.slice() as [number, number]);
      }
      setTrail(path);
      setPoint(path[path.length - 1]);
      return;
    }
    let s = from.slice() as [number, number];
    const path: Array<[number, number]> = [s.slice() as [number, number]];
    const tick = () => {
      for (let i = 0; i < 4; i++) {
        s = rk4Step(rhs, 0, s, dt) as [number, number];
        path.push(s.slice() as [number, number]);
      }
      setTrail([...path]);
      setPoint([...s] as [number, number]);
      const [du, dv] = rhs(0, s);
      if (Math.hypot(du, dv) > 1e-3 && path.length < 3000) {
        raf.current = requestAnimationFrame(tick);
      } else {
        raf.current = null;
      }
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    // One demonstration trajectory on load so the point of the widget is
    // visible before anything is touched.
    release([4.6, 3.9]);
    return stopAnim;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Parameter change: the old trajectory belongs to the old vector field.
  const paramsSeen = useRef(`${alpha}|${n}`);
  useEffect(() => {
    const key = `${alpha}|${n}`;
    if (paramsSeen.current === key) return;
    paramsSeen.current = key;
    stopAnim();
    setTrail([]);
    setPoint(([u, v]) => [clamp(u), clamp(v)]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alpha, n]);

  const clientToData = (e: { clientX: number; clientY: number }): [number, number] => {
    const svg = svgRef.current!;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const py = ((e.clientY - rect.top) / rect.height) * H;
    const [u, v] = inv(px, py);
    return [clamp(u), clamp(v)];
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    stopAnim();
    setDragging(true);
    setTrail([]);
    setPoint(clientToData(e));
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragging) setPoint(clientToData(e));
  };
  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    release(point);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = (e.shiftKey ? 0.08 : 0.025) * dm;
    const move = (du: number, dv: number) => {
      stopAnim();
      setTrail([]);
      setPoint(([u, v]) => [clamp(u + du), clamp(v + dv)]);
    };
    if (e.key === 'ArrowRight') { move(step, 0); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { move(-step, 0); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { move(0, step); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { move(0, -step); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ') { release(point); e.preventDefault(); }
  };

  // Basin rectangles, run-length encoded per row so ~1600 cells become ~80 rects.
  const basinRects = useMemo(() => {
    if (!basins) return [];
    const { att, cells, gridN, uMax } = basins;
    const d = uMax / gridN;
    const out: Array<{ u0: number; u1: number; v0: number; v1: number; tint: string }> = [];
    for (let j = 0; j < gridN; j++) {
      let i = 0;
      while (i < gridN) {
        const c = cells[j * gridN + i];
        let k = i + 1;
        while (k < gridN && cells[j * gridN + k] === c) k++;
        out.push({ u0: i * d, u1: k * d, v0: j * d, v1: (j + 1) * d, tint: tintFor(att, c) });
        i = k;
      }
    }
    return out;
  }, [basins]);

  // Nullclines from the CURRENT parameters (recomputed every render — cheap).
  const NPTS = 240;
  const params = toggleParams(alpha, n);
  const nullU: Array<[number, number]> = Array.from({ length: NPTS + 1 }, (_, i) => {
    const v = (i / NPTS) * dm;
    return [toggleNullclineU(v, params), v];
  });
  const nullV: Array<[number, number]> = Array.from({ length: NPTS + 1 }, (_, i) => {
    const u = (i / NPTS) * dm;
    return [u, toggleNullclineV(u, params)];
  });

  const clipId = 'bpp-basins-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');

  return (
    <div>
      <div className="flex flex-wrap gap-x-8 gap-y-3 mb-3">
        <Slider
          label="Synthesis rate α"
          value={alpha}
          min={1}
          max={8}
          step={0.1}
          onChange={setAlpha}
          format={(v) => v.toFixed(1)}
        />
        <Slider
          label="Cooperativity n"
          value={n}
          min={1}
          max={4}
          step={0.5}
          onChange={setN}
          format={(v) => v.toFixed(1)}
        />
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto select-none"
        role="application"
        aria-label={`Phase plane of the toggle switch at synthesis rate ${alpha.toFixed(1)} and cooperativity ${n.toFixed(1)}: ${
          nStable === 2
            ? 'bistable, two attractors with two shaded basins separated by the diagonal'
            : 'monostable, one attractor, the whole plane a single basin'
        }. Drag the state point, or focus it and use arrow keys then Enter, to release a trajectory.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        style={{ touchAction: 'none', cursor: dragging ? 'grabbing' : 'crosshair' }}
      >
        <defs>
          <clipPath id={clipId}>
            <rect
              x={x.range[0]}
              y={y.range[1]}
              width={x.range[1] - x.range[0]}
              height={y.range[0] - y.range[1]}
            />
          </clipPath>
        </defs>

        {/* basins of attraction: one very light tint per attractor */}
        <g clipPath={`url(#${clipId})`} shapeRendering="crispEdges" aria-hidden="true">
          {basinRects.map((r, i) => (
            <rect
              key={i}
              x={sx(r.u0)}
              y={sy(r.v1)}
              width={sx(r.u1) - sx(r.u0)}
              height={sy(r.v0) - sy(r.v1)}
              fill={r.tint}
              fillOpacity={0.12}
            />
          ))}
        </g>

        <Axes x={x} y={y} xLabel="repressor u" yLabel="repressor v" />

        {/* nullclines from the live parameters */}
        <path
          d={linePath(nullU, x, y)}
          fill="none"
          stroke={COLORS.nullcline}
          strokeWidth={1.75}
          opacity={0.9}
          aria-hidden="true"
        />
        <path
          d={linePath(nullV, x, y)}
          fill="none"
          stroke={COLORS.nullcline}
          strokeWidth={1.75}
          opacity={0.9}
          strokeDasharray="7 4"
          aria-hidden="true"
        />

        {/* trajectory */}
        {trail.length > 1 && (
          <path
            d={linePath(trail, x, y)}
            fill="none"
            stroke={COLORS.accent}
            strokeWidth={2.5}
            aria-hidden="true"
          />
        )}

        {/* fixed points: stable filled, unstable open */}
        {fps.map((p, i) =>
          p.stable ? (
            <circle key={i} cx={sx(p.u)} cy={sy(p.v)} r={6} fill={COLORS.ink} aria-hidden="true" />
          ) : (
            <circle
              key={i}
              cx={sx(p.u)}
              cy={sy(p.v)}
              r={6}
              fill="var(--c-paper, #f7f8fa)"
              stroke={COLORS.unstable}
              strokeWidth={2}
              aria-hidden="true"
            />
          ),
        )}

        {/* regime readout */}
        <text
          x={W - MARGIN.right - 6}
          y={MARGIN.top + 14}
          textAnchor="end"
          fontSize={11}
          fill={COLORS.muted}
          className="num"
        >
          {nStable === 2 ? 'bistable — 2 attractors, 2 basins' : 'monostable — 1 attractor, 1 basin'}
        </text>

        {/* draggable initial condition */}
        <circle
          cx={sx(point[0])}
          cy={sy(point[1])}
          r={9}
          fill={COLORS.accent}
          stroke="#fff"
          strokeWidth={2.5}
          tabIndex={0}
          role="button"
          aria-label={`Initial condition at u ${point[0].toFixed(2)}, v ${point[1].toFixed(2)}. Arrow keys move it; Enter releases the trajectory.`}
          onKeyDown={onKeyDown}
          style={{ cursor: 'grab' }}
        />
      </svg>

      <p className="text-sm text-ink-muted mt-2">
        Drag the point anywhere and release it: where it ends up depends only on
        which tinted basin it started in, never on how far from the attractor it
        was. Then slide α below 2 (at n = 2) — the saddle and one attractor
        vanish and the whole plane becomes one basin: bistability is a parameter
        regime, not a property of the equations.
      </p>
    </div>
  );
}
