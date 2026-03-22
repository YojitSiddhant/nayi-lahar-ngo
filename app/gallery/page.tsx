"use client";

import { useEffect, useRef, useState } from "react";
import { PageShell, SectionIntro } from "../components";
import { galleryItems } from "../site-data";

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const showCopyTemporarily = (index: number) => {
    setActiveIndex(index);

    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }

    hideTimerRef.current = setTimeout(() => {
      setActiveIndex((current) => (current === index ? null : current));
    }, 3000);
  };

  const hideCopyImmediately = (index: number) => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }

    setActiveIndex((current) => (current === index ? null : current));
  };

  return (
    <PageShell>
      <section className="section-block gallery-section">
        <SectionIntro
          eyebrow="Gallery"
          title="Moments that show the impact of the work."
          body="A visual record of classroom activities, workshops, plantation drives, career guidance sessions, student achievements, and community engagement."
        />
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <article className="gallery-card" key={item}>
              <div
                className="gallery-image"
                onMouseEnter={() => showCopyTemporarily(index)}
                onMouseLeave={() => hideCopyImmediately(index)}
                onFocus={() => showCopyTemporarily(index)}
                onBlur={() => hideCopyImmediately(index)}
                tabIndex={0}
              >
                <div className="gallery-image-overlay">
                  <div
                    className={`gallery-image-copy${activeIndex === index ? " is-visible" : ""}`}
                  >
                    <p className="gallery-kicker">Event Highlight</p>
                    <h3>{item}</h3>
                    <span className="gallery-meta">Documenting meaningful moments from the initiative</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
