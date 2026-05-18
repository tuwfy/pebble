"use client";

import { useMemo, useState } from "react";
import type { NetWorthPoint } from "@/lib/types";
import { dollarsCompact } from "@/lib/format";

export function NetWorthChart({ history }: { history: NetWorthPoint[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const points = useMemo(() => history.map((p) => p.assets + p.liabilities), [history]);
  if (points.length < 2) {
    return <div className="chart-empty">Add accounts to start tracking net worth.</div>;
  }
  const min = Math.min(...points);
  const max = Math.max(...points);
  const width = 720;
  const height = 220;
  const pad = 24;
  const innerW = width - pad * 2;
  const innerH = height - pad * 2;
  const xFor = (i: number) => pad + (i / (points.length - 1)) * innerW;
  const yFor = (v: number) =>
    pad + innerH - ((v - min) / Math.max(1, max - min)) * innerH;
  const linePath = points
    .map((v, i) => `${i === 0 ? "M" : "L"} ${xFor(i).toFixed(2)} ${yFor(v).toFixed(2)}`)
    .join(" ");
  const areaPath = `${linePath} L ${xFor(points.length - 1).toFixed(2)} ${pad + innerH} L ${xFor(0).toFixed(2)} ${pad + innerH} Z`;
  const labelIdx = hover ?? points.length - 1;
  const hovered = history[labelIdx];

  return (
    <div className="chart-shell">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} role="img" aria-label="Net worth over time">
        <defs>
          <linearGradient id="nw-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#155666" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#155666" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={t}
            x1={pad}
            x2={width - pad}
            y1={pad + t * innerH}
            y2={pad + t * innerH}
            stroke="#ece7dd"
            strokeWidth={1}
          />
        ))}
        <path d={areaPath} fill="url(#nw-grad)" />
        <path d={linePath} fill="none" stroke="#155666" strokeWidth={2.2} strokeLinejoin="round" />
        {hover !== null && (
          <g>
            <line x1={xFor(hover)} x2={xFor(hover)} y1={pad} y2={pad + innerH} stroke="#155666" strokeDasharray="3 3" />
            <circle cx={xFor(hover)} cy={yFor(points[hover])} r={5} fill="#fff" stroke="#155666" strokeWidth={2} />
          </g>
        )}
        <rect
          x={pad}
          y={pad}
          width={innerW}
          height={innerH}
          fill="transparent"
          onMouseLeave={() => setHover(null)}
          onMouseMove={(event) => {
            const bounds = (event.currentTarget as SVGRectElement).getBoundingClientRect();
            const x = event.clientX - bounds.left;
            const ratio = Math.max(0, Math.min(1, x / bounds.width));
            const idx = Math.round(ratio * (points.length - 1));
            setHover(idx);
          }}
        />
      </svg>
      <div className="chart-axis">
        <span>{formatMonth(history[0].date)}</span>
        <span>{formatMonth(hovered.date)} · {dollarsCompact(points[labelIdx])}</span>
        <span>{formatMonth(history[history.length - 1].date)}</span>
      </div>
    </div>
  );
}

function formatMonth(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "short", year: "2-digit" });
}
