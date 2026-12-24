import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { Card } from '@/components/ui/Card';
import { StatusChip } from '@/components/ui/StatusChip';
import { DemoNotice } from '@/components/ui/Feedback';
import { EvaluationWeightBar } from '@/components/ui/EvaluationWeightBar';

export function AdminOverviewPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const { adminStudents, assessments, submissions, reviewQueue } = useDemoState();

  const publishedCount = assessments.filter((a) => a.status === 'published').length;
  const activeSubs = submissions.filter(
    (s) =>
      s.status === 'in_progress' ||
      s.status === 'submitted' ||
      s.status === 'under_evaluation' ||
      s.status === 'awaiting_follow_up'
  ).length;
  const completedCount = submissions.filter((s) => s.status === 'completed').length;
  const pendingReviews = reviewQueue.filter((r) => r.decision === 'pending').length;

  const stats = [
    { label: 'Registered Students', value: adminStudents.length, accent: 'text-[#0E1525]' },
    { label: 'Available Assessments', value: publishedCount, accent: 'text-[#0E1525]' },
    { label: 'Active Submissions', value: activeSubs, accent: 'text-[#5B4BFF]' },
    { label: 'Completed Assessments', value: completedCount, accent: 'text-[#0D9468]' },
    { label: 'Pending Human Reviews', value: pendingReviews, accent: 'text-[#B4690E]' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E6E2DC] sp-band-tint p-6 sm:p-8 shadow-[0_1px_2px_rgba(14,21,37,0.03),0_16px_38px_-22px_rgba(14,21,37,0.14)]">
        <p className="text-xs font-semibold text-[#5B4BFF] mb-2">
          Admin Console · Preview
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#0E1525]">
          Admin Overview
        </h1>
        <p className="mt-1.5 text-sm text-[#384152]">
          Manage assessments, review submissions, and handle disputed or low-confidence evaluations.
        </p>
      </div>

      <DemoNotice>
        Admin console UI preview only. Real admin access must be invitation-only and strictly enforced server-side by the FastAPI backend—never by frontend route checks.
      </DemoNotice>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-xs text-[#667085]">{s.label}</p>
            <p className={`mt-2 font-display text-3xl font-bold tabular-nums ${s.accent}`}>
              {s.value}
            </p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              Pending Human Reviews
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/admin/reviews')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#5B4BFF] hover:underline cursor-pointer"
            >
              Open queue
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-[#F3F1EE] border-t border-[#F3F1EE]">
            {reviewQueue.map((item) => (
              <div
                key={item.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#0E1525] truncate">
                    {item.assessmentTitle}
                  </p>
                  <p className="text-xs text-[#667085] font-mono">
                    {item.studentName} · {item.language} · {item.flaggedAt}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <StatusChip tone={item.decision === 'pending' ? 'caution' : 'positive'}>
                    {item.decision === 'pending' ? 'Needs review' : item.decision.replace('_', ' ')}
                  </StatusChip>
                  <span className="font-mono text-xs font-medium text-[#0E1525] tabular-nums">
                    {item.automatedScore}/100
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-5 space-y-4">
          <h2 className="font-display text-base font-semibold text-[#0E1525]">Evaluation Policy</h2>
          <p className="text-xs text-[#667085] leading-relaxed">
            Fixed platform weights across all published assessments. Any score adjustments require documented admin review rationale.
          </p>
          <div className="pt-1 space-y-2 text-sm text-[#3A4458] tabular-nums">
            <div className="flex justify-between py-2 border-b border-[#F3F1EE]">
              <span>Hidden automated tests</span>
              <span className="font-mono font-semibold text-[#5B4BFF]">50%</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#F3F1EE]">
              <span>AI code-quality review</span>
              <span className="font-mono font-semibold text-[#0E1525]">20%</span>
            </div>
            <div className="flex justify-between py-2">
              <span>Follow-up interview (~5 min)</span>
              <span className="font-mono font-semibold text-[#0D9468]">30%</span>
            </div>
          </div>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/admin/assessments')}
              className="text-xs font-medium text-[#5B4BFF] hover:underline cursor-pointer"
            >
              Manage assessments & hidden tests
            </button>
          </div>
        </Card>
      </div>

      <Card className="space-y-4">
        <h2 className="font-display text-base font-semibold text-[#0E1525]">
          Standard Rubric Distribution
        </h2>
        <EvaluationWeightBar />
      </Card>
    </div>
  );
}
