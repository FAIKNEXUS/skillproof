import { useState } from 'react';
import { Lock, Plus } from 'lucide-react';
import type { Assessment } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { adminService } from '@/services/adminService';
import { ASSESSMENT_TYPE_LABELS, DIFFICULTY_LABELS } from '@/utils/constants';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatusChip } from '@/components/ui/StatusChip';
import { DemoNotice } from '@/components/ui/Feedback';
import { AssessmentEditorModal } from '@/features/admin/AssessmentEditorModal';

export function AdminAssessmentsPage() {
  const { assessments, saveAssessment, updateAssessmentStatus } = useDemoState();
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Assessment | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const openCreate = () => {
    setEditing(null);
    setEditorOpen(true);
  };

  const openEdit = (item: Assessment) => {
    setEditing(item);
    setEditorOpen(true);
  };

  const handleSave = async (item: Assessment) => {
    saveAssessment(item);
    await adminService.upsertAssessment(item);
    setNotice(`Saved "${item.title}" in local preview state.`);
  };

  const handleStatusChange = (id: string, nextStatus: Assessment['status'], title: string) => {
    updateAssessmentStatus(id, nextStatus);
    setNotice(`Marked "${title}" as ${nextStatus} in local preview state.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
            Assessment Management
          </h1>
          <p className="mt-1 text-sm text-[#3A4458]">
            Create, edit, publish, archive, and manage sample vs. private hidden test metadata.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Create Assessment
        </Button>
      </div>

      <DemoNotice>
        Private hidden test summaries appear exclusively in this admin interface. Once connected to FastAPI, real hidden tests remain isolated server-side and are never included in student API payloads.
      </DemoNotice>

      {notice ? (
        <div className="rounded-2xl border border-[#BCEAD8] bg-[#ECFDF5] px-4 py-3 text-xs font-medium text-[#0A7A56]">
          {notice}
        </div>
      ) : null}

      <div className="space-y-4">
        {assessments.map((item) => (
          <Card
            key={item.id}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          >
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <StatusChip tone={item.type === 'bug_fixing' ? 'primary' : 'neutral'}>
                  {ASSESSMENT_TYPE_LABELS[item.type]}
                </StatusChip>
                <StatusChip tone="neutral">{DIFFICULTY_LABELS[item.difficulty]}</StatusChip>
                <StatusChip
                  tone={
                    item.status === 'published'
                      ? 'positive'
                      : item.status === 'draft'
                        ? 'caution'
                        : 'neutral'
                  }
                >
                  {item.status}
                </StatusChip>
                <span className="font-mono text-[#667085] tabular-nums">
                  {item.estimatedDurationMinutes} min
                </span>
              </div>
              <h2 className="font-display text-base font-semibold text-[#0E1525]">{item.title}</h2>
              <p className="font-mono text-xs text-[#3A4458]">
                {item.supportedLanguages.join(' · ')}
              </p>
              <p className="text-xs text-[#667085] flex items-center gap-1.5 pt-0.5 tabular-nums">
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {item.sampleTests.length} public sample ·{' '}
                {item.adminHiddenTestSummaries?.length ?? 0} private hidden test group(s)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button variant="outline" size="sm" onClick={() => openEdit(item)}>
                Edit
              </Button>
              {item.status !== 'published' ? (
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => handleStatusChange(item.id, 'published', item.title)}
                >
                  Publish
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleStatusChange(item.id, 'archived', item.title)}
                >
                  Archive
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      <AssessmentEditorModal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        assessment={editing}
        onSave={handleSave}
      />
    </div>
  );
}
