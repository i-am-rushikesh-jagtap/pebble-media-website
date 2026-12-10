import { createElement, type ReactElement } from "react";
import * as jsxRuntime from "react/jsx-runtime";
import { compileSync, evaluate } from "@mdx-js/mdx";
import type { MDXComponents } from "mdx/types";

/**
 * MDX handling for Journal articles. Server-only: articles are compiled on the
 * server (at build time for statically generated pages) and never shipped to
 * the browser as MDX source.
 */

type Position = { line: number; column: number; offset?: number };
type EsmNode = { type: string; position?: { start?: Position } };

/**
 * Articles are content, not code: `import` / `export` statements are rejected
 * so a stray line can never pull modules into the build. Components are
 * supplied by the page through `renderArticleContent(…, components)`.
 */
function remarkRejectEsm() {
  return (
    tree: { children: EsmNode[] },
    file: { fail(reason: string, options?: { place?: Position }): never },
  ) => {
    for (const node of tree.children) {
      if (node.type === "mdxjsEsm") {
        file.fail(
          "import/export statements are not allowed in Journal articles (use the components provided by the article page instead)",
          { place: node.position?.start },
        );
      }
    }
  };
}

const mdxOptions = {
  remarkPlugins: [remarkRejectEsm],
} as const;

export type MdxProblem = { message: string; line?: number; column?: number };

/**
 * Compile the body once to prove it is valid MDX. Returns `null` when valid,
 * otherwise the first problem with its position inside the body (1-based).
 */
export function findMdxProblem(source: string): MdxProblem | null {
  try {
    compileSync(source, {
      ...mdxOptions,
      remarkPlugins: [...mdxOptions.remarkPlugins],
      outputFormat: "function-body",
    });
    return null;
  } catch (error) {
    const e = error as {
      reason?: string;
      message?: string;
      line?: number | null;
      column?: number | null;
    };
    // Some MDX errors carry the position only inside the text, as
    // "… (3:1-3:11)"; recover it so authors get a line number.
    const text = (e.reason ?? e.message ?? "Invalid MDX").split("\n")[0];
    const inline = /\s*\((\d+):(\d+)(?:-\d+:\d+)?\)\s*$/.exec(text);
    return {
      message: inline ? text.slice(0, inline.index) : text,
      line: e.line ?? (inline ? Number(inline[1]) : undefined),
      column: e.column ?? (inline ? Number(inline[2]) : undefined),
    };
  }
}

/**
 * Render an article body to a React element. Pass `components` to style or
 * replace elements (headings, links, images...) when the article page exists.
 */
export async function renderArticleContent(
  source: string,
  components?: MDXComponents,
): Promise<ReactElement> {
  const { default: Content } = await evaluate(source, {
    ...jsxRuntime,
    remarkPlugins: [...mdxOptions.remarkPlugins],
  });
  return createElement(Content, { components });
}
