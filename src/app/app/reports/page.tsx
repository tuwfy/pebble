"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { monthlySeries, spendingByCategory } from "@/lib/selectors";
import { dollars, monthLabel, currentMonth } from "@/lib/format";
import { BarChart } from "@/components/charts/bar-chart";
import { CategoryDonut } from "@/components/charts/category-donut";
import { NetWorthChart } from "@/components/charts/net-worth-chart";

export default function ReportsPage() {
  const { store } = useStore();
  const [range, setRange] = useState<6 | 12>(6);
  const series = monthlySeries(store, range);
  const months = series.map((s) => ({ label: monthShort(s.month), income: s.income, expense: s.expense }));
  const totalIncome = series.reduce((sum, s) => sum + s.income, 0);
  const totalExpense = series.reduce((sum, s) => sum + s.expense, 0);
  const cats = spendingByCategory(store, currentMonth()).slice(0, 7);

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Reports</p>
          <h1>{range}-month overview</h1>
          <p className="page-sub">
            Income {dollars(totalIncome)} · Expenses {dollars(totalExpense)} · Saved {dollars(totalIncome - totalExpense)}
          </p>
        </div>
        <div className="chip-row">
          <button type="button" className={range === 6 ? "chip active" : "chip"} onClick={() => setRange(6)}>6M</button>
          <button type="button" className={range === 12 ? "chip active" : "chip"} onClick={() => setRange(12)}>12M</button>
        </div>
      </header>

      <section className="card">
        <header className="card-header">
          <div>
            <p className="card-kicker">Income vs Expenses</p>
            <h2>{monthLabel(series[0].month)} - {monthLabel(series[series.length - 1].month)}</h2>
          </div>
        </header>
        <BarChart data={months} />
      </section>

      <section className="report-grid">
        <article className="card">
          <header className="card-header">
            <div>
              <p className="card-kicker">Spending mix · this month</p>
              <h2>By category</h2>
            </div>
          </header>
          <CategoryDonut data={cats.map((c) => ({ label: c.category.name, value: c.amount, color: c.category.color }))} />
          <ul className="legend">
            {cats.map((entry) => (
              <li key={entry.category.id}>
                <span className="dot" style={{ background: entry.category.color }} />
                <span className="legend-name">{entry.category.name}</span>
                <span className="legend-amount">{dollars(entry.amount)}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="card">
          <header className="card-header">
            <div>
              <p className="card-kicker">Net worth · 24 months</p>
              <h2>{dollars(store.accounts.reduce((s, a) => s + a.balance, 0))}</h2>
            </div>
          </header>
          <NetWorthChart history={store.netWorth} />
        </article>
      </section>
    </div>
  );
}

function monthShort(month: string) {
  const [year, monthIdx] = month.split("-").map(Number);
  return new Date(year, monthIdx - 1, 1).toLocaleDateString("en-US", { month: "short" });
}
