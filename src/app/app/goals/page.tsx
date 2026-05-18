"use client";

import { useState } from "react";
import { Plus, Trash2, Target } from "lucide-react";
import { useStore } from "@/lib/store";
import { dollars, longDate } from "@/lib/format";
import type { Goal } from "@/lib/types";

const GOAL_COLORS = ["#155666", "#F0AA3B", "#7BB8B0", "#C7B6E2", "#E68C8C", "#1f7a5c"];

export default function GoalsPage() {
  const { store, actions } = useStore();
  const [open, setOpen] = useState(false);

  const totalSaved = store.goals.reduce((sum, g) => sum + g.savedAmount, 0);
  const totalTarget = store.goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const overallPct = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Goals</p>
          <h1>{dollars(totalSaved)} saved</h1>
          <p className="page-sub">
            Across {store.goals.length} goals · {overallPct.toFixed(0)}% of {dollars(totalTarget)}
          </p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
          <Plus size={14} /> Create goal
        </button>
      </header>

      <section className="goals-grid">
        {store.goals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} />
        ))}
        {store.goals.length === 0 && (
          <div className="empty-state">
            <Target size={32} />
            <h3>Start your first goal</h3>
            <p>Save for travel, retirement, a home, or anything else.</p>
            <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
              <Plus size={14} /> Create goal
            </button>
          </div>
        )}
      </section>

      {open && <NewGoalModal onClose={() => setOpen(false)} />}
    </div>
  );
}

function GoalCard({ goal }: { goal: Goal }) {
  const { actions } = useStore();
  const [contribute, setContribute] = useState(false);
  const [amount, setAmount] = useState("100");
  const progress = Math.min(100, (goal.savedAmount / goal.targetAmount) * 100);
  const monthsLeft = monthsBetween(new Date(), new Date(goal.targetDate + "T12:00:00"));
  const projectedTotal = goal.savedAmount + goal.monthlyContribution * monthsLeft;
  const projectedPct = Math.min(100, (projectedTotal / goal.targetAmount) * 100);
  const onTrack = projectedTotal >= goal.targetAmount;

  return (
    <article className="goal-card">
      <header>
        <div>
          <strong>{goal.name}</strong>
          <span>{goal.type === "savings" ? "Savings" : goal.type === "purchase" ? "Purchase" : goal.type === "payoff" ? "Payoff" : "Investment"}</span>
        </div>
        <button type="button" className="icon-btn danger" onClick={() => actions.removeGoal(goal.id)} aria-label="Remove">
          <Trash2 size={14} />
        </button>
      </header>
      <div className="goal-progress">
        <div className="goal-bar"><span style={{ width: `${progress}%`, background: goal.color }} /></div>
        <div className="goal-amounts">
          <strong>{dollars(goal.savedAmount)}</strong>
          <span>of {dollars(goal.targetAmount)}</span>
        </div>
      </div>
      <dl className="goal-stats">
        <div>
          <dt>Target date</dt>
          <dd>{longDate(goal.targetDate)}</dd>
        </div>
        <div>
          <dt>Monthly</dt>
          <dd>{dollars(goal.monthlyContribution)}</dd>
        </div>
        <div>
          <dt>Projection</dt>
          <dd className={onTrack ? "good" : "warn"}>{onTrack ? "On track" : `${projectedPct.toFixed(0)}% by target`}</dd>
        </div>
      </dl>
      {contribute ? (
        <div className="goal-contribute">
          <input
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="100"
            inputMode="decimal"
          />
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              const parsed = Number.parseFloat(amount);
              if (!Number.isNaN(parsed)) actions.contributeToGoal(goal.id, parsed);
              setContribute(false);
            }}
          >
            Contribute
          </button>
          <button type="button" className="btn-secondary" onClick={() => setContribute(false)}>
            Cancel
          </button>
        </div>
      ) : (
        <div className="goal-foot">
          <button type="button" className="text-link" onClick={() => setContribute(true)}>
            + Add contribution
          </button>
        </div>
      )}
    </article>
  );
}

function NewGoalModal({ onClose }: { onClose: () => void }) {
  const { actions } = useStore();
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d.toISOString().slice(0, 10);
  });
  const [monthly, setMonthly] = useState("500");
  const [color, setColor] = useState(GOAL_COLORS[0]);

  function submit() {
    const targetNum = Number.parseFloat(target);
    const monthlyNum = Number.parseFloat(monthly);
    if (!name || Number.isNaN(targetNum) || targetNum <= 0) return;
    actions.addGoal({
      name,
      type: "savings",
      targetAmount: targetNum,
      savedAmount: 0,
      monthlyContribution: Number.isNaN(monthlyNum) ? 0 : monthlyNum,
      targetDate: date,
      color,
    });
    onClose();
  }

  return (
    <div className="modal-shell" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-card">
        <header>
          <p className="modal-kicker">New goal</p>
          <h2>Set a target you can actually hit</h2>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Close">×</button>
        </header>
        <div className="account-form">
          <label>
            <span>Name</span>
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="House down payment" autoFocus />
          </label>
          <div className="form-row">
            <label>
              <span>Target amount</span>
              <input value={target} inputMode="decimal" onChange={(event) => setTarget(event.target.value)} placeholder="50000" />
            </label>
            <label>
              <span>By</span>
              <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </label>
          </div>
          <label>
            <span>Monthly contribution</span>
            <input value={monthly} inputMode="decimal" onChange={(event) => setMonthly(event.target.value)} />
          </label>
          <label>
            <span>Color</span>
            <div className="color-row">
              {GOAL_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-chip ${color === c ? "active" : ""}`}
                  style={{ background: c }}
                  onClick={() => setColor(c)}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>
          </label>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="button" className="btn-primary" onClick={submit}>Create goal</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function monthsBetween(a: Date, b: Date) {
  return Math.max(0, (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()));
}
