import { NextResponse, type NextRequest } from "next/server";
import { getPublishedArticleSlugs } from "@/lib/journal/articles";
import { JOURNAL_MISSING_SLUG, journalArticlePath } from "@/lib/journal/schema";

/**
 * True HTTP 404 for unknown Journal articles.
 *
 * With `cacheComponents`, `/journal/[slug]` is served from a prerendered
 * shell and the article itself streams in afterwards. A slug that is not in
 * `generateStaticParams` therefore starts streaming (status 200) before the
 * page can call `notFound()`, which would be a "soft 404". Checking the slug
 * here, before any rendering, avoids that: anything that is not a published
 * article is rewritten to the prerendered missing-article route, which is a
 * static 404. Drafts are never in the published list, so they get the same
 * 404 and nothing about them is read or rendered.
 *
 * The check only compares a slug with the list of published slugs, so it is
 * cheap. If the list cannot be read, the request is passed through to the
 * page, which still answers with the not-found page (noindex).
 */
export function proxy(request: NextRequest) {
  const segment = request.nextUrl.pathname.split("/")[2] ?? "";

  let slug = segment;
  try {
    slug = decodeURIComponent(segment);
  } catch {
    // Malformed percent-encoding can never be a published slug.
    return rewriteToMissing(request);
  }

  let published: string[];
  try {
    published = getPublishedArticleSlugs();
  } catch {
    return NextResponse.next();
  }

  if (published.includes(slug)) return NextResponse.next();
  return rewriteToMissing(request);
}

function rewriteToMissing(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = journalArticlePath(JOURNAL_MISSING_SLUG);
  return NextResponse.rewrite(url);
}

// Only single-segment article URLs; the listing and everything else are left alone.
export const config = {
  matcher: "/journal/:slug",
};
