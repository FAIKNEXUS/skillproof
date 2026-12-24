import { useState } from 'react';
import { useDemoState } from '@/hooks/useDemoState';
import { SUBMISSION_STATUS_LABELS } from '@/utils/constants';
import { Card } from '@/components/ui/Card';
import { StatusChip } from '@/components/ui/StatusChip';
import { DemoNotice } from '@/components/ui/Feedback';
import { Modal } from '@/components/ui/Modal';
import type { SubmissionRecord } from '@/types';

export function AdminSubmissionsPage() {
  const { submissions } = useDemoState();
  const [selected, setSelected] = useState<SubmissionRecord | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
          Submissions
        </h1>
        <p className="mt-1 text-sm text-[#3A4458]">
          Inspect student submission records and automated evaluation summaries.
        </p>
      </div>

      <DemoNotice>
        Authorized backend roles control submission access. Students can only access their own private submissions and results.
      </DemoNotice>

      <Card padded={false} className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FBFAF8] border-b border-[#E6E2DC] text-xs font-semibold text-[#667085]">
              <tr>
                <th className="px-5 py-3.5">Assessment</th>
                <th className="px-5 py-3.5">Student</th>
                <th className="px-5 py-3.5">Language</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Score</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F1EE]">
              {submissions.map((sub) => (
                <tr key={sub.id} className="hover:bg-[#FBFAF8] transition-colors">
                  <td className="px-5 py-3.5 font-medium text-[#0E1525]">{sub.assessmentTitle}</td>
                  <td className="px-5 py-3.5 text-[#3A4458]">{sub.studentName}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-[#3A4458]">{sub.language}</td>
                  <td className="px-5 py-3.5">
                    <StatusChip
                      tone={
                        sub.status === 'completed'
                          ? 'positive'
                          : sub.status === 'human_review'
                            ? 'caution'
                            : 'primary'
                      }
                    >
                      {SUBMISSION_STATUS_LABELS[sub.status]}
                    </StatusChip>
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono tabular-nums text-[#0E1525]">
                    {sub.evaluation ? `${sub.evaluation.totalScore}/100` : '—'}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(sub)}
                      className="text-xs font-medium text-[#5B4BFF] hover:underline cursor-pointer"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.assessmentTitle ?? 'Submission Detail'}
        description={
          selected ? `${selected.studentName} · ${selected.language} · ${SUBMISSION_STATUS_LABELS[selected.status]}` : ''
        }
      >
        {selected ? (
          <div className="space-y-4 text-sm">
            {selected.evaluation ? (
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-[#F1EFFD]/65 border border-[#DAD5FF] p-3.5">
                  <p className="text-xs text-[#4A3AE6]">Hidden Tests</p>
                  <p className="mt-1 font-mono font-semibold text-[#0E1525] tabular-nums">
                    {selected.evaluation.hiddenTestsScore}/50
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FBFAF8] border border-[#E6E2DC] p-3.5">
                  <p className="text-xs text-[#667085]">AI Review</p>
                  <p className="mt-1 font-mono font-semibold text-[#0E1525] tabular-nums">
                    {selected.evaluation.aiCodeQualityScore}/20
                  </p>
                </div>
                <div className="rounded-2xl bg-[#ECFDF5] border border-[#BCEAD8] p-3.5">
                  <p className="text-xs text-[#0A7A56]">Interview</p>
                  <p className="mt-1 font-mono font-semibold text-[#0E1525] tabular-nums">
                    {selected.evaluation.followUpInterviewScore}/30
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#667085]">
                Automated evaluation summary is not available yet for this submission preview.
              </p>
            )}

            {selected.evaluation ? (
              <div className="space-y-2 border-t border-[#F3F1EE] pt-3">
                <p className="text-xs font-semibold text-[#0E1525]">Automated Review Summary</p>
                <p className="text-xs leading-relaxed text-[#3A4458]">
                  {selected.evaluation.aiQualitySummary}
                </p>
              </div>
            ) : null}

            {selected.reviewFlagReason ? (
              <div className="rounded-2xl border border-[#F6DF9C] bg-[#FFFBEB] px-4 py-3 text-xs text-[#9A5B06]">
                <span className="font-semibold">Flagged for review: </span>
                {selected.reviewFlagReason}
              </div>
            ) : null}

            {selected.codePreview ? (
              <div className="space-y-1.5 border-t border-[#F3F1EE] pt-3">
                <p className="text-xs font-semibold text-[#0E1525]">
                  Submitted Code (Admin-authorized view only)
                </p>
                <pre className="rounded-2xl bg-[#FBFAF8] border border-[#E6E2DC] p-3.5 font-mono text-xs text-[#0E1525] overflow-x-auto leading-relaxed">
                  {selected.codePreview}
                </pre>
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
