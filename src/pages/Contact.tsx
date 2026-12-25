import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { SectionLabel } from '@/components/ui/Section';
import { site } from '@/data/site';

const details = [
  {
    icon: Phone,
    label: 'Telephone',
    value: site.phone,
    href: site.phoneHref,
  },
  {
    icon: Mail,
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: MapPin,
    label: 'Office',
    value: `${site.address.line1}, ${site.address.line2}`,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: site.hours,
  },
];

export default function Contact() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Start a conversation"
        description="Tell us what you are looking for — or what you are thinking of selling. We reply within one business day."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div>
            <SectionLabel>Get in touch</SectionLabel>
            <h2 className="mt-5 text-[clamp(1.7rem,2.8vw,2.4rem)] leading-[1.1] text-navy">
              We would rather talk than transact
            </h2>
            <p className="mt-5 max-w-[42ch] text-[14px] leading-[1.8] text-navy/60">
              Whether you are buying your first architecturally significant home or reviewing a
              portfolio, the first conversation is a short one — and free of obligation.
            </p>

            <dl className="mt-10 divide-y divide-navy/10 border-t border-navy/10">
              {details.map((detail) => (
                <div key={detail.label} className="flex items-start gap-4 py-5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy/[0.05] text-navy">
                    <detail.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.16em] text-navy/40">
                      {detail.label}
                    </dt>
                    <dd className="mt-1 text-[13.5px] text-navy/75">
                      {detail.href ? (
                        <a href={detail.href} className="transition-colors hover:text-navy">
                          {detail.value}
                        </a>
                      ) : (
                        detail.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[12px] border border-navy/10 bg-white p-6 shadow-[0_24px_70px_-50px_rgba(10,17,40,0.6)] sm:p-8">
            <h2 className="text-lg font-semibold text-navy">Send an enquiry</h2>
            <p className="mt-1.5 text-[13px] text-navy/55">
              Required fields are marked by the form itself — we only ask for what we need.
            </p>
            <div className="mt-6">
              <InquiryForm intent="contact" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-16">
        <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="label-overline text-champagne-deep">Visit by appointment</p>
            <p className="mt-4 text-[15px] leading-relaxed text-navy/70">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:w-auto">
            {['/images/svc-2.webp', '/images/svc-4.webp', '/images/svc-5.webp'].map((image) => (
              <div
                key={image}
                className="h-20 w-20 overflow-hidden rounded-[8px] bg-navy-900 sm:h-24 sm:w-24"
              >
                <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
