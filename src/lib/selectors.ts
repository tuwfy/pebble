import type {
  Account,
  BudgetTarget,
  Category,
  Store,
  Transaction,
} from "./types";
import { currentMonth } from "./format";

export function netWorth(store: Store) {
  return store.accounts.reduce((sum, a) => sum + a.balance, 0);
}

export function totalAssets(store: Store) {
  return store.accounts
    .filter((a) => a.isAsset)
    .reduce((sum, a) => sum + Math.max(a.balance, 0), 0);
}

export function totalLiabilities(store: Store) {
  return store.accounts
    .filter((a) => !a.isAsset || a.balance < 0)
    .reduce((sum, a) => sum + Math.min(a.balance, 0), 0);
}

export function inMonth(date: string, month: string) {
  return date.startsWith(month);
}

export function monthIncome(store: Store, month: string = currentMonth()) {
  return store.transactions
    .filter((t) => !t.hidden && inMonth(t.date, month) && t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function monthSpending(store: Store, month: string = currentMonth()) {
  return Math.abs(
    store.transactions
      .filter((t) => {
        if (t.hidden || !inMonth(t.date, month) || t.amount >= 0) return false;
        const cat = store.categories.find((c) => c.id === t.categoryId);
        return cat?.group === "spending";
      })
      .reduce((sum, t) => sum + t.amount, 0),
  );
}

export function monthInvesting(store: Store, month: string = currentMonth()) {
  return Math.abs(
    store.transactions
      .filter((t) => {
        if (t.hidden || !inMonth(t.date, month)) return false;
        const cat = store.categories.find((c) => c.id === t.categoryId);
        return cat?.group === "investing";
      })
      .reduce((sum, t) => sum + t.amount, 0),
  );
}

export function categoryById(store: Store, id: string): Category | undefined {
  return store.categories.find((c) => c.id === id);
}

export function accountById(store: Store, id: string): Account | undefined {
  return store.accounts.find((a) => a.id === id);
}

export function spendingByCategory(store: Store, month: string = currentMonth()) {
  const map = new Map<string, number>();
  for (const t of store.transactions) {
    if (t.hidden || !inMonth(t.date, month)) continue;
    const cat = categoryById(store, t.categoryId);
    if (!cat || cat.group !== "spending") continue;
    map.set(t.categoryId, (map.get(t.categoryId) ?? 0) + Math.abs(t.amount));
  }
  return [...map.entries()]
    .map(([categoryId, amount]) => ({
      categoryId,
      category: categoryById(store, categoryId)!,
      amount,
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function budgetTargetsForMonth(
  store: Store,
  month: string = currentMonth(),
): BudgetTarget[] {
  return store.budgets.filter((b) => b.month === month);
}

export function monthlySeries(store: Store, monthsBack: number = 6) {
  const out: { month: string; income: number; expense: number; net: number }[] = [];
  const now = new Date();
  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const income = monthIncome(store, month);
    const expense = monthSpending(store, month);
    out.push({ month, income, expense, net: income - expense });
  }
  return out;
}

export function recentTransactions(store: Store, limit = 8): Transaction[] {
  return store.transactions.filter((t) => !t.hidden).slice(0, limit);
}

export function netWorthAt(store: Store) {
  return store.netWorth.map((point) => ({
    date: point.date,
    net: point.assets + point.liabilities,
  }));
}
