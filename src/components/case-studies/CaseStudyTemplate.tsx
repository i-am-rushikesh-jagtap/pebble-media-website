"use client";

import Link from "next/link";
import type { Project } from "@/data/projects";
import { getReelById } from "@/data/reels";
import Button from "@/components/ui/Button";
import VideoReel from "@/components/portfolio/VideoReel";

interface CaseStudyProps {
  project: Project;
}

export default function CaseStudyTemplate({ project }: CaseStudyProps) {
  const reel = getReelById(project.slug === "gozero" ? "go-zero" : project.slug);

  return (
    <article>
      <section className="section-padding pb-8 pt-[calc(var(--nav-height)+1rem)] sm:pb-10 sm:pt-[calc(var(--nav-height)+1.5rem)]">
        <div className="container-site grid gap-6 sm:gap-8 lg:grid-cols-2 lg:items-end lg:gap-10">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.24em] text-pebble-orange">
              {project.category} · {project.year}
            </p>
            <h1 className="display-text mt-2 text-[clamp(2rem,7vw,4rem)] font-bold text-pebble-cream">
              {project.client}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-pebble-cream-muted sm:mt-4 sm:text-base">
              {project.description}
            </p>
          </div>
          <div className="mx-auto w-full max-w-[280px] min-[480px]:max-w-[300px] lg:mx-0 lg:ml-auto lg:max-w-none">
            <VideoReel
              src={project.reel}
              poster={reel?.poster}
              label={project.client}
              category={project.category}
              size="fill"
              showCta={false}
            />
          </div>
        </div>
      </section>

      <div className="section-padding container-site section-gap-sm">
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          <CaseBlock title="Challenge" content={project.challenge} />
          <CaseBlock title="Insight" content={project.insight} />
          <CaseBlock title="Creative Idea" content={project.idea} />
          <CaseBlock title="Execution" content={project.execution} />
        </div>

        {project.results && project.results.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {project.results.map((r) => (
              <div key={r.label} className="border border-pebble-border p-5 sm:p-6">
                <p className="display-text text-2xl font-bold text-pebble-orange sm:text-3xl">
                  {r.value}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-widest text-pebble-stone">
                  {r.label}
                </p>
              </div>
            ))}
          </div>
        )}

        <section className="mt-8 border-t border-pebble-border pt-6 sm:mt-10 sm:pt-8">
          <h2 className="display-text text-xl font-bold text-pebble-cream sm:text-2xl">
            Impact
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-pebble-cream-muted sm:mt-4 sm:text-base">
            {project.impact}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.services.map((s) => (
              <span
                key={s}
                className="rounded-full border border-pebble-border px-3 py-1 text-[11px] uppercase tracking-wider text-pebble-stone"
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-8 flex flex-col items-center gap-4 text-center sm:mt-10 sm:gap-5">
          <p className="display-text text-lg font-bold text-pebble-cream sm:text-xl">
            Ready to create your next ripple?
          </p>
          <Button href="/contact" className="w-full sm:w-auto">
            Let&apos;s Create Something
          </Button>
          <Link
            href="/work"
            className="link-underline text-[11px] uppercase tracking-widest text-pebble-stone"
          >
            ← Back to Work
          </Link>
        </div>
      </div>
    </article>
  );
}

function CaseBlock({ title, content }: { title: string; content: string }) {
  return (
    <div className="min-w-0">
      <h2 className="text-[11px] uppercase tracking-[0.24em] text-pebble-orange">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-pebble-cream-muted sm:mt-3 sm:text-base">
        {content}
      </p>
    </div>
  );
}
