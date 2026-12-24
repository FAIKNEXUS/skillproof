import { useState } from 'react';
import type { ReviewDecision, ReviewQueueItem } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { adminService } from '@/services/adminService';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatusChip } from '@/components/ui/StatusChip';
import { DemoNotice } from '@/components/ui/Feedback';
import { ReviewDecisionModal } from '@/features/admin/ReviewDecisionModal';

export function AdminReviewsPage() {
  const { reviewQueue, resolveReview } = useDemoState();
  const [activeItem, setActiveItem] = useState<ReviewQueueItem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleConfirm = async (id: string, decision: ReviewDecision, note: string) => {
    resolveReview(id, decision, note);
    await adminService.recordReviewDecision({ reviewId: id, decision, note });
    setNotice(`Recorded human-review decision (${decision.replace('_', ' ')}) in local preview state.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
          Evaluation Reviews
        </h1>
        <p className="mt-1 text-sm text-[#3A4458]">
          Review unclear, low-confidence, or disputed automated evaluations and record decisions.
        </p>
      </div>

      <DemoNotice>
        Human-review decisions will be strictly attributed and audit-logged on the FastAPI backend.
      </DemoNotice>

      {notice ? (
        <div className="rounded-2xl border border-[#BCEAD8] bg-[#ECFDF5] px-4 py-3 text-xs font-medium text-[#0A7A56]">
          {notice}
        </div>
      ) : null}

      <div className="space-y-4">
        {reviewQueue.map((item) => (
          <Card key={item.id} className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs text-[#667085] font-mono">
                  {item.studentName} · {item.language} · Flagged {item.flaggedAt}
                </p>
                <h2 className="font-display text-base font-semibold text-[#0E1525]">
                  {item.assessmentTitle}
                </h2>
                <p className="text-sm text-[#3A4458]">{item.flagReason}</p>
              </div>
              <div className="flex flex-col sm:items-end gap-2 shrink-0">
                <span className="font-mono text-sm font-semibold text-[#0E1525] tabular-nums">
                  {item.automatedScore}/100
                </span>
                <Button
                  size="sm"
                  variant={item.decision === 'pending' ? 'primary' : 'outline'}
                  onClick={() => setActiveItem(item)}
                >
                  {item.decision === 'pending' ? 'Review Decision' : 'Update Decision'}
                </Button>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F3F1EE] flex flex-wrap items-center justify-between gap-2 text-xs">
              <StatusChip tone={item.decision === 'pending' ? 'caution' : 'positive'}>
                Status: {item.decision.replace('_', ' ')}
              </StatusChip>
              {item.reviewerNote ? (
                <span className="text-[#3A4458]">Rationale: {item.reviewerNote}</span>
              ) : null}
            </div>
          </Card>
        ))}
      </div>

      <ReviewDecisionModal
        open={Boolean(activeItem)}
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
