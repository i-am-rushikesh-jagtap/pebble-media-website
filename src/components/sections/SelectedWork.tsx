"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Image from "next/image";
import {
  getFeatureProject,
  getMoreProjects,
  getSupportProjects,
  workCopy,
  type Project,
} from "@/data/projects";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/animations";
import { isTouchDevice, prefersReducedMotion } from "@/lib/utils";
import { duration, ease } from "@/styles/tokens";
import "./selected-work.css";

const MOBILE_WORK_MQ = "(max-width: 539.98px)";

function subscribeMobileWork(onChange: () => void) {
  const mq = window.matchMedia(MOBILE_WORK_MQ);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getMobileWorkSnapshot() {
  return window.matchMedia(MOBILE_WORK_MQ).matches;
}

function getMobileWorkServerSnapshot() {
  return false;
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M2.2 1.1v9.8L10.6 6 2.2 1.1Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M4.2 11.2 10.4 5H6.75V3.5H13v6.25h-1.5V6.1L5.25 12.35 4.2 11.2Z"
      />
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        d={direction === "prev" ? "M10 3.5 5.5 8l4.5 4.5" : "M6 3.5 10.5 8 6 12.5"}
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5"
      />
    </svg>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M2.5 6v4h2.6l3.4 2.8V3.2L5.1 6H2.5Z"
      />
      {muted ? (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M11 6l3 4M14 6l-3 4"
        />
      ) : (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M10.8 5.4a3.5 3.5 0 0 1 0 5.2M12.7 3.6a6 6 0 0 1 0 8.8"
        />
      )}
    </svg>
  );
}

type ReelProps = {
  project: Project;
  indexLabel?: string;
  showCaption?: boolean;
  priority?: boolean;
  playing: boolean;
  onOpen: (project: Project) => void;
  registerVideo: (slug: string, el: HTMLVideoElement | null) => void;
  onPreviewEnter: (slug: string) => void;
  onPreviewLeave: (slug: string) => void;
};

function ReelFrame({
  project,
  indexLabel,
  showCaption = true,
  priority = false,
  playing,
  onOpen,
  registerVideo,
  onPreviewEnter,
  onPreviewLeave,
}: ReelProps) {
  return (
    <>
      <button
        type="button"
        className="pm-work-card"
        data-playing={playing ? "true" : "false"}
        aria-label={`Play ${project.title} film`}
        onClick={() => onOpen(project)}
        onMouseEnter={() => onPreviewEnter(project.slug)}
        onMouseLeave={() => onPreviewLeave(project.slug)}
        onFocus={() => onPreviewEnter(project.slug)}
        onBlur={() => onPreviewLeave(project.slug)}
      >
        <span className="pm-work-card-media">
          <Image
            className="pm-work-poster"
            src={project.poster}
            alt=""
            fill
            priority={priority}
            sizes={
              priority
                ? "(max-width: 767px) 90vw, 26.5rem"
                : "(max-width: 539px) 90vw, (max-width: 1023px) 44vw, 22vw"
            }
            unoptimized
          />
          {project.video ? (
            <video
              ref={(el) => registerVideo(project.slug, el)}
              className="pm-work-video"
              muted
              playsInline
              loop
              preload="none"
              poster={project.poster}
              aria-hidden="true"
              tabIndex={-1}
              data-src={project.video}
              data-eager={project.previewEager ? "true" : "false"}
            />
          ) : null}
          <span className="pm-work-play-pill" aria-hidden="true">
            <PlayIcon />
          </span>
        </span>
      </button>

      {showCaption ? (
        <div className="pm-work-caption">
          <div className="pm-work-caption-left">
            {indexLabel ? (
              <span className="pm-work-caption-num">{indexLabel}</span>
            ) : null}
            <h3 className="pm-work-caption-title">{project.title}</h3>
          </div>
          <span className="pm-work-caption-cat">{project.category}</span>
        </div>
      ) : null}
    </>
  );
}

