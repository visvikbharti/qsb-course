// Shared controls and SVG plotting primitives for all widgets.
// Every widget uses these so the site reads as one instrument, not eight apps.
import React, { useId } from 'react';

export const COLORS = {
  ink: '#16202b',
  muted: '#5b6b7c',
  grid: '#e4e8ee',
  accent: '#1c4fd8',
  nullcline: '#0e7c66',
  unstable: '#b4231f',
  soft: '#e8eefc',
};

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format = (v: number) => String(v),
  unit = '',
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
  unit?: string;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1 min-w-[10rem]">
      <div className="flex justify-between items-baseline gap-2 text-sm">
        <label htmlFor={id} className="text-ink-muted">
          {label}
        </label>
        <span className="num text-ink">
          {format(value)}
          {unit && <span className="text-ink-muted"> {unit}</span>}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#1c4fd8]"
      />
    </div>
  );
}

export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center gap-2 text-sm">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="accent-[#1c4fd8] w-4 h-4"
      />
      <label htmlFor={id} className="text-ink">
        {label}
      </label>
    </div>
  );
}

export function SegButtons<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex items-center gap-2 text-sm" role="group" aria-label={label}>
      <span className="text-ink-muted">{label}</span>
      <div className="inline-flex rounded border border-grid overflow-hidden">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={o.value === value}
            onClick={() => onChange(o.value)}
            className={
              'px-2.5 py-1 text-sm ' +
              (o.value === value
                ? 'bg-accent text-white'
                : 'bg-card text-ink hover:bg-accent-soft')
            }
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---- SVG plotting -----------------------------------------------------------

export type Scale = { domain: [number, number]; range: [number, number] };
export const scale =
  (s: Scale) =>
  (v: number): number =>
    s.range[0] +
    ((v - s.domain[0]) / (s.domain[1] - s.domain[0])) * (s.range[1] - s.range[0]);

export function ticks(domain: [number, number], n = 5): number[] {
  const [a, b] = domain;
  const span = b - a;
  const raw = span / n;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => span / s <= n + 1) ?? mag * 10;
  const start = Math.ceil(a / step) * step;
  const out: number[] = [];
  for (let v = start; v <= b + 1e-9; v += step) out.push(Number(v.toPrecision(10)));
  return out;
}

export function fmtTick(v: number): string {
  if (v === 0) return '0';
  const a = Math.abs(v);
  if (a >= 10000 || a < 0.01) return v.toExponential(0).replace('e+', 'e');
  return String(Number(v.toPrecision(3)));
}

/**
 * Axes + gridlines + labels for a plot area. Children render in the same
 * coordinate space (use the same scales). Wrap in an <svg>.
 */
export function Axes({
  x,
  y,
  xLabel,
  yLabel,
  xTicks,
  yTicks,
}: {
  x: Scale;
  y: Scale;
  xLabel: string;
  yLabel: string;
  xTicks?: number[];
  yTicks?: number[];
}) {
  const sx = scale(x);
  const sy = scale(y);
  const xt = xTicks ?? ticks(x.domain);
  const yt = yTicks ?? ticks(y.domain);
  const [x0, x1] = x.range;
  const [y0, y1] = y.range; // note: y0 is bottom pixel (larger), y1 top
  return (
    <g aria-hidden="true">
      {xt.map((t) => (
        <line key={'gx' + t} x1={sx(t)} x2={sx(t)} y1={y0} y2={y1} stroke={COLORS.grid} strokeWidth={1} />
      ))}
      {yt.map((t) => (
        <line key={'gy' + t} x1={x0} x2={x1} y1={sy(t)} y2={sy(t)} stroke={COLORS.grid} strokeWidth={1} />
      ))}
      <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={COLORS.ink} strokeWidth={1.25} />
      <line x1={x0} x2={x0} y1={y0} y2={y1} stroke={COLORS.ink} strokeWidth={1.25} />
      {xt.map((t) => (
        <text key={'tx' + t} x={sx(t)} y={y0 + 16} textAnchor="middle" fontSize={11} fill={COLORS.muted} className="num">
          {fmtTick(t)}
        </text>
      ))}
      {yt.map((t) => (
        <text key={'ty' + t} x={x0 - 8} y={sy(t) + 3.5} textAnchor="end" fontSize={11} fill={COLORS.muted} className="num">
          {fmtTick(t)}
        </text>
      ))}
      <text x={(x0 + x1) / 2} y={y0 + 32} textAnchor="middle" fontSize={12} fill={COLORS.ink}>
        {xLabel}
      </text>
      <text
        x={x0 - 40}
        y={(y0 + y1) / 2}
        textAnchor="middle"
        fontSize={12}
        fill={COLORS.ink}
        transform={`rotate(-90 ${x0 - 40} ${(y0 + y1) / 2})`}
      >
        {yLabel}
      </text>
    </g>
  );
}

/** Polyline path string from arrays of data-space points through scales. */
export function linePath(
  pts: Array<[number, number]>,
  x: Scale,
  y: Scale,
): string {
  const sx = scale(x);
  const sy = scale(y);
  return pts
    .map(([px, py], i) => `${i === 0 ? 'M' : 'L'}${sx(px).toFixed(2)},${sy(py).toFixed(2)}`)
    .join('');
}

/** Standard plot margins; use with a viewBox of `0 0 w h`. */
export const MARGIN = { top: 14, right: 14, bottom: 44, left: 58 };

export function plotScales(
  w: number,
  h: number,
  xd: [number, number],
  yd: [number, number],
): { x: Scale; y: Scale } {
  return {
    x: { domain: xd, range: [MARGIN.left, w - MARGIN.right] },
    y: { domain: yd, range: [h - MARGIN.bottom, MARGIN.top] },
  };
}
