"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Plus, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import {
  monthIncome,
  monthInvesting,
  monthSpending,
  netWorth,
  recentTransactions,
  spendingByCategory,
  totalAssets,
  totalLiabilities,
} from "@/lib/selectors";
import { dollars, dollarsCompact, monthLabel, currentMonth, shortDate } from "@/lib/format";
import { NetWorthChart } from "@/components/charts/net-worth-chart";
import { CategoryDonut } from "@/components/charts/category-donut";

export default function DashboardPage() {
  const { store } = useStore();
  const nw = netWorth(store);
  const assets = totalAssets(store);
  const liabilities = totalLiabilities(store);
  const income = monthIncome(store);
  const spending = monthSpending(store);
  const invested = monthInvesting(store);
  const savingsRate = income > 0 ? Math.round(((income - spending) / income) * 100) : 0;
  const spendCats = spendingByCategory(store).slice(0, 6);
  const recent = recentTransactions(store, 8);
  const month = monthLabel(currentMonth());
  const previousNw =
    store.netWorth.length > 1
      ? store.netWorth[store.netWorth.length - 2].assets +
        store.netWorth[store.netWorth.length - 2].liabilities
      : nw;
  const nwChange = nw - previousNw;

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Good to see you, {store.user!.name.split(" ")[0]}</p>
          <h1>Dashboard</h1>
        </div>
        <div className="page-header-actions">
          <Link href="/app/transactions?add=1" className="btn-secondary">
            <Plus size={14} /> Add transaction
          </Link>
          <Link href="/app/accounts?add=1" className="btn-primary">
            <Plus size={14} /> Connect account
          </Link>
        </div>
      </header>

      <section className="kpi-row">
        <KpiCard label="Net worth" value={dollars(nw)} sub={`Assets ${dollarsCompact(assets)} · Liabilities ${dollarsCompact(liabilities)}`} delta={nwChange} />
        <KpiCard label="Income · this month" value={dollars(income)} sub={month} />
        <KpiCard label="Spending · this month" value={dollars(spending)} sub={`${savingsRate}% saved`} />
        <KpiCard label="Invested · this month" value={dollars(invested)} sub="IRA + brokerage" />
      </section>

      <section className="dash-grid">
        <article className="card large">
          <header className="card-header">
            <div>
              <p className="card-kicker">Net worth</p>
              <h2>{dollars(nw)}</h2>
              <span className={nwChange >= 0 ? "trend up" : "trend down"}>
                {nwChange >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {dollars(Math.abs(nwChange))} this month
              </span>
            </div>
            <div className="chip-row">
              <span className="chip">1Y</span>
              <span className="chip active">All</span>
            </div>
          </header>
          <NetWorthChart history={store.netWorth} />
        </article>

        <article className="card">
          <header className="card-header">
            <div>
              <p className="card-kicker">Spending breakdown</p>
              <h2>{dollars(spending)}</h2>
              <span className="muted">{month}</span>
            </div>
          </header>
          <CategoryDonut data={spendCats.map((c) => ({ label: c.category.name, value: c.amount, color: c.category.color }))} />
          <ul className="legend">
            {spendCats.slice(0, 5).map((entry) => (
              <li key={entry.categoryId}>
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
              <p className="card-kicker">Recent transactions</p>
              <h2>{recent.length} updates</h2>
            </div>
            <Link href="/app/transactions" className="link">
              View all →
            </Link>
          </header>
          <ul className="dash-txn-list">
            {recent.map((t) => {
              const cat = store.categories.find((c) => c.id === t.categoryId);
              return (
                <li key={t.id}>
                  <span className="merchant-dot" style={{ background: cat?.color ?? "#ccc" }}>
                    {t.merchant[0]}
                  </span>
                  <div className="txn-info">
                    <strong>{t.merchant}</strong>
                    <span>{cat?.name ?? "Uncategorized"} · {shortDate(t.date)}</span>
                  </div>
                  <strong className={t.amount > 0 ? "amount up" : "amount"}>{dollars(t.amount, { sign: true })}</strong>
                </li>
              );
            })}
          </ul>
        </article>

        <article className="card">
          <header className="card-header">
            <div>
              <p className="card-kicker">Pebble Advice</p>
              <h2>Useful moves this week</h2>
            </div>
            <Link href="/app/advice" className="link">
              See all →
            </Link>
          </header>
          <ul className="advice-list">
            <li>
              <Sparkles size={16} />
              <div>
                <strong>You can boost your savings rate to 41%</strong>
                <p>Dining is trending 18% above plan. Setting a Friday cap keeps you on track.</p>
              </div>
            </li>
            <li>
              <Sparkles size={16} />
              <div>
                <strong>$32/mo in unused subscriptions</strong>
                <p>Two recurring charges have low activity. Cancel them to redirect $384 a year.</p>
              </div>
            </li>
            <li>
              <Sparkles size={16} />
              <div>
                <strong>Roth IRA boost is safe</strong>
                <p>Emergency fund has 6.4 months of coverage. You can move an extra $250/mo.</p>
              </div>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}

function KpiCard({
  label,
  value,
  sub,
  delta,
}: {
  label: string;
  value: string;
  sub: string;
  delta?: number;
}) {
  return (
    <article className="kpi-card">
      <p className="kpi-label">{label}</p>
      <strong className="kpi-value">{value}</strong>
      <div className="kpi-sub">
        {typeof delta === "number" && (
          <span className={delta >= 0 ? "trend up" : "trend down"}>
            {delta >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {dollars(Math.abs(delta))}
          </span>
        )}
        <span>{sub}</span>
      </div>
    </article>
  );
}
