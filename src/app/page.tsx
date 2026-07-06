import Link from "next/link";
import { AppScreenshot } from "@/components/app-screenshot";
import { FeatureTabs } from "@/components/feature-tabs";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Testimonials } from "@/components/testimonials";

const featureBlocks: Array<{
  id?: string;
  label: string;
  title: string;
  copy: string;
  variant: "cashflow" | "accounts" | "transactions" | "recurring" | "reports" | "goals" | "budget";
  reverse?: boolean;
}> = [
  {
    id: "couples",
    label: "Net Worth",
    title: "All your accounts, in one place",
    copy: "Connect all your bank accounts, credit cards, loans, real estate, and investments to see your entire financial picture in one place. When you and your partner both sync your accounts, you’ll get a shared view of your finances,making it easier to stay aligned and plan together.",
    variant: "accounts",
  },
  {
    label: "Transactions",
    title: "Every transaction in one list",
    copy: "Pebble brings all your transactions into one clean, searchable list,no more jumping between apps or bank websites. You can mark transactions as reviewed to stay on top of your spending and quickly spot anything unexpected.",
    variant: "transactions",
    reverse: true,
  },
  {
    label: "Recurring",
    title: "Take control of your subscriptions",
    copy: "Pebble automatically detects your recurring subscriptions,like streaming services, gyms, or app memberships,so you never lose track of what you’re paying for. It’s an easy way to spot forgotten charges and take control of your monthly spending.",
    variant: "recurring",
  },
  {
    label: "Reports",
    title: "Visualize the flow of money",
    copy: "Dive deep into your finances with customizable charts that reveal where your money’s going. Whether you're tracking spending trends, income, or net worth over time, reports help you turn raw data into insights you can act on.",
    variant: "reports",
    reverse: true,
  },
  {
    label: "Goals",
    title: "Your goals, on track",
    copy: "Create a clear plan to save for what matters,whether it’s a home, a vacation, or a rainy day fund. Set targets, track your progress, and stay motivated as you watch your savings grow over time.",
    variant: "goals",
  },
];

