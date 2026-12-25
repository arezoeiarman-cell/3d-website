import { Mail, Phone } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { CTASection } from '@/components/home/CTASection';
import { Reveal } from '@/components/ui/Reveal';
import { team } from '@/data/site';

export default function Team() {
  return (
    <>
      <PageHero
        image="/images/p4-a.webp"
        label="Our Team"
        title="Senior advisors, not a call centre"
        description="Every instruction is handled by a principal of the firm. The person you meet first is the person who negotiates and closes."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Team' }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="shell grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:gap-y-16">
          {team.map((member, index) => (
            <Reveal key={member.id} delay={(index % 2) * 90}>
              <article className="group flex flex-col gap-5 sm:flex-row sm:gap-6">
                <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-[10px] bg-ivory media-zoom sm:w-[210px]">
                  <img
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col">
                  <h2 className="text-[19px] font-medium tracking-[-0.01em] text-navy">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-champagne-deep">
                    {member.role}
                  </p>
                  <p className="mt-4 text-[13.5px] leading-[1.75] text-navy/60">{member.bio}</p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-[12.5px] text-navy/55">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 transition-colors hover:text-navy"
                    >
                      <Mail className="h-3.5 w-3.5 text-champagne-deep" aria-hidden="true" />
                      {member.email}
                    </a>
                    <a
                      href={`tel:${member.phone.replace(/[^\d]/g, '')}`}
                      className="flex items-center gap-2 transition-colors hover:text-navy"
                    >
                      <Phone className="h-3.5 w-3.5 text-champagne-deep" aria-hidden="true" />
                      {member.phone}
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
