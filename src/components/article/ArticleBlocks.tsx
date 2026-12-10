import Image from "next/image";
import Link from "next/link";
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { formatSlug } from "@/lib/utils";

/**
 * Elements available inside article bodies. Articles are plain MDX: Markdown
 * for prose, plus `<Callout>`, `<Figure>` and `<DataTable>` for the few
 * richer blocks. Everything is a server component; motion is applied by the
 * surrounding `JournalMotion` through the `data-jm-*` markers.
 */

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return "";
}

/** `## Heading` → `<h2 id="heading">`; ids give readers stable anchors. */
export function Heading2({ children, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  const id = formatSlug(textOf(children));
  return (
    <h2 id={id || undefined} className="pm-ar-h2" {...rest}>
      {children}
    </h2>
  );
}

export function Heading3({ children, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  const id = formatSlug(textOf(children));
  return (
    <h3 id={id || undefined} className="pm-ar-h3" {...rest}>
      {children}
    </h3>
  );
}

/** Internal links use the router; external links open safely in a new tab. */
export function ArticleLink({
  href = "",
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    if (href.includes("#")) {
      return (
        <a href={href} className="pm-ar-link" {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className="pm-ar-link">
        {children}
      </Link>
    );
  }
  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className="pm-ar-link" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a
      href={href}
      className="pm-ar-link"
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
    </a>
  );
}

/** Pull quote: a single sentence worth pausing on. */
export function PullQuote({ children }: { children?: ReactNode }) {
  return (
    <blockquote data-jm-group className="pm-ar-quote">
      <div data-jm-reveal className="pm-ar-quote-inner">
        {children}
      </div>
    </blockquote>
  );
}

/** Highlighted note, e.g. to label a hypothetical example. */
export function Callout({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <aside
      data-jm-group
      className="pm-ar-callout"
      aria-label={title ?? "Note"}
    >
      <div data-jm-reveal className="pm-ar-callout-inner">
        {title ? (
          <p className="pm-ar-callout-title" aria-hidden="true">
            {title}
          </p>
        ) : null}
        <div className="pm-ar-callout-body">{children}</div>
      </div>
    </aside>
  );
}

/** Locally stored editorial illustration with a caption. */
export function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure data-jm-group className="pm-ar-figure">
      <span data-jm-media className="pm-ar-figure-frame">
        <span data-jm-media-inner className="pm-ar-figure-inner">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 767px) 100vw, 56rem"
            quality={75}
            className="pm-ar-figure-img"
          />
        </span>
      </span>
      {caption ? (
        <figcaption data-jm-reveal className="pm-ar-figure-caption">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Simple data table. Rows read as "label, then values"; on narrow screens a
 * `stack` table turns each row into a labelled block instead of scrolling.
 */
export function DataTable({
  caption,
  head,
  rows,
  stack = false,
}: {
  caption: string;
  head: string[];
  rows: string[][];
  stack?: boolean;
}) {
  return (
    <figure data-jm-group className="pm-ar-table-wrap">
      <div
        data-jm-reveal
        className="pm-ar-table-scroll"
        role="region"
        aria-label={caption}
        tabIndex={0}
      >
        <table className={stack ? "pm-ar-table pm-ar-table--stack" : "pm-ar-table"}>
          <caption className="pm-ar-table-caption">{caption}</caption>
          <thead>
            <tr>
              {head.map((cell, i) => (
                <th key={i} scope="col">
                  {cell || <span className="sr-only">Measure</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) =>
                  c === 0 ? (
                    <th key={c} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={c} data-label={head[c]}>
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
