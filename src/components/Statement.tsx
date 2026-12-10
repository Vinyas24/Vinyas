"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onIdle } from "@/lib/client-utils";

gsap.registerPlugin(ScrollTrigger);

const segments: { text: string; accent?: boolean }[] = [
  { text: "I like systems where the failure mode is written down. A cache that " },
  { text: "fails open", accent: true },
  { text: ". A queue that " },
  { text: "stops taking work", accent: true },
  { text: " instead of dropping it. A retrieval path that can " },
  { text: "point at the sentence", accent: true },
  { text: " it used. That is most of what I build: Java and Python behind an API, with a PostgreSQL schema and a benchmark I can explain. If a number is on this page, there is a README behind it." },
];

function Word({ children, accent }: { children: string; accent?: boolean }) {
  return (
    <span className={`statement__word${accent ? " statement__accent" : ""}`}>{children}</span>
  );
}

export function Statement() {
  const paragraph = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!paragraph.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: gsap.Context | null = null;
    const cancel = onIdle(() => {
      ctx = gsap.context(() => {
        const words = gsap.utils.toArray<HTMLElement>(".statement__word");
        gsap.fromTo(
          words,
          { color: "#62665F" },
          {
            color: (_index, word) =>
              (word as HTMLElement).classList.contains("statement__accent")
                ? "#2742FF"
                : "#15171C",
            ease: "none",
            stagger: 0.06,
            scrollTrigger: {
              trigger: paragraph.current,
              start: "top 82%",
              end: "bottom 62%",
              scrub: 0.5,
            },
          },
        );
      }, paragraph);
    });

    return () => {
      cancel();
      ctx?.revert();
    };
  }, []);

  return (
    <section className="section-anchor statement shell section-pad" aria-labelledby="statement-title">
      <div className="grid-12">
        <div className="col-span-12 md:col-span-3">
          <p className="mono-label" id="statement-title">
            A note on the work
          </p>
        </div>
        <div className="col-span-12 md:col-span-9 md:col-start-4">
          <p className="statement__paragraph" ref={paragraph}>
            {segments.map((segment, index) =>
              segment.text.split(/(\s+)/).map((chunk, i) => {
                if (!chunk.trim()) return " ";
                return (
                  <Word key={`${index}-${i}`} accent={segment.accent}>
                    {chunk}
                  </Word>
                );
              }),
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
