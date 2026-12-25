import { useEffect, useState, type RefObject } from 'react';

/**
 * Scroll-driven video scrubbing.
 *
 * The video is never played. It stays paused for its whole life and we only move
 * its timeline with `video.currentTime`, so the user's scroll position *is* the
 * playback head — down moves forward, up rewinds, stopping freezes the frame.
 *
 * How it stays smooth:
 *  - The scroll listener is passive and does nothing but request a frame. All
 *    measuring and writing happens inside requestAnimationFrame, so we never
 *    fight the browser's rendering cadence.
 *  - Scroll progress is converted to a target time, and the time we actually
 *    seek to follows that target with a frame-rate independent exponential
 *    smoothing (FOLLOW_MS). Discrete wheel/touch deltas therefore read as one
 *    continuous camera move instead of a series of jumps.
 *  - Seeks are throttled: we only write `currentTime` when it differs from the
 *    rendered time by at least half a frame, and never while a previous seek is
 *    still in flight. A fast flick collapses into a single seek to the latest
 *    position instead of a queue of hundreds.
 *  - The loop stops itself once the smoothed time has settled on the target, so
 *    an idle hero costs nothing.
 *
 * Encoding matters as much as the code: this hero ships H.264 "all-intra"
 * encodes (every frame is a keyframe), because a normal GOP forces the decoder
 * to walk from the previous keyframe on every seek — that is what makes
 * scrubbing stutter. Preferred source characteristics, all applied to the
 * files in /public/videos:
 *  - every frame a keyframe (`-g 1 -keyint_min 1 -sc_threshold 0`)
 *  - browser friendly MP4/H.264 High profile, yuv420p, `+faststart`
 *    (moov atom first so the browser can start seeking immediately)
 *  - no audio track (unused weight, and no chance of a stray play())
 *  - modest resolution and bitrate (1168x768 desktop, 720x474 mobile)
 *  - a separate, smaller mobile encode chosen at mount
 * A VP9/WebM all-intra variant was produced and rejected for this clip: it came
 * out at 24 MB for the same footage at lower quality, so H.264 is the faster
 * and lighter seek target for every browser here.
 */

/** Time constant of the follow between scroll progress and the timeline. */
const FOLLOW_MS = 60;
/** One 24fps frame is ~42ms; asking for less than half a frame is wasted work. */
const MIN_SEEK_STEP = 1 / 48;
/** Stop the loop once the smoothed time is this close to the target (seconds). */
const SETTLE_EPSILON = 0.0015;
/** Never seek exactly to `duration`: the last frame lives just before it. */
const TAIL_GUARD = 0.04;
/** Give up waiting on a stuck seek after roughly three seconds. */
const MAX_SEEK_WAIT_FRAMES = 180;

export type ScrubStatus = 'loading' | 'ready' | 'failed';

type ScrubRefs = {
  sectionRef: RefObject<HTMLElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
  contentRef: RefObject<HTMLElement | null>;
  hintRef: RefObject<HTMLElement | null>;
  loadBarRef: RefObject<HTMLElement | null>;
};

const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);

function smoothstep(from: number, to: number, value: number) {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
}

