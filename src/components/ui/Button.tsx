import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'accent' | 'dark' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'sp-btn-gradient text-white border border-transparent hover:-translate-y-[1px] active:translate-y-0',
  accent:
    'sp-btn-gradient text-white border border-transparent hover:-translate-y-[1px] active:translate-y-0',
  dark:
    'sp-btn-dark text-white border border-transparent hover:-translate-y-[1px] active:translate-y-0',
  secondary:
    'bg-[#F3F1EE] text-[#0E1525] border border-[#E6E2DC] hover:bg-[#E9E5DF] hover:border-[#D5CFC5]',
  outline:
    'bg-white/90 text-[#0E1525] border border-[#DDD8D0] hover:bg-white hover:border-[#C9C2B6] shadow-[0_1px_2px_rgba(14,21,37,0.04),0_4px_12px_-6px_rgba(14,21,37,0.12)] hover:-translate-y-[1px] active:translate-y-0',
  ghost:
    'bg-transparent text-[#384152] border border-transparent hover:bg-[#F3F1EE] hover:text-[#0E1525]',
  danger:
    'bg-[#D9383E] text-white hover:bg-[#C22D32] border border-transparent shadow-[0_6px_16px_-8px_rgba(217,56,62,0.55)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.005em] whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B4BFF] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
