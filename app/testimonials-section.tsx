"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    quote:
      "Nayi Lahar creates programs that feel practical and grounded. The support for education is thoughtful, and the impact feels visible in the community.",
    name: "Sunita Jain",
    role: "Community Supporter",
  },
  {
    quote:
      "What stands out is the balance between learning support and social responsibility. The work is focused, human, and clearly designed for long-term value.",
    name: "Rohit Sharma",
    role: "Volunteer Educator",
  },
  {
    quote:
      "The NGO communicates its mission clearly and the initiatives feel meaningful rather than symbolic. That makes it easier for partners to trust the work.",
    name: "Meera Vats",
    role: "Program Collaborator",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const active = testimonials[activeIndex];

  return (
    <section
      style={{
        width: "100vw",
        margin: "1.5rem 0 0 calc(50% - 50vw)",
        padding: "5rem 0",
        background: "linear-gradient(180deg, #eef6ef, #e3efe4)",
      }}
    >
      <div style={{ width: "min(980px, calc(100% - 2rem))", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              padding: "0.45rem 0.85rem",
              border: "1px solid rgba(31, 107, 79, 0.18)",
              borderRadius: "999px",
              color: "#1f6b4f",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Testimonials
          </span>
          <h2
            style={{
              margin: "1rem 0 0.8rem",
              color: "#184d39",
              fontSize: "clamp(2.1rem, 4vw, 3.2rem)",
              lineHeight: 1.08,
            }}
          >
            Client Feedback
          </h2>
          <p style={{ maxWidth: "44rem", margin: 0, color: "#526154" }}>
            Trusted by supporters, collaborators, and communities connected to the mission.
          </p>
          <div
            style={{
              width: "56px",
              height: "4px",
              marginTop: "1.2rem",
              borderRadius: "999px",
              background: "#1f6b4f",
            }}
          />
        </div>

        <article
          style={{
            marginTop: "2.2rem",
            padding: "2.2rem 2.4rem",
            border: "1px solid rgba(31, 107, 79, 0.08)",
            borderRadius: "30px",
            background: "#ffffff",
            boxShadow: "0 18px 46px rgba(31, 107, 79, 0.08)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "0.35rem",
              color: "#1f6b4f",
              fontSize: "1.2rem",
            }}
            aria-label="5 star rating"
          >
            <span>{"\u2605"}</span>
            <span>{"\u2605"}</span>
            <span>{"\u2605"}</span>
            <span>{"\u2605"}</span>
            <span>{"\u2605"}</span>
          </div>

          <p
            style={{
              maxWidth: "48rem",
              margin: "1.3rem auto 1.8rem",
              color: "#1d2a1f",
              fontSize: "clamp(1.3rem, 2.1vw, 1.8rem)",
              lineHeight: 1.8,
            }}
          >
            "{active.quote}"
          </p>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.2rem" }}>
            <strong style={{ color: "#1d2a1f", fontSize: "1.12rem" }}>{active.name}</strong>
            <span style={{ color: "#184d39" }}>{active.role}</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "1rem",
              marginTop: "2rem",
            }}
          >
            <div style={{ display: "flex", gap: "0.45rem", justifyContent: "center" }} aria-label="Testimonial navigation">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  style={{
                    width: index === activeIndex ? "30px" : "12px",
                    height: "12px",
                    border: 0,
                    borderRadius: "999px",
                    background: index === activeIndex ? "#1f6b4f" : "#c5dccb",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>

            <div style={{ display: "flex", gap: "0.7rem", justifyContent: "center" }}>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length)
                }
                aria-label="Previous testimonial"
                style={{
                  width: "44px",
                  height: "44px",
                  border: "1px solid #d2e0d5",
                  borderRadius: "999px",
                  background: "#ffffff",
                  color: "#526154",
                  cursor: "pointer",
                }}
              >
                &lt;
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((current) => (current + 1) % testimonials.length)}
                aria-label="Next testimonial"
                style={{
                  width: "44px",
                  height: "44px",
                  border: "1px solid #d2e0d5",
                  borderRadius: "999px",
                  background: "#ffffff",
                  color: "#526154",
                  cursor: "pointer",
                }}
              >
                &gt;
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