export default function SelectedWork() {
  const rootRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogVideoRef = useRef<HTMLVideoElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const videosRef = useRef<Map<string, HTMLVideoElement>>(new Map());
  const activePreviewRef = useRef<string | null>(null);
  const touchRef = useRef(false);
  const extraId = useId();

  const feature = getFeatureProject();
  const support = getSupportProjects();
  const more = getMoreProjects();
  const restProjects = [...support, ...more];
  const allReels = [feature, ...restProjects];
  const isMobileWork = useSyncExternalStore(
    subscribeMobileWork,
    getMobileWorkSnapshot,
    getMobileWorkServerSnapshot
  );

  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [featureMuted, setFeatureMuted] = useState(true);
  const [dialogProject, setDialogProject] = useState<Project | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);

  const dialogIndex = dialogProject
    ? allReels.findIndex((p) => p.slug === dialogProject.slug)
    : -1;

  const stepDialog = (delta: number) => {
    if (!dialogProject) return;
    const idx = allReels.findIndex((p) => p.slug === dialogProject.slug);
    if (idx === -1) return;
    const next = allReels[(idx + delta + allReels.length) % allReels.length];
    if (next) setDialogProject(next);
  };

  const registerVideo = useCallback(
    (slug: string, el: HTMLVideoElement | null) => {
      if (el) videosRef.current.set(slug, el);
      else videosRef.current.delete(slug);
    },
    []
  );

  const stopPreview = useCallback((slug?: string | null) => {
    const target = slug ?? activePreviewRef.current;
    if (!target) return;
    const video = videosRef.current.get(target);
    if (video) {
      video.pause();
      video.muted = true;
      try {
        video.currentTime = 0;
      } catch {
        /* ignore seek errors on unloaded media */
      }
    }
    setFeatureMuted(true);
    if (activePreviewRef.current === target) {
      activePreviewRef.current = null;
      setActiveSlug(null);
    }
  }, []);

  const ensureSource = useCallback((video: HTMLVideoElement) => {
    const src = video.dataset.src;
    if (!src) return;
    if (video.getAttribute("src") !== src) {
      video.setAttribute("src", src);
      video.load();
    }
  }, []);

  const playPreview = useCallback(
    async (slug: string) => {
      if (prefersReducedMotion()) return;
      if (dialogRef.current?.open) return;

      if (activePreviewRef.current && activePreviewRef.current !== slug) {
        stopPreview(activePreviewRef.current);
      }

      const video = videosRef.current.get(slug);
      if (!video) return;

      ensureSource(video);
      activePreviewRef.current = slug;

      try {
        await video.play();
        if (activePreviewRef.current === slug) {
          setActiveSlug(slug);
        }
      } catch {
        stopPreview(slug);
      }
    },
    [ensureSource, stopPreview]
  );

  const onPreviewEnter = useCallback(
    (slug: string) => {
      if (touchRef.current) return;
      void playPreview(slug);
    },
    [playPreview]
  );

  const onPreviewLeave = useCallback(
    (slug: string) => {
      if (touchRef.current) return;
      stopPreview(slug);
    },
    [stopPreview]
  );

  const unlockScroll = useCallback(() => {
    document.documentElement.style.removeProperty("overflow");
  }, []);

  const lockScroll = useCallback(() => {
    document.documentElement.style.overflow = "hidden";
  }, []);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    const dialogVideo = dialogVideoRef.current;
    if (dialogVideo) {
      dialogVideo.pause();
      dialogVideo.removeAttribute("src");
      dialogVideo.load();
    }
    if (dialog?.open) dialog.close();
    unlockScroll();
    setDialogProject(null);
    lastFocusRef.current?.focus?.();
    lastFocusRef.current = null;
  }, [unlockScroll]);

  const openDialog = useCallback(
    (project: Project) => {
      stopPreview();
      lastFocusRef.current =
        (document.activeElement as HTMLElement | null) ?? null;
      setDialogProject(project);
    },
    [stopPreview]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    const dialogVideo = dialogVideoRef.current;
    if (!dialog || !dialogVideo) return;

    if (!dialogProject?.video) {
      if (dialog.open) dialog.close();
      unlockScroll();
      return;
    }

    dialogVideo.src = dialogProject.video;
    dialogVideo.load();
    if (!dialog.open) {
      dialog.showModal();
      lockScroll();
    }
    window.requestAnimationFrame(() => closeBtnRef.current?.focus());
    void dialogVideo.play().catch(() => undefined);
  }, [dialogProject, lockScroll, unlockScroll]);

  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeDialog();
  };

  const onDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeDialog();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepDialog(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepDialog(1);
    }
  };

  useEffect(() => {
    touchRef.current = isTouchDevice();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const nodes = Array.from(
      root.querySelectorAll<HTMLVideoElement>(".pm-work-video[data-src]")
    );
    if (!nodes.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          const slug = [...videosRef.current.entries()].find(
            ([, el]) => el === video
          )?.[0];
          if (!slug) continue;

          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            if (video.dataset.eager === "true" && touchRef.current) {
              void playPreview(slug);
            }
          } else if (activePreviewRef.current === slug) {
            stopPreview(slug);
          }
        }
      },
      { threshold: [0, 0.55, 0.75] }
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [isMobileWork, moreOpen, playPreview, stopPreview]);

  useLayoutEffect(() => {
    registerGsap();
    const root = rootRef.current;
    if (!root) return;

    let observer: IntersectionObserver | undefined;
    let cancelFailSafe: () => void = () => {};

    const ctx = gsap.context(() => {
      const eyebrow = root.querySelector<HTMLElement>("[data-work-eyebrow]");
      const lines = root.querySelectorAll<HTMLElement>("[data-work-line]");
      const fades = root.querySelectorAll<HTMLElement>("[data-work-fade]");
      const featureReel = root.querySelector<HTMLElement>(
        "[data-work-feature]"
      );
      const supportItems = root.querySelectorAll<HTMLElement>(
        "[data-work-support]"
      );
      const cta = root.querySelector<HTMLElement>("[data-work-cta]");

      if (prefersReducedMotion()) return;

      gsap.set(lines, { yPercent: 110 });
      gsap.set([eyebrow, ...fades].filter(Boolean), { opacity: 0, y: 14 });
      if (featureReel) gsap.set(featureReel, { opacity: 0, y: 30 });
      gsap.set(supportItems, { opacity: 0, y: 24 });
      if (cta) gsap.set(cta, { opacity: 0, y: 14 });

      const settle = () => {
        gsap.set(lines, { yPercent: 0, clearProps: "transform" });
        gsap.set([eyebrow, ...fades].filter(Boolean), {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
        if (featureReel) {
          gsap.set(featureReel, {
            opacity: 1,
            y: 0,
            clearProps: "transform",
          });
        }
        gsap.set(supportItems, {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
        if (cta) gsap.set(cta, { opacity: 1, y: 0, clearProps: "transform" });
      };

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: ease.out },
        onComplete: settle,
      });

      tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.45 }, 0);
      tl.to(
        lines,
        { yPercent: 0, duration: duration.reveal, stagger: 0.08 },
        0.04
      );
      tl.to(fades, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0.22);
      if (featureReel) {
        tl.to(featureReel, { opacity: 1, y: 0, duration: 0.75 }, 0.24);
      }
      tl.to(
        supportItems,
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 },
        0.42
      );
      if (cta) tl.to(cta, { opacity: 1, y: 0, duration: 0.45 }, 0.62);

      try {
        ScrollTrigger.create({
          trigger: root,
          start: "top 88%",
          once: true,
          onEnter: () => {
            tl.play();
          },
        });
      } catch {
        tl.progress(1);
        settle();
        return;
      }

      if (typeof IntersectionObserver !== "undefined") {
        let timer: number | undefined;
        observer = new IntersectionObserver(
          ([entry]) => {
            window.clearTimeout(timer);
            if (!entry?.isIntersecting) return;
            timer = window.setTimeout(() => {
              if (tl.progress() === 0 && !tl.isActive()) {
                tl.progress(1);
                settle();
              }
            }, 900);
          },
          { threshold: 0.05 }
        );
        observer.observe(root);
        cancelFailSafe = () => window.clearTimeout(timer);
      }
    }, root);

    return () => {
      cancelFailSafe();
      observer?.disconnect();
      ctx.revert();
    };
  }, [isMobileWork]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isMobileWork, moreOpen]);

  useEffect(() => {
    return () => {
      stopPreview();
      unlockScroll();
    };
  }, [stopPreview, unlockScroll]);

  return (
    <section
      id="work"
      ref={rootRef}
      className="pm-work"
      aria-labelledby="work-heading"
    >
      <div className="pm-work-stage">
        <div className="pm-work-hero">
          <header className="pm-work-intro">
            <p className="pm-work-eyebrow" data-work-eyebrow>
              <span className="pm-work-eyebrow-index">{workCopy.index}</span>
              <span className="pm-work-eyebrow-slash" aria-hidden="true">
                /
              </span>
              <span>{workCopy.eyebrow}</span>
            </p>

            <h2 id="work-heading" className="pm-work-headline t-display">
              {workCopy.headline.map((line) => (
                <span key={line.text} className="pm-work-line">
                  <span
                    data-work-line
                    className={
                      line.accent
                        ? "pm-work-line-inner pm-work-accent"
                        : "pm-work-line-inner"
                    }
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h2>

            <p className="pm-work-lead" data-work-fade>
              {workCopy.lead}
            </p>

            <p className="pm-work-note" data-work-fade>
              Shot vertical. Built to hold the feed.
            </p>

            <div className="pm-work-feature-meta" data-work-fade>
              <div>
                <span className="pm-work-feature-tag">01 / Featured film</span>
                <h3 className="pm-work-feature-name">{feature.title}</h3>
                <span className="pm-work-feature-cat">{feature.category}</span>
              </div>
              <button
                type="button"
                className="pm-work-watch-btn"
                onClick={() => openDialog(feature)}
              >
                <PlayIcon />
                <span>Watch film</span>
              </button>
            </div>
          </header>

          <div className="pm-work-hero-reel" data-work-feature>
            <div className="pm-work-hero-reel-wrap">
              <ReelFrame
                project={feature}
                showCaption={false}
                priority
                playing={activeSlug === feature.slug}
                onOpen={openDialog}
                registerVideo={registerVideo}
                onPreviewEnter={onPreviewEnter}
                onPreviewLeave={onPreviewLeave}
              />
              <button
                type="button"
                className="pm-work-sound-btn"
                aria-label={featureMuted ? "Unmute featured reel" : "Mute featured reel"}
                aria-pressed={!featureMuted}
                onClick={async () => {
                  const video = videosRef.current.get(feature.slug);
                  if (!video) return;
                  const nextMuted = !featureMuted;
                  ensureSource(video);
                  video.muted = nextMuted;
                  setFeatureMuted(nextMuted);
                  if (!nextMuted) {
                    activePreviewRef.current = feature.slug;
                    try {
                      await video.play();
                      setActiveSlug(feature.slug);
                    } catch {
                      video.muted = true;
                      setFeatureMuted(true);
                    }
                  }
                }}
              >
                <SoundIcon muted={featureMuted} />
                <span>{featureMuted ? "Sound" : "Mute"}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pm-work-showcase-head">
          <p className="pm-work-showcase-label">More selected reels</p>
          <span className="pm-work-showcase-count">
            {isMobileWork
              ? `${restProjects.length} films · swipe`
              : `${support.length + more.length + 1} films · 9:16`}
          </span>
        </div>

        {isMobileWork ? (
          <div className="pm-work-rail" role="list">
            {restProjects.map((project, index) => (
              <div
                key={project.slug}
                className="pm-work-item pm-work-rail-item"
                role="listitem"
                data-work-support
              >
                <ReelFrame
                  project={project}
                  indexLabel={`0${index + 2}`}
                  playing={activeSlug === project.slug}
                  onOpen={openDialog}
                  registerVideo={registerVideo}
                  onPreviewEnter={onPreviewEnter}
                  onPreviewLeave={onPreviewLeave}
                />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="pm-work-grid" role="list">
              {support.map((project, index) => (
                <div
                  key={project.slug}
                  className="pm-work-item"
                  role="listitem"
                  data-work-support
                >
                  <ReelFrame
                    project={project}
                    indexLabel={`0${index + 2}`}
                    playing={activeSlug === project.slug}
                    onOpen={openDialog}
                    registerVideo={registerVideo}
                    onPreviewEnter={onPreviewEnter}
                    onPreviewLeave={onPreviewLeave}
                  />
                </div>
              ))}
            </div>

            <div className="pm-work-cta-wrap" data-work-cta>
              <button
                type="button"
                className="pm-work-cta"
                aria-expanded={moreOpen}
                aria-controls={extraId}
                onClick={() => setMoreOpen((open) => !open)}
              >
                <span>
                  {moreOpen ? workCopy.moreCollapse : workCopy.moreLabel}
                </span>
                <span className="pm-work-cta-orb" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </button>
            </div>

            <div
              id={extraId}
              className="pm-work-extra"
              role="list"
              hidden={!moreOpen}
            >
              {more.map((project, index) => (
                <div
                  key={project.slug}
                  className="pm-work-item"
                  role="listitem"
                >
                  <ReelFrame
                    project={project}
                    indexLabel={`0${support.length + index + 2}`}
                    playing={activeSlug === project.slug}
                    onOpen={openDialog}
                    registerVideo={registerVideo}
                    onPreviewEnter={onPreviewEnter}
                    onPreviewLeave={onPreviewLeave}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="pm-work-dialog"
        aria-label={
          dialogProject ? `${dialogProject.title} film` : "Selected work film"
        }
        onClick={onDialogClick}
        onKeyDown={onDialogKeyDown}
        onClose={closeDialog}
      >
        <div className="pm-work-dialog-shell">
          <button
            type="button"
            className="pm-work-dialog-nav pm-work-dialog-nav--prev"
            aria-label="Previous film"
            onClick={() => stepDialog(-1)}
          >
            <ChevronIcon direction="prev" />
          </button>

          <div className="pm-work-dialog-panel">
            <div className="pm-work-dialog-top">
              <span className="pm-work-dialog-counter">
                {dialogIndex >= 0
                  ? `${String(dialogIndex + 1).padStart(2, "0")} / ${String(
                      allReels.length
                    ).padStart(2, "0")}`
                  : "01 / 08"}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                className="pm-work-dialog-close"
                aria-label="Close film"
                onClick={closeDialog}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="pm-work-dialog-media">
              <video
                ref={dialogVideoRef}
                className="pm-work-dialog-video"
                poster={dialogProject?.poster}
                controls
                playsInline
                preload="metadata"
                onEnded={() => stepDialog(1)}
              />
            </div>

            <div className="pm-work-dialog-bar">
              <div className="pm-work-dialog-bar-top">
                <div className="pm-work-dialog-info">
                  <p className="pm-work-dialog-title">
                    {dialogProject?.title ?? "Film"}
                  </p>
                  <span className="pm-work-dialog-meta">
                    {dialogProject?.category}
                    {dialogProject?.format ? ` · ${dialogProject.format}` : ""}
                  </span>
                </div>
                <div className="pm-work-dialog-mobile-nav">
                  <button
                    type="button"
                    className="pm-work-dialog-nav-inline"
                    aria-label="Previous film"
                    onClick={() => stepDialog(-1)}
                  >
                    <ChevronIcon direction="prev" />
                  </button>
                  <button
                    type="button"
                    className="pm-work-dialog-nav-inline"
                    aria-label="Next film"
                    onClick={() => stepDialog(1)}
                  >
                    <ChevronIcon direction="next" />
                  </button>
                </div>
              </div>
              {dialogProject?.focus ? (
                <p className="pm-work-dialog-focus">{dialogProject.focus}</p>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            className="pm-work-dialog-nav pm-work-dialog-nav--next"
            aria-label="Next film"
            onClick={() => stepDialog(1)}
          >
            <ChevronIcon direction="next" />
          </button>
        </div>
      </dialog>
    </section>
  );
}
