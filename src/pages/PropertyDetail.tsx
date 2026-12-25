import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Bath,
  BedDouble,
  Calendar,
  Check,
  Mail,
  MapPin,
  MoveUpRight,
  Phone,
  Ruler,
  Sparkles,
} from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { PropertyGallery } from '@/components/property/PropertyGallery';
import { PropertyCard } from '@/components/property/PropertyCard';
import { FavoriteButton } from '@/components/property/FavoriteButton';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/Section';
import {
  formatPrice,
  getAgent,
  getProperty,
  getSimilarProperties,
  type Property,
} from '@/data/properties';
import NotFound from './NotFound';

function StickyBar({ property, onContact }: { property: Property; onContact: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > 520;
      const nearEnd =
        window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 240;
      setVisible(past && !nearEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 px-4 py-3 backdrop-blur-md transition-transform duration-400 ease-horizon lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[14px] font-semibold leading-none text-navy">
            {formatPrice(property.price)}
          </p>
          <p className="mt-1 text-[11px] text-navy/45">
            {property.city}, {property.state}
          </p>
        </div>
        <Button size="md" onClick={onContact}>
          Contact agent
        </Button>
      </div>
    </div>
  );
}

export default function PropertyDetail() {
  const { slug } = useParams();
  const property = slug ? getProperty(slug) : undefined;
  const [modal, setModal] = useState<'contact' | 'viewing' | null>(null);

  if (!property) return <NotFound />;

  const agent = getAgent(property.agentId);
  const similar = getSimilarProperties(property, 3);
  const pricePerSqft = Math.round(property.price / property.sqft);

  return (
    <>
      <PageHero
        className="pb-10 lg:pb-12"
        label={`${property.type} · ${property.year}`}
        title={property.name}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Properties', to: '/properties' },
          { label: property.name },
        ]}
      >
        <div className="mt-6 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="flex items-center gap-2 text-[13px] text-white/60">
            <MapPin className="h-3.5 w-3.5 text-champagne" aria-hidden="true" />
            {property.city}, {property.state}, {property.country}
          </p>
          <div className="sm:text-right">
            <p className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-none text-white">
              {formatPrice(property.price)}
            </p>
            <p className="mt-2 text-[11.5px] uppercase tracking-[0.14em] text-white/40">
              ${pricePerSqft.toLocaleString()} per sq ft
            </p>
          </div>
        </div>
      </PageHero>

      <section aria-label="Property gallery" className="bg-white py-7 lg:py-9">
        <div className="shell">
          <PropertyGallery images={property.images} title={property.name} />
        </div>
      </section>

      <section className="bg-white pb-20 lg:pb-28">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-16">
          <div>
            <dl className="grid grid-cols-2 gap-y-6 border-y border-navy/10 py-7 sm:grid-cols-4">
              {[
                { icon: BedDouble, label: 'Bedrooms', value: property.beds },
                { icon: Bath, label: 'Bathrooms', value: property.baths },
                {
                  icon: MoveUpRight,
                  label: 'Interior',
                  value: `${property.sqft.toLocaleString()} sq ft`,
                },
                { icon: Ruler, label: 'Lot', value: property.lot },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-champagne-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-[10.5px] uppercase tracking-[0.14em] text-navy/40">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[14px] font-medium text-navy">{item.value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <SectionLabel>Overview</SectionLabel>
              <p className="mt-5 max-w-[62ch] text-[14.5px] leading-[1.8] text-navy/70">
                {property.summary}
              </p>
              <p className="mt-4 max-w-[62ch] text-[14.5px] leading-[1.8] text-navy/70">
                {property.description}
              </p>
            </div>

            <blockquote className="mt-9 border-l-2 border-champagne bg-ivory/70 px-6 py-5">
              <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-champagne-deep">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Architect&rsquo;s note
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-navy/75 italic">
                {property.architectNote}
              </p>
            </blockquote>

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <div>
                <h2 className="text-[15px] font-semibold uppercase tracking-[0.14em] text-navy">
                  Key features
                </h2>
                <ul className="mt-5 space-y-3">
                  {property.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[13.5px] text-navy/70">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-deep" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-[15px] font-semibold uppercase tracking-[0.14em] text-navy">
                  Amenities
                </h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="rounded-full border border-navy/12 px-3 py-1.5 text-[12px] text-navy/65"
                    >
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-navy/10 pt-6 text-[12.5px] text-navy/45">
              <span className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Built {property.year}
              </span>
              <span>Reference {property.id.slice(0, 3).toUpperCase()}-{property.year}</span>
              <span>Private viewings by appointment</span>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-[12px] border border-navy/10 bg-white p-6 shadow-[0_20px_60px_-40px_rgba(10,17,40,0.5)]">
              <p className="text-[10.5px] uppercase tracking-[0.16em] text-navy/40">Asking price</p>
              <p className="mt-2 text-[26px] font-semibold leading-none tracking-[-0.02em] text-navy">
                {formatPrice(property.price)}
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-navy/10 pt-6">
                <img
                  src={agent.photo}
                  alt={agent.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-[14px] font-medium text-navy">{agent.name}</p>
                  <p className="text-[11.5px] text-navy/50">{agent.role}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <Button size="lg" withArrow onClick={() => setModal('contact')}>
                  Contact agent
                </Button>
                <Button variant="outline" size="lg" onClick={() => setModal('viewing')}>
                  Schedule a viewing
                </Button>
                <FavoriteButton
                  id={property.id}
                  name={property.name}
                  showLabel
                  className="mt-1 w-full justify-center"
                />
              </div>

              <div className="mt-5 flex flex-col gap-2 border-t border-navy/10 pt-5 text-[12.5px] text-navy/55">
                <a href={`tel:${agent.phone.replace(/[^\d]/g, '')}`} className="flex items-center gap-2 hover:text-navy">
                  <Phone className="h-3.5 w-3.5 text-champagne-deep" aria-hidden="true" />
                  {agent.phone}
                </a>
                <a href={`mailto:${agent.email}`} className="flex items-center gap-2 hover:text-navy">
                  <Mail className="h-3.5 w-3.5 text-champagne-deep" aria-hidden="true" />
                  {agent.email}
                </a>
              </div>
            </div>

            <p className="mt-4 px-1 text-[11.5px] leading-relaxed text-navy/40">
              All enquiries are handled in confidence. Typical response within one business day.
            </p>
          </aside>
        </div>
      </section>

      <section aria-labelledby="similar-title" className="bg-ivory py-16 lg:py-20">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Also consider</SectionLabel>
              <h2
                id="similar-title"
                className="mt-4 text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight text-navy"
              >
                Similar properties
              </h2>
            </div>
            <Link
              to="/properties"
              className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-navy/60 transition-colors hover:text-navy"
            >
              View all
            </Link>
          </div>

          <div className="mt-9 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </div>
      </section>

      <StickyBar property={property} onContact={() => setModal('contact')} />

      <Modal
        open={modal === 'contact'}
        onClose={() => setModal(null)}
        title="Contact the agent"
        description={`Enquire about ${property.name} with ${agent.name}.`}
      >
        <InquiryForm
          intent="contact"
          propertyName={property.name}
          compact
          onDone={() => undefined}
        />
      </Modal>

      <Modal
        open={modal === 'viewing'}
        onClose={() => setModal(null)}
        title="Schedule a private viewing"
        description={`Choose a preferred time and we will confirm with ${agent.name}.`}
      >
        <InquiryForm intent="viewing" propertyName={property.name} compact />
      </Modal>

    </>
  );
}
