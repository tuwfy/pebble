"use client";

import { useState } from "react";
import { AppScreenshot } from "./app-screenshot";

const tabs = [
  {
    id: "track" as const,
    label: "Track",
    title: "Know where you stand",
    copy: "From your net worth to day-to-day spending and cash flow, feel confident about where you’re at.",
    variant: "accounts" as const,
  },
  {
    id: "budget" as const,
    label: "Budget",
    title: "Budgeting that fits your life",
    copy: "Create a budget that flexes to your needs — and not the other way around — so you can stay focused on the things that matter most.",
    variant: "budget" as const,
  },
  {
    id: "collaborate" as const,
    label: "Collaborate",
    title: "Make smart money moves together",
    copy: "Invite your partner to see your full picture, budget together, and reach your goals faster (and with more high fives).",
    variant: "transactions" as const,
  },
  {
    id: "plan" as const,
    label: "Plan",
    title: "Set goals (and crush them)",
    copy: "From planning a vacation to a home remodel — track your goals and adjust your cash flow to make sure you stick the landing.",
    variant: "goals" as const,
  },
];

export function FeatureTabs() {
  const [activeId, setActiveId] = useState<(typeof tabs)[number]["id"]>("track");
  const current = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <section className="feature-tabs-section" id="features">
      <div className="container narrow center">
        <h2 className="section-title">Everything you need, all in one app</h2>
        <p className="section-lead">
          Connect your accounts and Pebble will do the heavy lifting to categorize your finances. From there, you can
          track, budget, collaborate, and set goals specific to you.
        </p>
      </div>
      <div className="container">
        <div className="tab-list" role="tablist" aria-label="Pebble features">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeId === tab.id}
              className={activeId === tab.id ? "active" : ""}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="tab-panel">
          <div className="tab-copy" key={`copy-${current.id}`}>
            <p className="split-label">{current.label}</p>
            <h3>{current.title}</h3>
            <p>{current.copy}</p>
            <a className="text-link" href="/signup">
              Learn more →
            </a>
          </div>
          <div className="tab-visual" key={`visual-${current.id}`}>
            <AppScreenshot variant={current.variant} />
          </div>
        </div>
      </div>
    </section>
  );
}
