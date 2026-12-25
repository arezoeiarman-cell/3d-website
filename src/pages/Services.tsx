import { Check } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { CTASection } from '@/components/home/CTASection';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/Button';
import { services } from '@/data/site';

export default function Services() {
  return (
    <>
      <PageHero
        image="/images/p7-a.webp"
        label="Services"
        title="Every discipline a property decision requires"
        description="Valuation, marketing, negotiation and advisory — handled by one senior team, under one instruction."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="shell space-y-16 lg:space-y-24">
          {services.map((service, index) => (
            <Reveal key={service.id}>
              <article
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? 'lg:[&>figure]:order-2' : ''
                }`}
              >
                <figure className="relative overflow-hidden rounded-[12px] bg-navy-900 media-zoom">
                  <div className="aspect-[16/11] w-full">
                    <img
                      src={service.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </figure>

                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-medium tracking-[0.18em] text-champagne-deep">
                      0{index + 1}
                    </span>
                    <span aria-hidden="true" className="h-px w-8 bg-champagne-deep/40" />
                  </div>
                  <h2 className="mt-4 text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.12] text-navy">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-[48ch] text-[14px] leading-[1.8] text-navy/65">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[13px] text-navy/60">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-deep" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink to="/contact" variant="outline" size="md" withArrow className="mt-7">
                    Enquire about this service
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-16">
        <div className="shell flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <SectionLabel>Not sure where to start?</SectionLabel>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-navy/65">
              Tell us what you are trying to achieve and we will tell you honestly whether we can
              help — and what it would cost.
            </p>
          </div>
          <ButtonLink to="/contact" size="lg" withArrow className="shrink-0">
            Book a consultation
          </ButtonLink>
        </div>
      </section>

      <CTASection />
    </>
  );
}
