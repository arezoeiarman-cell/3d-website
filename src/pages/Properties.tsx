import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { PropertyCard } from '@/components/property/PropertyCard';
import {
  PropertyFilters,
  emptyFilters,
  priceBands,
  type FilterState,
} from '@/components/property/PropertyFilters';
import { Button } from '@/components/ui/Button';
import { properties } from '@/data/properties';
import { useFavourites } from '@/lib/favourites';
import { Reveal } from '@/components/ui/Reveal';

const sortOptions = [
  { value: 'featured', label: 'Featured first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'beds-desc', label: 'Most bedrooms' },
  { value: 'newest', label: 'Newest build' },
];

export default function Properties() {
  const [params, setParams] = useSearchParams();
  const { favourites } = useFavourites();

  const filters: FilterState = {
    q: params.get('q') ?? '',
    location: params.get('location') ?? emptyFilters.location,
    type: params.get('type') ?? emptyFilters.type,
    price: params.get('price') ?? emptyFilters.price,
    beds: params.get('beds') ?? emptyFilters.beds,
    baths: params.get('baths') ?? emptyFilters.baths,
    sort: params.get('sort') ?? emptyFilters.sort,
    saved: params.get('saved') === '1',
  };

  const update = (patch: Partial<FilterState>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      const isDefault =
        value === '' ||
        value === false ||
        value === 'any' ||
        (key === 'sort' && value === 'featured');
      if (isDefault) next.delete(key);
      else next.set(key, value === true ? '1' : String(value));
    });
    setParams(next, { replace: true });
  };

  const reset = () => setParams(new URLSearchParams(), { replace: true });

  const results = useMemo(() => {
    const band = priceBands.find((option) => option.value === filters.price);
    const query = filters.q.trim().toLowerCase();

    const filtered = properties.filter((property) => {
      if (filters.saved && !favourites.includes(property.id)) return false;
      if (filters.location !== 'any' && `${property.city}, ${property.state}` !== filters.location)
        return false;
      if (filters.type !== 'any' && property.type !== filters.type) return false;
      if (band && (property.price < band.min || property.price > band.max)) return false;
      if (filters.beds !== 'any' && property.beds < Number(filters.beds)) return false;
      if (filters.baths !== 'any' && property.baths < Number(filters.baths)) return false;
      if (query) {
        const haystack = `${property.name} ${property.city} ${property.state} ${property.type} ${property.country}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...filtered];
    switch (filters.sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'beds-desc':
        sorted.sort((a, b) => b.beds - a.beds);
        break;
      case 'newest':
        sorted.sort((a, b) => b.year - a.year);
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [filters, favourites]);

  return (
    <>
      <PageHero
        label="Portfolio"
        title="Exceptional properties, quietly represented"
        description="A curated collection of architecturally significant homes, private estates and investment residences across the United States."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Properties' }]}
      />

      <PropertyFilters
        filters={filters}
        onChange={update}
        onReset={reset}
        resultCount={results.length}
      />

      <section aria-label="Property results" className="bg-white pb-20 pt-10 lg:pb-28 lg:pt-14">
        <div className="shell">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-navy/50">
              Showing <span className="font-medium text-navy">{results.length}</span> of{' '}
              {properties.length} properties
            </p>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-by" className="text-[12px] text-navy/45">
                Sort by
              </label>
              <select
                id="sort-by"
                value={filters.sort}
                onChange={(event) => update({ sort: event.target.value })}
                className="h-9 rounded-[5px] border border-navy/15 bg-white px-3 text-[12.5px] text-navy transition-colors hover:border-navy/30 focus:border-navy/60 focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {results.length > 0 ? (
            <div className="grid gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((property, index) => (
                <Reveal key={property.id} delay={(index % 3) * 70}>
                  <PropertyCard property={property} priority={index < 3} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-[12px] border border-dashed border-navy/15 px-6 py-20 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy/[0.04] text-navy/40">
                <SearchX className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-navy">No properties match those filters</h2>
              <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-navy/50">
                {filters.saved
                  ? 'You have not saved any properties yet. Tap the heart on a listing to keep it here.'
                  : 'Try widening the price range, or search a different city.'}
              </p>
              <Button variant="outline" className="mt-6" onClick={reset}>
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
