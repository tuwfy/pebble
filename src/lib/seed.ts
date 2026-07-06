import type {
  Account,
  BudgetTarget,
  Category,
  Goal,
  Holding,
  NetWorthPoint,
  RecurringItem,
  Store,
  Transaction,
} from "./types";
import { currentMonth } from "./format";

const PALETTE = {
  income: "#1c7a5c",
  housing: "#F0AA3B",
  groceries: "#7BB8B0",
  dining: "#F4B58B",
  travel: "#C7B6E2",
  shopping: "#E68C8C",
  transport: "#A6CFC8",
  utilities: "#6E9CB6",
  subscriptions: "#F6C861",
  health: "#B6D7A8",
  entertainment: "#CFA9D8",
  fees: "#D9876B",
  investing: "#155666",
  transfer: "#999",
  paycheck: "#1c7a5c",
};

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "cat_paycheck", name: "Paycheck", group: "income", color: PALETTE.paycheck },
  { id: "cat_other_income", name: "Other Income", group: "income", color: PALETTE.income },
  { id: "cat_interest", name: "Interest Income", group: "income", color: PALETTE.income },
  { id: "cat_groceries", name: "Groceries", group: "spending", color: PALETTE.groceries },
  { id: "cat_dining", name: "Restaurants & Bars", group: "spending", color: PALETTE.dining },
  { id: "cat_coffee", name: "Coffee Shops", group: "spending", color: PALETTE.dining },
  { id: "cat_housing", name: "Mortgage", group: "spending", color: PALETTE.housing },
  { id: "cat_rent", name: "Rent", group: "spending", color: PALETTE.housing },
  { id: "cat_utilities", name: "Bills & Utilities", group: "spending", color: PALETTE.utilities },
  { id: "cat_transport", name: "Transportation", group: "spending", color: PALETTE.transport },
  { id: "cat_gas", name: "Gas", group: "spending", color: PALETTE.transport },
  { id: "cat_travel", name: "Travel", group: "spending", color: PALETTE.travel },
  { id: "cat_shopping", name: "Shopping", group: "spending", color: PALETTE.shopping },
  { id: "cat_subscriptions", name: "Subscriptions", group: "spending", color: PALETTE.subscriptions },
  { id: "cat_health", name: "Health & Wellness", group: "spending", color: PALETTE.health },
  { id: "cat_entertainment", name: "Entertainment", group: "spending", color: PALETTE.entertainment },
  { id: "cat_fees", name: "Fees & Charges", group: "spending", color: PALETTE.fees },
  { id: "cat_investing", name: "Investing", group: "investing", color: PALETTE.investing },
  { id: "cat_retirement", name: "Retirement", group: "investing", color: PALETTE.investing },
  { id: "cat_transfer", name: "Transfer", group: "transfer", color: PALETTE.transfer },
];

