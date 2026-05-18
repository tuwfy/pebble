"use client";

import { Repeat, Power, AlertCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { dollars, longDate } from "@/lib/format";

export default function RecurringPage() {
  const { store, actions } = useStore();
  const active = store.recurring.filter((r) => r.active);
  const inactive = store.recurring.filter((r) => !r.active);
  const monthly = active.reduce((sum, r) => sum + monthlyImpact(r.amount, r.cadence), 0);
  const annual = monthly * 12;
  const subscriptions = active.filter((r) => r.category === "Subscriptions");
  const subsMonthly = subscriptions.reduce((sum, r) => sum + monthlyImpact(r.amount, r.cadence), 0);

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Recurring</p>
          <h1>{dollars(Math.abs(monthly))}/mo</h1>
          <p className="page-sub">
            {active.length} active · {dollars(Math.abs(annual))} per year · {subscriptions.length} subscriptions ({dollars(Math.abs(subsMonthly))}/mo)
          </p>
        </div>
      </header>

      <section className="card">
        <header className="card-header">
          <div>
            <p className="card-kicker">Active</p>
            <h2>Your committed monthly spend</h2>
          </div>
        </header>
        <ul className="recurring-list">
          {active.map((item) => (
            <li key={item.id}>
              <span className="merchant-dot" style={{ background: item.color }}>{item.merchant[0]}</span>
              <div className="rec-meta">
                <strong>{item.merchant}</strong>
                <span>{item.category} · {item.cadence}</span>
              </div>
              <div className="rec-next">
                <Repeat size={14} />
                <span>Next on {longDate(item.nextDate)}</span>
              </div>
              <strong className="amount-cell">{dollars(item.amount, { decimals: 2 })}</strong>
              <button type="button" className="icon-btn" onClick={() => actions.toggleRecurring(item.id)} aria-label="Toggle">
                <Power size={14} />
              </button>
            </li>
          ))}
        </ul>
      </section>

      {inactive.length > 0 && (
        <section className="card">
          <header className="card-header">
            <div>
              <p className="card-kicker">Paused</p>
              <h2>Not currently billing</h2>
            </div>
          </header>
          <ul className="recurring-list">
            {inactive.map((item) => (
              <li key={item.id} className="muted-row">
                <span className="merchant-dot" style={{ background: "#cdc6b8" }}>{item.merchant[0]}</span>
                <div className="rec-meta">
                  <strong>{item.merchant}</strong>
                  <span>{item.category} · paused</span>
                </div>
                <strong className="amount-cell">{dollars(item.amount, { decimals: 2 })}</strong>
                <button type="button" className="icon-btn" onClick={() => actions.toggleRecurring(item.id)} aria-label="Resume">
                  <Power size={14} />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card advice-card">
        <header className="card-header">
          <div>
            <p className="card-kicker">Smart find</p>
            <h2>Cancel low-use subscriptions</h2>
          </div>
        </header>
        <ul className="advice-list">
          <li>
            <AlertCircle size={16} />
            <div>
              <strong>NY Times</strong>
              <p>You haven&apos;t opened the app in 6+ weeks. Cancelling saves $204 / year.</p>
            </div>
          </li>
          <li>
            <AlertCircle size={16} />
            <div>
              <strong>Adobe Creative Cloud</strong>
              <p>Low engagement — switch to the photography plan for $34.99/mo and save $20/mo.</p>
            </div>
          </li>
        </ul>
      </section>
    </div>
  );
}

function monthlyImpact(amount: number, cadence: "monthly" | "annual" | "weekly" | "biweekly") {
  if (cadence === "monthly") return amount;
  if (cadence === "annual") return amount / 12;
  if (cadence === "weekly") return amount * 4.333;
  return amount * 2.165;
}
