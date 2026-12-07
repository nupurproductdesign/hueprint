"use client";

import { useId } from "react";

// Tiny SVG charts for the previews. Colours come from shadcn's --chart-*
// variables, which the preview sets to the painting's theme, so the charts
// repaint with everything else. No chart library: keeps the page light.

type Series = { values: number[]; color: string; dashed?: boolean };

// Turns 0–100 values into a smooth path across a w × h box. Each segment is a
// cubic curve whose handles sit halfway between points, which gives soft,
// overshoot-free curves (like a "monotone" line in chart libraries).
function smoothPath(values: number[], w: number, h: number) {
  const step = w / (values.length - 1);
  const pts = values.map((v, i) => [i * step, h - (v / 100) * h] as const);
  return pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const mid = px + step / 2;
    return `${d} C${mid},${py} ${mid},${y} ${x},${y}`;
  }, "");
}

export function AreaChart({ series, labels, height = 160, grid = true }: { series: Series[]; labels?: string[]; height?: number; grid?: boolean }) {
  const id = useId();
  const W = 600;
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" className="block w-full" style={{ height }} aria-hidden>
        <defs>
          {series.map((s, i) => (
            <linearGradient key={i} id={`${id}-${i}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>
        {grid &&
          [0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={0} x2={W} y1={height * f} y2={height * f} stroke="var(--border)" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          ))}
        {series.map((s, i) => {
          const line = smoothPath(s.values, W, height);
          return (
            <g key={i}>
              {!s.dashed && <path d={`${line} L${W},${height} L0,${height} Z`} fill={`url(#${id}-${i})`} />}
              <path d={line} fill="none" stroke={s.color} strokeWidth={2} strokeDasharray={s.dashed ? "6 5" : undefined} vectorEffect="non-scaling-stroke" />
            </g>
          );
        })}
      </svg>
      {labels && (
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export function Bars({ values, color = "var(--chart-1)", height = 80 }: { values: number[]; color?: string; height?: number }) {
  return (
    <div className="flex items-end gap-1.5" style={{ height }} aria-hidden>
      {values.map((v, i) => (
        <span key={i} className="flex-1 rounded-sm" style={{ height: `${v}%`, background: color }} />
      ))}
    </div>
  );
}
