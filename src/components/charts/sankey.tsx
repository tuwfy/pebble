"use client";

import { dollarsCompact } from "@/lib/format";

type Flow = {
  source: string;
  target: string;
  value: number;
  color?: string;
};

export function Sankey({ flows, height = 320 }: { flows: Flow[]; height?: number }) {
  if (flows.length === 0) return null;
  const sources = Array.from(new Set(flows.map((f) => f.source)));
  const targets = Array.from(new Set(flows.map((f) => f.target)));
  const width = 720;
  const padX = 16;
  const padY = 16;
  const colW = 160;
  const gap = 6;

  const sourceTotals = sources.map((s) =>
    flows.filter((f) => f.source === s).reduce((sum, f) => sum + f.value, 0),
  );
  const targetTotals = targets.map((t) =>
    flows.filter((f) => f.target === t).reduce((sum, f) => sum + f.value, 0),
  );

  const innerH = height - padY * 2;
  const totalSource = sourceTotals.reduce((s, v) => s + v, 0);
  const totalTarget = targetTotals.reduce((s, v) => s + v, 0);

  const sourceY: Record<string, { y: number; h: number }> = {};
  let cursor = padY;
  sources.forEach((s, i) => {
    const h = (sourceTotals[i] / Math.max(totalSource, 1)) * (innerH - gap * (sources.length - 1));
    sourceY[s] = { y: cursor, h };
    cursor += h + gap;
  });
  const targetY: Record<string, { y: number; h: number }> = {};
  cursor = padY;
  targets.forEach((t, i) => {
    const h = (targetTotals[i] / Math.max(totalTarget, 1)) * (innerH - gap * (targets.length - 1));
    targetY[t] = { y: cursor, h };
    cursor += h + gap;
  });

  const sourceCursors: Record<string, number> = Object.fromEntries(
    sources.map((s) => [s, sourceY[s].y]),
  );
  const targetCursors: Record<string, number> = Object.fromEntries(
    targets.map((t) => [t, targetY[t].y]),
  );

  const sankeyPaths = flows.map((f, idx) => {
    const sh = (f.value / Math.max(sourceTotals[sources.indexOf(f.source)], 1)) * sourceY[f.source].h;
    const th = (f.value / Math.max(targetTotals[targets.indexOf(f.target)], 1)) * targetY[f.target].h;
    const x1 = padX + colW;
    const x2 = width - padX - colW;
    const y1 = sourceCursors[f.source];
    const y2 = targetCursors[f.target];
    sourceCursors[f.source] += sh;
    targetCursors[f.target] += th;
    const midX = (x1 + x2) / 2;
    const path = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2} L ${x2} ${y2 + th} C ${midX} ${y2 + th}, ${midX} ${y1 + sh}, ${x1} ${y1 + sh} Z`;
    return { key: `${idx}-${f.source}-${f.target}`, d: path, color: f.color ?? "#7BB8B0", flow: f };
  });

  return (
    <div className="chart-shell">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} role="img">
        {sankeyPaths.map((s) => (
          <path key={s.key} d={s.d} fill={s.color} opacity={0.45} />
        ))}
        {sources.map((s, i) => (
          <g key={s}>
            <rect x={padX} y={sourceY[s].y} width={colW - 14} height={sourceY[s].h} rx={4} fill="#155666" />
            <text x={padX + 10} y={sourceY[s].y - 4} fontSize="12" fill="#1f1f1f">
              {s}
            </text>
            <text x={padX + 10} y={sourceY[s].y + sourceY[s].h + 16} fontSize="11" fill="#807a70">
              {dollarsCompact(sourceTotals[i])}
            </text>
          </g>
        ))}
        {targets.map((t, i) => (
          <g key={t}>
            <rect
              x={width - padX - colW + 14}
              y={targetY[t].y}
              width={colW - 14}
              height={targetY[t].h}
              rx={4}
              fill={flows.find((f) => f.target === t)?.color ?? "#7BB8B0"}
            />
            <text
              x={width - padX - colW + 22}
              y={targetY[t].y - 4}
              fontSize="12"
              fill="#1f1f1f"
            >
              {t}
            </text>
            <text
              x={width - padX - colW + 22}
              y={targetY[t].y + targetY[t].h + 16}
              fontSize="11"
              fill="#807a70"
            >
              {dollarsCompact(targetTotals[i])}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
