"use client";

import { useEffect } from "react";

/**
 * Reveals project cards as they enter the viewport. Kept as a tiny client
 * component so the cards themselves stay server-rendered.
 */
export function CardMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("#work .project-card"),
    );
    const pending = cards.filter(
      (card) => card.getBoundingClientRect().top > window.innerHeight * 0.92,
    );
    if (!pending.length) return;

    pending.forEach((card) => card.classList.add("project-card--enter"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    pending.forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
      pending.forEach((card) => {
        card.classList.remove("project-card--enter", "is-revealed");
      });
    };
  }, []);

  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("#work .project-card"),
    );
    if (!cards.length) return;

    const wide = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const clear = () => {
      cards.forEach((card) => card.style.removeProperty("--stack-scale"));
    };

    const update = () => {
      raf = 0;

      if (!wide.matches || reduced.matches) {
        clear();
        return;
      }

      const start = window.innerHeight * 0.55;
      const end = window.innerHeight * 0.15;
      const distance = Math.max(1, start - end);

      cards.forEach((card, i) => {
        if (i === cards.length - 1) {
          card.style.removeProperty("--stack-scale");
          return;
        }

        const nextTop = cards[i + 1].getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, (start - nextTop) / distance));

        card.style.setProperty("--stack-scale", String(1 - 0.035 * progress));
      });
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    wide.addEventListener("change", request);
    reduced.addEventListener("change", request);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      wide.removeEventListener("change", request);
      reduced.removeEventListener("change", request);
      clear();
    };
  }, []);

  return null;
}
