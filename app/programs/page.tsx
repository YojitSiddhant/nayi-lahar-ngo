import Link from "next/link";
import { PageShell } from "../components";
import {
  careerAreas,
  educationFeatures,
  workshopFocus,
} from "../site-data";

const programHighlights = [
  {
    label: "3 Tracks",
    text: "Education-4-You, English4You, and Project Sameer work together to support learning, growth, and community responsibility.",
  },
  {
    label: "Partner-backed Delivery",
    text: "Education-4-You is currently running in Himachal Pradesh with JSW Foundation support and has also shown delivery capability in Rajasthan and Maharashtra with Rotary International support.",
  },
  {
    label: "Long-Term Value",
    text: "The focus is not short-term activity. It is durable educational support, confidence building, and community participation.",
  },
];

const quickStats = [
  { value: "3", label: "Program Streams" },
  { value: "5", label: "Classes per Week" },
  { value: "1", label: "Shared Mission" },
];

const programTracks = [
  {
    title: "Education-4-You",
    meta: "Flagship initiative",
    text: "A structured learning program aligned with SDG 4 and built around measurable progress, teacher support, and student development.",
  },
  {
    title: "English4You (Online)",
    meta: "Flexible learning",
    text: "A subsidized online English model for students who need accessible, guided, and confidence-focused language learning.",
  },
  {
    title: "Project Sameer",
    meta: "Environmental action",
    text: "A community-led initiative focused on tree plantation, awareness, and youth participation in environmental responsibility.",
  },
];

