"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "Education / Youth Development / Community Action",
    title: "Building brighter futures through learning and local action.",
    text:
      "Nayi Lahar supports children and communities with practical education programs, English learning access, and environmental initiatives that create visible impact.",
    primaryCta: { href: "/programs", label: "Explore Programs" },
    secondaryCta: { href: "/donate", label: "Support the Mission" },
    phone: "966 74 67776",
    accent: "Education-led programs designed for continuity and confidence.",
    stats: [
      { value: "4+", label: "States Reached" },
      { value: "3", label: "Flagship Programs" },
      { value: "24/7", label: "Community Commitment" },
    ],
    bullets: [
      "Structured support for foundational and school-linked learning",
      "Accessible English learning for stronger confidence and communication",
      "Environmental awareness and plantation-led community participation",
    ],
    themeClass: "home-slider-theme-education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80",
  },
  {
    eyebrow: "Education-4-You / English4You / Project Sameer",
    title: "Programs shaped around what communities can actually use.",
    text:
      "The NGO combines classroom support, language learning, and grassroots environmental work so every initiative stays relevant, local, and measurable.",
    primaryCta: { href: "/about", label: "About Nayi Lahar" },
    secondaryCta: { href: "/contact", label: "Connect With Us" },
    phone: "888 89 96994",
    accent: "A focused model that links education, confidence, and responsibility.",
    stats: [
      { value: "100%", label: "Community-Centred" },
      { value: "3", label: "Core Focus Areas" },
      { value: "1", label: "Shared Mission" },
    ],
    bullets: [
      "Teacher- and mentor-supported student guidance",
      "Programs that stay practical instead of purely theoretical",
      "Work designed with long-term local engagement in mind",
    ],
    themeClass: "home-slider-theme-community",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80",
  },
  {
    eyebrow: "NGO / Outreach / Partnership",
    title: "A homepage that speaks with clarity, trust, and momentum.",
    text:
      "From the first screen, visitors should understand what Nayi Lahar does, who it serves, and how they can support or collaborate with the work.",
    primaryCta: { href: "/gallery", label: "View Gallery" },
    secondaryCta: { href: "/team", label: "Meet the Team" },
    phone: "966 74 67776",
    accent: "Clearer communication helps programs, partners, and donors align faster.",
    stats: [
      { value: "1", label: "Clear Story" },
      { value: "6", label: "Key Website Sections" },
      { value: "Long-Term", label: "Potential Impact" },
    ],
    bullets: [
      "Stronger messaging for supporters and collaborators",
      "A cleaner first impression for schools, donors, and communities",
      "A premium homepage experience without losing the NGO identity",
    ],
    themeClass: "home-slider-theme-trust",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function HomeHeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = slides[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  return (
    <section className={`home-slider ${activeSlide.themeClass}`}>
      <div className="home-slider-media" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`home-slider-image${index === activeIndex ? " home-slider-image-active" : ""}`}
            style={{ backgroundImage: `url("${slide.image}")` }}
          />
        ))}
      </div>
      <div className="home-slider-overlay" />
      <div className="home-slider-content">
        <div className="home-slider-copy">
          <div className="home-slider-eyebrow">{activeSlide.eyebrow}</div>
          <h1>{activeSlide.title}</h1>
          <p className="home-slider-text">{activeSlide.text}</p>
          <div className="home-slider-actions">
            <Link href={activeSlide.primaryCta.href} className="home-slider-button home-slider-button-solid">
              {activeSlide.primaryCta.label}
            </Link>
            <Link href={activeSlide.secondaryCta.href} className="home-slider-button home-slider-button-outline">
              {activeSlide.secondaryCta.label}
            </Link>
          </div>
          <div className="home-slider-contact-row">
            <span className="home-slider-contact-label">Call us</span>
            <a href={`tel:${activeSlide.phone}`} className="home-slider-contact-value">
              {activeSlide.phone}
            </a>
            <span className="home-slider-contact-note">Fast response for support and collaboration</span>
          </div>
          <div className="home-slider-controls">
            <button type="button" className="home-slider-arrow" onClick={goToPrevious} aria-label="Previous slide">
              &lt;
            </button>
            <div className="home-slider-dots" aria-label="Hero slider navigation">
              {slides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.title}
                  className={`home-slider-dot${index === activeIndex ? " home-slider-dot-active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            <button type="button" className="home-slider-arrow" onClick={goToNext} aria-label="Next slide">
              &gt;
            </button>
          </div>
        </div>

        <aside className="home-slider-panel">
          <div className="home-slider-panel-badge">Why Nayi Lahar Matters</div>
          <h2>{activeSlide.accent}</h2>
          <ul className="home-slider-panel-list">
            {activeSlide.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <div className="home-slider-panel-stats">
            {activeSlide.stats.map((stat) => (
              <article className="home-slider-panel-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
