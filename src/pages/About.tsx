import { Link } from 'react-router-dom';
import { PageHero } from '@/components/layout/PageHero';
import { CTASection } from '@/components/home/CTASection';
import { SectionHeading, SectionLabel } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { stats, values } from '@/data/site';
import { team } from '@/data/site';

export default function About() {
  return (
    <>
      <PageHero
        image="/images/about-1.webp"
        label="About Us"
        title="A real estate practice built on architectural judgement"
        description="Horizon Properties was founded on a simple belief: significant buildings deserve representation that understands them."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <SectionLabel>Our story</SectionLabel>
            <h2 className="mt-5 text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1.08] text-navy">
              Eighteen years of quiet, deliberate transactions
            </h2>
          </Reveal>

          <Reveal delay={100} className="space-y-5 text-[14.5px] leading-[1.85] text-navy/65">
            <p>
              Horizon Properties began in 2008 with three listings and a conviction that the
              houses worth caring about were being sold badly — flattened into portals, priced by
              the square foot, photographed in the middle of the day.
            </p>
            <p>
              We took the opposite approach. Every home we represent is documented properly, priced
              with evidence, and shown to a small number of qualified buyers rather than the widest
              possible audience. It is slower. It produces better outcomes for both sides.
            </p>
            <p>
              Today the practice works across Texas, California, Arizona, Colorado and Nevada, with
              a team of four senior advisors and a network of architects, planners and craftspeople
              we trust.
            </p>
            <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-navy/40">
              Daniel Morgan — Managing Director
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Practice in numbers" className="bg-ivory py-14 lg:py-16">
        <div className="shell grid grid-cols-2 gap-y-10 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 70}>
              <p className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.02em] text-navy">
                {stat.value}
              </p>
              <p className="mt-2.5 text-[11px] uppercase tracking-[0.16em] text-navy/40">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="shell">
          <Reveal>
            <SectionHeading
              label="How we work"
              title="Three commitments we do not negotiate"
              description="They shape every instruction we accept — and every one we decline."
            />
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-3 lg:mt-14 lg:gap-10">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 90}>
                <div className="border-t border-navy/12 pt-6">
                  <span className="text-[11px] font-medium tracking-[0.18em] text-champagne-deep">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-[17px] font-medium tracking-[-0.01em] text-navy">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.75] text-navy/60">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 lg:pb-24">
        <div className="shell">
          <Reveal>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-navy-900 sm:col-span-2 sm:aspect-[16/9]">
                <img
                  src="/images/about-2.webp"
                  alt="Warm interior detail of a Horizon residence"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-navy-900 sm:aspect-auto">
                <img
                  src="/images/why-1.webp"
                  alt="Modern residence at dusk"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-20">
        <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <SectionLabel>Our team</SectionLabel>
            <h2 className="mt-4 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight text-navy">
              Four advisors. One point of contact.
            </h2>
            <p className="mt-3 text-[13.5px] text-navy/55">
              {team.map((member) => member.name.split(' ')[0]).join(', ')} — reachable directly.
            </p>
          </div>
          <Link
            to="/team"
            className="inline-flex h-11 items-center rounded-[5px] bg-navy px-5 text-[13px] font-medium text-white transition-colors hover:bg-navy-700"
          >
            Meet the team
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
