import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const fieldBase =
  'w-full rounded-[5px] border bg-white px-3.5 text-[14px] text-navy transition-colors duration-200 placeholder:text-navy/35 focus:outline-none focus:ring-0';

function stateClasses(error?: string) {
  return error
    ? 'border-red-400 focus:border-red-500'
    : 'border-navy/15 hover:border-navy/25 focus:border-navy/60';
}

export function FieldShell({
  label,
  htmlFor,
  error,
  hint,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="text-[12px] font-medium text-navy/70">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-[11.5px] font-medium text-red-600">
          {error}
        </p>
      ) : (
        hint && <p className="text-[11.5px] text-navy/45">{hint}</p>
      )}
    </div>
  );
}

export function TextInput({
  error,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { error?: string }) {
  return (
    <input
      {...props}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${props.id}-error` : undefined}
      className={cn(fieldBase, stateClasses(error), 'h-11', className)}
    />
  );
}

export function SelectInput({
  error,
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { error?: string }) {
  return (
    <select
      {...props}
      aria-invalid={error ? true : undefined}
      className={cn(
        fieldBase,
        stateClasses(error),
        'h-11 appearance-none bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'8\' fill=\'none\'%3E%3Cpath d=\'M1 1.5 6 6.5l5-5\' stroke=\'%230A1128\' stroke-width=\'1.2\' stroke-linecap=\'round\'/%3E%3C/svg%3E")] bg-[right_0.9rem_center] bg-no-repeat pr-9',
        className,
      )}
    >
      {children}
    </select>
  );
}

export function TextArea({
  error,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: string }) {
  return (
    <textarea
      {...props}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${props.id}-error` : undefined}
      className={cn(fieldBase, stateClasses(error), 'min-h-[110px] py-2.5', className)}
    />
  );
}
