import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PebbleLogo } from "./pebble-logo";

export function SiteHeader() {
  return (
    <>
      <div className="promo-bar">
        <p>
          Get 30% OFF your first year with code <strong>WELCOME</strong>
          <span aria-hidden="true">*</span>
        </p>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/">
            <PebbleLogo height={24} />
          </Link>
          <nav className="header-nav" aria-label="Primary">
            <button type="button" className="nav-with-caret">
              Features <ChevronDown size={14} />
            </button>
            <Link href="#couples">For Couples</Link>
            <Link href="#professionals">For Professionals</Link>
            <Link href="#pricing">Pricing</Link>
            <Link href="#download">Download</Link>
          </nav>
          <div className="header-actions">
            <Link className="sign-in" href="/signin">
              Sign in
            </Link>
            <Link className="sign-up" href="/signup">
              Sign up
            </Link>
          </div>
          <details className="mobile-nav">
            <summary aria-label="Open menu">Menu</summary>
            <div className="mobile-nav-panel">
              <Link href="#features">Features</Link>
              <Link href="#couples">For Couples</Link>
              <Link href="#professionals">For Professionals</Link>
              <Link href="#pricing">Pricing</Link>
              <Link href="#download">Download</Link>
              <Link href="/signin">Sign in</Link>
              <Link href="/signup">Sign up</Link>
            </div>
          </details>
        </div>
      </header>
    </>
  );
}
