import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/site';
import { SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="bg-ivory py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              label="Services"
              title={<span id="services-title">A practice built around the property</span>}
              description="Six disciplines, one point of contact. We handle the valuation, the marketing, the negotiation and the paperwork so you can stay focused on the decision itself."
            />
          </Reveal>
          <Reveal delay={100}>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 border-b border-navy/20 pb-1 text-[12.5px] font-medium uppercase tracking-[0.14em] text-navy/70 transition-colors hover:border-navy hover:text-navy"
            >
              All services
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-horizon group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={(index % 3) * 90}>
              <Link
                to="/services"
                className="group relative block overflow-hidden rounded-[10px] bg-navy-900 media-zoom"
              >
                <div className="aspect-[4/3] w-full">
                  <img
                    src={service.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <span>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-champagne">
                      0{index + 1}
                    </span>
                    <span className="mt-2 block text-[16px] font-medium leading-snug text-white">
                      {service.title}
                    </span>
                  </span>
                  <span className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 ease-horizon group-hover:border-champagne group-hover:bg-champagne group-hover:text-navy">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
