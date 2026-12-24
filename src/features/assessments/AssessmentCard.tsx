import { ArrowRight, Clock } from 'lucide-react';
import type { Assessment } from '@/types';
import { ASSESSMENT_TYPE_LABELS, DIFFICULTY_LABELS } from '@/utils/constants';
import { Button } from '@/components/ui/Button';
import { StatusChip } from '@/components/ui/StatusChip';

interface AssessmentCardProps {
  assessment: Assessment;
  onStart: (assessmentId: string) => void;
  onDetails: (assessmentId: string) => void;
  statusLabel?: string;
}

export function AssessmentCard({
  assessment,
  onStart,
  onDetails,
  statusLabel,
}: AssessmentCardProps) {
  return (
    <article className="sp-card-interactive h-full flex flex-col justify-between rounded-2xl p-6">
      <div>
        <div className="flex items-center justify-between gap-3 text-xs text-[#667085]">
          <p className="truncate">
            <span className="font-semibold text-[#5B4BFF]">
              {ASSESSMENT_TYPE_LABELS[assessment.type]}
            </span>
            <span className="mx-1.5 text-[#CFC8BD]" aria-hidden="true">·</span>
            <span>{DIFFICULTY_LABELS[assessment.difficulty]}</span>
          </p>
          <span className="inline-flex items-center gap-1 tabular-nums whitespace-nowrap shrink-0">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {assessment.estimatedDurationMinutes} min
          </span>
        </div>

        <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-[#0E1525] leading-snug">
          <button
            type="button"
            onClick={() => onDetails(assessment.id)}
            className="text-left hover:text-[#5B4BFF] transition-colors cursor-pointer"
          >
            {assessment.title}
          </button>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#384152]">
          {assessment.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="font-mono text-[11px] text-[#667085]">
            {assessment.supportedLanguages.join(' · ')}
          </p>
          {statusLabel ? <StatusChip tone="positive">{statusLabel}</StatusChip> : null}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-[#F3F1EE] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onDetails(assessment.id)}
          className="text-sm font-medium text-[#384152] hover:text-[#0E1525] transition-colors cursor-pointer whitespace-nowrap"
        >
          View Details
        </button>
        <Button size="sm" variant="dark" onClick={() => onStart(assessment.id)}>
          Start
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}
