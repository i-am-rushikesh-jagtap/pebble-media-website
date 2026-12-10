import { Fragment } from "react";
import { journalCopy } from "@/data/journal";

/**
 * Eyebrow, headline, supporting text and divider. Used by the homepage
 * section (`home`, an h2) and by /journal (`page`, the page's h1).
 */
export default function JournalIntro({
  variant,
  headingId,
}: {
  variant: "home" | "page";
  headingId: string;
}) {
  const Heading = variant === "page" ? "h1" : "h2";

  return (
    <div data-jm-group className={`pm-jl-intro-wrap pm-jl-intro-wrap--${variant}`}>
      <header className={`pm-jl-intro pm-jl-intro--${variant}`}>
        <div className="pm-jl-intro-title">
          <p data-jm-reveal className="pm-jl-eyebrow">
            <span className="pm-jl-eyebrow-index">{journalCopy.index}</span>
            <span className="pm-jl-eyebrow-slash" aria-hidden="true">
              /
            </span>
            <span className="pm-jl-eyebrow-label">{journalCopy.eyebrow}</span>
          </p>
          <Heading id={headingId} className="pm-jl-headline t-display">
            {journalCopy.headline.map((line, index) => (
              <Fragment key={line.text}>
                {index > 0 ? " " : null}
                <span className="pm-jl-line">
                  <span
                    data-jm-line
                    className={
                      line.accent
                        ? "pm-jl-line-inner pm-jl-accent"
                        : "pm-jl-line-inner"
                    }
                  >
                    {line.text}
                  </span>
                </span>
              </Fragment>
            ))}
          </Heading>
        </div>
        <p data-jm-reveal className="pm-jl-lead">
          {variant === "page" ? journalCopy.pageLead : journalCopy.homeLead}
        </p>
      </header>

      <div className="pm-jl-rule" aria-hidden="true">
        <span data-jm-rule className="pm-jl-rule-line" />
        <span data-jm-dot className="pm-jl-rule-dot" />
      </div>
    </div>
  );
}
