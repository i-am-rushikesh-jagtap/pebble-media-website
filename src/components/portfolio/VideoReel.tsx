"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn, prefersReducedMotion, isTouchDevice } from "@/lib/utils";
import {
  releaseVideo,
  requestVideoPlay,
  softPause,
} from "@/lib/video-playback";

interface VideoReelProps {
  src: string;
  label: string;
  category?: string;
  href?: string;
  poster?: string;
  className?: string;
  size?: "large" | "medium" | "small" | "fill";
  showCta?: boolean;
}

function SoundIcon({ on }: { on: boolean }) {
  if (on) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M11 5L6 9H3v6h3l5 4V5z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 9.5a4.5 4.5 0 010 5M18 7.5a7.5 7.5 0 010 9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 5L6 9H3v6h3l5 4V5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 9.5l4.5 5M20.5 9.5L16 14.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function waitForCanPlay(video: HTMLVideoElement) {
  if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
    return Promise.resolve(true);
  }

  return new Promise<boolean>((resolve) => {
    const done = () => {
      cleanup();
      resolve(true);
    };
    const fail = () => {
      cleanup();
      resolve(false);
    };
    const cleanup = () => {
      video.removeEventListener("canplay", done);
      video.removeEventListener("error", fail);
    };
    video.addEventListener("canplay", done, { once: true });
    video.addEventListener("error", fail, { once: true });
  });
}

