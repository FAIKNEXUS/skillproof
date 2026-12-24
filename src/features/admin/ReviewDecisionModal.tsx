import { useEffect, useState, type FormEvent } from 'react';
import type { ReviewDecision, ReviewQueueItem } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Select, Textarea } from '@/components/ui/FormFields';

interface ReviewDecisionModalProps {
  open: boolean;
  item: ReviewQueueItem | null;
  onClose: () => void;
  onConfirm: (id: string, decision: ReviewDecision, note: string) => void;
}

export function ReviewDecisionModal({
  open,
  item,
  onClose,
  onConfirm,
}: ReviewDecisionModalProps) {
  const [decision, setDecision] = useState<ReviewDecision>('approved');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!item) return;
    setDecision(item.decision === 'pending' ? 'approved' : item.decision);
    setNote(item.reviewerNote || '');
  }, [item]);

  if (!item) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onConfirm(item.id, decision, note.trim() || 'Reviewed in admin preview queue.');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Record Human-Review Decision"
      description={`${item.assessmentTitle} · ${item.studentName}`}
      maxWidthClass="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-2xl bg-[#FBFAF8] border border-[#E6E2DC] p-4 text-xs text-[#3A4458] space-y-1">
          <p>
            <span className="font-semibold text-[#0E1525]">Flag reason: </span>
            {item.flagReason}
          </p>
          <p className="font-mono tabular-nums">
            <span className="font-sans font-semibold text-[#0E1525]">Automated score: </span>
            {item.automatedScore}/100 ({item.language})
          </p>
        </div>

        <Select
          id="rev-decision"
          label="Decision"
          value={decision}
          onChange={(e) => setDecision(e.target.value as ReviewDecision)}
          options={[
            { value: 'approved', label: 'Approve automated evaluation' },
            { value: 'score_adjusted', label: 'Adjust score (audit logged in backend)' },
            { value: 're_evaluation_requested', label: 'Request sandbox re-evaluation' },
          ]}
        />

        <Textarea
          id="rev-note"
          label="Reviewer rationale"
          rows={3}
          placeholder="Document the evidence supporting this review decision..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <p className="text-xs text-[#667085]">
          In production, this action requires a backend-verified admin token and writes an immutable audit log record.
        </p>

        <div className="flex justify-end gap-2.5 pt-2 border-t border-[#F3F1EE]">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Record Decision</Button>
        </div>
      </form>
    </Modal>
  );
}
