import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SectionLabel } from '@/components/ui/Section';
import { cn } from '@/lib/utils';

export function PageHero({
  label,
  title,
  description,
  image,
  breadcrumb,
  children,
  className,
}: {
  label?: string;
  title: ReactNode;
  description?: ReactNode;
  image?: string;
  breadcrumb?: { label: string; to?: string }[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden bg-navy pb-12 pt-[104px] lg:pb-16 lg:pt-[150px]',
        className,
      )}
    >
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,11,24,0.92)_0%,rgba(8,15,34,0.78)_55%,rgba(10,17,40,0.95)_100%)]"
          />
        </>
      )}

      <div className="shell">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-[11.5px] text-white/40">
              {breadcrumb.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-white/20">
                      /
                    </span>
                  )}
                  {crumb.to ? (
                    <Link to={crumb.to} className="transition-colors hover:text-white/80">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/70">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {label && <SectionLabel tone="dark">{label}</SectionLabel>}
        <h1 className="mt-4 max-w-3xl text-[clamp(1.95rem,4vw,3.4rem)] leading-[1.06] text-white">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-xl text-[14px] leading-[1.75] text-white/60 sm:text-[15px]">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
