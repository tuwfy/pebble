"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2, RefreshCcw, ShieldCheck, Pencil } from "lucide-react";
import { useStore } from "@/lib/store";
import { dollars, dollarsCompact, timeAgo } from "@/lib/format";
import type { Account, AccountGroup, AccountType } from "@/lib/types";

const INSTITUTIONS = [
  { name: "Chase", color: "#117ACA", id: "chase" },
  { name: "Bank of America", color: "#012169", id: "bofa" },
  { name: "Wells Fargo", color: "#D71E28", id: "wf" },
  { name: "Capital One", color: "#003056", id: "capone" },
  { name: "Citi", color: "#003B70", id: "citi" },
  { name: "American Express", color: "#0072CE", id: "amex" },
  { name: "Apple Card", color: "#000000", id: "apple" },
  { name: "Vanguard", color: "#A50000", id: "vanguard" },
  { name: "Fidelity", color: "#368727", id: "fidelity" },
  { name: "Schwab", color: "#00A2DF", id: "schwab" },
  { name: "Robinhood", color: "#00C805", id: "rh" },
  { name: "Coinbase", color: "#0052FF", id: "cb" },
];

const TYPE_OPTIONS: { value: AccountType; group: AccountGroup; label: string; isAsset: boolean }[] = [
  { value: "checking", group: "cash", label: "Checking", isAsset: true },
  { value: "savings", group: "cash", label: "Savings", isAsset: true },
  { value: "credit", group: "credit", label: "Credit Card", isAsset: false },
  { value: "investment", group: "investment", label: "Brokerage", isAsset: true },
  { value: "retirement", group: "investment", label: "Retirement", isAsset: true },
  { value: "loan", group: "loan", label: "Loan", isAsset: false },
  { value: "property", group: "other", label: "Real Estate", isAsset: true },
  { value: "vehicle", group: "other", label: "Vehicle", isAsset: true },
  { value: "crypto", group: "investment", label: "Crypto", isAsset: true },
];

const GROUP_LABEL: Record<AccountGroup, string> = {
  cash: "Cash",
  credit: "Credit Cards",
  investment: "Investments",
  loan: "Loans",
  other: "Other Assets",
};

export default function AccountsPage() {
  const { store, actions } = useStore();
  const [open, setOpen] = useState(false);

  const grouped = useMemo(() => {
    const map = new Map<AccountGroup, Account[]>();
    for (const account of store.accounts) {
      const list = map.get(account.group) ?? [];
      list.push(account);
      map.set(account.group, list);
    }
    return Array.from(map.entries()).sort(
      (a, b) => orderOf(a[0]) - orderOf(b[0]),
    );
  }, [store.accounts]);

  const total = store.accounts.reduce((s, a) => s + a.balance, 0);
  const assets = store.accounts.filter((a) => a.balance > 0).reduce((s, a) => s + a.balance, 0);
  const liab = store.accounts.filter((a) => a.balance < 0).reduce((s, a) => s + a.balance, 0);

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Accounts</p>
          <h1>{dollars(total)} net worth</h1>
          <p className="page-sub">
            Assets {dollarsCompact(assets)} · Liabilities {dollarsCompact(liab)} · {store.accounts.length} accounts
          </p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
          <Plus size={14} /> Add account
        </button>
      </header>

      {grouped.map(([group, accounts]) => {
        const groupTotal = accounts.reduce((s, a) => s + a.balance, 0);
        return (
          <section className="account-group" key={group}>
            <header>
              <h2>{GROUP_LABEL[group]}</h2>
              <strong>{dollars(groupTotal)}</strong>
            </header>
            <div className="account-list">
              {accounts.map((account) => (
                <AccountRow key={account.id} account={account} onDelete={() => actions.removeAccount(account.id)} />
              ))}
            </div>
          </section>
        );
      })}

      {open && <AddAccountModal onClose={() => setOpen(false)} />}
    </div>
  );
}

function orderOf(group: AccountGroup) {
  return { cash: 0, investment: 1, credit: 2, loan: 3, other: 4 }[group];
}

