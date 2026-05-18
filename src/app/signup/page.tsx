"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { PebbleLogo } from "@/components/pebble-logo";

export default function SignUpPage() {
  const router = useRouter();
  const { actions } = useStore();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Tell us your first name");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Enter a valid email address");
      return;
    }
    actions.signUp(email, name);
    router.push("/app");
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <Link href="/" className="auth-brand">
          <PebbleLogo height={28} />
        </Link>
        <h1>Get started with Pebble</h1>
        <p className="auth-sub">7 days free, then continue with one simple plan.</p>
        <form onSubmit={onSubmit}>
          <label>
            <span>Your name</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Alex"
              autoComplete="given-name"
              autoFocus
            />
          </label>
          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="btn-primary btn-large auth-submit">
            Create account
          </button>
        </form>
        <p className="auth-foot">
          Already have an account? <Link href="/signin">Sign in</Link>
        </p>
        <p className="auth-fine">
          Demo mode: no real bank credentials needed. Data is stored locally on this device.
        </p>
      </div>
    </div>
  );
}
