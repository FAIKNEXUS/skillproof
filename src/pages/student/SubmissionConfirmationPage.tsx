import { CheckCircle2 } from 'lucide-react';
import type { RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DemoNotice } from '@/components/ui/Feedback';

interface SubmissionConfirmationPageProps {
  submissionId?: string;
  onNavigate: (path: RoutePath, params?: { submissionId?: string }) => void;
}

export function SubmissionConfirmationPage({
  submissionId,
  onNavigate,
}: SubmissionConfirmationPageProps) {
  const { submissions } = useDemoState();
  const submission = submissions.find((s) => s.id === submissionId) ?? submissions[0];

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-4">
      <Card className="p-8 space-y-6 rounded-3xl">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6F6EE] text-[#12A26B] shrink-0">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#0E1525]">
              Submission recorded (preview)
            </h1>
            <p className="mt-1.5 text-sm text-[#3A4458] leading-relaxed">
              Your solution preview for{' '}
              <span className="font-medium text-[#0E1525]">{submission?.assessmentTitle}</span>{' '}
              has been captured in local demonstration state.
            </p>
          </div>
        </div>

        <DemoNotice>
          No real Docker container run, hidden-test suite, AI code review, or follow-up interview was started because the FastAPI backend is not connected yet.
        </DemoNotice>

        <div className="border-t border-[#F3F1EE] pt-5 space-y-3">
          <h2 className="font-display text-sm font-semibold text-[#0E1525]">
            Production Evaluation Pipeline
          </h2>
          <ol className="space-y-2 text-sm text-[#3A4458] list-decimal pl-5">
            <li>Hidden automated tests run inside an isolated Docker sandbox (50%).</li>
            <li>Structured AI code-quality review inspects readability and edge cases (20%).</li>
            <li>A short five-minute text-based follow-up interview probes your implementation choices (30%).</li>
            <li>Unclear or disputed outcomes escalate to an authorized human reviewer.</li>
          </ol>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button onClick={() => onNavigate('/student/dashboard')}>
            Return to Dashboard
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigate('/student/result', { submissionId: 'sub-demo-001' })}
          >
            Inspect Sample Result Breakdown
          </Button>
        </div>
      </Card>
    </div>
  );
}
