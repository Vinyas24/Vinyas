import Image from "next/image";
import { contact } from "@/styles/tokens";

export function Resume() {
  return (
    <section
      className="shell section-pad rule-t section-anchor"
      id="resume"
      aria-labelledby="resume-title"
    >
      <div className="resume">
        <div>
          <p className="mono-label">Résumé / one page</p>
          <h2 className="section-title" id="resume-title" style={{ marginTop: 18 }}>
            The paper
            <br />
            version.
          </h2>

          <p className="lead" style={{ marginTop: 24, maxWidth: "46ch" }}>
            I studied computer science at VTU, spent four months at KodNest, then built three
            systems and wrote down what broke. The résumé is one page because I would rather defend
            three projects than list twelve.
          </p>

          <p className="muted" style={{ marginTop: 14, maxWidth: "48ch" }}>
            It includes the test counts, the benchmarks, and the limits of each. No “passionate”,
            no “ninja”. Just the work and the numbers behind it.
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 26 }}>
            <a
              className="btn btn--cobalt"
              href={contact.resume}
              download="Vinyas-Resume-2026.pdf"
              data-cursor="Download"
            >
              Download PDF <span className="btn__arrow" aria-hidden="true">↓</span>
            </a>
            <a className="btn" href={`mailto:${contact.email}`}>
              Email me
            </a>
          </div>

          <div className="resume__facts">
            <span>PDF · 1 page · 42 KB</span>
            <span>No photo, no skill bars</span>
          </div>
        </div>

        <div className="resume__preview">
          <span className="sticker resume__preview-label">Vinyas / 2026</span>
          <Image
            src="/resume-preview.webp"
            alt="First page of Vinyas's one-page resume, listing experience, projects and education."
            width={760}
            height={984}
            sizes="(max-width: 860px) 80vw, 380px"
            priority={false}
          />
        </div>
      </div>
    </section>
  );
}
