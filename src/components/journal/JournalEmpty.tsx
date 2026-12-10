import { Fragment } from "react";
import Button from "@/components/ui/Button";
import { journalCopy } from "@/data/journal";
import type { HeadingLevel } from "./ArticleParts";

/**
 * Shown when there are no published articles. It is editorial copy, not a
 * placeholder article: no titles, dates or images from drafts are used.
 */
export default function JournalEmpty({
  variant,
  as: Heading = "h3",
}: {
  variant: "home" | "page";
  as?: HeadingLevel;
}) {
  return (
    <div data-jm-group className={`pm-jl-empty pm-jl-empty--${variant}`}>
      <span aria-hidden="true" data-jm-reveal className="pm-jl-empty-mark">
        &ldquo;
      </span>
      <div className="pm-jl-empty-copy">
        <Heading className="pm-jl-empty-title">
          {journalCopy.empty.headline.map((line, index) => (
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
        <div className="pm-jl-empty-aside">
          <p data-jm-reveal className="pm-jl-empty-text">
            {journalCopy.empty.text}
          </p>
          <div data-jm-reveal className="pm-jl-empty-cta">
            {variant === "home" ? (
              <Button href="/journal" className="uppercase">
                {journalCopy.homeCta}
              </Button>
            ) : (
              <Button href="/" variant="ghost-dark" className="uppercase">
                {journalCopy.empty.pageCta}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
