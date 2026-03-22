import Link from "next/link";
import { PageShell } from "../components";

const quickStats = [
  { value: "3", label: "Program Areas" },
  { value: "100%", label: "Community Focus" },
  { value: "1", label: "Shared Mission" },
];

const givingPaths = [
  {
    label: "Sponsor Education",
    title: "Sponsor a student's education",
    text: "Help children continue structured learning with academic support, guided classes, and dependable educational access.",
  },
  {
    label: "Workshops",
    title: "Support educational workshops",
    text: "Strengthen holistic development, mentoring sessions, confidence building, and practical learning opportunities.",
  },
  {
    label: "Plantation Drives",
    title: "Contribute to tree plantation drives",
    text: "Support environmental awareness, plantation efforts, and community participation that builds a greener future.",
  },
  {
    label: "Learning Resources",
    title: "Fund workbooks and learning materials",
    text: "Provide worksheets, workbooks, and classroom resources that help students practice consistently and progress with confidence.",
  },
];

const supportHighlights = [
  {
    title: "Direct to programs",
    text: "Support flows into practical education, youth development, and community-led environmental work.",
  },
  {
    title: "Visible local impact",
    text: "The focus stays on grounded action that people can recognize, access, and benefit from directly.",
  },
  {
    title: "Simple giving journey",
    text: "Keep outreach, contact, and payment access clear so visitors can decide and act without friction.",
  },
];

export default function DonatePage() {
  return (
    <PageShell>
      <div className="donate-page">
        <section className="hero hero-premium donate-hero">
          <div className="hero-copy hero-premium-copy donate-hero-copy">
            <p className="eyebrow">Donate / Support Us</p>
            <h1>Support meaningful work that stays close to the community.</h1>
            <p className="hero-text donate-hero-text">
              Your support can help transform lives through education and environmental initiatives. Every contribution helps create a brighter future for children and a greener planet.
            </p>

            <div className="hero-actions">
              <Link href="/contact" className="button button-solid">
                Contact for Giving
              </Link>
              <Link href="/programs" className="button button-outline">
                Explore Programs
              </Link>
            </div>

            <div className="hero-stat-grid donate-stat-grid">
              {quickStats.map((stat) => (
                <article className="hero-stat-card donate-stat-card" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>

          <aside className="hero-showcase donate-showcase">
            <div className="hero-showcase-top">
              <span className="panel-badge">Why Support Matters</span>
              <p className="hero-showcase-kicker">
                Donations help the organization stay practical, community-led,
                and consistent across every area of work.
              </p>
            </div>

            <div className="showcase-stack">
              {supportHighlights.map((item, index) => (
                <article className="showcase-card donate-showcase-card" key={item.title}>
                  <span className="showcase-card-index" aria-hidden="true" />
                  <div>
                    <h3>{`0${index + 1}`}</h3>
                    <p>{item.title}</p>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="hero-showcase-note">
              <span>Community First</span>
              <p>
                Giving stays connected to real needs instead of abstract
                fundraising language.
              </p>
            </div>
          </aside>
        </section>

        <section className="section-block premium-section-block donate-paths-section">
          <div className="section-heading premium-section-heading donate-section-heading">
            <p className="eyebrow">Giving Paths</p>
            <h2>Choose the kind of impact you want to support.</h2>
            <p className="page-copy">
              The giving areas remain clear and focused so visitors understand
              where support goes and why it matters.
            </p>
          </div>

          <div className="feature-grid premium-feature-grid donate-path-grid">
            {givingPaths.map((item) => (
              <article className="feature-card premium-feature-card donate-path-card" key={item.label}>
                <p className="feature-meta">{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="feature-arrow">Meaningful impact</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block premium-section-block donate-payment-section">
          <div className="donate-payment-layout">
            <div className="donate-payment-copy">
              <p className="eyebrow">Payment Access</p>
              <h2>Keep one direct payment option ready for fast support.</h2>
              <p className="page-copy">
                Scan the QR code to donate. Place your UPI details, QR code, or payment barcode here so supporters can act immediately without confusion.
              </p>
              <div className="donate-payment-actions">
                <Link href="/contact" className="button button-solid">
                  Share Payment QR
                </Link>
                <Link href="/team" className="button button-outline">
                  Meet the Team
                </Link>
              </div>
            </div>

            <div className="donate-payment-card">
              <div className="qr-placeholder donate-qr-placeholder">
                <span>Scan the QR Code to Donate</span>
                <p>Add the official UPI or payment QR code here for direct support.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
