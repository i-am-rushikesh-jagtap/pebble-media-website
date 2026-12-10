export type JournalIssue = {
  /** Path relative to the project root, e.g. `content/journal/post.mdx`. */
  file: string;
  /** Frontmatter field, when the problem belongs to one. */
  field?: string;
  message: string;
  /** 1-based position inside the file, when known. */
  line?: number;
  column?: number;
};

function formatIssue(issue: JournalIssue): string {
  const where = issue.line
    ? `${issue.file}:${issue.line}${issue.column ? `:${issue.column}` : ""}`
    : issue.file;
  const field = issue.field ? ` › ${issue.field}` : "";
  return `  • ${where}${field}: ${issue.message}`;
}

/**
 * Thrown when any article file is invalid. All problems found are reported
 * together so authors can fix them in one pass; nothing is skipped silently.
 */
export class JournalContentError extends Error {
  readonly issues: readonly JournalIssue[];

  constructor(issues: readonly JournalIssue[]) {
    super(
      `Journal content is invalid (${issues.length} problem${
        issues.length === 1 ? "" : "s"
      }):\n${issues.map(formatIssue).join("\n")}`,
    );
    this.name = "JournalContentError";
    this.issues = issues;
  }
}
