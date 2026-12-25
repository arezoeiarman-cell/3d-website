import { useRef, useState } from 'react';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { useScrollVideoScrub } from '@/lib/useScrollVideoScrub';
import { cn } from '@/lib/utils';

const DESKTOP_VIDEO = '/videos/hero-desktop.mp4';
const MOBILE_VIDEO = '/videos/hero-mobile.mp4';
const POSTER = '/videos/hero-poster.webp';
const FALLBACK_IMAGE = '/images/hero.webp';

const HERO_IMAGE_ALT =
  'A contemporary glass-walled villa with an infinity pool reflecting the blue-hour sky';

/** Lighter encode for phones; chosen once per mount, not per resize. */
function heroVideoSource() {
  if (typeof window === 'undefined') return DESKTOP_VIDEO;
  return window.matchMedia('(max-width: 767px)').matches ? MOBILE_VIDEO : DESKTOP_VIDEO;
}

/**
 * The original hero, used when the visitor prefers reduced motion or when the
 * video cannot be loaded. Keeps the page complete without the scroll scene.
 */
function StaticHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[88svh] items-start overflow-hidden bg-navy-950 lg:min-h-[94svh]"
    >
      <img
        src={FALLBACK_IMAGE}
        alt={HERO_IMAGE_ALT}
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full animate-hero-settle object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,11,24,0.94)_0%,rgba(8,15,34,0.72)_26%,rgba(8,15,34,0.28)_48%,rgba(6,11,24,0.12)_70%,rgba(6,11,24,0.55)_100%)]"
      />

      <div className="shell flex w-full flex-col items-center pb-16 pt-[16svh] text-center sm:pt-[15svh] lg:pt-[17svh]">
        <h1
          id="hero-title"
          className="max-w-4xl animate-fade-up text-[clamp(2.05rem,5.4vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white text-shadow-hero"
        >
          <span className="block">Discover Exceptional</span>
          <span className="block">Homes &amp; Investments</span>
        </h1>

        <p
          className="mt-5 max-w-[30rem] animate-fade-up text-[13.5px] leading-relaxed text-white/80 sm:text-[15px]"
          style={{ animationDelay: '160ms' }}
        >
          Premium properties in prime locations. Find your dream home
          <br className="hidden sm:block" /> or the perfect investment with confidence.
        </p>
      </div>
    </section>
  );
}

/**
 * Scroll-driven hero. A tall section provides the travel, a sticky viewport
 * holds the scene, and the scroll position inside that travel drives the video
 * timeline (see useScrollVideoScrub). The video never plays: it is scrubbed.
 */
export function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const [src] = useState(heroVideoSource);

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const loadBarRef = useRef<HTMLDivElement>(null);

  const status = useScrollVideoScrub({
    sectionRef,
    videoRef,
    contentRef,
    hintRef,
    loadBarRef,
    enabled: !reducedMotion,
  });

  if (reducedMotion || status === 'failed') return <StaticHero />;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate h-[260svh] bg-navy-950 md:h-[300svh]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* The clip's first frame doubles as the loading surface, so the hero is
            never a blank rectangle while the video buffers. */}
        <img
          src={POSTER}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <video
          ref={videoRef}
          src={src}
          poster={POSTER}
          preload="auto"
          muted
          playsInline
          disableRemotePlayback
          tabIndex={-1}
          aria-hidden="true"
          data-hero-video=""
          className={cn(
            'absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1200ms] ease-horizon',
            status === 'ready' ? 'opacity-100' : 'opacity-0',
          )}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,11,24,0.94)_0%,rgba(8,15,34,0.72)_26%,rgba(8,15,34,0.28)_48%,rgba(6,11,24,0.12)_70%,rgba(6,11,24,0.55)_100%)]"
        />

        <div ref={contentRef} className="relative z-10 will-change-transform">
          <div className="shell flex flex-col items-center pt-[16svh] text-center sm:pt-[15svh] lg:pt-[17svh]">
            <h1
              id="hero-title"
              className="max-w-4xl animate-fade-up text-[clamp(2.05rem,5.4vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white text-shadow-hero"
            >
              <span className="block">Discover Exceptional</span>
              <span className="block">Homes &amp; Investments</span>
            </h1>

            <p
              className="mt-5 max-w-[30rem] animate-fade-up text-[13.5px] leading-relaxed text-white/80 sm:text-[15px]"
              style={{ animationDelay: '160ms' }}
            >
              Premium properties in prime locations. Find your dream home
              <br className="hidden sm:block" /> or the perfect investment with confidence.
            </p>
          </div>
        </div>

        <div
          ref={hintRef}
          className="pointer-events-none absolute inset-x-0 bottom-7 z-10 flex flex-col items-center gap-3"
        >
          <span className="label-overline text-white/60">Scroll to explore</span>
          <span
            aria-hidden="true"
            className="h-9 w-px bg-gradient-to-b from-champagne/70 to-transparent"
          />
        </div>

        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-x-0 bottom-0 z-10 h-px bg-white/10 transition-opacity duration-700 ease-horizon',
            status === 'ready' ? 'opacity-0' : 'opacity-100',
          )}
        >
          <div ref={loadBarRef} className="h-px origin-left scale-x-0 bg-champagne" />
        </div>
      </div>
    </section>
  );
}