export default function VideoReel({
  src,
  label,
  category,
  href,
  poster,
  className,
  size = "medium",
  showCta = true,
}: VideoReelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hoverRef = useRef(false);
  const playGenRef = useRef(0);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [loaded, setLoaded] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [hoverCapable, setHoverCapable] = useState(false);

  useEffect(() => {
    setHoverCapable(
      !isTouchDevice() &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    );
  }, []);

  const bindVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!loaded || video.src !== new URL(src, window.location.href).href) {
      video.src = src;
      video.muted = true;
      video.playsInline = true;
      video.load();
      setLoaded(true);
    }
  }, [src, loaded]);

  const revealWhenPainted = useCallback((video: HTMLVideoElement, gen: number) => {
    const show = () => {
      if (playGenRef.current !== gen) return;
      if (hoverCapable && !hoverRef.current) return;
      setPlaying(true);
      setFrameReady(true);
    };

    if ("requestVideoFrameCallback" in video) {
      (
        video as HTMLVideoElement & {
          requestVideoFrameCallback: (cb: () => void) => number;
        }
      ).requestVideoFrameCallback(() => show());
    } else {
      requestAnimationFrame(() => requestAnimationFrame(show));
    }
  }, [hoverCapable]);

  const playMuted = useCallback(async () => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion()) return;

    const gen = ++playGenRef.current;
    bindVideo();
    video.muted = true;
    setMuted(true);

    const ready = await waitForCanPlay(video);
    if (!ready || playGenRef.current !== gen) return;
    if (hoverCapable && !hoverRef.current) return;

    await requestVideoPlay(video, { muted: true });
    if (playGenRef.current !== gen) return;
    if (hoverCapable && !hoverRef.current) {
      softPause(video);
      return;
    }

    revealWhenPainted(video, gen);
  }, [bindVideo, hoverCapable, revealWhenPainted]);

  const softStop = useCallback(() => {
    playGenRef.current += 1;
    const video = videoRef.current;
    if (!video) return;
    softPause(video);
    setMuted(true);
    setPlaying(false);
  }, []);

  const hardStop = useCallback(() => {
    playGenRef.current += 1;
    const video = videoRef.current;
    if (!video) return;
    releaseVideo(video);
    setMuted(true);
    setPlaying(false);
  }, []);

  // Warm decode near viewport; touch plays while in view.
  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const onLoaded = () => setFrameReady(true);
    video.addEventListener("loadeddata", onLoaded);

    const observer = new IntersectionObserver(
      ([entry]) => {
        const near = entry.isIntersecting;

        if (near) {
          bindVideo();
          // Decode a frame so first hover feels instant
          if (hoverCapable && video.readyState >= 2 && video.paused) {
            try {
              video.currentTime = Math.min(0.05, video.duration || 0.05);
            } catch {
              /* ignore seek errors while loading */
            }
          }
          if (!hoverCapable && !prefersReducedMotion() && video.paused) {
            hoverRef.current = true;
            playMuted();
          }
        } else {
          hoverRef.current = false;
          hardStop();
        }
      },
      { threshold: [0, 0.08, 0.25], rootMargin: "220px 0px" }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      video.removeEventListener("loadeddata", onLoaded);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
      hardStop();
    };
  }, [bindVideo, hardStop, hoverCapable, playMuted]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.muted = muted;
  }, [muted]);

  const onHoverStart = () => {
    if (!hoverCapable || prefersReducedMotion()) return;
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    hoverRef.current = true;
    playMuted();
  };

  const onHoverEnd = () => {
    if (!hoverCapable) return;
    // Tiny grace so moving onto the sound button never feels jumpy
    leaveTimerRef.current = setTimeout(() => {
      hoverRef.current = false;
      softStop();
    }, 60);
  };

  const toggleMute = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    hoverRef.current = true;

    if (muted) {
      bindVideo();
      await waitForCanPlay(video);
      video.muted = false;
      setMuted(false);
      await requestVideoPlay(video, { muted: false });
      setPlaying(true);
      setFrameReady(true);
    } else {
      video.muted = true;
      setMuted(true);
    }
  };

  const usePoster = poster && !posterError;
  const isFill = size === "fill";
  const showVideo = playing && (frameReady || loaded);

  const reel = (
    <div
      ref={containerRef}
      className={cn(
        "group relative aspect-[9/16] w-full overflow-hidden rounded-sm bg-pebble-dark-light ring-1 ring-pebble-border/40",
        "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        !isFill && size === "large" && "max-w-[320px]",
        !isFill && size === "medium" && "max-w-[260px]",
        !isFill && size === "small" && "max-w-[220px]",
        "mx-auto lg:hover:scale-[1.02]",
        className
      )}
      data-cursor={href ? "view" : undefined}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
    >
      {usePoster && (
        <Image
          src={poster}
          alt=""
          fill
          className={cn(
            "object-cover transition-opacity duration-300 ease-out",
            showVideo ? "opacity-0" : "opacity-100"
          )}
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 360px"
          onError={() => setPosterError(true)}
          aria-hidden
        />
      )}

      <video
        ref={videoRef}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload noplaybackrate noremoteplayback"
        className={cn(
          "h-full w-full object-cover transition-opacity duration-300 ease-out",
          showVideo ? "opacity-100" : "opacity-0"
        )}
        aria-label={`${label} reel`}
      />

      <button
        type="button"
        onClick={toggleMute}
        onMouseEnter={() => {
          if (leaveTimerRef.current) {
            clearTimeout(leaveTimerRef.current);
            leaveTimerRef.current = null;
          }
          hoverRef.current = true;
        }}
        className={cn(
          "absolute bottom-2.5 right-2.5 z-20 flex h-8 w-8 items-center justify-center border transition-all duration-200",
          "bg-pebble-dark/80 text-pebble-cream/90 backdrop-blur-[2px]",
          "border-pebble-border/55 hover:border-pebble-orange/70 hover:text-pebble-orange",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pebble-orange",
          "opacity-80 group-hover:opacity-100",
          !muted && "border-pebble-orange/55 text-pebble-orange opacity-100"
        )}
        aria-label={muted ? "Turn sound on" : "Turn sound off"}
        aria-pressed={!muted}
      >
        <SoundIcon on={!muted} />
      </button>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-pebble-dark/90 via-pebble-dark/30 to-transparent p-3 pt-10 sm:hidden">
        {category && (
          <span className="text-eyebrow text-pebble-orange">{category}</span>
        )}
        <p className="display-text mt-0.5 text-sm font-bold text-pebble-cream">
          {label}
        </p>
        {href && showCta && (
          <p className="mt-1 text-[10px] uppercase tracking-widest text-pebble-cream/80">
            View Project →
          </p>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 hidden bg-pebble-dark/0 transition-colors duration-300 group-hover:bg-pebble-dark/10 lg:block" />

      <div className="pointer-events-none absolute inset-0 hidden flex-col justify-end bg-gradient-to-t from-pebble-dark/90 via-pebble-dark/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:flex">
        {category && (
          <span className="text-eyebrow text-pebble-orange">{category}</span>
        )}
        <span className="display-text mt-1 text-lg font-bold text-pebble-cream">
          {label}
        </span>
        {showCta && href && (
          <span className="mt-2 text-[11px] uppercase tracking-widest text-pebble-cream/90">
            View Project →
          </span>
        )}
      </div>

      {!showVideo && !usePoster && (
        <div className="absolute inset-0 flex items-center justify-center bg-pebble-dark-light">
          <span className="h-6 w-6 animate-pulse rounded-full border border-pebble-orange/40" />
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block w-full min-w-0">
        {reel}
      </Link>
    );
  }

  return reel;
}
