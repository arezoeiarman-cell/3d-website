import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFavourites } from '@/lib/favourites';

export function FavoriteButton({
  id,
  name,
  tone = 'light',
  className,
  showLabel = false,
}: {
  id: string;
  name: string;
  tone?: 'light' | 'dark';
  className?: string;
  showLabel?: boolean;
}) {
  const { isFavourite, toggle } = useFavourites();
  const active = isFavourite(id);

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from saved properties` : `Save ${name} to saved properties`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(id);
      }}
      className={cn(
        'group/fav inline-flex items-center gap-2 transition-colors duration-300',
        showLabel
          ? cn(
              'h-11 rounded-[5px] border px-4 text-[13px] font-medium',
              tone === 'dark'
                ? 'border-white/25 text-white hover:border-white/60'
                : 'border-navy/15 text-navy hover:border-navy/40',
            )
          : 'justify-center',
        className,
      )}
    >
      <span
        className={cn(
          !showLabel &&
            'flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300',
          !showLabel && tone === 'light' && 'bg-white/90 text-navy shadow-sm hover:bg-white',
          !showLabel && tone === 'dark' && 'bg-navy/45 text-white hover:bg-navy/70',
        )}
      >
        <Heart
          className={cn('h-[15px] w-[15px] transition-transform duration-300', active && 'scale-110')}
          fill={active ? 'currentColor' : 'none'}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </span>
      {showLabel && (active ? 'Saved' : 'Save property')}
    </button>
  );
}
