import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
  padded?: boolean;
  glass?: boolean;
}

export function Card({ children, className, padded = true, glass = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl',
        glass
          ? 'glass-panel'
          : 'border border-[#E6E2DC] bg-white shadow-[0_1px_2px_rgba(14,21,37,0.03),0_10px_28px_-18px_rgba(14,21,37,0.1)]',
        padded && 'p-6',
        className
      )}
    >
      {children}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' && 'items-center text-center mx-auto max-w-2xl',
        className
      )}
    >
      {eyebrow ? (
        <p className="inline-flex items-center self-start rounded-full border border-[#DCD5FF] bg-[#EEEBFF] px-3 py-1 text-xs font-medium text-[#5B4BFF]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl md:text-[2.15rem] font-semibold tracking-tight text-[#0E1525] leading-[1.14] text-balance">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-[#3A4458] max-w-2xl">{description}</p>
      ) : null}
    </div>
  );
}
