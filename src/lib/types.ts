export type AccountType =
  | "checking"
  | "savings"
  | "credit"
  | "investment"
  | "retirement"
  | "loan"
  | "property"
  | "vehicle"
  | "crypto";

export type AccountGroup = "cash" | "credit" | "investment" | "loan" | "other";

export type Account = {
  id: string;
  name: string;
  institution: string;
  type: AccountType;
  group: AccountGroup;
  balance: number;
  currency: string;
  isAsset: boolean;
  mask: string;
  color: string;
  lastSyncedAt: string;
  syncStatus: "healthy" | "needs_reauth" | "syncing";
  manual: boolean;
};

export type Transaction = {
  id: string;
  accountId: string;
  date: string; // ISO date YYYY-MM-DD
  merchant: string;
  description: string;
  amount: number; // negative = outflow, positive = inflow
  categoryId: string;
  reviewed: boolean;
  hidden: boolean;
  notes?: string;
  recurringId?: string;
  splits?: { categoryId: string; amount: number }[];
};

export type CategoryGroup = "income" | "spending" | "transfer" | "investing";

export type Category = {
  id: string;
  name: string;
  group: CategoryGroup;
  color: string;
  parentId?: string;
};

export type BudgetTarget = {
  month: string; // YYYY-MM
  categoryId: string;
  amount: number;
};

export type Goal = {
  id: string;
  name: string;
  type: "savings" | "payoff" | "purchase" | "investment";
  targetAmount: number;
  savedAmount: number;
  monthlyContribution: number;
  targetDate: string;
  linkedAccountId?: string;
  color: string;
};

export type RecurringItem = {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  cadence: "monthly" | "weekly" | "annual" | "biweekly";
  nextDate: string;
  color: string;
  active: boolean;
};

export type Holding = {
  id: string;
  accountId: string;
  ticker: string;
  name: string;
  shares: number;
  costBasis: number;
  price: number;
  dayChangePct: number;
};

export type NetWorthPoint = {
  date: string;
  assets: number;
  liabilities: number;
};

export type User = {
  email: string;
  name: string;
  household: string;
  createdAt: string;
};

export type Store = {
  user: User | null;
  onboarded: boolean;
  accounts: Account[];
  transactions: Transaction[];
  categories: Category[];
  budgets: BudgetTarget[];
  goals: Goal[];
  recurring: RecurringItem[];
  holdings: Holding[];
  netWorth: NetWorthPoint[];
};
