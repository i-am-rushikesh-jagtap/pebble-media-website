"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { releaseVideo, requestVideoPlay } from "@/lib/video-playback";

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
  const [loaded, setLoaded] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [posterError, setPosterError] = useState(false);

  const bindVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video || loaded) return;
    video.src = src;
    video.load();
    setLoaded(true);
  }, [src, loaded]);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const onFrame = () => setFrameReady(true);
    video.addEventListener("loadeddata", onFrame);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          bindVideo();
          if (!prefersReducedMotion()) {
            requestVideoPlay(video);
          }
        } else {
          releaseVideo(video);
        }
      },
      { threshold: [0, 0.15, 0.4], rootMargin: "120px" }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      video.removeEventListener("loadeddata", onFrame);
      releaseVideo(video);
    };
  }, [bindVideo]);

  const usePoster = poster && !posterError;
  const isFill = size === "fill";
  const showVideo = frameReady || loaded;

  const reel = (
    <div
      ref={containerRef}
      className={cn(
        "group relative aspect-[9/16] w-full overflow-hidden rounded-sm bg-pebble-dark-light ring-1 ring-pebble-border/40 transition-transform duration-500 ease-out",
        !isFill && size === "large" && "max-w-[320px]",
        !isFill && size === "medium" && "max-w-[260px]",
        !isFill && size === "small" && "max-w-[220px]",
        "mx-auto lg:hover:scale-[1.015]",
        className
      )}
      data-cursor={href ? "view" : undefined}
    >
      {usePoster && (
        <Image
          src={poster}
          alt=""
          fill
          className={cn(
            "object-cover transition-opacity duration-500",
            showVideo ? "opacity-0" : "opacity-100"
          )}
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 360px"
          onError={() => setPosterError(true)}
          aria-hidden
        />
      )}

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        className={cn(
          "h-full w-full object-cover transition-opacity duration-500",
          showVideo ? "opacity-100" : "opacity-0"
        )}
        aria-label={`${label} reel`}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-pebble-dark/90 via-pebble-dark/30 to-transparent p-3 pt-10 sm:hidden">
        {category && (
          <span className="text-eyebrow text-pebble-orange">{category}</span>
        )}
        <p className="display-text mt-0.5 text-sm font-bold text-pebble-cream">{label}</p>
        {href && showCta && (
          <p className="mt-1 text-[10px] uppercase tracking-widest text-pebble-cream/80">
            View Project →
          </p>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 hidden bg-pebble-dark/0 transition-colors duration-300 group-hover:bg-pebble-dark/15 lg:block" />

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
