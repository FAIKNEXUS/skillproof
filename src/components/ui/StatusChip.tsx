import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type StatusTone = 'iris' | 'positive' | 'caution' | 'negative' | 'neutral';

const TONE_CLASSES: Record<StatusTone, string> = {
  iris: 'bg-[#EEEBFF] text-[#4535D9] border-[#DCD5FF]',
  positive: 'bg-[#E6F6EE] text-[#0E7F53] border-[#C6EBD8]',
  caution: 'bg-[#FFF4DB] text-[#A46600] border-[#F8E2A8]',
  negative: 'bg-[#FDECEC] text-[#C23136] border-[#F9CECF]',
  neutral: 'bg-[#F3F1EE] text-[#3A4458] border-[#E6E2DC]',
};

export function StatusChip({
  tone = 'neutral',
  children,
  className,
}: {
  tone?: StatusTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap shrink-0',
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
