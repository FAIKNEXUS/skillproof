import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
  padded?: boolean;
  interactive?: boolean;
}

export function Card({ children, className, padded = true, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl',
        interactive ? 'sp-card-interactive' : 'sp-card',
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
        <p className="text-xs font-semibold tracking-wide text-[#5B4BFF]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl md:text-[2.35rem] font-bold tracking-[-0.03em] text-[#0E1525] leading-[1.12] text-balance">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-[1.65] text-[#384152] max-w-2xl">{description}</p>
      ) : null}
    </div>
  );
}
