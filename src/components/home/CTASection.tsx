import { KeyRound } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function CTASection() {
  return (
    <section aria-labelledby="cta-title" className="bg-white pb-16 pt-4 lg:pb-24">
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-7 rounded-[16px] bg-mist px-6 py-8 sm:flex-row sm:items-center sm:gap-8 lg:px-10 lg:py-9">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy text-champagne lg:h-16 lg:w-16">
              <KeyRound className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
            </span>

            <div className="flex-1">
              <h2
                id="cta-title"
                className="text-[clamp(1.15rem,2.1vw,1.6rem)] font-semibold leading-snug tracking-[-0.02em] text-navy"
              >
                Ready to Find Your Perfect Property?
              </h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-navy/55">
                Let our experts guide you to the right home or investment.
              </p>
            </div>

            <ButtonLink to="/contact" size="lg" withArrow className="w-full shrink-0 sm:w-auto">
              Get in Touch
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
