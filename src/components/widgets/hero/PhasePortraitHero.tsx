// Front-page hero: a live phase portrait of the genetic toggle switch
// (Gardner, Cantor & Collins 2000). Drag the state anywhere and watch it fall
// into an attractor before reading a word of prose. Keyboard: focus the point,
// move with arrow keys, press Enter to release it.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { rk4Step } from '../../../lib/dynamics/rk4.js';
import {
  TOGGLE,
  toggleFixedPoints,
  toggleNullclineU,
  toggleNullclineV,
  toggleRHS,
} from '../../../lib/dynamics/models.js';
import { COLORS, scale, type Scale } from '../ui';

const W = 720;
const H = 520;
const M = { top: 18, right: 18, bottom: 48, left: 56 };
const DOMAIN: [number, number] = [0, 6];

export default function PhasePortraitHero() {
  const x: Scale = { domain: DOMAIN, range: [M.left, W - M.right] };
  const y: Scale = { domain: DOMAIN, range: [H - M.bottom, M.top] };
  const sx = scale(x);
  const sy = scale(y);
  const inv = (px: number, py: number): [number, number] => [
    DOMAIN[0] + ((px - x.range[0]) / (x.range[1] - x.range[0])) * (DOMAIN[1] - DOMAIN[0]),
    DOMAIN[0] + ((py - y.range[0]) / (y.range[1] - y.range[0])) * (DOMAIN[1] - DOMAIN[0]),
  ];

  const rhs = useMemo(() => toggleRHS(TOGGLE), []);
  const [point, setPoint] = useState<[number, number]>([4.2, 3.4]);
  const [trail, setTrail] = useState<Array<[number, number]>>([]);
  const [dragging, setDragging] = useState(false);
  const raf = useRef<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const fps = useMemo(() => toggleFixedPoints(TOGGLE), []);
  // Symmetric (unstable) fixed point: u = v, u(1 + u^n) = a1. Bisect.
  const saddle = useMemo(() => {
    let lo = 0,
      hi = TOGGLE.a1;
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (mid * (1 + mid ** TOGGLE.n) < TOGGLE.a1) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  }, []);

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
      for (let i = 0; i < 1500; i++) {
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
    // Run one demonstration trajectory on load so the hero is alive at rest.
    release([4.2, 3.4]);
    return stopAnim;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clientToData = (e: { clientX: number; clientY: number }): [number, number] => {
    const svg = svgRef.current!;
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const py = ((e.clientY - rect.top) / rect.height) * H;
    const [u, v] = inv(px, py);
    const clamp = (a: number) => Math.min(DOMAIN[1], Math.max(DOMAIN[0], a));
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
    const step = e.shiftKey ? 0.5 : 0.15;
    const move = (du: number, dv: number) => {
      stopAnim();
      setTrail([]);
      setPoint(([u, v]) => [
        Math.min(DOMAIN[1], Math.max(DOMAIN[0], u + du)),
        Math.min(DOMAIN[1], Math.max(DOMAIN[0], v + dv)),
      ]);
    };
    if (e.key === 'ArrowRight') { move(step, 0); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { move(-step, 0); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { move(0, step); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { move(0, -step); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ') { release(point); e.preventDefault(); }
  };

  // Vector field arrows.
  const arrows = useMemo(() => {
    const out: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    const n = 13;
    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= n; j++) {
        const u = DOMAIN[0] + (i / n) * (DOMAIN[1] - DOMAIN[0]);
        const v = DOMAIN[0] + (j / n) * (DOMAIN[1] - DOMAIN[0]);
        const [du, dv] = rhs(0, [u, v]);
        const mag = Math.hypot(du, dv) || 1;
        const len = 9;
        out.push({
          x1: sx(u),
          y1: sy(v),
          x2: sx(u) + (du / mag) * len,
          y2: sy(v) - (dv / mag) * len,
        });
      }
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const curve = (pts: Array<[number, number]>) =>
    pts.map(([u, v], i) => `${i === 0 ? 'M' : 'L'}${sx(u).toFixed(1)},${sy(v).toFixed(1)}`).join('');

  const N = 240;
  const nullU: Array<[number, number]> = Array.from({ length: N + 1 }, (_, i) => {
    const v = DOMAIN[0] + (i / N) * (DOMAIN[1] - DOMAIN[0]);
    return [toggleNullclineU(v, TOGGLE), v];
  });
  const nullV: Array<[number, number]> = Array.from({ length: N + 1 }, (_, i) => {
    const u = DOMAIN[0] + (i / N) * (DOMAIN[1] - DOMAIN[0]);
    return [u, toggleNullclineV(u, TOGGLE)];
  });

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto select-none"
      role="application"
      aria-label="Interactive phase portrait of a genetic toggle switch. Drag the state point, or focus it and use arrow keys then Enter, to watch it fall into one of two attractors."
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      style={{ touchAction: 'none', cursor: dragging ? 'grabbing' : 'crosshair' }}
    >
      {/* axes */}
      <line x1={M.left} x2={W - M.right} y1={H - M.bottom} y2={H - M.bottom} stroke={COLORS.ink} strokeWidth={1.25} />
      <line x1={M.left} x2={M.left} y1={H - M.bottom} y2={M.top} stroke={COLORS.ink} strokeWidth={1.25} />
      <text x={(M.left + W - M.right) / 2} y={H - 12} textAnchor="middle" fontSize={13} fill={COLORS.muted}>
        repressor u
      </text>
      <text x={18} y={(M.top + H - M.bottom) / 2} textAnchor="middle" fontSize={13} fill={COLORS.muted} transform={`rotate(-90 18 ${(M.top + H - M.bottom) / 2})`}>
        repressor v
      </text>

      {/* vector field */}
      <g opacity={0.35} aria-hidden="true">
        {arrows.map((a, i) => (
          <g key={i}>
            <line x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} stroke={COLORS.muted} strokeWidth={1} />
            <circle cx={a.x2} cy={a.y2} r={1.4} fill={COLORS.muted} />
          </g>
        ))}
      </g>

      {/* nullclines */}
      <path d={curve(nullU)} fill="none" stroke={COLORS.nullcline} strokeWidth={1.75} opacity={0.9} aria-hidden="true" />
      <path d={curve(nullV)} fill="none" stroke={COLORS.nullcline} strokeWidth={1.75} opacity={0.9} strokeDasharray="7 4" aria-hidden="true" />

      {/* trajectory */}
      {trail.length > 1 && (
        <path d={curve(trail)} fill="none" stroke={COLORS.accent} strokeWidth={2.5} aria-hidden="true" />
      )}

      {/* fixed points */}
      {fps.map(([u, v], i) => (
        <circle key={i} cx={sx(u)} cy={sy(v)} r={6} fill={COLORS.ink} aria-hidden="true" />
      ))}
      <circle cx={sx(saddle)} cy={sy(saddle)} r={6} fill="var(--c-paper, #f7f8fa)" stroke={COLORS.unstable} strokeWidth={2} aria-hidden="true" />

      {/* draggable state */}
      <circle
        cx={sx(point[0])}
        cy={sy(point[1])}
        r={9}
        fill={COLORS.accent}
        stroke="#fff"
        strokeWidth={2.5}
        tabIndex={0}
        role="button"
        aria-label={`State point at u ${point[0].toFixed(2)}, v ${point[1].toFixed(2)}. Arrow keys move it; Enter releases it.`}
        onKeyDown={onKeyDown}
        style={{ cursor: 'grab' }}
      />
    </svg>
  );
}