function AccountRow({ account, onDelete }: { account: Account; onDelete: () => void }) {
  const { actions } = useStore();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(String(account.balance));

  return (
    <article className="account-row">
      <div className="account-bullet" style={{ background: account.color }}>
        {account.institution[0]}
      </div>
      <div className="account-meta">
        <strong>{account.name}</strong>
        <span>
          {account.institution} · ••{account.mask}
        </span>
      </div>
      <div className="account-meta">
        <ShieldCheck size={14} color="#1c7a5c" />
        <span>Synced {timeAgo(account.lastSyncedAt)}</span>
      </div>
      <div className="account-balance">
        {editing ? (
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onBlur={() => {
              const parsed = Number.parseFloat(value);
              if (!Number.isNaN(parsed)) actions.updateAccountBalance(account.id, parsed);
              setEditing(false);
            }}
            autoFocus
            inputMode="decimal"
          />
        ) : (
          <strong className={account.balance < 0 ? "neg" : ""}>{dollars(account.balance)}</strong>
        )}
        <span className="muted">{account.currency}</span>
      </div>
      <div className="account-actions">
        <button type="button" className="icon-btn" onClick={() => setEditing((current) => !current)} aria-label="Edit">
          <Pencil size={14} />
        </button>
        <button type="button" className="icon-btn" aria-label="Refresh">
          <RefreshCcw size={14} />
        </button>
        <button type="button" className="icon-btn danger" onClick={onDelete} aria-label="Remove">
          <Trash2 size={14} />
        </button>
      </div>
    </article>
  );
}

function AddAccountModal({ onClose }: { onClose: () => void }) {
  const { actions } = useStore();
  const [step, setStep] = useState<"institution" | "details">("institution");
  const [institution, setInstitution] = useState<(typeof INSTITUTIONS)[number] | null>(null);
  const [type, setType] = useState<(typeof TYPE_OPTIONS)[number]>(TYPE_OPTIONS[0]);
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("0");
  const [mask, setMask] = useState("");

  function pick(value: (typeof INSTITUTIONS)[number]) {
    setInstitution(value);
    setName(`${value.name} ${TYPE_OPTIONS[0].label}`);
    setStep("details");
  }

  function submit() {
    if (!institution) return;
    const amount = Number.parseFloat(balance) || 0;
    actions.addAccount({
      name: name || `${institution.name} ${type.label}`,
      institution: institution.name,
      type: type.value,
      group: type.group,
      balance: type.isAsset ? Math.abs(amount) : -Math.abs(amount),
      isAsset: type.isAsset,
      color: institution.color,
      mask: mask || "0000",
      manual: false,
    });
    onClose();
  }

  return (
    <div className="modal-shell" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-card">
        <header>
          <p className="modal-kicker">Add account</p>
          <h2>{step === "institution" ? "Choose an institution" : `Set up ${institution?.name}`}</h2>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Close">
            ×
          </button>
        </header>
        {step === "institution" ? (
          <div className="institution-grid">
            {INSTITUTIONS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="institution-pill"
                onClick={() => pick(entry)}
              >
                <span className="ib" style={{ background: entry.color }}>
                  {entry.name[0]}
                </span>
                {entry.name}
              </button>
            ))}
            <button
              type="button"
              className="institution-pill manual"
              onClick={() => {
                setInstitution({ id: "manual", name: "Manual", color: "#807a70" });
                setName("Manual Account");
                setStep("details");
              }}
            >
              <span className="ib" style={{ background: "#807a70" }}>+</span>
              Add manually
            </button>
          </div>
        ) : (
          <div className="account-form">
            <label>
              <span>Account name</span>
              <input value={name} onChange={(event) => setName(event.target.value)} />
            </label>
            <label>
              <span>Account type</span>
              <select
                value={type.value}
                onChange={(event) =>
                  setType(TYPE_OPTIONS.find((option) => option.value === event.target.value) ?? TYPE_OPTIONS[0])
                }
              >
                {TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="form-row">
              <label>
                <span>Last 4</span>
                <input value={mask} maxLength={4} onChange={(event) => setMask(event.target.value.replace(/\D/g, ""))} />
              </label>
              <label>
                <span>Current balance</span>
                <input value={balance} inputMode="decimal" onChange={(event) => setBalance(event.target.value)} />
              </label>
            </div>
            <p className="modal-hint">
              Demo mode: balances and transactions stay on this device. Real bank syncing would happen via Plaid in production.
            </p>
            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={() => setStep("institution")}>
                Back
              </button>
              <button type="button" className="btn-primary" onClick={submit}>
                Add account
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
