import { ArrowLeft, ArrowRight, Check, Clock, Lock } from 'lucide-react';
import type { RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { ASSESSMENT_TYPE_LABELS, DIFFICULTY_LABELS } from '@/utils/constants';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatusChip } from '@/components/ui/StatusChip';
import { EvaluationWeightBar } from '@/components/ui/EvaluationWeightBar';

interface AssessmentDetailsPageProps {
  assessmentId?: string;
  onNavigate: (path: RoutePath, params?: { assessmentId?: string }) => void;
}

export function AssessmentDetailsPage({ assessmentId, onNavigate }: AssessmentDetailsPageProps) {
  const { assessments } = useDemoState();
  const assessment =
    assessments.find((a) => a.id === assessmentId) ??
    assessments.find((a) => a.status === 'published');

  if (!assessment) {
    return (
      <Card>
        <p className="text-sm text-[#6B7487]">Assessment not found.</p>
        <Button className="mt-4" onClick={() => onNavigate('/student/assessments')}>
          Back to Assessments
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('/student/assessments')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B7487] hover:text-[#0E1525] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Assessments
      </button>

      <div className="rounded-3xl border border-[#E6E2DC] mesh-soft-surface p-6 sm:p-8 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <StatusChip tone="iris" className="bg-white/85">
              {ASSESSMENT_TYPE_LABELS[assessment.type]}
            </StatusChip>
            <StatusChip tone="neutral" className="bg-white/85">
              {DIFFICULTY_LABELS[assessment.difficulty]}
            </StatusChip>
            <span className="inline-flex items-center gap-1 text-[#3A4458] tabular-nums ml-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {assessment.estimatedDurationMinutes} minutes estimated
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
            {assessment.title}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#3A4458]">
            {assessment.problemStatement}
          </p>
        </div>

        <Button
          size="lg"
          onClick={() => onNavigate('/student/workspace', { assessmentId: assessment.id })}
        >
          Open Coding Workspace
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          <Card className="space-y-4">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              Task Requirements
            </h2>
            <ul className="space-y-2.5">
              {assessment.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5 text-sm text-[#3A4458]">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E6F6EE] text-[#12A26B] shrink-0">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              Public Sample Test Cases ({assessment.sampleTests.length})
            </h2>
            <p className="text-xs text-[#6B7487]">
              Additional hidden automated tests run strictly on the backend after submission and are never sent to the browser.
            </p>
            <div className="divide-y divide-[#F3F1EE] border-t border-[#F3F1EE]">
              {assessment.sampleTests.map((t) => (
                <div key={t.id} className="py-4 space-y-2">
                  <p className="text-sm font-medium text-[#0E1525]">{t.name}</p>
                  <div className="rounded-xl bg-[#FBFAF8] border border-[#E6E2DC] p-3.5 font-mono text-xs text-[#3A4458] space-y-1 overflow-x-auto">
                    <p>
                      <span className="text-[#6B7487]">Input: </span>
                      {t.input}
                    </p>
                    <p>
                      <span className="text-[#6B7487]">Expected: </span>
                      <span className="text-[#0E1525]">{t.expectedOutput}</span>
                    </p>
                  </div>
                  <p className="text-xs text-[#6B7487]">{t.explanation}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              Evaluation Breakdown
            </h2>
            <EvaluationWeightBar />
            <p className="text-xs leading-relaxed text-[#6B7487] pt-3 border-t border-[#F3F1EE]">
              {assessment.evaluationNotes}
            </p>
          </Card>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <Card className="space-y-4">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              Assessment Summary
            </h2>
            <dl className="space-y-3 text-sm divide-y divide-[#F3F1EE]">
              <div className="flex justify-between gap-2 pb-2">
                <dt className="text-[#6B7487]">Type</dt>
                <dd className="font-medium text-[#0E1525]">
                  {ASSESSMENT_TYPE_LABELS[assessment.type]}
                </dd>
              </div>
              <div className="flex justify-between gap-2 py-2">
                <dt className="text-[#6B7487]">Difficulty</dt>
                <dd className="font-medium text-[#0E1525]">
                  {DIFFICULTY_LABELS[assessment.difficulty]}
                </dd>
              </div>
              <div className="flex justify-between gap-2 py-2">
                <dt className="text-[#6B7487]">Languages</dt>
                <dd className="font-mono text-xs font-medium text-[#0E1525] text-right">
                  {assessment.supportedLanguages.join(', ')}
                </dd>
              </div>
              <div className="flex justify-between gap-2 pt-2">
                <dt className="text-[#6B7487]">Hidden tests</dt>
                <dd className="inline-flex items-center gap-1 font-medium text-[#3A4458]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Server-side only
                </dd>
              </div>
            </dl>
          </Card>

          <Card className="space-y-2.5">
            <h2 className="font-display text-sm font-semibold text-[#0E1525]">Skills Tested</h2>
            <p className="text-xs leading-relaxed text-[#3A4458]">
              {assessment.skillsTested.join(' · ')}
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
