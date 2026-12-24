import type { ReactNode } from 'react';
import { Info } from 'lucide-react';
import { cn } from '@/utils/cn';

export function DemoNotice({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-start gap-2.5 rounded-2xl border border-[#DCD5FF] bg-[#EEEBFF]/65 px-4 py-3 text-xs leading-relaxed text-[#3A4458]',
        className
      )}
    >
      <Info className="h-4 w-4 text-[#5B4BFF] shrink-0 mt-0.5" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 border border-dashed border-[#D8D3CA] rounded-2xl bg-[#F3F1EE]/50">
      <h3 className="font-display text-base font-semibold text-[#0E1525]">{title}</h3>
      <p className="mt-1.5 text-sm text-[#6B7487] max-w-md">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function LoadingState({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-12 w-full rounded-xl bg-[#F3F1EE] animate-pulse"
        />
      ))}
    </div>
  );
}
