import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export function Logo({
  tone = 'light',
  compact = false,
  className,
}: {
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}) {
  const text = tone === 'light' ? 'text-white' : 'text-navy';
  const sub = tone === 'light' ? 'text-champagne' : 'text-champagne-deep';

  return (
    <Link
      to="/"
      aria-label="Horizon Properties — home"
      className={cn('group flex items-center gap-3', className)}
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className={cn(
          'shrink-0 transition-transform duration-500 ease-horizon group-hover:-translate-y-0.5',
          compact ? 'h-8 w-8' : 'h-[34px] w-[34px]',
        )}
      >
        <path
          d="M4 34.5V15.2L13.2 7.6V34.5"
          stroke="#C9A96A"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M18.4 34.5V11.4L27.6 4.2V34.5" stroke="#C9A96A" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M31.4 34.5V20.6l4.6-3.6v17.5" stroke="#C9A96A" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M2 34.5h36" stroke="#C9A96A" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-semibold uppercase tracking-[0.2em] transition-all duration-500 ease-horizon',
            compact ? 'text-[13px]' : 'text-[14px]',
            text,
          )}
        >
          Horizon
        </span>
        <span
          className={cn(
            'mt-1 font-medium uppercase tracking-[0.42em]',
            compact ? 'text-[8px]' : 'text-[9px]',
            sub,
          )}
        >
          Properties
        </span>
      </span>
    </Link>
  );
}
