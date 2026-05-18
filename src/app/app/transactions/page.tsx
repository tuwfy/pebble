"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Plus, X, Eye, EyeOff, Filter } from "lucide-react";
import { useStore } from "@/lib/store";
import { dollars, shortDate } from "@/lib/format";
import type { Transaction } from "@/lib/types";

export default function TransactionsPage() {
  const { store, actions } = useStore();
  const searchParams = useSearchParams();
  const initialOpen = searchParams.get("add") === "1";
  const [showAdd, setShowAdd] = useState(initialOpen);
  const [query, setQuery] = useState("");
  const [accountFilter, setAccountFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [reviewOnly, setReviewOnly] = useState(false);
  const [showHidden, setShowHidden] = useState(false);

  const filtered = useMemo(() => {
    return store.transactions.filter((txn) => {
      if (!showHidden && txn.hidden) return false;
      if (reviewOnly && txn.reviewed) return false;
      if (accountFilter !== "all" && txn.accountId !== accountFilter) return false;
      if (categoryFilter !== "all" && txn.categoryId !== categoryFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          txn.merchant.toLowerCase().includes(q) ||
          txn.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [store.transactions, query, accountFilter, categoryFilter, reviewOnly, showHidden]);

  const grouped = useMemo(() => {
    const map = new Map<string, Transaction[]>();
    for (const txn of filtered) {
      const arr = map.get(txn.date) ?? [];
      arr.push(txn);
      map.set(txn.date, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const inflow = filtered.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const outflow = filtered.filter((t) => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
  const toReview = store.transactions.filter((t) => !t.reviewed && !t.hidden).length;

  return (
    <div className="page-stack">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Transactions</p>
          <h1>{filtered.length.toLocaleString()} shown</h1>
          <p className="page-sub">
            Inflow {dollars(inflow)} · Outflow {dollars(outflow)} · {toReview} need review
          </p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setShowAdd(true)}>
          <Plus size={14} /> Add transaction
        </button>
      </header>

      <section className="filter-row">
        <div className="search-box">
          <input
            placeholder="Search merchant or note"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <select value={accountFilter} onChange={(event) => setAccountFilter(event.target.value)}>
          <option value="all">All accounts</option>
          {store.accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
            </option>
          ))}
        </select>
        <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
          <option value="all">All categories</option>
          {store.categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={`pill-btn ${reviewOnly ? "active" : ""}`}
          onClick={() => setReviewOnly((current) => !current)}
        >
          <Filter size={12} /> Needs review
        </button>
        <button
          type="button"
          className={`pill-btn ${showHidden ? "active" : ""}`}
          onClick={() => setShowHidden((current) => !current)}
        >
          {showHidden ? <Eye size={12} /> : <EyeOff size={12} />} Hidden
        </button>
      </section>

      <section className="card txn-card">
        {grouped.length === 0 && (
          <div className="empty-state">
            <p>No transactions match those filters.</p>
          </div>
        )}
        {grouped.map(([date, txns]) => (
          <div key={date}>
            <div className="txn-date">{shortDate(date)}</div>
            <ul className="txn-list">
              {txns.map((txn) => (
                <TxnRow key={txn.id} txn={txn} />
              ))}
            </ul>
          </div>
        ))}
      </section>

      {showAdd && <AddTxnModal onClose={() => setShowAdd(false)} />}
    </div>
  );
}

function TxnRow({ txn }: { txn: Transaction }) {
  const { store, actions } = useStore();
  const [editing, setEditing] = useState(false);
  const [merchant, setMerchant] = useState(txn.merchant);
  const [categoryId, setCategoryId] = useState(txn.categoryId);
  const [amount, setAmount] = useState(String(txn.amount));
  const category = store.categories.find((c) => c.id === txn.categoryId);
  const account = store.accounts.find((a) => a.id === txn.accountId);

  function save() {
    actions.updateTransaction(txn.id, {
      merchant,
      categoryId,
      amount: Number.parseFloat(amount) || 0,
    });
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="txn-row editing">
        <input value={merchant} onChange={(event) => setMerchant(event.target.value)} />
        <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
          {store.categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        <input value={amount} onChange={(event) => setAmount(event.target.value)} inputMode="decimal" />
        <div className="row-actions">
          <button type="button" className="icon-btn" onClick={save} aria-label="Save"><Check size={14} /></button>
          <button type="button" className="icon-btn" onClick={() => setEditing(false)} aria-label="Cancel"><X size={14} /></button>
        </div>
      </li>
    );
  }

  return (
    <li className={`txn-row ${txn.hidden ? "hidden" : ""}`} onClick={() => setEditing(true)}>
      <span className="merchant-dot" style={{ background: category?.color ?? "#ccc" }}>
        {txn.merchant[0]}
      </span>
      <div className="txn-main">
        <strong>{txn.merchant}</strong>
        <span className="txn-meta">
          {category?.name ?? "Uncategorized"} · {account?.name}
        </span>
      </div>
      <span className={`category-chip`} style={{ background: hexToBg(category?.color ?? "#ccc"), color: category?.color }}>
        {category?.name ?? "Uncategorized"}
      </span>
      <strong className={`amount-cell ${txn.amount >= 0 ? "up" : ""}`}>{dollars(txn.amount, { sign: true, decimals: 2 })}</strong>
      <div className="row-actions" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className={`icon-btn ${txn.reviewed ? "active" : ""}`}
          aria-label={txn.reviewed ? "Reviewed" : "Mark reviewed"}
          onClick={() => actions.updateTransaction(txn.id, { reviewed: !txn.reviewed })}
        >
          <Check size={14} />
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label={txn.hidden ? "Unhide" : "Hide"}
          onClick={() => actions.updateTransaction(txn.id, { hidden: !txn.hidden })}
        >
          {txn.hidden ? <Eye size={14} /> : <EyeOff size={14} />}
        </button>
      </div>
    </li>
  );
}

function AddTxnModal({ onClose }: { onClose: () => void }) {
  const { store, actions } = useStore();
  const today = new Date().toISOString().slice(0, 10);
  const [merchant, setMerchant] = useState("");
  const [accountId, setAccountId] = useState(store.accounts[0]?.id ?? "");
  const [categoryId, setCategoryId] = useState(
    store.categories.find((c) => c.group === "spending")?.id ?? store.categories[0]?.id ?? "",
  );
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today);

  function submit() {
    const parsed = Number.parseFloat(amount);
    if (!merchant || Number.isNaN(parsed) || !accountId) return;
    actions.addTransaction({
      accountId,
      date,
      merchant,
      description: merchant,
      amount: parsed,
      categoryId,
      reviewed: true,
      hidden: false,
    });
    onClose();
  }

  return (
    <div className="modal-shell" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-card">
        <header>
          <p className="modal-kicker">New transaction</p>
          <h2>Log an expense or income</h2>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Close">×</button>
        </header>
        <div className="account-form">
          <label>
            <span>Merchant</span>
            <input value={merchant} onChange={(event) => setMerchant(event.target.value)} autoFocus />
          </label>
          <div className="form-row">
            <label>
              <span>Amount (negative for expense)</span>
              <input value={amount} inputMode="decimal" onChange={(event) => setAmount(event.target.value)} placeholder="-42.18" />
            </label>
            <label>
              <span>Date</span>
              <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </label>
          </div>
          <div className="form-row">
            <label>
              <span>Account</span>
              <select value={accountId} onChange={(event) => setAccountId(event.target.value)}>
                {store.accounts.map((account) => (
                  <option key={account.id} value={account.id}>{account.name}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Category</span>
              <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
                {store.categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="button" className="btn-primary" onClick={submit}>Save transaction</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function hexToBg(hex: string) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, 0.12)`;
}
