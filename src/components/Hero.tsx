import { contact } from "@/styles/tokens";

const letters = ["V", "I", "N", "Y", "A", "S"];

export function Hero() {
  return (
    <section className="hero shell" id="top" aria-labelledby="hero-title">
      <div className="hero__meta intro-rise">
        <p className="mono-label">Vinyas / Software engineer</p>
        <p className="mono-label hero__meta-right">Bengaluru, IN · 12.9716° N · 2026</p>
      </div>

      <div className="hero__wordmark-wrap">
        <h1 className="hero__wordmark" id="hero-title" aria-label="Vinyas">
          {letters.map((letter, i) => (
            <span
              className="hero__letter"
              key={letter}
              aria-hidden="true"
              style={{ animationDelay: `${0.1 + i * 0.055}s` }}
            >
              {letter}
            </span>
          ))}
        </h1>
      </div>

      <div className="hero__intro intro-rise" style={{ animationDelay: "0.42s" }}>
        <p className="hero__pitch">
          I build the server side of things: retrieval, caches, queues, and the boring checks that
          keep them honest. Java 21 and Python, mostly.
        </p>

        <div className="hero__actions">
          <a className="btn btn--solid" href="#work">
            View work <span className="btn__arrow" aria-hidden="true">↓</span>
          </a>
          <a className="btn" href={contact.resume} download data-cursor="PDF">
            Résumé <span aria-hidden="true">↧</span>
          </a>
        </div>
      </div>
    </section>
  );
}
