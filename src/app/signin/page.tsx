"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { PebbleLogo } from "@/components/pebble-logo";

export default function SignInPage() {
  const router = useRouter();
  const { actions } = useStore();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Enter a valid email address");
      return;
    }
    actions.signIn(email);
    router.push("/app");
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <Link href="/" className="auth-brand">
          <PebbleLogo height={28} />
        </Link>
        <h1>Welcome back</h1>
        <p className="auth-sub">Sign in to manage your money in one place.</p>
        <form onSubmit={onSubmit}>
          <label>
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              autoFocus
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="btn-primary btn-large auth-submit">
            Sign in
          </button>
        </form>
        <p className="auth-foot">
          New to Pebble? <Link href="/signup">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
