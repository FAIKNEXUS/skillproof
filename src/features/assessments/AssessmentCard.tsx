import { ArrowRight, Clock } from 'lucide-react';
import type { Assessment } from '@/types';
import { ASSESSMENT_TYPE_LABELS, DIFFICULTY_LABELS } from '@/utils/constants';
import { Button } from '@/components/ui/Button';
import { StatusChip } from '@/components/ui/StatusChip';
import { HoverLiftCard } from '@/components/visual/MotionPrimitives';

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
  const diffTone =
    assessment.difficulty === 'beginner'
      ? 'positive'
      : assessment.difficulty === 'intermediate'
        ? 'iris'
        : 'caution';

  return (
    <HoverLiftCard className="h-full">
      <article className="h-full flex flex-col justify-between rounded-2xl border border-[#E6E2DC] bg-white p-6 shadow-[0_1px_2px_rgba(14,21,37,0.03),0_10px_28px_-18px_rgba(14,21,37,0.1)] transition-colors hover:border-[#D4CFC6]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <StatusChip tone={assessment.type === 'bug_fixing' ? 'iris' : 'neutral'}>
              {ASSESSMENT_TYPE_LABELS[assessment.type]}
            </StatusChip>
            <StatusChip tone={diffTone}>
              {DIFFICULTY_LABELS[assessment.difficulty]}
            </StatusChip>
            <span className="inline-flex items-center gap-1 text-[#6B7487] tabular-nums ml-auto">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {assessment.estimatedDurationMinutes} min
            </span>
          </div>

          <h3 className="mt-4 font-display text-lg font-semibold text-[#0E1525] leading-snug">
            <button
              type="button"
              onClick={() => onDetails(assessment.id)}
              className="text-left hover:text-[#5B4BFF] transition-colors cursor-pointer"
            >
              {assessment.title}
            </button>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#3A4458]">
            {assessment.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B7487]">
            <p className="font-mono text-[11px] text-[#3A4458]">
              {assessment.supportedLanguages.join(' · ')}
            </p>
            {statusLabel ? <StatusChip tone="positive">{statusLabel}</StatusChip> : null}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#F3F1EE] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onDetails(assessment.id)}
            className="text-sm font-medium text-[#3A4458] hover:text-[#0E1525] transition-colors cursor-pointer whitespace-nowrap"
          >
            View Details
          </button>
          <Button size="sm" onClick={() => onStart(assessment.id)}>
            Start Assessment
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </article>
    </HoverLiftCard>
  );
}
