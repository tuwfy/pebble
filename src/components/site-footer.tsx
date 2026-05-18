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
        <Link className="btn-primary btn-large" href="/signup">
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
            <Link href="/signup">YNAB</Link>
            <Link href="/signup">Simplifi</Link>
            <Link href="/signup">Credit Karma</Link>
            <Link href="/signup">Mint</Link>
          </div>
          <div>
            <h4>Calculators</h4>
            <Link href="/signup">Financial Health</Link>
            <Link href="/signup">Debt Payoff</Link>
            <Link href="/signup">Mortgage</Link>
          </div>
          <div>
            <h4>Resources</h4>
            <Link href="/signup">What&apos;s New</Link>
            <Link href="/signup">Bank Connections</Link>
            <Link href="/signup">Professional Directory</Link>
            <Link href="/signup">Pebble in Canada</Link>
            <Link href="/signup">Terms of Use</Link>
            <Link href="/signup">Privacy Policy</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/signup">Blog</Link>
            <Link href="/signup">About</Link>
            <Link href="/signup">Careers</Link>
            <Link href="/signup">Press</Link>
            <Link href="/signup">Partnerships</Link>
            <Link href="/signup">Privacy and Security</Link>
          </div>
          <div>
            <h4>Support</h4>
            <Link href="/signup">Help Center</Link>
            <Link href="/signup">System Health</Link>
            <Link href="/signup">Contact</Link>
            <Link href="/signup">Cookie Preferences</Link>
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
