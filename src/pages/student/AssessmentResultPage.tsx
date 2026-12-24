import { ArrowLeft } from 'lucide-react';
import type { RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatusChip } from '@/components/ui/StatusChip';
import { DemoNotice } from '@/components/ui/Feedback';
import { EvaluationWeightBar } from '@/components/ui/EvaluationWeightBar';

interface AssessmentResultPageProps {
  submissionId?: string;
  onNavigate: (path: RoutePath) => void;
}

export function AssessmentResultPage({ submissionId, onNavigate }: AssessmentResultPageProps) {
  const { submissions } = useDemoState();
  const submission =
    submissions.find((s) => s.id === submissionId && s.evaluation) ??
    submissions.find((s) => Boolean(s.evaluation));

  if (!submission || !submission.evaluation) {
    return (
      <Card>
        <p className="text-sm text-[#667085]">No evaluated result preview found yet.</p>
        <Button className="mt-4" onClick={() => onNavigate('/student/dashboard')}>
          Back to Dashboard
        </Button>
      </Card>
    );
  }

  const ev = submission.evaluation;

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('/student/dashboard')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#667085] hover:text-[#0E1525] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Dashboard
      </button>

      <div className="rounded-2xl border border-[#E6E2DC] sp-band-tint p-6 sm:p-8 shadow-[0_1px_2px_rgba(14,21,37,0.03),0_16px_38px_-22px_rgba(14,21,37,0.14)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#5B4BFF]">
            Assessment Result Preview
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0E1525]">
            {submission.assessmentTitle}
          </h1>
          <p className="text-xs text-[#384152] font-mono">
            {submission.language} · Submitted {submission.submittedAt} · Confidence:{' '}
            {ev.confidenceLevel === 'high' ? 'Standard' : 'Flagged for human review'}
          </p>
        </div>

        <div className="text-left sm:text-right shrink-0">
          <p className="text-xs text-[#667085]">Overall Weighted Score (Demo)</p>
          <p className="font-display text-4xl font-bold text-[#0E1525] tabular-nums">
            {ev.totalScore}
            <span className="text-lg font-medium text-[#667085]"> / 100</span>
          </p>
        </div>
      </div>

      <DemoNotice>
        Sample evaluation record for UI demonstration only. A SkillProof verification refers strictly to a specific SkillProof assessment and does not represent a universal professional certification.
      </DemoNotice>

      <Card className="space-y-5">
        <h2 className="font-display text-base font-semibold text-[#0E1525]">
          Weighted Score Breakdown (50% / 20% / 30%)
        </h2>
        <EvaluationWeightBar
          hiddenTestsScore={ev.hiddenTestsScore}
          aiCodeQualityScore={ev.aiCodeQualityScore}
          followUpInterviewScore={ev.followUpInterviewScore}
        />
        <p className="text-xs text-[#667085] pt-3 border-t border-[#F3F1EE] tabular-nums">
          Hidden automated tests passed: {ev.hiddenTestsPassed} of {ev.hiddenTestsTotal} server-side cases. Test contents remain private to protect assessment integrity.
        </p>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              AI Code-Quality Review (20%)
            </h2>
            <StatusChip tone="neutral" className="font-mono tabular-nums">
              {ev.aiCodeQualityScore}/20
            </StatusChip>
          </div>
          <p className="text-sm text-[#3A4458] leading-relaxed">{ev.aiQualitySummary}</p>

          <div className="pt-3 border-t border-[#F3F1EE] space-y-2">
            <h3 className="text-xs font-semibold text-[#0E1525]">Strengths Noted</h3>
            <ul className="space-y-1.5 text-sm text-[#3A4458] list-disc pl-4">
              {ev.aiQualityStrengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-[#F3F1EE] space-y-2">
            <h3 className="text-xs font-semibold text-[#0E1525]">Suggested Improvements</h3>
            <ul className="space-y-1.5 text-sm text-[#3A4458] list-disc pl-4">
              {ev.aiQualityImprovements.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              Follow-Up Interview Summary (30%)
            </h2>
            <StatusChip tone="positive" className="font-mono tabular-nums">
              {ev.followUpInterviewScore}/30
            </StatusChip>
          </div>
          <p className="text-sm text-[#3A4458] leading-relaxed">{ev.followUpSummary}</p>

          <div className="pt-3 border-t border-[#F3F1EE] space-y-4">
            <p className="text-xs text-[#667085]">
              Private student view only — interview questions and answers are never shown on public Skill Profiles.
            </p>
            {ev.followUpQuestions.map((fq) => (
              <div
                key={fq.question}
                className="space-y-1.5 pb-3 border-b border-[#F3F1EE] last:border-0 last:pb-0"
              >
                <p className="text-xs font-medium text-[#5B4BFF]">{fq.focusArea}</p>
                <p className="text-sm font-medium text-[#0E1525]">{fq.question}</p>
                <p className="text-xs leading-relaxed text-[#667085]">
                  Response preview: “{fq.studentResponsePreview}”
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
