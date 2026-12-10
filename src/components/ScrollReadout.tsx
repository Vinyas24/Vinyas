"use client";

import { useEffect, useRef } from "react";

export function ScrollReadout() {
  const label = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
      if (label.current) {
        label.current.textContent = `${String(Math.round(progress * 100)).padStart(3, "0")}%`;
      }
      if (bar.current) {
        bar.current.style.transform = `scaleX(${progress})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="scroll-readout" aria-hidden="true">
      <span className="scroll-readout__bar">
        <i ref={bar} style={{ transform: "scaleX(0)" }} />
      </span>
      <span>SCROLL</span>
      <span ref={label}>000%</span>
    </div>
  );
}
