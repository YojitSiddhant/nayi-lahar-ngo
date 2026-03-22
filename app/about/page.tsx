import Link from "next/link";
import { PageShell } from "../components";

const pillars = [
  {
    label: "Education First",
    text: "Nayi Lahar treats education as the foundation for confidence, independence, and long-term opportunity.",
  },
  {
    label: "Whole-Person Growth",
    text: "The work supports intellectual, social, emotional, and practical development instead of focusing only on marks.",
  },
  {
    label: "Community Relevance",
    text: "Programs are shaped around what children, families, and local communities can genuinely use and sustain.",
  },
];

const strengths = [
  "Founded by educators and professionals committed to social impact",
  "Built around practical learning, youth development, and environmental responsibility",
  "Designed to connect classroom support with confidence, awareness, and action",
];

const approach = [
  {
    title: "Professional Foundation",
    text: "The organization brings together professors, teachers, counsellors, and working professionals who contribute real field knowledge and practical guidance.",
    meta: "Who drives the work",
  },
  {
    title: "Integrated Learning Model",
    text: "Nayi Lahar links structured academic support with life skills, career awareness, and community values so growth remains balanced and durable.",
    meta: "How the model works",
  },
  {
    title: "Long-Term Community Value",
    text: "The goal is not short-term visibility. It is to help build educated, skilled, socially aware, and environmentally responsible young people.",
    meta: "Why it matters",
  },
];

const stats = [
  { value: "4+", label: "States Connected" },
  { value: "3", label: "Core Program Streams" },
  { value: "1", label: "Shared Mission" },
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className="about-page">
        <section className="hero hero-premium about-hero">
          <div className="hero-copy hero-premium-copy about-hero-copy">
            <p className="eyebrow">About Nayi Lahar</p>
            <h1>Built by professionals who chose to give back.</h1>
            <p className="hero-text about-hero-text">
              Nayi Lahar was established by committed professionals and educators
              who wanted to bridge educational gaps, empower youth, and promote
              environmental sustainability through meaningful local action.
            </p>

            <div className="hero-actions">
              <Link href="/programs" className="button button-solid">
                Explore Programs
              </Link>
              <Link href="/contact" className="button button-outline">
                Connect With Us
              </Link>
            </div>

            <div className="hero-stat-grid about-stat-grid">
              {stats.map((stat) => (
                <article className="hero-stat-card" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>

          <aside className="hero-showcase about-showcase">
            <div className="hero-showcase-top">
              <span className="panel-badge">What Defines Us</span>
              <p className="hero-showcase-kicker">
                The NGO is built on the belief that education should strengthen
                knowledge, confidence, responsibility, and the ability to
                participate fully in community life.
              </p>
            </div>

            <div className="showcase-stack">
              {strengths.map((item, index) => (
                <article className="showcase-card" key={item}>
                  <span className="showcase-card-index" aria-hidden="true" />
                  <div>
                    <h3>{`0${index + 1}`}</h3>
                    <p>{item}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="hero-showcase-note">
              <span>Core Direction</span>
              <p>
                Every initiative is meant to create empowered youth who are
                educated, socially conscious, and environmentally responsible.
              </p>
            </div>
          </aside>
        </section>

        <section className="section-grid premium-highlights about-pillars">
          {pillars.map((item) => (
            <article className="info-card premium-info-card" key={item.label}>
              <p className="card-label">{item.label}</p>
              <p>{item.text}</p>
            </article>
          ))}
        </section>

        <section className="section-block premium-section-block about-story-section">
          <div className="about-story-heading">
            <p className="eyebrow">Our Approach</p>
            <h2 className="about-story-title">
              One mission, shaped
              <br />
              through education,
              <br />
              guidance, and
              <br />
              community care.
            </h2>
            <p className="page-copy about-story-copy">
              Nayi Lahar combines structured learning, practical exposure, holistic development, career awareness, and environmental responsibility
              <br />
              so students can build both knowledge and confidence.
            </p>
          </div>

          <div className="feature-grid premium-feature-grid">
            {approach.map((item) => (
              <article className="feature-card premium-feature-card about-approach-card" key={item.title}>
                <p className="feature-meta">{item.meta}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="feature-arrow">Nayi Lahar approach</span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