const merchantCategoryMap: Record<string, string> = {
  Payroll: "cat_paycheck",
  "Acme Co. Payroll": "cat_paycheck",
  "Whole Foods Market": "cat_groceries",
  "Trader Joe's": "cat_groceries",
  Costco: "cat_groceries",
  Safeway: "cat_groceries",
  Sweetgreen: "cat_dining",
  "Chipotle Mexican Grill": "cat_dining",
  "Bistro Luna": "cat_dining",
  "The Cheesecake Factory": "cat_dining",
  "Blue Bottle Coffee": "cat_coffee",
  "Starbucks": "cat_coffee",
  "United Airlines": "cat_travel",
  Delta: "cat_travel",
  Airbnb: "cat_travel",
  "Marriott Hotels": "cat_travel",
  Lyft: "cat_transport",
  Uber: "cat_transport",
  "BART": "cat_transport",
  Shell: "cat_gas",
  "Chevron": "cat_gas",
  Amazon: "cat_shopping",
  Target: "cat_shopping",
  "Best Buy": "cat_shopping",
  Apple: "cat_shopping",
  Netflix: "cat_subscriptions",
  Spotify: "cat_subscriptions",
  "NY Times": "cat_subscriptions",
  "Adobe Creative Cloud": "cat_subscriptions",
  "Disney+": "cat_subscriptions",
  "PG&E": "cat_utilities",
  "Comcast Xfinity": "cat_utilities",
  Verizon: "cat_utilities",
  "Equinox": "cat_health",
  "CVS Pharmacy": "cat_health",
  "AMC Theatres": "cat_entertainment",
  "Steam": "cat_entertainment",
  "Mortgage Payment": "cat_housing",
  "Vanguard Auto-Invest": "cat_investing",
  "Fidelity Roth IRA": "cat_retirement",
  "401k Contribution": "cat_retirement",
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function toIso(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return toIso(d);
}

function rand(seed: number) {
  // simple LCG
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function seedAccounts(): Account[] {
  const now = new Date().toISOString();
  return [
    {
      id: "acc_chase_check",
      name: "Chase Checking",
      institution: "Chase",
      type: "checking",
      group: "cash",
      balance: 12480.42,
      currency: "USD",
      isAsset: true,
      mask: "4821",
      color: "#117ACA",
      lastSyncedAt: now,
      syncStatus: "healthy",
      manual: false,
    },
    {
      id: "acc_chase_savings",
      name: "Chase Savings",
      institution: "Chase",
      type: "savings",
      group: "cash",
      balance: 23800.0,
      currency: "USD",
      isAsset: true,
      mask: "9912",
      color: "#117ACA",
      lastSyncedAt: now,
      syncStatus: "healthy",
      manual: false,
    },
    {
      id: "acc_amex",
      name: "Amex Platinum",
      institution: "American Express",
      type: "credit",
      group: "credit",
      balance: -2143.07,
      currency: "USD",
      isAsset: false,
      mask: "1004",
      color: "#0072CE",
      lastSyncedAt: now,
      syncStatus: "healthy",
      manual: false,
    },
    {
      id: "acc_vanguard",
      name: "Vanguard Brokerage",
      institution: "Vanguard",
      type: "investment",
      group: "investment",
      balance: 184920.34,
      currency: "USD",
      isAsset: true,
      mask: "7421",
      color: "#A50000",
      lastSyncedAt: now,
      syncStatus: "healthy",
      manual: false,
    },
    {
      id: "acc_roth",
      name: "Fidelity Roth IRA",
      institution: "Fidelity",
      type: "retirement",
      group: "investment",
      balance: 86400.12,
      currency: "USD",
      isAsset: true,
      mask: "0118",
      color: "#368727",
      lastSyncedAt: now,
      syncStatus: "healthy",
      manual: false,
    },
    {
      id: "acc_mortgage",
      name: "Wells Fargo Mortgage",
      institution: "Wells Fargo",
      type: "loan",
      group: "loan",
      balance: -312800.0,
      currency: "USD",
      isAsset: false,
      mask: "2204",
      color: "#D71E28",
      lastSyncedAt: now,
      syncStatus: "healthy",
      manual: false,
    },
    {
      id: "acc_home",
      name: "Primary Residence",
      institution: "Manual",
      type: "property",
      group: "other",
      balance: 612000.0,
      currency: "USD",
      isAsset: true,
      mask: ",",
      color: "#807a70",
      lastSyncedAt: now,
      syncStatus: "healthy",
      manual: true,
    },
  ];
}

const merchantPool: { merchant: string; min: number; max: number; freq: number }[] = [
  { merchant: "Whole Foods Market", min: 45, max: 240, freq: 0.7 },
  { merchant: "Trader Joe's", min: 30, max: 120, freq: 0.5 },
  { merchant: "Costco", min: 80, max: 320, freq: 0.25 },
  { merchant: "Sweetgreen", min: 14, max: 28, freq: 0.5 },
  { merchant: "Chipotle Mexican Grill", min: 12, max: 24, freq: 0.4 },
  { merchant: "Bistro Luna", min: 40, max: 140, freq: 0.2 },
  { merchant: "Blue Bottle Coffee", min: 5, max: 12, freq: 0.6 },
  { merchant: "Starbucks", min: 5, max: 14, freq: 0.5 },
  { merchant: "Lyft", min: 8, max: 38, freq: 0.4 },
  { merchant: "Uber", min: 10, max: 42, freq: 0.4 },
  { merchant: "Shell", min: 30, max: 80, freq: 0.25 },
  { merchant: "Amazon", min: 14, max: 220, freq: 0.6 },
  { merchant: "Target", min: 20, max: 180, freq: 0.4 },
  { merchant: "Best Buy", min: 80, max: 800, freq: 0.05 },
  { merchant: "AMC Theatres", min: 18, max: 60, freq: 0.1 },
  { merchant: "CVS Pharmacy", min: 8, max: 60, freq: 0.3 },
  { merchant: "Equinox", min: 0, max: 0, freq: 0 },
];

export function seedTransactions(accounts: Account[]): Transaction[] {
  const rng = rand(42);
  const tx: Transaction[] = [];
  const checking = accounts.find((a) => a.id === "acc_chase_check")!;
  const amex = accounts.find((a) => a.id === "acc_amex")!;
  const today = new Date();
  const startDays = 90;

  for (let day = 0; day <= startDays; day++) {
    const date = new Date(today);
    date.setDate(today.getDate() - day);
    const iso = toIso(date);
    const dom = date.getDate();

    // Paycheck bi-weekly on 1st & 15th-ish
    if (dom === 1 || dom === 15) {
      tx.push({
        id: `tx_${iso}_pay`,
        accountId: checking.id,
        date: iso,
        merchant: "Acme Co. Payroll",
        description: "Direct Deposit · Acme Co.",
        amount: 4200,
        categoryId: "cat_paycheck",
        reviewed: true,
        hidden: false,
      });
    }
    // Mortgage on 1st
    if (dom === 1) {
      tx.push({
        id: `tx_${iso}_mortgage`,
        accountId: checking.id,
        date: iso,
        merchant: "Mortgage Payment",
        description: "Wells Fargo Mortgage",
        amount: -1385,
        categoryId: "cat_housing",
        reviewed: true,
        hidden: false,
        recurringId: "rec_mortgage",
      });
    }
    // PG&E on 6th
    if (dom === 6) {
      tx.push({
        id: `tx_${iso}_pge`,
        accountId: checking.id,
        date: iso,
        merchant: "PG&E",
        description: "PG&E Auto-Pay",
        amount: -180 - Math.round(rng() * 80),
        categoryId: "cat_utilities",
        reviewed: true,
        hidden: false,
        recurringId: "rec_pge",
      });
    }
    // Comcast on 9th
    if (dom === 9) {
      tx.push({
        id: `tx_${iso}_xfinity`,
        accountId: checking.id,
        date: iso,
        merchant: "Comcast Xfinity",
        description: "Xfinity Internet",
        amount: -89.99,
        categoryId: "cat_utilities",
        reviewed: true,
        hidden: false,
        recurringId: "rec_xfinity",
      });
    }
    // Verizon on 22nd
    if (dom === 22) {
      tx.push({
        id: `tx_${iso}_verizon`,
        accountId: amex.id,
        date: iso,
        merchant: "Verizon",
        description: "Verizon Wireless",
        amount: -112.4,
        categoryId: "cat_utilities",
        reviewed: true,
        hidden: false,
        recurringId: "rec_verizon",
      });
    }
    // Equinox on 1st
    if (dom === 1) {
      tx.push({
        id: `tx_${iso}_gym`,
        accountId: amex.id,
        date: iso,
        merchant: "Equinox",
        description: "Equinox Membership",
        amount: -245,
        categoryId: "cat_health",
        reviewed: true,
        hidden: false,
        recurringId: "rec_equinox",
      });
    }
    // Netflix on 15th
    if (dom === 15) {
      tx.push({
        id: `tx_${iso}_netflix`,
        accountId: amex.id,
        date: iso,
        merchant: "Netflix",
        description: "Netflix Streaming",
        amount: -22.99,
        categoryId: "cat_subscriptions",
        reviewed: true,
        hidden: false,
        recurringId: "rec_netflix",
      });
    }
    // Spotify on 4th
    if (dom === 4) {
      tx.push({
        id: `tx_${iso}_spotify`,
        accountId: amex.id,
        date: iso,
        merchant: "Spotify",
        description: "Spotify Premium Family",
        amount: -16.99,
        categoryId: "cat_subscriptions",
        reviewed: true,
        hidden: false,
        recurringId: "rec_spotify",
      });
    }
    // NYT on 12th
    if (dom === 12) {
      tx.push({
        id: `tx_${iso}_nyt`,
        accountId: amex.id,
        date: iso,
        merchant: "NY Times",
        description: "New York Times Digital",
        amount: -17,
        categoryId: "cat_subscriptions",
        reviewed: true,
        hidden: false,
        recurringId: "rec_nyt",
      });
    }
    // Vanguard auto-invest on 5th
    if (dom === 5) {
      tx.push({
        id: `tx_${iso}_vanguard`,
        accountId: checking.id,
        date: iso,
        merchant: "Vanguard Auto-Invest",
        description: "Transfer to Vanguard Brokerage",
        amount: -1200,
        categoryId: "cat_investing",
        reviewed: true,
        hidden: false,
        recurringId: "rec_vanguard",
      });
    }
    // Roth IRA on 8th
    if (dom === 8) {
      tx.push({
        id: `tx_${iso}_roth`,
        accountId: checking.id,
        date: iso,
        merchant: "Fidelity Roth IRA",
        description: "Roth IRA Contribution",
        amount: -583,
        categoryId: "cat_retirement",
        reviewed: true,
        hidden: false,
        recurringId: "rec_roth",
      });
    }

    // Random discretionary spend
    for (const m of merchantPool) {
      if (rng() < m.freq / 7) {
        const amount = -(m.min + Math.round(rng() * (m.max - m.min)));
        if (amount === 0) continue;
        const account = rng() < 0.6 ? amex : checking;
        const categoryId = merchantCategoryMap[m.merchant] ?? "cat_shopping";
        tx.push({
          id: `tx_${iso}_${m.merchant.replace(/\W+/g, "_")}_${tx.length}`,
          accountId: account.id,
          date: iso,
          merchant: m.merchant,
          description: m.merchant,
          amount,
          categoryId,
          reviewed: day < 30 ? rng() > 0.4 : true,
          hidden: false,
        });
      }
    }
  }

  return tx.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function seedBudgets(): BudgetTarget[] {
  const month = currentMonth();
  return [
    { month, categoryId: "cat_groceries", amount: 900 },
    { month, categoryId: "cat_dining", amount: 520 },
    { month, categoryId: "cat_coffee", amount: 80 },
    { month, categoryId: "cat_housing", amount: 1385 },
    { month, categoryId: "cat_utilities", amount: 420 },
    { month, categoryId: "cat_transport", amount: 350 },
    { month, categoryId: "cat_gas", amount: 200 },
    { month, categoryId: "cat_travel", amount: 700 },
    { month, categoryId: "cat_shopping", amount: 500 },
    { month, categoryId: "cat_subscriptions", amount: 220 },
    { month, categoryId: "cat_health", amount: 320 },
    { month, categoryId: "cat_entertainment", amount: 150 },
    { month, categoryId: "cat_investing", amount: 1200 },
    { month, categoryId: "cat_retirement", amount: 583 },
  ];
}

export function seedGoals(): Goal[] {
  return [
    {
      id: "goal_emergency",
      name: "Emergency Fund",
      type: "savings",
      targetAmount: 30000,
      savedAmount: 23800,
      monthlyContribution: 500,
      targetDate: "2026-12-31",
      linkedAccountId: "acc_chase_savings",
      color: "#155666",
    },
    {
      id: "goal_vacation",
      name: "Italy 2027",
      type: "purchase",
      targetAmount: 5000,
      savedAmount: 2600,
      monthlyContribution: 350,
      targetDate: "2027-06-01",
      color: "#F0AA3B",
    },
    {
      id: "goal_down",
      name: "Home Down Payment",
      type: "savings",
      targetAmount: 120000,
      savedAmount: 48200,
      monthlyContribution: 1800,
      targetDate: "2028-09-01",
      color: "#7BB8B0",
    },
    {
      id: "goal_car",
      name: "New Car",
      type: "purchase",
      targetAmount: 25000,
      savedAmount: 8800,
      monthlyContribution: 600,
      targetDate: "2027-12-01",
      color: "#C7B6E2",
    },
  ];
}

export function seedRecurring(): RecurringItem[] {
  const today = new Date();
  const nextOn = (dayOfMonth: number) => {
    const d = new Date(today.getFullYear(), today.getMonth(), dayOfMonth);
    if (d < today) d.setMonth(d.getMonth() + 1);
    return toIso(d);
  };
  return [
    {
      id: "rec_mortgage",
      merchant: "Mortgage Payment",
      category: "Mortgage",
      amount: -1385,
      cadence: "monthly",
      nextDate: nextOn(1),
      color: "#D71E28",
      active: true,
    },
    {
      id: "rec_equinox",
      merchant: "Equinox",
      category: "Health & Wellness",
      amount: -245,
      cadence: "monthly",
      nextDate: nextOn(1),
      color: "#1f1f1f",
      active: true,
    },
    {
      id: "rec_pge",
      merchant: "PG&E",
      category: "Bills & Utilities",
      amount: -220,
      cadence: "monthly",
      nextDate: nextOn(6),
      color: "#FFB81C",
      active: true,
    },
    {
      id: "rec_xfinity",
      merchant: "Comcast Xfinity",
      category: "Bills & Utilities",
      amount: -89.99,
      cadence: "monthly",
      nextDate: nextOn(9),
      color: "#CD040B",
      active: true,
    },
    {
      id: "rec_spotify",
      merchant: "Spotify",
      category: "Subscriptions",
      amount: -16.99,
      cadence: "monthly",
      nextDate: nextOn(4),
      color: "#1DB954",
      active: true,
    },
    {
      id: "rec_netflix",
      merchant: "Netflix",
      category: "Subscriptions",
      amount: -22.99,
      cadence: "monthly",
      nextDate: nextOn(15),
      color: "#E50914",
      active: true,
    },
    {
      id: "rec_nyt",
      merchant: "NY Times",
      category: "Subscriptions",
      amount: -17,
      cadence: "monthly",
      nextDate: nextOn(12),
      color: "#1f1f1f",
      active: true,
    },
    {
      id: "rec_verizon",
      merchant: "Verizon",
      category: "Bills & Utilities",
      amount: -112.4,
      cadence: "monthly",
      nextDate: nextOn(22),
      color: "#CD040B",
      active: true,
    },
    {
      id: "rec_adobe",
      merchant: "Adobe Creative Cloud",
      category: "Subscriptions",
      amount: -54.99,
      cadence: "monthly",
      nextDate: nextOn(14),
      color: "#FF0000",
      active: true,
    },
    {
      id: "rec_vanguard",
      merchant: "Vanguard Auto-Invest",
      category: "Investing",
      amount: -1200,
      cadence: "monthly",
      nextDate: nextOn(5),
      color: "#A50000",
      active: true,
    },
    {
      id: "rec_roth",
      merchant: "Fidelity Roth IRA",
      category: "Retirement",
      amount: -583,
      cadence: "monthly",
      nextDate: nextOn(8),
      color: "#368727",
      active: true,
    },
  ];
}

export function seedHoldings(): Holding[] {
  return [
    {
      id: "h_vti",
      accountId: "acc_vanguard",
      ticker: "VTI",
      name: "Vanguard Total Stock Market ETF",
      shares: 380,
      costBasis: 188,
      price: 258.42,
      dayChangePct: 0.42,
    },
    {
      id: "h_vxus",
      accountId: "acc_vanguard",
      ticker: "VXUS",
      name: "Vanguard Total International Stock ETF",
      shares: 240,
      costBasis: 54,
      price: 64.18,
      dayChangePct: -0.18,
    },
    {
      id: "h_bnd",
      accountId: "acc_vanguard",
      ticker: "BND",
      name: "Vanguard Total Bond Market ETF",
      shares: 320,
      costBasis: 75,
      price: 73.04,
      dayChangePct: 0.05,
    },
    {
      id: "h_fzrox",
      accountId: "acc_roth",
      ticker: "FZROX",
      name: "Fidelity ZERO Total Market Index",
      shares: 4200,
      costBasis: 11.4,
      price: 18.32,
      dayChangePct: 0.31,
    },
    {
      id: "h_fzilx",
      accountId: "acc_roth",
      ticker: "FZILX",
      name: "Fidelity ZERO International Index",
      shares: 1800,
      costBasis: 9.8,
      price: 11.92,
      dayChangePct: -0.22,
    },
  ];
}

export function seedNetWorthHistory(): NetWorthPoint[] {
  const rng = rand(7);
  const points: NetWorthPoint[] = [];
  const months = 24;
  let assets = 720000;
  let liabilities = 360000;
  for (let i = months; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    d.setDate(1);
    const iso = toIso(d);
    assets += (rng() - 0.3) * 5000;
    liabilities -= 3200 + (rng() - 0.5) * 200;
    points.push({ date: iso, assets: Math.round(assets), liabilities: Math.round(liabilities) });
  }
  return points;
}

export function freshStore(): Store {
  return {
    user: null,
    onboarded: false,
    accounts: [],
    transactions: [],
    categories: DEFAULT_CATEGORIES,
    budgets: [],
    goals: [],
    recurring: [],
    holdings: [],
    netWorth: [],
  };
}

export function seedFullStore(user: { email: string; name: string }): Store {
  const accounts = seedAccounts();
  return {
    user: { ...user, household: "Personal", createdAt: new Date().toISOString() },
    onboarded: true,
    accounts,
    transactions: seedTransactions(accounts),
    categories: DEFAULT_CATEGORIES,
    budgets: seedBudgets(),
    goals: seedGoals(),
    recurring: seedRecurring(),
    holdings: seedHoldings(),
    netWorth: seedNetWorthHistory(),
  };
}
