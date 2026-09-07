let activeVideo: HTMLVideoElement | null = null;

export function requestVideoPlay(
  video: HTMLVideoElement,
  options?: { muted?: boolean }
) {
  if (activeVideo && activeVideo !== video) {
    activeVideo.pause();
    activeVideo.muted = true;
  }

  if (typeof options?.muted === "boolean") {
    video.muted = options.muted;
  }

  activeVideo = video;
  return video.play().catch(() => undefined);
}

/** Pause without tearing down the buffer — faster re-hover. */
export function softPause(video: HTMLVideoElement) {
  video.pause();
  video.muted = true;
  if (activeVideo === video) {
    activeVideo = null;
  }
}

export function releaseVideo(video: HTMLVideoElement) {
  video.pause();
  video.muted = true;
  if (activeVideo === video) {
    activeVideo = null;
  }
}
