"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let isAnimating = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopAnimation = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      isAnimating = false;
    };

    const animate = () => {
      const distance = targetY - currentY;

      if (Math.abs(distance) < 0.5) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        stopAnimation();
        return;
      }

      currentY += distance * 0.14;
      window.scrollTo(0, currentY);
      rafId = window.requestAnimationFrame(animate);
    };

    const normalizeDelta = (event: WheelEvent) => {
      if (event.deltaMode === 1) {
        return event.deltaY * 16;
      }

      if (event.deltaMode === 2) {
        return event.deltaY * window.innerHeight;
      }

      return event.deltaY;
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) {
        return;
      }

      event.preventDefault();
      targetY = Math.min(
        maxScroll(),
        Math.max(0, targetY + normalizeDelta(event) * 1.04),
      );

      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const onScroll = () => {
      if (isAnimating) {
        return;
      }

      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      stopAnimation();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
