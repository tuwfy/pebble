import Link from "next/link";
import { PebbleLogo } from "./pebble-logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container final-cta-inner">
        <h2 className="display-title">
          Track, budget, and feel good
          <br />
          about your money with Pebble
          <br />
          in your corner.
        </h2>
        <Link className="btn-primary btn-large" href="/demo">
          Get started today
        </Link>
      </div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <PebbleLogo height={26} />
        </div>
        <div className="footer-columns">
          <div>
            <h4>Features</h4>
            <Link href="#features">Tracking</Link>
            <Link href="#features">Budgeting</Link>
            <Link href="#features">Planning</Link>
          </div>
          <div>
            <h4>Compare</h4>
            <Link href="/demo">YNAB</Link>
            <Link href="/demo">Simplifi</Link>
            <Link href="/demo">Credit Karma</Link>
            <Link href="/demo">Mint</Link>
          </div>
          <div>
            <h4>Calculators</h4>
            <Link href="/demo">Financial Health</Link>
            <Link href="/demo">Debt Payoff</Link>
            <Link href="/demo">Mortgage</Link>
          </div>
          <div>
            <h4>Resources</h4>
            <Link href="/demo">What&apos;s New</Link>
            <Link href="/demo">Bank Connections</Link>
            <Link href="/demo">Professional Directory</Link>
            <Link href="/demo">Pebble in Canada</Link>
            <Link href="/demo">Terms of Use</Link>
            <Link href="/demo">Privacy Policy</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/demo">Blog</Link>
            <Link href="/demo">About</Link>
            <Link href="/demo">Careers</Link>
            <Link href="/demo">Press</Link>
            <Link href="/demo">Partnerships</Link>
            <Link href="/demo">Privacy and Security</Link>
          </div>
          <div>
            <h4>Support</h4>
            <Link href="/demo">Help Center</Link>
            <Link href="/demo">System Health</Link>
            <Link href="/demo">Contact</Link>
            <Link href="/demo">Cookie Preferences</Link>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>Copyright © {new Date().getFullYear()} Pebble, Inc. All rights reserved.</p>
        <p className="fine-print">
          *Discount offer is for new users only and cannot be combined with other offers. Valid for annual plan only.
          Redeemable on web checkout only. The code may expire or be deactivated at any time.
        </p>
      </div>
    </footer>
  );
}
