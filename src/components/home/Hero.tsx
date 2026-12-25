export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[88svh] items-start overflow-hidden bg-navy-950 lg:min-h-[94svh]"
    >
      <img
        src="/images/hero.webp"
        alt="A contemporary glass-walled villa with an infinity pool reflecting the blue-hour sky"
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
