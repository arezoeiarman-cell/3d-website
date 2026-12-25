import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { properties } from '@/data/properties';
import { PropertyCarousel } from '@/components/property/PropertyCarousel';
import { SectionLabel } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function FeaturedProperties() {
  const featured = properties.filter((property) => property.featured).slice(0, 6);

  return (
    <section aria-labelledby="featured-title" className="bg-white pb-20 pt-4 lg:pb-28">
      <div className="shell">
        <Reveal className="text-center">
          <SectionLabel className="justify-center">Featured</SectionLabel>
          <h2
            id="featured-title"
            className="mt-4 text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.08] text-navy"
          >
            Featured Properties
          </h2>
        </Reveal>
      </div>

      <div className="shell mt-10 lg:mt-12">
        <Reveal delay={80}>
          <PropertyCarousel properties={featured} />
        </Reveal>
      </div>

      <div className="shell mt-9 flex justify-center">
        <Link
          to="/properties"
          className="group inline-flex items-center gap-2 text-[12.5px] font-medium uppercase tracking-[0.14em] text-navy/70 transition-colors hover:text-navy"
        >
          Browse all properties
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 ease-horizon group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
