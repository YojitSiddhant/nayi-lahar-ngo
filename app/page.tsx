import Link from "next/link";
import { FiAward, FiBriefcase, FiMapPin, FiUsers } from "react-icons/fi";
import CountUp from "./count-up";
import { PageShell } from "./components";
import HomeHeroSlider from "./home-hero-slider";
import { highlights } from "./site-data";
import TestimonialsSection from "./testimonials-section";

const pathways = [
  {
    title: "About Us",
    href: "/about",
    text: "Understand the people, values, and direction shaping Nayi Lahar.",
    meta: "Who we are",
  },
  {
    title: "Our Programs",
    href: "/programs",
    text: "Explore the three flagship initiatives and how each one creates practical impact.",
    meta: "What we do",
  },
  {
    title: "Donate",
    href: "/donate",
    text: "Support education, workshops, and environmental action through direct giving.",
    meta: "How to support",
  },
  {
    title: "Gallery",
    href: "/gallery",
    text: "See workshops, classroom moments, plantation drives, and student participation.",
    meta: "Visual stories",
  },
  {
    title: "Our Team",
    href: "/team",
    text: "Meet the professors, teachers, counsellors, and professionals behind the work.",
    meta: "People behind it",
  },
  {
    title: "Contact",
    href: "/contact",
    text: "Connect with the NGO for collaboration, support, or community outreach.",
    meta: "Reach us",
  },
];

const homeWelcomeCards = [
  {
    meta: "Education-4-You",
    title: "School-linked academic support with proven delivery",
    text:
      "The flagship Education-4-You program is currently running in Himachal Pradesh with the support of JSW Foundation, and has also delivered results in Rajasthan and Maharashtra with the support of Rotary International, alongside work in Karnataka.",
  },
  {
    meta: "English4You (Online)",
    title: "Affordable English learning with guided digital access",
    text:
      "English4You supports students who prefer online learning or face resource limitations at home. Regular grammar-focused sessions, worksheets, presentations, and teacher interaction help learners build confidence at a subsidized fee.",
  },
  {
    meta: "Project Sameer",
    title: "Environmental action rooted in awareness and participation",
    text:
      "Project Sameer combines tree plantation drives with long-term environmental awareness so students, schools, and communities build a practical culture of environmental responsibility.",
  },
];

const impactStats = [
  {
    value: 10,
    suffix: "+",
    label: "Years of Community Commitment",
    icon: FiAward,
  },
  {
    value: 500,
    suffix: "+",
    label: "Learning Sessions and Workshops",
    icon: FiBriefcase,
  },
  {
    value: 15,
    suffix: "+",
    label: "Community Touchpoints Reached",
    icon: FiMapPin,
  },
  {
    value: 300,
    suffix: "+",
    label: "Students and Families Engaged",
    icon: FiUsers,
  },
];

export default function Home() {
  return (
    <PageShell>
      <HomeHeroSlider />

      <section className="section-grid premium-highlights">
        {highlights.map((item) => (
          <article className="info-card premium-info-card" key={item.label}>
            <p className="card-label">{item.label}</p>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section className="section-block premium-section-block home-welcome-section">
        <div className="section-heading premium-section-heading home-welcome-heading">
          <p className="eyebrow">Welcome to Nayi Lahar</p>
          <h2>A registered non-profit society focused on education and environmental awareness.</h2>
          <p className="page-copy home-welcome-copy">
            Nayi Lahar - A New Journey is a non-profit society registered under the Societies Registration Act, 1860. The organization is managed by dedicated educationists and professionals who believe education and environmental awareness can transform communities and empower future generations.
          </p>
          <p className="page-copy home-welcome-copy">
            Our education programs are designed to support holistic growth while promoting environmental responsibility through the Sameer initiative.
          </p>
        </div>
        <div className="feature-grid premium-feature-grid">
          {homeWelcomeCards.map((item) => (
            <article className="feature-card premium-feature-card home-welcome-card" key={item.meta}>
              <p className="feature-meta">{item.meta}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block premium-section-block">
        <div className="section-heading premium-section-heading home-explore-heading">
          <p className="eyebrow">Explore the Website</p>
          <h2>A proper site structure, not one long page.</h2>
          <p className="page-copy">
            Each section has its own place so visitors can move through the NGO,
            the programs, and the support options with clarity.
          </p>
        </div>
        <div className="feature-grid premium-feature-grid">
          {pathways.map((item) => (
            <Link className="feature-card premium-feature-card" key={item.href} href={item.href}>
              <p className="feature-meta">{item.meta}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="feature-arrow">View section</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-impact-strip" aria-label="Impact highlights">
        <div className="home-impact-grid">
          {impactStats.map((item) => {
            const Icon = item.icon;

            return (
              <article className="home-impact-card" key={item.label}>
                <span className="home-impact-icon" aria-hidden="true">
                  <Icon />
                </span>
                <strong>
                  <CountUp value={item.value} suffix={item.suffix} />
                </strong>
                <p>{item.label}</p>
              </article>
            );
          })}
        </div>
      </section>

      <TestimonialsSection />
    </PageShell>
  );
}
