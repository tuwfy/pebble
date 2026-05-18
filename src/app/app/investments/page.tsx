"use client";

import { useStore } from "@/lib/store";
import { dollars, pct } from "@/lib/format";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function InvestmentsPage() {
  const { store } = useStore();
  const investAccounts = store.accounts.filter((a) => a.group === "investment");
  const total = investAccounts.reduce((s, a) => s + a.balance, 0);
  const cost = store.holdings.reduce((s, h) => s + h.shares * h.costBasis, 0);
  const market = store.holdings.reduce((s, h) => s + h.shares * h.price, 0);
  const gain = market - cost;
  const gainPct = cost > 0 ? (gain / cost) * 100 : 0;
  const allocation = computeAllocation(store.holdings);

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Investments</p>
          <h1>{dollars(total)}</h1>
          <p className="page-sub">
            Gain {dollars(gain)} · {pct(gainPct)} · Across {investAccounts.length} accounts
          </p>
        </div>
      </header>

      <section className="invest-grid">
        <article className="card">
          <header className="card-header">
            <div>
              <p className="card-kicker">Performance</p>
              <h2>{dollars(market)}</h2>
              <span className={gain >= 0 ? "trend up" : "trend down"}>
                {gain >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {dollars(Math.abs(gain))} · {pct(Math.abs(gainPct))}
              </span>
            </div>
          </header>
          <ul className="legend">
            {allocation.map((entry) => (
              <li key={entry.label}>
                <span className="dot" style={{ background: entry.color }} />
                <span className="legend-name">{entry.label}</span>
                <span className="legend-amount">{pct(entry.percent, 1)}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="card">
          <header className="card-header">
            <div>
              <p className="card-kicker">Accounts</p>
              <h2>{investAccounts.length}</h2>
            </div>
          </header>
          <ul className="invest-account-list">
            {investAccounts.map((account) => (
              <li key={account.id}>
                <span className="merchant-dot" style={{ background: account.color }}>{account.institution[0]}</span>
                <div className="rec-meta">
                  <strong>{account.name}</strong>
                  <span>{account.institution}</span>
                </div>
                <strong className="amount-cell">{dollars(account.balance)}</strong>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card">
        <header className="card-header">
          <div>
            <p className="card-kicker">Holdings</p>
            <h2>{store.holdings.length} positions</h2>
          </div>
        </header>
        <div className="holdings-table">
          <div className="holdings-head">
            <span>Ticker</span>
            <span>Name</span>
            <span>Shares</span>
            <span>Price</span>
            <span>Market value</span>
            <span>Gain</span>
            <span>Day</span>
          </div>
          {store.holdings.map((h) => {
            const value = h.shares * h.price;
            const cost = h.shares * h.costBasis;
            const gain = value - cost;
            const gainPct = cost > 0 ? (gain / cost) * 100 : 0;
            return (
              <div className="holdings-row" key={h.id}>
                <strong>{h.ticker}</strong>
                <span>{h.name}</span>
                <span>{h.shares.toLocaleString()}</span>
                <span>{dollars(h.price, { decimals: 2 })}</span>
                <strong>{dollars(value, { decimals: 0 })}</strong>
                <span className={gain >= 0 ? "trend up" : "trend down"}>
                  {dollars(Math.abs(gain))} · {pct(Math.abs(gainPct), 1)}
                </span>
                <span className={h.dayChangePct >= 0 ? "trend up" : "trend down"}>
                  {h.dayChangePct >= 0 ? "+" : ""}{h.dayChangePct.toFixed(2)}%
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function computeAllocation(holdings: { ticker: string; shares: number; price: number; name: string }[]) {
  const buckets: Record<string, { color: string; value: number }> = {
    "US Equities": { color: "#155666", value: 0 },
    "International": { color: "#7BB8B0", value: 0 },
    "Bonds": { color: "#F0AA3B", value: 0 },
  };
  for (const h of holdings) {
    if (h.ticker.startsWith("BND")) buckets.Bonds.value += h.shares * h.price;
    else if (h.ticker.includes("VXUS") || h.ticker.includes("FZILX")) buckets.International.value += h.shares * h.price;
    else buckets["US Equities"].value += h.shares * h.price;
  }
  const total = Object.values(buckets).reduce((s, b) => s + b.value, 0);
  return Object.entries(buckets).map(([label, b]) => ({ label, color: b.color, percent: total > 0 ? (b.value / total) * 100 : 0 }));
}
