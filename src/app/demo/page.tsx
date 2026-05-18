"use client";

import Link from "next/link";
import { BellRing, CheckCircle2, Target, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import { PebbleLogo } from "@/components/pebble-logo";

type Transaction = {
  merchant: string;
  category: "Dining" | "Groceries" | "Subscriptions" | "Travel" | "Income" | "Investing";
  amount: number;
};

const sample: Transaction[] = [
  { merchant: "Payroll", category: "Income", amount: 8200 },
  { merchant: "Index Auto-Invest", category: "Investing", amount: -1550 },
  { merchant: "Sweetgreen", category: "Dining", amount: -21 },
  { merchant: "Whole Foods", category: "Groceries", amount: -142 },
  { merchant: "Netflix", category: "Subscriptions", amount: -23 },
];

const categoryTargets = {
  Dining: 520,
  Groceries: 900,
  Subscriptions: 180,
  Travel: 700,
  Income: 0,
  Investing: 2400,
};

function dollars(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

function parseRows(raw: string): Transaction[] {
  return raw
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [merchant = "Imported", category = "Dining", amount = "0"] = line.split(",").map((s) => s.trim());
      const cat = (Object.keys(categoryTargets).includes(category) ? category : "Dining") as Transaction["category"];
      return { merchant, category: cat, amount: Number(amount.replace(/[$,]/g, "")) || 0 };
    });
}

export default function DemoPage() {
  const [transactions, setTransactions] = useState(sample);
  const [raw, setRaw] = useState("Coffee Bar,Dining,-8\nPayroll,Income,8200");

  const summary = useMemo(() => {
    const income = transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
    const spending = Math.abs(
      transactions.filter((t) => t.amount < 0 && t.category !== "Investing").reduce((s, t) => s + t.amount, 0),
    );
    const invested = Math.abs(
      transactions.filter((t) => t.category === "Investing").reduce((s, t) => s + t.amount, 0),
    );
    return {
      netWorth: 428600 + invested,
      income,
      spending,
      invested,
      savingsRate: income ? Math.round(((income - spending) / income) * 100) : 0,
    };
  }, [transactions]);

  const alerts = [
    {
      icon: BellRing,
      title: "Dining is 18% above plan",
      detail: "Move $120 from travel or set a Friday cap.",
    },
    {
      icon: TrendingUp,
      title: "Increase index fund transfer",
      detail: "Emergency fund still has 6.4 months of coverage.",
    },
    {
      icon: CheckCircle2,
      title: "Subscription cleanup",
      detail: "Two recurring charges have low activity — save $32/mo.",
    },
    {
      icon: Target,
      title: "Emergency fund on track",
      detail: "You're 78% toward your $30,000 goal.",
    },
  ];

  return (
    <div className="demo-page">
      <header className="demo-topbar">
        <Link href="/">
          <PebbleLogo height={24} />
        </Link>
        <Link className="sign-up" href="/">
          Back to site
        </Link>
      </header>
      <div className="demo-layout">
        <aside className="demo-sidebar">
          <Link className="active" href="/demo">
            Dashboard
          </Link>
          <Link href="/demo">Accounts</Link>
          <Link href="/demo">Transactions</Link>
          <Link href="/demo">Budget</Link>
          <Link href="/demo">Goals</Link>
          <Link href="/demo">Reports</Link>
        </aside>
        <div className="demo-main">
          <div className="demo-grid">
            <div className="demo-card">
              <span>Net worth</span>
              <strong>{dollars(summary.netWorth)}</strong>
            </div>
            <div className="demo-card">
              <span>Monthly spend</span>
              <strong>{dollars(summary.spending)}</strong>
            </div>
            <div className="demo-card">
              <span>Savings rate</span>
              <strong>{summary.savingsRate}%</strong>
            </div>
            <div className="demo-card">
              <span>Invested</span>
              <strong>{dollars(summary.invested)}</strong>
            </div>
          </div>
          <div className="demo-panels">
            <section className="demo-panel">
              <h2>Today&apos;s alerts</h2>
              {alerts.map((a) => (
                <div className="demo-alert" key={a.title}>
                  <a.icon size={18} color="#155666" />
                  <div>
                    <strong>{a.title}</strong>
                    <p>{a.detail}</p>
                  </div>
                </div>
              ))}
            </section>
            <section className="demo-panel">
              <h2>Import transactions</h2>
              <p style={{ margin: 0, color: "#5c5c5c", fontSize: 14 }}>
                merchant, category, amount — one per line
              </p>
              <textarea value={raw} onChange={(e) => setRaw(e.target.value)} />
              <div className="demo-actions">
                <button
                  className="primary"
                  type="button"
                  onClick={() => {
                    const rows = parseRows(raw);
                    if (rows.length) setTransactions((c) => [...rows, ...c]);
                  }}
                >
                  Analyze
                </button>
                <button className="secondary" type="button" onClick={() => setTransactions(sample)}>
                  Reset
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
