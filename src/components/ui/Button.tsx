import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'outline' | 'outlineLight' | 'light' | 'quiet';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2.5 font-medium transition-all duration-300 ease-horizon disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-navy-700 active:bg-navy-800',
  outline: 'border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white',
  outlineLight:
    'border border-white/45 text-white hover:border-white hover:bg-white hover:text-navy',
  light: 'bg-white text-navy hover:bg-ivory',
  quiet: 'bg-navy/[0.04] text-navy hover:bg-navy/[0.08]',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[12px] tracking-[0.02em]',
  md: 'h-11 px-5 text-[13px] tracking-[0.02em]',
  lg: 'h-[52px] px-7 text-[13.5px] tracking-[0.03em]',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
}

const shape = 'rounded-[5px]';

export const Button = forwardRef<HTMLButtonElement, CommonProps & ButtonHTMLAttributes<HTMLButtonElement>>(
  function Button(
    { variant = 'primary', size = 'md', withArrow = false, className, children, ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={cn(base, shape, variants[variant], sizes[size], 'group/btn', className)}
        {...rest}
      >
        {children}
        {withArrow && (
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 ease-horizon group-hover/btn:translate-x-1"
          />
        )}
      </button>
    );
  },
);

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className,
  children,
}: CommonProps & { to: string }) {
  return (
    <Link
      to={to}
      className={cn(base, shape, variants[variant], sizes[size], 'group/btn', className)}
    >
      {children}
      {withArrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 ease-horizon group-hover/btn:translate-x-1"
        />
      )}
    </Link>
  );
}

export function ButtonAnchor({
  href,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className,
  children,
}: CommonProps & { href: string }) {
  return (
    <a
      href={href}
      className={cn(base, shape, variants[variant], sizes[size], 'group/btn', className)}
    >
      {children}
      {withArrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 ease-horizon group-hover/btn:translate-x-1"
        />
      )}
    </a>
  );
}
