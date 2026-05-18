import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Calendar,
  CircleDollarSign,
  CreditCard,
  Filter,
  Grid2x2,
  Home,
  LayoutDashboard,
  LineChart,
  Receipt,
  Repeat,
  Search,
  Settings,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";

type Variant = "cashflow" | "accounts" | "transactions" | "recurring" | "reports" | "goals" | "budget";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Wallet, label: "Accounts" },
  { icon: Receipt, label: "Transactions" },
  { icon: TrendingUp, label: "Cash Flow" },
  { icon: BarChart3, label: "Reports" },
  { icon: CircleDollarSign, label: "Budget" },
  { icon: Repeat, label: "Recurring" },
  { icon: Target, label: "Goals" },
  { icon: LineChart, label: "Investments" },
  { icon: Sparkles, label: "Advice" },
];

const activeByVariant: Record<Variant, string> = {
  cashflow: "Reports",
  accounts: "Accounts",
  transactions: "Transactions",
  recurring: "Recurring",
  reports: "Reports",
  goals: "Goals",
  budget: "Budget",
};

function Chrome({ variant, children }: { variant: Variant; children: React.ReactNode }) {
  const active = activeByVariant[variant];
  return (
    <div className="screenshot">
      <div className="screenshot-window">
        <div className="screenshot-titlebar">
          <div className="window-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="window-address">
            <span>pebble.app/{variant}</span>
          </div>
          <div className="window-spacer" />
        </div>
        <div className="screenshot-body">
          <aside className="screenshot-sidebar">
            <div className="sidebar-brand">
              <span className="sidebar-pebble" />
              <span className="sidebar-icons">
                <Search size={13} />
                <Calendar size={13} />
                <Settings size={13} />
              </span>
            </div>
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`sidebar-item ${item.label === active ? "active" : ""}`.trim()}
              >
                <item.icon size={14} />
                <span>{item.label}</span>
              </button>
            ))}
            <div className="sidebar-help">
              <Home size={13} />
              <span>Help &amp; Support</span>
            </div>
          </aside>
          <div className="screenshot-main">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Toolbar({ tabs, active, right }: { tabs: string[]; active: string; right?: React.ReactNode }) {
  return (
    <div className="screenshot-toolbar">
      <div className="toolbar-tabs">
        {tabs.map((tab) => (
          <span key={tab} className={tab === active ? "active" : ""}>
            {tab}
          </span>
        ))}
      </div>
      <div className="toolbar-right">
        {right ?? (
          <>
            <span className="toolbar-chip">
              <Calendar size={12} /> This month
            </span>
            <span className="toolbar-chip">
              <Filter size={12} /> Filters
            </span>
          </>
        )}
      </div>
    </div>
  );
}

