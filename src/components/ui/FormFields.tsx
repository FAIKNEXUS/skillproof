import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface BaseFieldProps {
  label: string;
  id: string;
  error?: string;
  hint?: string;
}

type InputProps = BaseFieldProps & InputHTMLAttributes<HTMLInputElement>;

export function Input({ label, id, error, hint, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-[#0E1525]">
        {label}
      </label>
      <input
        id={id}
        className={cn(
          'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0E1525] placeholder:text-[#6B7487]/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#5B4BFF] disabled:bg-[#F3F1EE] disabled:text-[#6B7487]',
          error ? 'border-[#E5484D]' : 'border-[#E6E2DC] hover:border-[#CFC9BF]',
          className
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="text-xs text-[#C23136]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-[#6B7487]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type TextareaProps = BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ label, id, error, hint, className, ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-[#0E1525]">
        {label}
      </label>
      <textarea
        id={id}
        className={cn(
          'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0E1525] placeholder:text-[#6B7487]/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#5B4BFF]',
          error ? 'border-[#E5484D]' : 'border-[#E6E2DC] hover:border-[#CFC9BF]',
          className
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="text-xs text-[#C23136]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-[#6B7487]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

interface SelectOption {
  value: string;
  label: string;
}

type SelectProps = BaseFieldProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    options: SelectOption[];
  };

export function Select({ label, id, error, hint, options, className, ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-[#0E1525]">
        {label}
      </label>
      <select
        id={id}
        className={cn(
          'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#0E1525] transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#5B4BFF]',
          error ? 'border-[#E5484D]' : 'border-[#E6E2DC] hover:border-[#CFC9BF]',
          className
        )}
        aria-invalid={Boolean(error)}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? (
        <p className="text-xs text-[#C23136]">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[#6B7487]">{hint}</p>
      ) : null}
    </div>
  );
}
