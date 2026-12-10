import Link from "next/link";
import { journalCopy } from "@/data/journal";
import { categoryHref } from "@/lib/journal/present";
import type { JournalCategory } from "@/lib/journal/schema";

/**
 * Category filter. Plain links to `/journal?category=…`, so filters are
 * shareable, work with back/forward and need no client state. Only
 * categories with published articles are passed in; "All" is always there.
 */
export default function CategoryNav({
  categories,
  active,
  count,
}: {
  categories: readonly JournalCategory[];
  active: JournalCategory | null;
  count: number;
}) {
  const items: { label: string; value: JournalCategory | null }[] = [
    { label: journalCopy.allCategories, value: null },
    ...categories.map((category) => ({ label: category, value: category })),
  ];

  return (
    <div className="pm-jl-bar">
      <nav aria-label={journalCopy.categoriesLabel} className="pm-jl-filter">
        <ul role="list" className="pm-jl-filter-list">
          {items.map((item) => (
            <li key={item.label}>
              <Link
                href={categoryHref(item.value)}
                scroll={false}
                aria-current={item.value === active ? "page" : undefined}
                className="pm-jl-chip"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="pm-jl-count" aria-live="polite">
        {count} {count === 1 ? "article" : "articles"}
      </p>
    </div>
  );
}
