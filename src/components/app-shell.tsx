"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  BarChart3,
  Bell,
  CircleDollarSign,
  LayoutDashboard,
  LineChart,
  LogOut,
  Receipt,
  Repeat,
  Search,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { PebbleLogo } from "./pebble-logo";

const NAV = [
  { href: "/app", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/app/accounts", icon: Wallet, label: "Accounts" },
  { href: "/app/transactions", icon: Receipt, label: "Transactions" },
  { href: "/app/cash-flow", icon: TrendingUp, label: "Cash Flow" },
  { href: "/app/reports", icon: BarChart3, label: "Reports" },
  { href: "/app/budget", icon: CircleDollarSign, label: "Budget" },
  { href: "/app/recurring", icon: Repeat, label: "Recurring" },
  { href: "/app/goals", icon: Target, label: "Goals" },
  { href: "/app/investments", icon: LineChart, label: "Investments" },
  { href: "/app/advice", icon: Sparkles, label: "Advice" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { store, loading, actions } = useStore();

  useEffect(() => {
    if (!loading && !store.user) {
      router.replace("/signin");
    }
  }, [loading, store.user, router]);

  if (loading || !store.user) {
    return (
      <div className="app-loading">
        <PebbleLogo height={28} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="app-sidebar-brand">
          <Link href="/app">
            <PebbleLogo height={24} />
          </Link>
        </div>
        <nav>
          {NAV.map((item) => {
            const active =
              item.href === "/app"
                ? pathname === "/app"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item ${active ? "active" : ""}`.trim()}
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="app-sidebar-foot">
          <div className="account-pill">
            <div className="avatar">{initial(store.user.name)}</div>
            <div>
              <strong>{store.user.name}</strong>
              <span>{store.user.email}</span>
            </div>
          </div>
          <button
            type="button"
            className="signout-btn"
            onClick={() => {
              actions.signOut();
              router.replace("/");
            }}
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>
      <div className="app-main">
        <header className="app-topbar">
          <div className="topbar-search">
            <Search size={14} />
            <input placeholder="Search transactions, accounts, categories…" />
            <kbd>⌘K</kbd>
          </div>
          <div className="topbar-actions">
            <button type="button" className="icon-btn" aria-label="Notifications">
              <Bell size={16} />
            </button>
            <button type="button" className="icon-btn" aria-label="Settings">
              <Settings size={16} />
            </button>
          </div>
        </header>
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}

function initial(name: string) {
  return name
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
