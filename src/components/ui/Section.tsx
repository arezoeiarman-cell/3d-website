import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function SectionLabel({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <p
      className={cn(
        'label-overline flex items-center gap-3',
        tone === 'light' ? 'text-champagne-deep' : 'text-champagne',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn('h-px w-6', tone === 'light' ? 'bg-champagne-deep/50' : 'bg-champagne/50')}
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: {
  label?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl',
        className,
      )}
    >
      {label && (
        <SectionLabel tone={tone} className={align === 'center' ? 'justify-center' : ''}>
          {label}
        </SectionLabel>
      )}
      <h2
        className={cn(
          'mt-4 text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.08]',
          tone === 'light' ? 'text-navy' : 'text-white',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 text-[15px] leading-relaxed sm:text-base',
            tone === 'light' ? 'text-navy/65' : 'text-white/70',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
