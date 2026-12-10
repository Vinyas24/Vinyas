import { CardMotion } from "@/components/CardMotion";
import { projects, type Project } from "@/data/site";

function Metric({ project }: { project: Project }) {
  return (
    <div className="project-card__metric">
      <p className="project-card__metric-value">
        {project.metric.value}
        <span className="project-card__metric-unit">{project.metric.unit}</span>
      </p>
      <div className="project-card__metric-meta">
        <p className="mono-label">{project.metric.label}</p>
        <p className="mono-micro muted">{project.metric.note}</p>
      </div>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-card__links">
      <a
        className="text-link"
        href={project.repo}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Repo"
      >
        Repository <span className="text-link__arrow" aria-hidden="true">↗</span>
      </a>
      <a
        className="text-link"
        href={`${project.repo}#benchmarks`}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Benchmarks"
      >
        Benchmarks <span className="text-link__arrow" aria-hidden="true">↗</span>
      </a>
      {project.demo && (
        <a
          className="text-link"
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Live site"
        >
          Live demo <span className="text-link__arrow" aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className="project-card"
      id={`case-${project.id}`}
      tabIndex={-1}
      aria-labelledby={`${project.id}-title`}
    >
      <div className="project-card__head">
        <p className="mono-label">{project.discipline}</p>
        <div className="project-card__tags">
          <span className="sticker project-card__sticker">{project.sticker}</span>
          <p className="mono-label muted">{project.fig}</p>
        </div>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title" id={`${project.id}-title`}>
          {project.name}
        </h3>

        <div className="project-card__copy">
          <p className="lead project-card__problem">{project.problem}</p>
          <p className="project-card__detail">{project.body}</p>

          <div className="project-card__stack">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <ProjectLinks project={project} />
        </div>
      </div>

      <div className="project-card__bench">
        <Metric project={project} />
        <p className="project-card__caveat">{project.caveat}</p>
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section className="shell section-pad section-anchor rule-t" id="work" aria-labelledby="work-title">
      <div className="work-head">
        <div>
          <p className="mono-label">Selected work / 2026</p>
          <h2 className="section-title" id="work-title" style={{ marginTop: 18 }}>
            Systems,
            <br />
            not screenshots.
          </h2>
        </div>
        <div style={{ maxWidth: "34ch" }}>
          <p className="lead">
            Three things I built, broke, benchmarked and wrote down. Each card links to the code and
            the numbers behind it.
          </p>
          <p className="mono-micro muted" style={{ marginTop: 12 }}>
            Pick a row → opens its card.
          </p>
        </div>
      </div>

      <div
        className="index"
        id="projects"
        role="group"
        aria-label="Project index"
        style={{ marginTop: "clamp(36px, 5vw, 64px)" }}
      >
        {projects.map((project) => (
          <a
            key={project.id}
            href={`#case-${project.id}`}
            className="index__row"
            data-cursor="View case"
          >
            <span className="index__num" aria-hidden="true">
              ↳
            </span>
            <span className="index__name">{project.name}</span>
            <span className="index__stack">{project.stack.slice(0, 3).join(" / ")}</span>
            <span className="index__result">
              {project.metric.value} {project.metric.unit} · {project.metric.label}
            </span>
            <span className="index__arrow" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </div>

      <CardMotion />

      <div className="stack">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