export function useScrollVideoScrub({
  sectionRef,
  videoRef,
  contentRef,
  hintRef,
  loadBarRef,
  enabled,
}: ScrubRefs & { enabled: boolean }): ScrubStatus {
  const [status, setStatus] = useState<ScrubStatus>('loading');

  useEffect(() => {
    if (!enabled) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    let frame = 0;
    let lastTs = 0;
    let duration = 0;
    let target = 0;
    let smoothed = 0;
    let seekWait = 0;
    let inView = true;
    let disposed = false;
    let lastText = -1;
    let lastHint = -1;

    const paintOverlay = (progress: number) => {
      const content = contentRef.current;
      if (content) {
        // The headline holds still for the opening beat, then steps aside so the
        // scene is unobstructed for the rest of the traverse.
        const out = smoothstep(0.02, 0.24, progress);
        if (Math.abs(out - lastText) > 0.002) {
          lastText = out;
          content.style.opacity = (1 - out).toFixed(3);
          content.style.transform = `translate3d(0, ${(-28 * out).toFixed(1)}px, 0)`;
          content.style.pointerEvents = out > 0.9 ? 'none' : '';
        }
      }

      const hint = hintRef.current;
      if (hint) {
        const fade = smoothstep(0, 0.05, progress);
        if (Math.abs(fade - lastHint) > 0.01) {
          lastHint = fade;
          hint.style.opacity = (1 - fade).toFixed(3);
        }
      }
    };

    const paintBuffer = () => {
      const bar = loadBarRef.current;
      if (!bar || !duration) return;
      const ranges = video.buffered;
      const buffered = ranges.length ? ranges.end(ranges.length - 1) : 0;
      bar.style.transform = `scaleX(${clamp01(buffered / duration).toFixed(3)})`;
    };

    const tick = (ts: number) => {
      frame = 0;
      if (disposed) return;

      const dt = lastTs ? Math.min(ts - lastTs, 64) : 16.7;
      lastTs = ts;

      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const progress =
        travel > 0 ? clamp01(-rect.top / travel) : rect.top <= 0 ? 1 : 0;

      paintOverlay(progress);

      if (duration <= 0) {
        lastTs = 0;
        return;
      }

      const lastFrame = Math.max(duration - TAIL_GUARD, 0);
      target = progress * lastFrame;

      smoothed += (target - smoothed) * (1 - Math.exp(-dt / FOLLOW_MS));
      if (Math.abs(target - smoothed) < SETTLE_EPSILON) smoothed = target;
      smoothed = Math.min(Math.max(smoothed, 0), lastFrame);

      if (!video.seeking && Math.abs(video.currentTime - smoothed) > MIN_SEEK_STEP) {
        video.currentTime = smoothed;
      }

      if (video.seeking) {
        seekWait += 1;
        if (seekWait < MAX_SEEK_WAIT_FRAMES) schedule();
        else {
          seekWait = 0;
          lastTs = 0;
        }
        return;
      }

      seekWait = 0;

      if (Math.abs(target - smoothed) > SETTLE_EPSILON) {
        schedule();
        return;
      }

      // Settled: land exactly on the target so the opening and closing frames
      // are precise, then let the loop sleep until the next scroll.
      if (!video.seeking && Math.abs(video.currentTime - target) > SETTLE_EPSILON) {
        video.currentTime = target;
      }
      lastTs = 0;
    };

    const schedule = () => {
      if (!frame && !disposed) frame = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (inView) schedule();
    };
    const onResize = () => schedule();
    const onLoadedMetadata = () => {
      duration = Number.isFinite(video.duration) ? video.duration : 0;
      paintBuffer();
      schedule();
    };
    const onProgress = () => paintBuffer();
    const onReady = () => {
      setStatus('ready');
      schedule();
    };
    const onError = () => {
      // Stop the loop; the hero falls back to its static image.
      disposed = true;
      if (frame) window.cancelAnimationFrame(frame);
      setStatus('failed');
    };
    // Belt and braces: nothing in this hero may ever start playback.
    const onPlay = () => video.pause();

    video.pause();
    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('loadeddata', onReady);
    video.addEventListener('canplay', onReady);
    video.addEventListener('progress', onProgress);
    video.addEventListener('error', onError);
    video.addEventListener('play', onPlay);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    if (video.readyState >= 2) onReady();
    else if (video.readyState >= 1) onLoadedMetadata();

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
          if (inView) schedule();
        },
        { rootMargin: '120px 0px' },
      );
      observer.observe(section);
    }

    schedule();

    return () => {
      disposed = true;
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('progress', onProgress);
      video.removeEventListener('error', onError);
      video.removeEventListener('play', onPlay);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [contentRef, enabled, hintRef, loadBarRef, sectionRef, videoRef]);

  return status;
}
