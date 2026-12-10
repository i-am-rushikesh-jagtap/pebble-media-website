import { Suspense } from "react";
import type { Metadata } from "next";
import JournalArchive from "@/components/journal/JournalArchive";
import JournalEmpty from "@/components/journal/JournalEmpty";
import JournalIntro from "@/components/journal/JournalIntro";
import JournalMotion from "@/components/journal/JournalMotion";
import { journalCopy } from "@/data/journal";
import { openGraphDefaults, siteConfig } from "@/data/site";
import { getAllPublishedArticles } from "@/lib/journal/articles";
import "@/components/journal/journal.css";

const { title, description } = journalCopy.page;

// The root layout supplies `metadataBase` and the "%s | Pebble Media" title
// template. Filtered views (?category=…) share this canonical URL.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/journal" },
  openGraph: {
    ...openGraphDefaults,
    title,
    description,
    url: "/journal",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [siteConfig.shareImage],
  },
};

export default function JournalPage({ searchParams }: PageProps<"/journal">) {
  // With no published articles the page needs no query parameters at all,
  // so it stays fully static. Once there is content, only the archive (which
  // reads ?category=) is rendered per request, behind Suspense.
  const hasArticles = getAllPublishedArticles().length > 0;

  return (
    <div className="pm-jp">
      <div className="pm-jp-stage">
        <JournalMotion>
          <JournalIntro variant="page" headingId="journal-heading" />
        </JournalMotion>

        {hasArticles ? (
          <Suspense fallback={<div className="pm-jp-fallback" aria-hidden="true" />}>
            <JournalArchive searchParams={searchParams} />
          </Suspense>
        ) : (
          <JournalMotion className="pm-jp-body pm-jp-body--empty">
            <JournalEmpty variant="page" as="h2" />
          </JournalMotion>
        )}
      </div>
    </div>
  );
}
