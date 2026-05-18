"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import {
  monthIncome,
  monthSpending,
  monthInvesting,
  spendingByCategory,
} from "@/lib/selectors";
import { dollars, monthLabel, currentMonth } from "@/lib/format";
import { Sankey } from "@/components/charts/sankey";

function shiftMonth(month: string, delta: number) {
  const [year, monthIdx] = month.split("-").map(Number);
  const date = new Date(year, monthIdx - 1 + delta, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export default function CashFlowPage() {
  const { store } = useStore();
  const [month, setMonth] = useState(currentMonth());
  const income = monthIncome(store, month);
  const spending = monthSpending(store, month);
  const investing = monthInvesting(store, month);
  const net = income - spending - investing;
  const categories = spendingByCategory(store, month);

  const flows = [
    { source: "Income", target: "Spending", value: spending, color: "#F0AA3B" },
    { source: "Income", target: "Investing", value: investing, color: "#155666" },
    { source: "Income", target: "Saved", value: Math.max(net, 0), color: "#7BB8B0" },
  ].filter((flow) => flow.value > 0);

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Cash flow</p>
          <h1>{monthLabel(month)}</h1>
          <p className="page-sub">
            Income {dollars(income)} · Spent {dollars(spending)} · Saved {dollars(Math.max(net, 0))}
          </p>
        </div>
        <div className="month-stepper">
          <button type="button" onClick={() => setMonth(shiftMonth(month, -1))}>‹</button>
          <span>{monthLabel(month)}</span>
          <button type="button" onClick={() => setMonth(shiftMonth(month, 1))}>›</button>
        </div>
      </header>

      <section className="card">
        <header className="card-header">
          <div>
            <p className="card-kicker">Flow of funds</p>
            <h2>Where each dollar went</h2>
          </div>
        </header>
        <Sankey flows={flows} />
      </section>

      <section className="card">
        <header className="card-header">
          <div>
            <p className="card-kicker">Spending categories</p>
            <h2>{dollars(spending)}</h2>
          </div>
        </header>
        <ul className="cashflow-table">
          {categories.map(({ category, amount }) => {
            const pct = spending > 0 ? (amount / spending) * 100 : 0;
            return (
              <li key={category.id}>
                <div className="cf-meta">
                  <span className="dot" style={{ background: category.color }} />
                  <strong>{category.name}</strong>
                </div>
                <div className="cf-bar"><span style={{ width: `${pct}%`, background: category.color }} /></div>
                <strong className="cf-amount">{dollars(amount)}</strong>
                <span className="cf-pct">{pct.toFixed(1)}%</span>
              </li>
            );
          })}
          {categories.length === 0 && <li className="empty-state-cell">No spending recorded.</li>}
        </ul>
      </section>
    </div>
  );
}