const press = [
  {
    quote:
      "Pebble is the best budgeting app for anyone looking to cut expenses and increase savings,especially couples or families.",
    source: "Wall Street Journal",
    title: "The 5 Best Budgeting Apps to Make Managing Your Money Easier",
  },
  {
    quote:
      "My top pick? Pebble. It provides everything you need to manage your personal finances.",
    source: "ZDNET",
    title: "I tested the best Mint alternatives, and this is my preferred money app",
  },
  {
    quote:
      "It’s like if someone took notes on what my partner and my dreams are for a budgeting app and made them come true.",
    source: "Elite Daily",
    title: "I Tried 5 Budgeting Apps For Couples & Found My $-Saving Holy Grail",
  },
  {
    quote:
      "We like Pebble because you can customize your dashboard, choosing what you want to see and what you don’t.",
    source: "Forbes",
    title: "Best Budgeting Apps",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <section className="hero">
          <div className="container hero-inner">
            <Reveal>
              <p className="hero-eyebrow">What is Pebble?</p>
            </Reveal>
            <Reveal delay={60}>
              <h1 className="display-title">Your home base for money clarity</h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="hero-copy">
                Pebble simplifies finances by bringing all your accounts together into one clear view. Always know
                where your money is and where it&apos;s going, achieve your goals quicker, and collaborate with your
                partner or professional at no extra cost.
              </p>
            </Reveal>
            <Reveal delay={180} className="hero-screenshot-wrap">
              <AppScreenshot variant="cashflow" />
            </Reveal>
          </div>
        </section>

        <FeatureTabs />

        {featureBlocks.map((block) => (
          <section
            key={block.label}
            id={block.id}
            className={`split-section${block.reverse ? " reverse" : ""}`}
          >
            <div className="container split-grid">
              <Reveal className="split-copy">
                <p className="split-label">{block.label}</p>
                <h2>{block.title}</h2>
                <p>{block.copy}</p>
                <Link className="text-link" href="/signup">
                  Learn more →
                </Link>
              </Reveal>
              <Reveal className="split-visual" delay={80}>
                <AppScreenshot variant={block.variant} />
              </Reveal>
            </div>
          </section>
        ))}

        <section className="apps-section" id="download">
          <div className="container split-grid">
            <Reveal className="split-copy">
              <p className="split-label">Apps</p>
              <h2>On every device, always in sync</h2>
              <p>
                Pebble works seamlessly across web, iOS, and Android,so you can check in on your money anytime,
                anywhere. Whether you&apos;re planning on a laptop or reviewing your budget on the go, your finances
                are always in sync and ready when you are.
              </p>
              <div className="store-buttons">
                <span className="store-btn">
                  <span className="store-pre">Download on the</span>
                  <strong>App Store</strong>
                </span>
                <span className="store-btn">
                  <span className="store-pre">Get it on</span>
                  <strong>Google Play</strong>
                </span>
              </div>
            </Reveal>
            <Reveal className="split-visual phone-mock" delay={80}>
              <div className="phone-frame">
                <div className="phone-screen">
                  <div className="phone-status" />
                  <div className="phone-card">
                    <span>NET WORTH</span>
                    <strong>$428,600</strong>
                    <small>▲ +$2,184 this month</small>
                  </div>
                  <div className="phone-grid">
                    <div>
                      <span>Income</span>
                      <strong>$8,200</strong>
                    </div>
                    <div>
                      <span>Spend</span>
                      <strong>$2,833</strong>
                    </div>
                    <div>
                      <span>Saved</span>
                      <strong>37%</strong>
                    </div>
                  </div>
                  <div className="phone-rows">
                    <div>
                      <span className="row-icon" style={{ background: "#7BB8B0" }} />
                      <div>
                        <strong>Whole Foods</strong>
                        <span>Groceries</span>
                      </div>
                      <strong className="row-amount down">-$142</strong>
                    </div>
                    <div>
                      <span className="row-icon" style={{ background: "#F0AA3B" }} />
                      <div>
                        <strong>Payroll</strong>
                        <span>Income</span>
                      </div>
                      <strong className="row-amount up">+$4,200</strong>
                    </div>
                    <div>
                      <span className="row-icon" style={{ background: "#C7B6E2" }} />
                      <div>
                        <strong>Vanguard</strong>
                        <span>Investing</span>
                      </div>
                      <strong className="row-amount down">-$1,550</strong>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="sync-section">
          <div className="container split-grid reverse-mobile">
            <Reveal className="split-visual">
              <div className="sync-cloud">
                <div className="sync-center">
                  <strong>13,000+</strong>
                  <span>financial institutions</span>
                </div>
                {["Chase", "Vanguard", "Amex", "Fidelity", "Wells Fargo", "Schwab", "Capital One", "Citi"].map((name, idx) => (
                  <span key={name} className={`sync-pill pill-${idx}`}>
                    {name}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal className="split-copy" delay={60}>
              <p className="split-label">Syncing</p>
              <h2>Best-in-class data connectivity</h2>
              <p>
                Pebble syncs with multiple financial data providers, more than other apps, to connect with 13,000+
                financial institutions and keep them in sync.
              </p>
            </Reveal>
          </div>
        </section>

        <Testimonials />

        <section className="press-section">
          <div className="container press-grid">
            {press.map((item, index) => (
              <Reveal as="article" className="press-card" key={item.source} delay={index * 80}>
                <h3>&ldquo;{item.quote}&rdquo;</h3>
                <div className="press-source">
                  <strong>{item.source}</strong>
                  <span>{item.title}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="community-section" id="professionals">
          <div className="container">
            <Reveal>
              <h2 className="display-title small center">Community resources</h2>
            </Reveal>
            <div className="community-grid">
              <Reveal as="article" className="community-card" delay={60}>
                <h3>Reddit Community</h3>
                <p>
                  Join our growing community of 30,000+ Redditors. Ask questions and share feedback on what we&apos;re
                  building.
                </p>
                <Link href="/signup">r/pebblemoney →</Link>
              </Reveal>
              <Reveal as="article" className="community-card" delay={120}>
                <h3>Our Blog</h3>
                <p>
                  We share expert insights and data-backed research that helps you with your money questions whether
                  big or small.
                </p>
                <Link href="/signup">Read now →</Link>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="pricing-section" id="pricing">
          <div className="container narrow center">
            <Reveal>
              <p className="hero-eyebrow">Pricing</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-title">Try Pebble free for 7 days</h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="hero-copy">
                See and manage your finances all in one place. No ads and best-in-class connectivity. Collaborate with
                your partner or advisor at no extra cost.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <Link className="btn-primary btn-large" href="/signup">
                View pricing
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
