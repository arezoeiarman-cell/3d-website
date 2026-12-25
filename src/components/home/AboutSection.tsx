import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function AboutSection() {
  return (
    <section aria-labelledby="about-title" className="bg-white py-20 lg:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
        <Reveal>
          <SectionLabel>About Us</SectionLabel>
          <h2
            id="about-title"
            className="mt-5 text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.05] text-navy"
          >
            Who We Are
          </h2>
          <p className="mt-6 max-w-[42ch] text-[14.5px] leading-[1.75] text-navy/65 sm:text-[15.5px]">
            At Horizon Properties, we connect people with extraordinary homes and smart
            investments. Integrity, transparency, and client satisfaction are at the heart of
            everything we do.
          </p>
          <ButtonLink to="/about" size="lg" withArrow className="mt-8">
            Learn More
          </ButtonLink>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="flex items-stretch gap-3">
            <div className="relative aspect-[4/3] flex-1 overflow-hidden rounded-[14px] bg-navy-900 media-zoom">
              <img
                src="/images/about-1.webp"
                alt="A two-storey modern residence with palm trees and a landscaped lawn"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="relative w-[84px] shrink-0 overflow-hidden rounded-[14px] bg-navy-900 sm:w-[108px]">
              <img
                src="/images/about-2.webp"
                alt="Detail of a warm, softly lit interior"
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-110 object-cover blur-[2px]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-white/20" />
            </div>
          </div>

          <Link
            to="/properties"
            aria-label="Browse our property portfolio"
            className="group absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-[0_10px_30px_-10px_rgba(10,17,40,0.5)] transition-all duration-400 ease-horizon hover:bg-navy hover:text-white sm:h-12 sm:w-12"
            style={{ left: 'calc(100% - 100px)' }}
          >
            <ArrowRight
              className="h-4 w-4 transition-transform duration-400 ease-horizon group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
