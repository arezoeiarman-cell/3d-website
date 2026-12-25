import { Search, SlidersHorizontal, X } from 'lucide-react';
import { locations, propertyTypes } from '@/data/properties';
import { SelectInput, TextInput } from '@/components/ui/Field';
import { cn } from '@/lib/utils';

export const priceBands = [
  { value: 'any', label: 'Any price', min: 0, max: Number.POSITIVE_INFINITY },
  { value: 'under-2', label: 'Under $2M', min: 0, max: 2_000_000 },
  { value: '2-4', label: '$2M – $4M', min: 2_000_000, max: 4_000_000 },
  { value: '4-6', label: '$4M – $6M', min: 4_000_000, max: 6_000_000 },
  { value: '6-plus', label: '$6M+', min: 6_000_000, max: Number.POSITIVE_INFINITY },
];

export interface FilterState {
  q: string;
  location: string;
  type: string;
  price: string;
  beds: string;
  baths: string;
  sort: string;
  saved: boolean;
}

export const emptyFilters: FilterState = {
  q: '',
  location: 'any',
  type: 'any',
  price: 'any',
  beds: 'any',
  baths: 'any',
  sort: 'featured',
  saved: false,
};

export function PropertyFilters({
  filters,
  onChange,
  onReset,
  resultCount,
}: {
  filters: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
  onReset: () => void;
  resultCount: number;
}) {
  const activeCount = [
    filters.location !== 'any',
    filters.type !== 'any',
    filters.price !== 'any',
    filters.beds !== 'any',
    filters.baths !== 'any',
    filters.saved,
  ].filter(Boolean).length;

  return (
    <div className="border-b border-navy/10 bg-white">
      <div className="shell py-5 lg:py-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35"
              aria-hidden="true"
            />
            <label htmlFor="property-search" className="sr-only">
              Search properties by name or location
            </label>
            <TextInput
              id="property-search"
              type="search"
              value={filters.q}
              onChange={(event) => onChange({ q: event.target.value })}
              placeholder="Search by name, city or state"
              className="pl-10"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:items-center">
            <label htmlFor="filter-location" className="sr-only">
              Location
            </label>
            <SelectInput
              id="filter-location"
              value={filters.location}
              onChange={(event) => onChange({ location: event.target.value })}
              className="lg:w-[170px]"
            >
              <option value="any">All locations</option>
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </SelectInput>

            <label htmlFor="filter-type" className="sr-only">
              Property type
            </label>
            <SelectInput
              id="filter-type"
              value={filters.type}
              onChange={(event) => onChange({ type: event.target.value })}
              className="lg:w-[150px]"
            >
              <option value="any">All types</option>
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </SelectInput>

            <label htmlFor="filter-price" className="sr-only">
              Price range
            </label>
            <SelectInput
              id="filter-price"
              value={filters.price}
              onChange={(event) => onChange({ price: event.target.value })}
              className="col-span-2 sm:col-span-1 lg:w-[150px]"
            >
              {priceBands.map((band) => (
                <option key={band.value} value={band.value}>
                  {band.label}
                </option>
              ))}
            </SelectInput>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.14em] text-navy/40">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Refine
          </div>

          <label htmlFor="filter-beds" className="sr-only">
            Minimum bedrooms
          </label>
          <SelectInput
            id="filter-beds"
            value={filters.beds}
            onChange={(event) => onChange({ beds: event.target.value })}
            className="h-9 w-[118px] text-[12.5px]"
          >
            <option value="any">Any beds</option>
            <option value="3">3+ beds</option>
            <option value="4">4+ beds</option>
            <option value="5">5+ beds</option>
            <option value="6">6+ beds</option>
          </SelectInput>

          <label htmlFor="filter-baths" className="sr-only">
            Minimum bathrooms
          </label>
          <SelectInput
            id="filter-baths"
            value={filters.baths}
            onChange={(event) => onChange({ baths: event.target.value })}
            className="h-9 w-[118px] text-[12.5px]"
          >
            <option value="any">Any baths</option>
            <option value="2">2+ baths</option>
            <option value="3">3+ baths</option>
            <option value="4">4+ baths</option>
            <option value="5">5+ baths</option>
          </SelectInput>

          <button
            type="button"
            onClick={() => onChange({ saved: !filters.saved })}
            aria-pressed={filters.saved}
            className={cn(
              'inline-flex h-9 items-center gap-2 rounded-[5px] border px-3 text-[12.5px] font-medium transition-colors duration-200',
              filters.saved
                ? 'border-navy bg-navy text-white'
                : 'border-navy/15 text-navy/70 hover:border-navy/30',
            )}
          >
            Saved only
          </button>

          <div className="ml-auto flex items-center gap-4">
            <p className="text-[12.5px] text-navy/45" aria-live="polite">
              {resultCount} {resultCount === 1 ? 'property' : 'properties'}
            </p>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-navy/60 transition-colors hover:text-navy"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                Clear ({activeCount})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
