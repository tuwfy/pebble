"use client";

import { useMemo } from "react";
import { Sparkles, AlertCircle, TrendingUp, ShieldCheck, Wallet } from "lucide-react";
import { useStore } from "@/lib/store";
import {
  monthIncome,
  monthSpending,
  spendingByCategory,
} from "@/lib/selectors";
import { dollars, pct } from "@/lib/format";

type Advice = {
  id: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  title: string;
  body: string;
  impact?: string;
};

export default function AdvicePage() {
  const { store } = useStore();

  const advice = useMemo<Advice[]>(() => {
    const list: Advice[] = [];
    const income = monthIncome(store);
    const spending = monthSpending(store);
    const savingsRate = income > 0 ? (income - spending) / income : 0;
    const top = spendingByCategory(store).slice(0, 3);

    if (savingsRate < 0.2 && income > 0) {
      list.push({
        id: "savings_rate",
        icon: TrendingUp,
        title: `Lift your savings rate to 20%`,
        body: `You&apos;re currently saving ${pct(savingsRate * 100)} of income. Trimming ${top[0]?.category.name ?? "dining"} by ${dollars(Math.max(spending * 0.08, 80))} would bring you to 20%.`,
        impact: `${dollars(spending * 0.08)}/mo`,
      });
    }

    const subscriptions = store.recurring.filter((r) => r.category === "Subscriptions" && r.active);
    const subsTotal = subscriptions.reduce((s, r) => s + Math.abs(r.amount), 0);
    if (subsTotal > 30) {
      list.push({
        id: "subs",
        icon: AlertCircle,
        title: `Review ${subscriptions.length} subscriptions`,
        body: `You spend ${dollars(subsTotal)}/mo on subscriptions. Cancel low-use ones to redirect that money toward goals.`,
        impact: `${dollars(subsTotal * 12)}/yr`,
      });
    }

    const cash = store.accounts.filter((a) => a.group === "cash").reduce((s, a) => s + a.balance, 0);
    const monthlyBurn = spending || 1;
    const runway = cash / monthlyBurn;
    if (runway < 3 && cash > 0) {
      list.push({
        id: "runway",
        icon: ShieldCheck,
        title: "Strengthen your emergency fund",
        body: `Your cash covers ${runway.toFixed(1)} months of expenses. Aim for 3–6 months. Auto-route ${dollars(monthlyBurn * 0.1)} per paycheck to savings.`,
      });
    } else if (runway > 8) {
      list.push({
        id: "deploy",
        icon: TrendingUp,
        title: "Deploy excess cash",
        body: `You hold ${runway.toFixed(1)} months of expenses in cash. Investing the surplus could outpace inflation.`,
      });
    }

    const credit = store.accounts.filter((a) => a.group === "credit").reduce((s, a) => s + Math.abs(Math.min(a.balance, 0)), 0);
    if (credit > 1000) {
      list.push({
        id: "credit",
        icon: Wallet,
        title: "Trim credit card carry",
        body: `Across your cards you carry ${dollars(credit)}. Paying it off in 6 months saves an estimated ${dollars(credit * 0.22 * 0.5)} in interest.`,
        impact: `${dollars(credit * 0.22 * 0.5)} saved`,
      });
    }

    list.push({
      id: "auto_invest",
      icon: Sparkles,
      title: "Automate your investing",
      body: "Setting a fixed weekly contribution removes the temptation to time the market and smooths out volatility.",
    });

    return list;
  }, [store]);

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Advice</p>
          <h1>Smart moves for {store.user!.name.split(" ")[0]}</h1>
          <p className="page-sub">Proactive ideas based on your most recent activity.</p>
        </div>
      </header>

      <section className="advice-grid">
        {advice.map((entry) => (
          <article className="advice-card-lg" key={entry.id}>
            <div className="advice-icon" aria-hidden="true">
              <entry.icon size={18} color="#155666" />
            </div>
            <div>
              <strong>{entry.title}</strong>
              <p dangerouslySetInnerHTML={{ __html: entry.body.replace(/&apos;/g, "'") }} />
              {entry.impact && <span className="impact-pill">{entry.impact}</span>}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
