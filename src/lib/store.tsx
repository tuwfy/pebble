"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  Account,
  BudgetTarget,
  Category,
  Goal,
  Store,
  Transaction,
  User,
} from "./types";
import { DEFAULT_CATEGORIES, freshStore, seedFullStore } from "./seed";
import { id as makeId, currentMonth } from "./format";

const STORAGE_KEY = "pebble:v1";

type Actions = {
  signIn: (email: string) => User;
  signUp: (email: string, name: string) => User;
  signOut: () => void;
  resetData: () => void;
  addAccount: (input: {
    name: string;
    institution: string;
    type: Account["type"];
    group: Account["group"];
    balance: number;
    isAsset: boolean;
    color?: string;
    mask?: string;
    manual?: boolean;
  }) => Account;
  removeAccount: (accountId: string) => void;
  updateAccountBalance: (accountId: string, balance: number) => void;
  addTransaction: (input: Omit<Transaction, "id">) => Transaction;
  updateTransaction: (id: string, patch: Partial<Transaction>) => void;
  removeTransaction: (id: string) => void;
  bulkRecategorize: (merchant: string, categoryId: string) => number;
  setBudgetTarget: (categoryId: string, amount: number, month?: string) => void;
  addGoal: (input: Omit<Goal, "id">) => Goal;
  updateGoal: (id: string, patch: Partial<Goal>) => void;
  removeGoal: (id: string) => void;
  contributeToGoal: (id: string, amount: number) => void;
  toggleRecurring: (id: string) => void;
  addCategory: (input: Omit<Category, "id">) => Category;
};

