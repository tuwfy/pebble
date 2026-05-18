"use client";

import { useMemo, useState } from "react";
import { Pencil, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { dollars, monthLabel, currentMonth } from "@/lib/format";
import { spendingByCategory } from "@/lib/selectors";
import type { Category } from "@/lib/types";

function shiftMonth(month: string, delta: number) {
  const [year, monthIdx] = month.split("-").map(Number);
  const date = new Date(year, monthIdx - 1 + delta, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export default function BudgetPage() {
  const { store, actions } = useStore();
  const [month, setMonth] = useState(currentMonth());
  const targets = store.budgets.filter((b) => b.month === month);
  const spent = spendingByCategory(store, month);
  const spentMap = new Map(spent.map((entry) => [entry.categoryId, entry.amount]));

  const rows = useMemo(() => {
    const categories = store.categories.filter((c) => c.group === "spending");
    return categories.map((category) => {
      const target = targets.find((t) => t.categoryId === category.id);
      return {
        category,
        target: target?.amount ?? 0,
        actual: spentMap.get(category.id) ?? 0,
      };
    }).sort((a, b) => b.actual - a.actual);
  }, [store.categories, targets, spentMap]);

  const totalTarget = rows.reduce((sum, r) => sum + r.target, 0);
  const totalActual = rows.reduce((sum, r) => sum + r.actual, 0);
  const remaining = totalTarget - totalActual;
  const pct = totalTarget > 0 ? Math.min(100, (totalActual / totalTarget) * 100) : 0;

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Budget</p>
          <h1>{monthLabel(month)}</h1>
          <p className="page-sub">
            {dollars(totalActual)} of {dollars(totalTarget)} · {remaining >= 0 ? dollars(remaining) + " left" : dollars(Math.abs(remaining)) + " over"}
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
            <p className="card-kicker">Total budget</p>
            <h2>{dollars(totalActual)} / {dollars(totalTarget)}</h2>
            <span className={remaining >= 0 ? "trend up" : "trend down"}>{remaining >= 0 ? "On track" : "Over budget"}</span>
          </div>
        </header>
        <div className="big-progress">
          <span style={{ width: `${pct}%` }} />
        </div>
      </section>

      <section className="card">
        <header className="card-header">
          <div>
            <p className="card-kicker">Categories</p>
            <h2>Set targets that match your life</h2>
          </div>
        </header>
        <ul className="budget-list">
          {rows.map((row) => (
            <BudgetRow
              key={row.category.id}
              category={row.category}
              target={row.target}
              actual={row.actual}
              onChange={(amount) => actions.setBudgetTarget(row.category.id, amount, month)}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}

function BudgetRow({
  category,
  target,
  actual,
  onChange,
}: {
  category: Category;
  target: number;
  actual: number;
  onChange: (amount: number) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(String(target));
  const pct = target > 0 ? Math.min(100, (actual / target) * 100) : 0;
  const over = target > 0 && actual > target;

  return (
    <li className="budget-row">
      <div className="bud-meta">
        <span className="dot" style={{ background: category.color }} />
        <strong>{category.name}</strong>
      </div>
      <div className="bud-progress">
        <span
          style={{
            width: `${pct}%`,
            background: over ? "#d9534f" : category.color,
          }}
        />
      </div>
      <strong className="bud-actual">{dollars(actual)}</strong>
      {editing ? (
        <span className="bud-target editing">
          $
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            inputMode="decimal"
          />
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              const parsed = Number.parseFloat(value);
              onChange(Number.isNaN(parsed) ? 0 : parsed);
              setEditing(false);
            }}
            aria-label="Save"
          >
            <Check size={14} />
          </button>
        </span>
      ) : (
        <span className="bud-target">
          {target > 0 ? `of ${dollars(target)}` : "—"}
          <button type="button" className="icon-btn" onClick={() => setEditing(true)} aria-label="Edit budget">
            <Pencil size={12} />
          </button>
        </span>
      )}
    </li>
  );
}
