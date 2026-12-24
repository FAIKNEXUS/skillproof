import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className,
  fallbackLabel,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-500 border border-slate-200',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Code2 className="h-7 w-7 text-blue-700" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="text-xs font-medium text-slate-600 px-3 text-center">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