function StatBlocks({
  items,
}: {
  items: { value: string; label: string; tone?: "income" | "expense" | "neutral" }[];
}) {
  return (
    <div className="stat-blocks">
      {items.map((item) => (
        <div key={item.label} className={`stat-block ${item.tone ?? "neutral"}`.trim()}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function Sankey() {
  return (
    <svg viewBox="0 0 600 280" className="sankey" preserveAspectRatio="none">
      <defs>
        <linearGradient id="flow-1" x1="0" x2="1">
          <stop offset="0" stopColor="#7BB8B0" stopOpacity="0.6" />
          <stop offset="1" stopColor="#7BB8B0" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="flow-2" x1="0" x2="1">
          <stop offset="0" stopColor="#A6CFC8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#A6CFC8" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="flow-housing" x1="0" x2="1">
          <stop offset="0" stopColor="#F6C861" stopOpacity="0.65" />
          <stop offset="1" stopColor="#F6C861" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="flow-mortgage" x1="0" x2="1">
          <stop offset="0" stopColor="#F0AA3B" stopOpacity="0.7" />
          <stop offset="1" stopColor="#F0AA3B" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="flow-loans" x1="0" x2="1">
          <stop offset="0" stopColor="#E68C8C" stopOpacity="0.65" />
          <stop offset="1" stopColor="#E68C8C" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="flow-bills" x1="0" x2="1">
          <stop offset="0" stopColor="#C7B6E2" stopOpacity="0.6" />
          <stop offset="1" stopColor="#C7B6E2" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="flow-food" x1="0" x2="1">
          <stop offset="0" stopColor="#F4B58B" stopOpacity="0.65" />
          <stop offset="1" stopColor="#F4B58B" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect x="40" y="20" width="14" height="220" rx="3" fill="#155666" />
      <rect x="140" y="20" width="14" height="220" rx="3" fill="#1e6c7e" />
      <path d="M54 130 C 100 130, 100 130, 140 130" stroke="url(#flow-1)" strokeWidth="220" fill="none" opacity="0.85" />
      <path d="M154 60 C 220 60, 240 60, 300 60" stroke="url(#flow-2)" strokeWidth="48" fill="none" />
      <path d="M154 130 C 220 130, 240 130, 300 130" stroke="url(#flow-housing)" strokeWidth="120" fill="none" />
      <path d="M154 215 C 220 215, 240 215, 300 215" stroke="url(#flow-loans)" strokeWidth="38" fill="none" />
      <path d="M300 80 C 360 80, 380 80, 440 80" stroke="url(#flow-mortgage)" strokeWidth="58" fill="none" />
      <path d="M300 135 C 360 135, 380 135, 440 135" stroke="url(#flow-mortgage)" strokeWidth="20" fill="none" opacity="0.7" />
      <path d="M300 170 C 360 170, 380 170, 440 170" stroke="url(#flow-bills)" strokeWidth="30" fill="none" />
      <path d="M300 210 C 360 210, 380 210, 440 210" stroke="url(#flow-food)" strokeWidth="24" fill="none" />
      <rect x="300" y="30" width="10" height="200" rx="3" fill="#cbd2cf" />
      <rect x="440" y="55" width="10" height="170" rx="3" fill="#cbd2cf" />

      <g className="sankey-labels">
        <text x="58" y="14" className="sankey-label-strong">Paychecks</text>
        <text x="58" y="252" className="sankey-amount">$4,200.00 (100%)</text>
        <text x="158" y="14" className="sankey-label-strong">Income</text>
        <text x="158" y="252" className="sankey-amount">$4,200.00 (100%)</text>
        <text x="320" y="50" className="sankey-label-strong">Savings</text>
        <text x="320" y="64" className="sankey-amount">$480.54 (11.44%)</text>
        <text x="320" y="118" className="sankey-label-strong">Housing</text>
        <text x="320" y="132" className="sankey-amount">$1,593.00 (37.93%)</text>
        <text x="320" y="200" className="sankey-label-strong">Loan Repayment</text>
        <text x="320" y="214" className="sankey-amount">$500.23 (13.45%)</text>
        <text x="460" y="70" className="sankey-label-strong">Mortgage</text>
        <text x="460" y="84" className="sankey-amount">$1,385.00 (37.24%)</text>
        <text x="460" y="160" className="sankey-label-strong">Bills &amp; Utilities</text>
        <text x="460" y="174" className="sankey-amount">$603.47 (16.27%)</text>
        <text x="460" y="200" className="sankey-label-strong">Food &amp; Dining</text>
        <text x="460" y="214" className="sankey-amount">$232.30 (6.53%)</text>
      </g>
    </svg>
  );
}

function NetWorthChart() {
  return (
    <svg viewBox="0 0 600 220" className="line-chart-svg" preserveAspectRatio="none">
      <defs>
        <linearGradient id="netfill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#155666" stopOpacity="0.18" />
          <stop offset="1" stopColor="#155666" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 170 C 80 150, 120 180, 180 140 S 260 90, 320 100 S 420 70, 480 50 S 560 35, 600 30 L600 220 L0 220 Z"
        fill="url(#netfill)"
      />
      <path
        d="M0 170 C 80 150, 120 180, 180 140 S 260 90, 320 100 S 420 70, 480 50 S 560 35, 600 30"
        stroke="#155666"
        strokeWidth="2.5"
        fill="none"
      />
      <circle cx="600" cy="30" r="5" fill="#155666" />
      <line x1="0" y1="170" x2="600" y2="170" stroke="#eee" strokeDasharray="3 4" />
      <line x1="0" y1="120" x2="600" y2="120" stroke="#eee" strokeDasharray="3 4" />
      <line x1="0" y1="70" x2="600" y2="70" stroke="#eee" strokeDasharray="3 4" />
    </svg>
  );
}

function CashflowVariant() {
  return (
    <>
      <Toolbar tabs={["Reports", "Cash Flow", "Spending", "Income"]} active="Cash Flow" />
      <StatBlocks
        items={[
          { value: "$4,200.00", label: "TOTAL INCOME", tone: "income" },
          { value: "$3,719.46", label: "TOTAL EXPENSES", tone: "expense" },
          { value: "$480.54", label: "TOTAL NET INCOME", tone: "neutral" },
          { value: "11.4%", label: "SAVINGS RATE", tone: "neutral" },
        ]}
      />
      <div className="screenshot-section">
        <div className="screenshot-section-header">
          <div>
            <p className="ss-eyebrow">CASH FLOW</p>
            <h5>Dec 1, 2024 - Dec 31, 2024</h5>
          </div>
          <div className="ss-chip-row">
            <span className="toolbar-chip">By category &amp; group</span>
            <span className="toolbar-icon"><Grid2x2 size={12} /></span>
            <span className="toolbar-icon"><BarChart3 size={12} /></span>
            <span className="toolbar-chip"><Share2 size={12} /> Share</span>
          </div>
        </div>
        <Sankey />
      </div>
    </>
  );
}

function AccountsVariant() {
  const accounts = [
    { name: "Chase Checking", type: "Checking", value: "$12,480", change: "+1.2%", tone: "up" as const },
    { name: "Amex Platinum", type: "Credit Card", value: "-$2,143", change: "-$340", tone: "down" as const },
    { name: "Vanguard Brokerage", type: "Investment", value: "$284,920", change: "+$2,180", tone: "up" as const },
    { name: "Roth IRA", type: "Retirement", value: "$86,400", change: "+$420", tone: "up" as const },
    { name: "Wells Fargo Mortgage", type: "Loan", value: "-$312,800", change: "-$1,385", tone: "down" as const },
    { name: "Real Estate · Home", type: "Property", value: "$612,000", change: "+0.4%", tone: "up" as const },
  ];
  return (
    <>
      <Toolbar tabs={["All", "Cash", "Investments", "Credit", "Loans"]} active="All" />
      <div className="screenshot-section">
        <div className="screenshot-section-header">
          <div>
            <p className="ss-eyebrow">NET WORTH</p>
            <h5>$680,857</h5>
            <span className="ss-up">▲ +$8,420 this month</span>
          </div>
          <div className="ss-chip-row">
            <span className="toolbar-chip">1Y</span>
            <span className="toolbar-chip">All</span>
          </div>
        </div>
        <NetWorthChart />
      </div>
      <div className="screenshot-list">
        {accounts.map((account) => (
          <div key={account.name} className="screenshot-row">
            <div className="screenshot-row-icon">
              <CreditCard size={14} />
            </div>
            <div className="screenshot-row-name">
              <strong>{account.name}</strong>
              <span>{account.type}</span>
            </div>
            <div className={`screenshot-row-value ${account.tone}`}>
              <strong>{account.value}</strong>
              <span>{account.change}</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function TransactionsVariant() {
  const txns = [
    { merchant: "Whole Foods Market", category: "Groceries", date: "Dec 14", amount: "-$142.18", tone: "down" as const },
    { merchant: "United Airlines", category: "Travel", date: "Dec 13", amount: "-$480.00", tone: "down" as const },
    { merchant: "Payroll · Acme Co.", category: "Income", date: "Dec 13", amount: "+$4,200.00", tone: "up" as const },
    { merchant: "Sweetgreen", category: "Dining", date: "Dec 12", amount: "-$21.50", tone: "down" as const },
    { merchant: "Netflix", category: "Subscriptions", date: "Dec 12", amount: "-$22.99", tone: "down" as const },
    { merchant: "Vanguard · Auto-Invest", category: "Investing", date: "Dec 10", amount: "-$1,550.00", tone: "down" as const },
    { merchant: "Bistro Luna", category: "Dining", date: "Dec 09", amount: "-$88.40", tone: "down" as const },
    { merchant: "Mortgage Payment", category: "Housing", date: "Dec 01", amount: "-$1,385.00", tone: "down" as const },
  ];
  return (
    <>
      <Toolbar
        tabs={["All", "Needs review", "Hidden"]}
        active="All"
        right={
          <>
            <span className="toolbar-chip"><Search size={12} /> Search</span>
            <span className="toolbar-chip"><Filter size={12} /> Filters</span>
          </>
        }
      />
      <div className="screenshot-table">
        <div className="table-head">
          <span>Date</span>
          <span>Merchant</span>
          <span>Category</span>
          <span className="right">Amount</span>
        </div>
        {txns.map((row) => (
          <div key={row.merchant + row.date} className="table-row">
            <span className="table-date">{row.date}</span>
            <div className="table-merchant">
              <span className="merchant-dot" />
              <strong>{row.merchant}</strong>
            </div>
            <span className="table-pill">{row.category}</span>
            <span className={`table-amount ${row.tone}`}>{row.amount}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function RecurringVariant() {
  const recurring = [
    { name: "Netflix", cadence: "Monthly · 15th", amount: "$22.99", color: "#E50914" },
    { name: "Spotify Family", cadence: "Monthly · 4th", amount: "$16.99", color: "#1DB954" },
    { name: "Verizon Wireless", cadence: "Monthly · 22nd", amount: "$112.40", color: "#CD040B" },
    { name: "Adobe Creative Cloud", cadence: "Annual · Mar 14", amount: "$599.88", color: "#FF0000" },
    { name: "NYTimes", cadence: "Monthly · 9th", amount: "$17.00", color: "#1f1f1f" },
    { name: "Gym Membership", cadence: "Monthly · 1st", amount: "$79.00", color: "#155666" },
  ];
  return (
    <>
      <Toolbar tabs={["Upcoming", "All", "Hidden"]} active="Upcoming" />
      <div className="screenshot-section">
        <div className="screenshot-section-header">
          <div>
            <p className="ss-eyebrow">UPCOMING THIS MONTH</p>
            <h5>$848.26 across 6 subscriptions</h5>
          </div>
          <span className="toolbar-chip">December</span>
        </div>
        <div className="recurring-grid">
          {recurring.map((item) => (
            <div key={item.name} className="recurring-card">
              <span className="recurring-dot" style={{ background: item.color }} />
              <div>
                <strong>{item.name}</strong>
                <span>{item.cadence}</span>
              </div>
              <strong className="recurring-amount">{item.amount}</strong>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ReportsVariant() {
  const bars = [
    { month: "Jul", inc: 80, exp: 60 },
    { month: "Aug", inc: 86, exp: 72 },
    { month: "Sep", inc: 78, exp: 64 },
    { month: "Oct", inc: 90, exp: 70 },
    { month: "Nov", inc: 88, exp: 80 },
    { month: "Dec", inc: 96, exp: 85 },
  ];
  return (
    <>
      <Toolbar tabs={["Reports", "Cash Flow", "Spending", "Income"]} active="Reports" />
      <div className="screenshot-section">
        <div className="screenshot-section-header">
          <div>
            <p className="ss-eyebrow">INCOME VS EXPENSES</p>
            <h5>Last 6 months</h5>
          </div>
          <div className="ss-chip-row">
            <span className="ss-legend-dot" style={{ background: "#155666" }} /> Income
            <span className="ss-legend-dot" style={{ background: "#F0AA3B" }} /> Expenses
          </div>
        </div>
        <div className="report-bars">
          {bars.map((bar) => (
            <div key={bar.month} className="report-month">
              <div className="report-bar-pair">
                <span className="bar income" style={{ height: `${bar.inc}%` }} />
                <span className="bar expense" style={{ height: `${bar.exp}%` }} />
              </div>
              <span className="bar-label">{bar.month}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function GoalsVariant() {
  const goals = [
    { name: "Emergency Fund", saved: 23400, target: 30000, eta: "On track · Apr 2026" },
    { name: "Vacation · Italy", saved: 2600, target: 5000, eta: "On track · Jun 2026" },
    { name: "Home Down Payment", saved: 48200, target: 120000, eta: "Behind · adjust by $250/mo" },
    { name: "New Car", saved: 8800, target: 25000, eta: "On track · Nov 2026" },
  ];
  return (
    <>
      <Toolbar tabs={["Active", "Completed", "Paused"]} active="Active" />
      <div className="goals-grid">
        {goals.map((goal) => {
          const pct = Math.round((goal.saved / goal.target) * 100);
          return (
            <div key={goal.name} className="goal-card">
              <div className="goal-card-head">
                <strong>{goal.name}</strong>
                <span className="goal-eta">{goal.eta}</span>
              </div>
              <div className="bar">
                <span style={{ width: `${pct}%` }} />
              </div>
              <div className="goal-card-foot">
                <span>
                  <strong>${goal.saved.toLocaleString()}</strong> of ${goal.target.toLocaleString()}
                </span>
                <span className="goal-pct">{pct}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function BudgetVariant() {
  const categories = [
    { name: "Groceries", spent: 624, budget: 900, color: "#7BB8B0" },
    { name: "Dining", spent: 312, budget: 520, color: "#F4B58B" },
    { name: "Travel", spent: 480, budget: 700, color: "#C7B6E2" },
    { name: "Subscriptions", spent: 158, budget: 180, color: "#F6C861" },
    { name: "Transportation", spent: 220, budget: 350, color: "#A6CFC8" },
    { name: "Entertainment", spent: 86, budget: 200, color: "#E68C8C" },
  ];
  return (
    <>
      <Toolbar tabs={["Budget", "Categories", "Groups"]} active="Budget" />
      <div className="screenshot-section">
        <div className="screenshot-section-header">
          <div>
            <p className="ss-eyebrow">DECEMBER BUDGET</p>
            <h5>$1,880 spent of $2,850</h5>
          </div>
          <span className="toolbar-chip">66% used</span>
        </div>
        <div className="budget-rows">
          {categories.map((cat) => {
            const pct = Math.round((cat.spent / cat.budget) * 100);
            return (
              <div key={cat.name} className="budget-line">
                <div className="budget-line-head">
                  <div className="budget-name">
                    <span className="dot-square" style={{ background: cat.color }} />
                    <strong>{cat.name}</strong>
                  </div>
                  <span className="budget-amount">
                    ${cat.spent} <span className="muted">/ ${cat.budget}</span>
                  </span>
                </div>
                <div className="bar">
                  <span style={{ width: `${pct}%`, background: cat.color }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

const variants: Record<Variant, () => React.ReactNode> = {
  cashflow: CashflowVariant,
  accounts: AccountsVariant,
  transactions: TransactionsVariant,
  recurring: RecurringVariant,
  reports: ReportsVariant,
  goals: GoalsVariant,
  budget: BudgetVariant,
};

export function AppScreenshot({ variant }: { variant: Variant }) {
  const Variant = variants[variant];
  return (
    <Chrome variant={variant}>
      <Variant />
    </Chrome>
  );
}

export const SmallScreenshotIcons = {
  income: ArrowDownLeft,
  expense: ArrowUpRight,
};
