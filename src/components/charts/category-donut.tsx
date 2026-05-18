"use client";

import { dollarsCompact } from "@/lib/format";

export function CategoryDonut({
  data,
  size = 180,
  thickness = 20,
}: {
  data: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
}) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (total === 0)
    return (
      <div className="donut-empty" style={{ height: size }}>
        No spending yet
      </div>
    );
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - thickness / 2;
  let cursor = -Math.PI / 2;
  const slices = data.map((d) => {
    const angle = (d.value / total) * Math.PI * 2;
    const start = cursor;
    const end = cursor + angle;
    cursor = end;
    const x1 = cx + radius * Math.cos(start);
    const y1 = cy + radius * Math.sin(start);
    const x2 = cx + radius * Math.cos(end);
    const y2 = cy + radius * Math.sin(end);
    const large = angle > Math.PI ? 1 : 0;
    const path = `M ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2}`;
    return { ...d, path };
  });
  return (
    <div className="donut-shell" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        {slices.map((s) => (
          <path
            key={s.label}
            d={s.path}
            stroke={s.color}
            strokeWidth={thickness}
            fill="none"
            strokeLinecap="butt"
          />
        ))}
      </svg>
      <div className="donut-center">
        <span>Total</span>
        <strong>{dollarsCompact(total)}</strong>
      </div>
    </div>
  );
}
