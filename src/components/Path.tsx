import { timeline } from "@/data/site";
import { contact } from "@/styles/tokens";

export function Path() {
  return (
    <section className="shell section-pad rule-t section-anchor" id="path" aria-labelledby="path-title">
      <div className="grid-12">
        <div className="col-span-12 md:col-span-3">
          <p className="mono-label">Path / so far</p>
          <p className="mono-micro muted" style={{ marginTop: 10 }}>
            Bengaluru · IST (UTC +5:30)
          </p>
        </div>

        <div className="col-span-12 md:col-span-9">
          <h2 className="section-title" id="path-title">
            The short version.
          </h2>

          <div className="path-list">
            {timeline.map((row) => {
              const content = (
                <>
                  <p className="path-row__when">{row.when}</p>
                  <div>
                    <h3 className="path-row__title">{row.title}</h3>
                    <p className="path-row__where">{row.where}</p>
                  </div>
                  <p className="path-row__detail">{row.detail}</p>
                </>
              );

              if (row.next) {
                return (
                  <a
                    key={row.title}
                    className="path-row path-row--next"
                    href={`mailto:${contact.email}?subject=Java%20backend%20%2F%20AI%20infra%20role`}
                    data-cursor="Say hello"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div
                  key={`${row.when}-${row.title}`}
                  className={`path-row${row.indent ? " path-row--indent" : ""}`}
                >
                  {content}
                </div>
              );
            })}
          </div>

          <p className="mono-micro muted" style={{ marginTop: 16 }}>
            The “Next: you” row is a link. It opens an email draft, not a form.
          </p>
        </div>
      </div>
    </section>
  );
}