export default function ProgramsPage() {
  return (
    <PageShell>
      <div className="programs-page">
        <section className="hero hero-premium programs-hero">
          <div className="hero-copy hero-premium-copy programs-hero-copy">
            <div className="programs-hero-body">
              <p className="eyebrow">Our Programs</p>
              <h1>Three program tracks with practical impact.</h1>
              <p className="hero-text programs-hero-text">
                Nayi Lahar runs three major initiatives: Education-4-You,
                English4You (Online), and Project Sameer. Each one is designed to
                create visible value through learning support, confidence
                building, and community action.
              </p>

              <div className="hero-actions">
                <Link href="/donate" className="button button-solid">
                  Support the Mission
                </Link>
                <Link href="/contact" className="button button-outline">
                  Talk to the Team
                </Link>
              </div>
            </div>

            <div className="hero-stat-grid programs-stat-grid programs-hero-footer">
              {quickStats.map((stat) => (
                <article className="hero-stat-card" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>

          <aside className="hero-showcase programs-showcase">
            <div className="hero-showcase-top">
              <span className="panel-badge">Program Snapshot</span>
              <p className="hero-showcase-kicker">
                The programs are built to stay usable, relevant, and grounded
                in what students and communities actually need.
              </p>
            </div>

            <div className="showcase-stack">
              {programTracks.map((item, index) => (
                <article className="showcase-card" key={item.title}>
                  <span className="showcase-card-index" aria-hidden="true" />
                  <div>
                    <h3>{`0${index + 1}`}</h3>
                    <p className="programs-showcase-meta">{item.meta}</p>
                    <p className="programs-showcase-title">{item.title}</p>
                    <p className="programs-showcase-text">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="hero-showcase-note">
              <span>Shared Focus</span>
              <p>
                Every program is shaped around access, consistency, and
                meaningful long-term development.
              </p>
            </div>
          </aside>
        </section>

        <section className="section-grid premium-highlights programs-highlights">
          {programHighlights.map((item) => (
            <article className="info-card premium-info-card" key={item.label}>
              <p className="card-label">{item.label}</p>
              <p>{item.text}</p>
            </article>
          ))}
        </section>

        <section className="section-block premium-section-block">
          <div className="section-heading premium-section-heading">
            <p className="eyebrow">Explore the Programs</p>
            <h2>Each initiative has its own role, but all three move in one direction.</h2>
            <p className="page-copy">
              Together, the programs support academic learning, communication
              skills, personal growth, and environmental responsibility.
            </p>
          </div>

          <div className="feature-grid premium-feature-grid">
            {programTracks.map((item) => (
              <article className="feature-card premium-feature-card" key={item.title}>
                <p className="feature-meta">{item.meta}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="feature-arrow">Program overview</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block premium-section-block programs-detail-section">
          <div className="section-heading premium-section-heading">
            <p className="eyebrow">Education-4-You</p>
            <h2>The flagship program built around structure, support, and measurable progress.</h2>
            <p className="page-copy">
              Education-4-You aligns with SDG 4 and follows a practical SMART
              framework so learning outcomes stay intentional and trackable.
            </p>
          </div>

          <div className="feature-grid premium-feature-grid programs-detail-grid">
            <article className="feature-card premium-feature-card programs-detail-card">
              <p className="feature-meta">SMART Framework</p>
              <h3>Goal-Oriented Delivery</h3>
              <ul className="programs-list">
                <li>Specific objectives for learning outcomes and access</li>
                <li>Measurable progress through indicators and performance</li>
                <li>Achievable targets within support systems</li>
                <li>Relevant action against current educational gaps</li>
                <li>Timebound implementation and evaluation</li>
              </ul>
            </article>

            <article className="feature-card premium-feature-card programs-detail-card">
              <p className="feature-meta">Key Features</p>
              <h3>Learning Support</h3>
              <ul className="programs-list">
                {educationFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>

            <article className="feature-card premium-feature-card programs-detail-card">
              <p className="feature-meta">Program Segments</p>
              <h3>Core Components</h3>
              <ul className="programs-list">
                <li>Regular English classes</li>
                <li>Holistic development workshops</li>
                <li>Psychometric assessment</li>
                <li>Career guidance program</li>
                <li>Structured worksheets and progress tracking</li>
                <li>Guided student interaction and doubt-clearing</li>
                <li>Confidence building through regular participation</li>
              </ul>
            </article>
            <article className="feature-card premium-feature-card programs-detail-card">
              <p className="feature-meta">Regular English Classes</p>
              <h3>Consistency in learning</h3>
              <ul className="programs-list">
                <li>Five days a week for consistency</li>
                <li>Grammar, vocabulary, and daily-use English</li>
                <li>Worksheet practice in every class</li>
                <li>Doubt-clearing through teacher-student interaction</li>
              </ul>
            </article>

            <article className="feature-card premium-feature-card programs-detail-card">
              <p className="feature-meta">Holistic Development</p>
              <h3>Workshops for growth</h3>
              <ul className="programs-list">
                <li>60 to 90 minute workshops conducted twice a week</li>
                {workshopFocus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                <li>Corporate employees and volunteers can also mentor students in these sessions</li>
              </ul>
            </article>

            <article className="feature-card premium-feature-card programs-detail-card">
              <p className="feature-meta">Psychometric Assessment</p>
              <h3>Understanding learner profiles</h3>
              <ul className="programs-list">
                <li>Assessment of cognitive abilities and learning styles</li>
                <li>Insights into personality traits, aptitudes, and interests</li>
                <li>Helps teachers and parents guide students toward suitable career paths</li>
              </ul>
            </article>

            <article className="feature-card premium-feature-card programs-detail-card">
              <p className="feature-meta">Career Guidance</p>
              <h3>Direction and exposure</h3>
              <ul className="programs-list">
                {careerAreas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="feature-card premium-feature-card programs-detail-card programs-online-card">
              <p className="feature-meta">English4You (Online)</p>
              <h3>Flexible digital support</h3>
              <ul className="programs-list">
                <li>Mode: Online</li>
                <li>Frequency: 5 days per week</li>
                <li>Duration: 40 minutes per class</li>
                <li>25 minutes teaching and 15 minutes interaction</li>
                <li>Fee: Rs. 300 per month with substantial subsidy support</li>
                <li>Confidence-focused support for remote learners</li>
                <li>Accessible learning for students with limited resources</li>
              </ul>
            </article>

            <article className="feature-card premium-feature-card programs-detail-card programs-online-card">
              <p className="feature-meta">Teaching Method</p>
              <h3>Interactive delivery</h3>
              <ul className="programs-list">
                <li>PowerPoint presentations</li>
                <li>Educational videos</li>
                <li>Daily worksheets</li>
                <li>Live doubt-clearing and confidence building</li>
                <li>Structured explanation with practical examples</li>
                <li>Regular interaction to improve participation</li>
              </ul>
            </article>

            <article className="feature-card premium-feature-card programs-detail-card programs-sameer-card">
              <p className="feature-meta">Project Sameer</p>
              <h3>Environmental action</h3>
              <ul className="programs-list">
                <li>Tree plantation drives in schools, villages, and cities</li>
                <li>Student and youth participation in plant care</li>
                <li>Environmental awareness sessions</li>
                <li>Community campaigns promoting one person, one tree</li>
                <li>Improved air quality and stronger community engagement</li>
                <li>Long-term environmental stewardship for future generations</li>
              </ul>
            </article>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
