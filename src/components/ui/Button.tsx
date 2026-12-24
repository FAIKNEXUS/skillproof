import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'iris' | 'secondary' | 'outline' | 'glass' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0E1525] text-white hover:bg-[#1B253B] active:bg-[#090E1A] border border-transparent shadow-[0_2px_10px_-2px_rgba(14,21,37,0.28)] hover:-translate-y-[1px]',
  iris:
    'bg-[#5B4BFF] text-white hover:bg-[#4A3BE8] active:bg-[#3E30D0] border border-transparent shadow-[0_6px_18px_-6px_rgba(91,75,255,0.55)] hover:-translate-y-[1px]',
  secondary:
    'bg-[#F3F1EE] text-[#0E1525] hover:bg-[#E6E2DC] border border-transparent',
  outline:
    'bg-white text-[#0E1525] border border-[#E6E2DC] hover:bg-[#F3F1EE]/70 hover:border-[#D5CFC6] shadow-[0_1px_2px_rgba(14,21,37,0.04)]',
  glass:
    'bg-white/75 backdrop-blur-md text-[#0E1525] border border-white/90 hover:bg-white shadow-[0_4px_16px_-6px_rgba(14,21,37,0.12)]',
  ghost:
    'bg-transparent text-[#3A4458] border border-transparent hover:bg-[#F3F1EE] hover:text-[#0E1525]',
  danger:
    'bg-[#E5484D] text-white hover:bg-[#CE3A3F] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs',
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
        'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B4BFF] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer',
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
