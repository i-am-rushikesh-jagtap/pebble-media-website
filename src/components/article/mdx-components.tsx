import type { MDXComponents } from "mdx/types";
import {
  ArticleLink,
  Callout,
  DataTable,
  Figure,
  Heading2,
  Heading3,
  PullQuote,
} from "./ArticleBlocks";

/**
 * Component map handed to `renderArticleContent()` by the article page.
 * Plain Markdown (paragraphs, lists, bold) is styled by `article.css`.
 */
export const articleComponents: MDXComponents = {
  h2: Heading2,
  h3: Heading3,
  a: ArticleLink,
  blockquote: PullQuote,
  Callout,
  Figure,
  DataTable,
};
