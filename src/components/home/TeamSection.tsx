import { Mail, Phone } from 'lucide-react';
import { team } from '@/data/site';
import { SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function TeamSection() {
  return (
    <section aria-labelledby="team-title" className="bg-white py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            align="center"
            label="Our Team"
            title={<span id="team-title">The people behind the practice</span>}
            description="A small, senior team. You will deal with the same advisor from first conversation to closing."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {team.map((member, index) => (
            <Reveal key={member.id} delay={index * 80}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-ivory media-zoom">
                  <img
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center gap-2 p-3 opacity-0 transition-all duration-500 ease-horizon group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Email ${member.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-navy transition-colors hover:bg-champagne"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={`tel:${member.phone.replace(/[^\d]/g, '')}`}
                      aria-label={`Call ${member.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-navy transition-colors hover:bg-champagne"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <h3 className="mt-4 text-[15.5px] font-medium tracking-[-0.01em] text-navy">
                  {member.name}
                </h3>
                <p className="mt-1 text-[12.5px] text-navy/50">{member.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
