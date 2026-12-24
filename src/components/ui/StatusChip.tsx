import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export type StatusTone = 'primary' | 'positive' | 'caution' | 'negative' | 'neutral';

const TONE_CLASSES: Record<StatusTone, string> = {
  primary: 'bg-[#F1EFFD] text-[#4636E0] border-[#DAD5FF]',
  positive: 'bg-[#ECFDF5] text-[#0A7A56] border-[#BCEAD8]',
  caution: 'bg-[#FFFBEB] text-[#9A5B06] border-[#F6DF9C]',
  negative: 'bg-[#FEF2F2] text-[#BE2A30] border-[#F8C9CB]',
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
        'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap shrink-0',
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
