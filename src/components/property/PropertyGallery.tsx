import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function PropertyGallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openAt = (position: number) => {
    setIndex(position);
    setOpen(true);
  };

  const step = useCallback(
    (direction: 1 | -1) => {
      setIndex((current) => (current + direction + images.length) % images.length);
    },
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, step]);

  return (
    <>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-[0.82fr_1.5fr] lg:gap-3">
        <div className="col-span-2 grid grid-cols-2 gap-2 lg:col-span-1 lg:grid-cols-1 lg:grid-rows-2 lg:gap-3">
          {images.slice(0, 2).map((image, position) => (
            <button
              key={image}
              type="button"
              onClick={() => openAt(position)}
              aria-label={`View photo ${position + 1} of ${images.length}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-[10px] bg-navy-900 media-zoom lg:aspect-auto"
            >
              <img
                src={image}
                alt={`${title} — view ${position + 1}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => openAt(2)}
          aria-label={`View photo 3 of ${images.length}`}
          className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-[10px] bg-navy-900 media-zoom lg:col-span-1 lg:aspect-auto lg:min-h-[420px]"
        >
          <img
            src={images[2]}
            alt={`${title} — principal view`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-navy-950/10 transition-colors duration-300 group-hover:bg-navy-950/20"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[11.5px] font-medium text-navy shadow-sm backdrop-blur-sm">
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            All {images.length} photos
          </span>
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          className="fixed inset-0 z-[110] flex flex-col bg-navy-950/97 animate-fade-in"
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <p className="text-[12px] font-medium tracking-[0.12em] text-white/60">
              {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-3 pb-2 sm:px-14">
            <img
              src={images[index]}
              alt={`${title} — view ${index + 1}`}
              className="max-h-[72vh] w-auto max-w-full rounded-[8px] object-contain"
            />
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:right-4"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="hide-scrollbar flex items-center gap-2 overflow-x-auto px-4 pb-6 pt-2 sm:justify-center">
            {images.map((image, position) => (
              <button
                key={image}
                type="button"
                onClick={() => setIndex(position)}
                aria-label={`Go to photo ${position + 1}`}
                aria-current={position === index}
                className={cn(
                  'h-14 w-20 shrink-0 overflow-hidden rounded-[5px] transition-opacity duration-200',
                  position === index
                    ? 'opacity-100 ring-2 ring-champagne'
                    : 'opacity-45 hover:opacity-80',
                )}
              >
                <img src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