const StoreContext = createContext<{
  store: Store;
  loading: boolean;
  actions: Actions;
} | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<Store>(() => freshStore());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Store;
        // back-compat: if categories empty (old data), seed them
        if (!parsed.categories || parsed.categories.length === 0) {
          parsed.categories = DEFAULT_CATEGORIES;
        }
        setStore(parsed);
      }
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore quota
    }
  }, [store, loading]);

  const signIn = useCallback((email: string): User => {
    const trimmed = email.trim().toLowerCase();
    const name = trimmed.split("@")[0].replace(/\W+/g, " ").trim() || "Member";
    const fresh = seedFullStore({ email: trimmed, name: titleCase(name) });
    setStore(fresh);
    return fresh.user!;
  }, []);

  const signUp = useCallback((email: string, name: string): User => {
    const fresh = seedFullStore({ email: email.trim().toLowerCase(), name: name.trim() });
    setStore(fresh);
    return fresh.user!;
  }, []);

  const signOut = useCallback(() => {
    setStore(freshStore());
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const resetData = useCallback(() => {
    setStore((current) => {
      if (!current.user) return current;
      return seedFullStore({ email: current.user.email, name: current.user.name });
    });
  }, []);

  const addAccount: Actions["addAccount"] = useCallback((input) => {
    const account: Account = {
      id: `acc_${makeId()}`,
      name: input.name,
      institution: input.institution,
      type: input.type,
      group: input.group,
      balance: input.balance,
      currency: "USD",
      isAsset: input.isAsset,
      mask: input.mask ?? "0000",
      color: input.color ?? "#155666",
      lastSyncedAt: new Date().toISOString(),
      syncStatus: "healthy",
      manual: input.manual ?? false,
    };
    setStore((s) => ({ ...s, accounts: [...s.accounts, account], onboarded: true }));
    return account;
  }, []);

  const removeAccount = useCallback((accountId: string) => {
    setStore((s) => ({
      ...s,
      accounts: s.accounts.filter((a) => a.id !== accountId),
      transactions: s.transactions.filter((t) => t.accountId !== accountId),
    }));
  }, []);

  const updateAccountBalance = useCallback((accountId: string, balance: number) => {
    setStore((s) => ({
      ...s,
      accounts: s.accounts.map((a) => (a.id === accountId ? { ...a, balance } : a)),
    }));
  }, []);

  const addTransaction: Actions["addTransaction"] = useCallback((input) => {
    const txn: Transaction = { ...input, id: `tx_${makeId()}` };
    setStore((s) => ({
      ...s,
      transactions: [txn, ...s.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)),
      accounts: s.accounts.map((a) =>
        a.id === input.accountId ? { ...a, balance: a.balance + input.amount } : a,
      ),
    }));
    return txn;
  }, []);

  const updateTransaction = useCallback((id: string, patch: Partial<Transaction>) => {
    setStore((s) => ({
      ...s,
      transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  }, []);

  const removeTransaction = useCallback((id: string) => {
    setStore((s) => {
      const tx = s.transactions.find((t) => t.id === id);
      const accounts = tx
        ? s.accounts.map((a) => (a.id === tx.accountId ? { ...a, balance: a.balance - tx.amount } : a))
        : s.accounts;
      return { ...s, transactions: s.transactions.filter((t) => t.id !== id), accounts };
    });
  }, []);

  const bulkRecategorize = useCallback((merchant: string, categoryId: string) => {
    let count = 0;
    setStore((s) => {
      const next = s.transactions.map((t) => {
        if (t.merchant === merchant) {
          count++;
          return { ...t, categoryId };
        }
        return t;
      });
      return { ...s, transactions: next };
    });
    return count;
  }, []);

  const setBudgetTarget = useCallback(
    (categoryId: string, amount: number, month: string = currentMonth()) => {
      setStore((s) => {
        const others = s.budgets.filter(
          (b) => !(b.month === month && b.categoryId === categoryId),
        );
        const next: BudgetTarget[] = amount > 0
          ? [...others, { month, categoryId, amount }]
          : others;
        return { ...s, budgets: next };
      });
    },
    [],
  );

  const addGoal: Actions["addGoal"] = useCallback((input) => {
    const goal: Goal = { ...input, id: `goal_${makeId()}` };
    setStore((s) => ({ ...s, goals: [...s.goals, goal] }));
    return goal;
  }, []);

  const updateGoal = useCallback((id: string, patch: Partial<Goal>) => {
    setStore((s) => ({
      ...s,
      goals: s.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    }));
  }, []);

  const removeGoal = useCallback((id: string) => {
    setStore((s) => ({ ...s, goals: s.goals.filter((g) => g.id !== id) }));
  }, []);

  const contributeToGoal = useCallback((id: string, amount: number) => {
    setStore((s) => ({
      ...s,
      goals: s.goals.map((g) =>
        g.id === id ? { ...g, savedAmount: Math.max(0, g.savedAmount + amount) } : g,
      ),
    }));
  }, []);

  const toggleRecurring = useCallback((id: string) => {
    setStore((s) => ({
      ...s,
      recurring: s.recurring.map((r) => (r.id === id ? { ...r, active: !r.active } : r)),
    }));
  }, []);

  const addCategory: Actions["addCategory"] = useCallback((input) => {
    const cat: Category = { ...input, id: `cat_${makeId()}` };
    setStore((s) => ({ ...s, categories: [...s.categories, cat] }));
    return cat;
  }, []);

  const actions = useMemo<Actions>(
    () => ({
      signIn,
      signUp,
      signOut,
      resetData,
      addAccount,
      removeAccount,
      updateAccountBalance,
      addTransaction,
      updateTransaction,
      removeTransaction,
      bulkRecategorize,
      setBudgetTarget,
      addGoal,
      updateGoal,
      removeGoal,
      contributeToGoal,
      toggleRecurring,
      addCategory,
    }),
    [
      signIn,
      signUp,
      signOut,
      resetData,
      addAccount,
      removeAccount,
      updateAccountBalance,
      addTransaction,
      updateTransaction,
      removeTransaction,
      bulkRecategorize,
      setBudgetTarget,
      addGoal,
      updateGoal,
      removeGoal,
      contributeToGoal,
      toggleRecurring,
      addCategory,
    ],
  );

  return (
    <StoreContext.Provider value={{ store, loading, actions }}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

function titleCase(value: string) {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}
