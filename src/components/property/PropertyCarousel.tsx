import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Property } from '@/data/properties';
import { PropertyCard } from './PropertyCard';
import { cn } from '@/lib/utils';

export function PropertyCarousel({ properties }: { properties: Property[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [progress, setProgress] = useState({ atStart: true, atEnd: false });

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setProgress({
      atStart: el.scrollLeft <= 4,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    const el = scrollerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateEdges]);

  const page = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 280);

    if (direction === 1 && progress.atEnd) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    if (direction === -1 && progress.atStart) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
      return;
    }
    el.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onPointerMove = (event: PointerEvent) => {
      if (!drag.current.active) return;
      const delta = event.clientX - drag.current.startX;
      if (Math.abs(delta) > 4) drag.current.moved = true;
      el.scrollLeft = drag.current.scrollLeft - delta;
    };

    const onPointerUp = () => {
      drag.current.active = false;
      el.classList.remove('cursor-grabbing');
    };

    el.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured properties"
        tabIndex={0}
        onScroll={updateEdges}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            page(1);
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            page(-1);
          }
        }}
        onPointerDown={(event) => {
          if (event.pointerType !== 'mouse') return;
          const el = scrollerRef.current;
          if (!el) return;
          drag.current = {
            active: true,
            startX: event.clientX,
            scrollLeft: el.scrollLeft,
            moved: false,
          };
          el.classList.add('cursor-grabbing');
        }}
        onClickCapture={(event) => {
          if (drag.current.moved) {
            event.preventDefault();
            event.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className={cn(
          'hide-scrollbar -mr-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:-mr-8 lg:-mr-10 lg:gap-5',
          'cursor-grab select-none [&_img]:pointer-events-none',
        )}
      >
        {properties.map((property, index) => (
          <div
            key={property.id}
            className={cn(
              'h-[270px] flex-none snap-start sm:h-[350px] lg:h-[410px]',
              index === 0
                ? 'w-[80vw] min-w-[248px] max-w-[440px] sm:w-[46vw] lg:w-[33vw]'
                : 'w-[46vw] min-w-[142px] max-w-[220px] sm:w-[26vw] lg:w-[16.5vw]',
            )}
          >
            <PropertyCard
              property={property}
              variant="overlay"
              compact={index !== 0}
              priority={index < 2}
            />
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 -left-4 hidden items-center lg:flex">
        <button
          type="button"
          onClick={() => page(-1)}
          aria-label="Previous properties"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 bg-white text-navy shadow-[0_8px_24px_-8px_rgba(10,17,40,0.35)] transition-all duration-300 ease-horizon hover:scale-105 hover:border-navy/25"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="pointer-events-none absolute inset-y-0 -right-4 hidden items-center lg:flex">
        <button
          type="button"
          onClick={() => page(1)}
          aria-label="Next properties"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 bg-white text-navy shadow-[0_8px_24px_-8px_rgba(10,17,40,0.35)] transition-all duration-300 ease-horizon hover:scale-105 hover:border-navy/25"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
