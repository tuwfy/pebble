"use client";

import { dollarsCompact } from "@/lib/format";

export function BarChart({
  data,
  height = 240,
}: {
  data: { label: string; income: number; expense: number }[];
  height?: number;
}) {
  if (data.length === 0) return null;
  const width = 720;
  const padX = 36;
  const padY = 28;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const max = Math.max(...data.flatMap((d) => [d.income, d.expense]), 1);
  const groupWidth = innerW / data.length;
  const barWidth = Math.min(28, groupWidth / 3);

  return (
    <div className="chart-shell">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} role="img">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={t}
            x1={padX}
            x2={width - padX}
            y1={padY + t * innerH}
            y2={padY + t * innerH}
            stroke="#ece7dd"
          />
        ))}
        {data.map((d, i) => {
          const cx = padX + groupWidth * (i + 0.5);
          const incH = (d.income / max) * innerH;
          const expH = (d.expense / max) * innerH;
          return (
            <g key={d.label}>
              <rect
                x={cx - barWidth - 2}
                y={padY + innerH - incH}
                width={barWidth}
                height={incH}
                rx={4}
                fill="#155666"
              />
              <rect
                x={cx + 2}
                y={padY + innerH - expH}
                width={barWidth}
                height={expH}
                rx={4}
                fill="#F0AA3B"
              />
              <text
                x={cx}
                y={height - 8}
                textAnchor="middle"
                fontSize="11"
                fill="#807a70"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="chart-legend">
        <span><i style={{ background: "#155666" }} />Income</span>
        <span><i style={{ background: "#F0AA3B" }} />Expenses</span>
        <span className="muted">Peak {dollarsCompact(max)}</span>
      </div>
    </div>
  );
}
