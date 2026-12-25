import { Link } from 'react-router-dom';
import { BedDouble, Bath, MapPin, MoveUpRight } from 'lucide-react';
import type { Property } from '@/data/properties';
import { formatPrice } from '@/data/properties';
import { FavoriteButton } from './FavoriteButton';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  variant?: 'grid' | 'overlay';
  compact?: boolean;
  priority?: boolean;
  className?: string;
}

function Specs({ property, tone }: { property: Property; tone: 'light' | 'dark' }) {
  const text = tone === 'light' ? 'text-navy/55' : 'text-white/70';
  const icon = tone === 'light' ? 'text-navy/35' : 'text-white/50';

  return (
    <ul className={cn('flex items-center gap-4 text-[12px]', text)}>
      <li className="flex items-center gap-1.5">
        <BedDouble className={cn('h-3.5 w-3.5', icon)} aria-hidden="true" />
        {property.beds} <span className="sr-only">bedrooms</span>
      </li>
      <li className="flex items-center gap-1.5">
        <Bath className={cn('h-3.5 w-3.5', icon)} aria-hidden="true" />
        {property.baths} <span className="sr-only">bathrooms</span>
      </li>
      <li className="flex items-center gap-1.5">
        <MoveUpRight className={cn('h-3.5 w-3.5', icon)} aria-hidden="true" />
        {property.sqft.toLocaleString()} <span className="sr-only">square feet</span>
      </li>
    </ul>
  );
}

export function PropertyCard({
  property,
  variant = 'grid',
  compact = false,
  priority = false,
  className,
}: PropertyCardProps) {
  const location = `${property.city}, ${property.state}`;

  if (variant === 'overlay') {
    return (
      <Link
        to={`/properties/${property.slug}`}
        className={cn(
          'group relative block h-full w-full overflow-hidden rounded-[10px] bg-navy-900 media-zoom',
          'focus-visible:outline-offset-4',
          className,
        )}
      >
        <img
          src={property.images[0]}
          alt={`${property.name} in ${location}`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/15 to-transparent"
        />
        <span className="absolute inset-0 ring-1 ring-inset ring-white/10" aria-hidden="true" />

        <FavoriteButton
          id={property.id}
          name={property.name}
          tone="dark"
          className="absolute right-3 top-3 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
        />

        <div className="absolute inset-x-0 bottom-0 p-4 text-white lg:p-5">
          <p className="text-[15px] font-medium leading-snug tracking-[-0.01em] lg:text-[17px]">
            {property.name}
          </p>
          {compact ? (
            <p className="mt-1 text-[11px] text-white/60">{formatPrice(property.price)}</p>
          ) : (
            <div className="mt-1.5 flex items-end justify-between gap-3">
              <p className="flex items-center gap-1.5 text-[11.5px] text-white/70">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                {location}, {property.country}
              </p>
              <p className="shrink-0 text-[12.5px] font-medium text-white">
                {formatPrice(property.price)}
              </p>
            </div>
          )}
        </div>
      </Link>
    );
  }

  return (
    <article className={cn('group flex flex-col', className)}>
      <Link
        to={`/properties/${property.slug}`}
        className="relative block overflow-hidden rounded-[10px] bg-navy-900 media-zoom focus-visible:outline-offset-4"
      >
        <div className="aspect-[4/3] w-full">
          <img
            src={property.images[0]}
            alt={`${property.name} in ${location}`}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-white/92 px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-navy backdrop-blur-sm">
          {property.type}
        </span>
        <FavoriteButton
          id={property.id}
          name={property.name}
          tone="light"
          className="absolute right-3 top-3 z-10"
        />
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[16.5px] font-medium leading-snug tracking-[-0.01em]">
            <Link to={`/properties/${property.slug}`} className="hover:text-navy-700">
              {property.name}
            </Link>
          </h3>
          <p className="shrink-0 pt-0.5 text-[14px] font-medium text-navy">
            {formatPrice(property.price)}
          </p>
        </div>
        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-navy/50">
          <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
          {location}, {property.country}
        </p>
        <div className="mt-4 border-t border-navy/10 pt-3">
          <Specs property={property} tone="light" />
        </div>
      </div>
    </article>
  );
}
