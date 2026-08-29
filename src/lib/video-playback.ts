let activeVideo: HTMLVideoElement | null = null;

export function requestVideoPlay(video: HTMLVideoElement) {
  if (activeVideo && activeVideo !== video && !activeVideo.paused) {
    activeVideo.pause();
  }
  activeVideo = video;
  return video.play().catch(() => undefined);
}

export function releaseVideo(video: HTMLVideoElement) {
  video.pause();
  if (activeVideo === video) {
    activeVideo = null;
  }
}
