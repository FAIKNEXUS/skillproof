import { ArrowRight, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import type { RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { SUBMISSION_STATUS_LABELS } from '@/utils/constants';
import { computeProfileCompletion } from '@/utils/validation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatusChip } from '@/components/ui/StatusChip';
import { DemoNotice } from '@/components/ui/Feedback';
import { AssessmentCard } from '@/features/assessments/AssessmentCard';

interface StudentDashboardPageProps {
  onNavigate: (path: RoutePath, params?: { assessmentId?: string; submissionId?: string }) => void;
}

export function StudentDashboardPage({ onNavigate }: StudentDashboardPageProps) {
  const { studentProfile, assessments, submissions } = useDemoState();

  const publishedAssessments = assessments.filter((a) => a.status === 'published');
  const mySubmissions = submissions.filter((s) => s.studentId === studentProfile.id);
  const inProgress = mySubmissions.filter((s) => s.status === 'in_progress');
  const completed = mySubmissions.filter((s) => s.status === 'completed');
  const profileCompletion = computeProfileCompletion(studentProfile);

  return (
    <div className="space-y-7">
      {/* Subtle pastel welcome hero card */}
      <div className="rounded-3xl border border-[#E6E2DC] mesh-soft-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-5 shadow-[0_1px_2px_rgba(14,21,37,0.03),0_14px_38px_-24px_rgba(14,21,37,0.14)]">
        <div>
          <StatusChip tone="iris" className="bg-white/80 mb-3">
            Student Workspace · Preview
          </StatusChip>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
            Welcome back, {studentProfile.fullName}
          </h1>
          <p className="mt-1.5 text-sm text-[#3A4458]">
            Track practical assessments, inspect evaluation feedback, and control your Skill Profile sharing.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Button variant="glass" size="sm" onClick={() => onNavigate('/student/profile')}>
            Edit Profile
          </Button>
          <Button size="sm" onClick={() => onNavigate('/student/assessments')}>
            Explore Assessments
          </Button>
        </div>
      </div>

      <DemoNotice>
        Demonstration preview data only — these sample records illustrate the student experience and do not represent live authenticated results.
      </DemoNotice>

      {/* Summary metrics strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <p className="text-xs text-[#6B7487]">Available Assessments</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#0E1525] tabular-nums">
            {publishedAssessments.length}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-[#6B7487]">Active Assessments</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#0E1525] tabular-nums">
            {inProgress.length}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-[#6B7487]">Completed</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#12A26B] tabular-nums">
            {completed.length}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-xs text-[#6B7487]">Profile Completion</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#5B4BFF] tabular-nums">
            {profileCompletion}%
          </p>
        </Card>
      </div>

      {/* Main two-column row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">
              Recent Assessments & Results
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/student/assessments')}
              className="text-xs font-medium text-[#5B4BFF] hover:underline cursor-pointer"
            >
              View catalog
            </button>
          </div>

          {mySubmissions.length === 0 ? (
            <p className="text-sm text-[#6B7487] py-6 border-t border-[#F3F1EE]">
              You have not started any assessments yet.
            </p>
          ) : (
            <div className="divide-y divide-[#F3F1EE] border-t border-[#F3F1EE]">
              {mySubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-medium text-[#0E1525] truncate">
                      {sub.assessmentTitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7487]">
                      <span className="font-mono text-[#3A4458]">{sub.language}</span>
                      <StatusChip
                        tone={
                          sub.status === 'completed'
                            ? 'positive'
                            : sub.status === 'in_progress'
                              ? 'caution'
                              : 'iris'
                        }
                      >
                        {SUBMISSION_STATUS_LABELS[sub.status]}
                      </StatusChip>
                      <span className="font-mono tabular-nums">{sub.startedAt}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {sub.evaluation ? (
                      <span className="font-mono text-sm font-semibold text-[#0E1525] tabular-nums">
                        {sub.evaluation.totalScore}/100
                      </span>
                    ) : null}
                    {sub.status === 'in_progress' ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          onNavigate('/student/workspace', { assessmentId: sub.assessmentId })
                        }
                      >
                        Resume
                      </Button>
                    ) : sub.evaluation ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onNavigate('/student/result', { submissionId: sub.id })}
                      >
                        View Result
                      </Button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('/student/submission-confirmed', {
                            assessmentId: sub.assessmentId,
                            submissionId: sub.id,
                          })
                        }
                        className="text-xs font-medium text-[#5B4BFF] hover:underline cursor-pointer"
                      >
                        Status
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="lg:col-span-4 space-y-6">
          <Card className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-semibold text-[#0E1525]">
                Profile Sharing
              </h2>
              {studentProfile.visibility.isPublic ? (
                <ShieldCheck className="h-4 w-4 text-[#12A26B]" aria-hidden="true" />
              ) : (
                <Lock className="h-4 w-4 text-[#6B7487]" aria-hidden="true" />
              )}
            </div>
            <p className="text-sm text-[#3A4458] leading-relaxed">
              Status:{' '}
              <span className="font-medium text-[#0E1525]">
                {studentProfile.visibility.isPublic ? 'Published' : 'Private (Default)'}
              </span>
              . You control which fields and completed assessments appear on your public link.
            </p>
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs text-[#6B7487]">
                <span>Profile completeness</span>
                <span className="font-mono tabular-nums text-[#0E1525]">{profileCompletion}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#F3F1EE] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#5B4BFF] to-[#8FD3FF] rounded-full transition-all"
                  style={{ width: `${profileCompletion}%` }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              <Button size="sm" variant="outline" onClick={() => onNavigate('/profile/preview')}>
                Preview Public Profile
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
              <Button size="sm" variant="ghost" onClick={() => onNavigate('/student/profile')}>
                Manage Visibility Controls
              </Button>
            </div>
          </Card>

          <Card className="space-y-3">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">Skill Summary</h2>
            <p className="text-xs text-[#6B7487]">
              Languages:{' '}
              <span className="font-mono font-medium text-[#0E1525]">
                {studentProfile.programmingLanguages.join(' · ')}
              </span>
            </p>
            <p className="text-xs text-[#6B7487]">
              Focus areas:{' '}
              <span className="font-medium text-[#3A4458]">
                {studentProfile.skills.join(' · ')}
              </span>
            </p>
          </Card>
        </div>
      </div>

      {/* Recommended assessments */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-[#0E1525]">
            Available Assessments
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/student/assessments')}
            className="inline-flex items-center gap-1 text-sm font-medium text-[#5B4BFF] hover:underline cursor-pointer"
          >
            Browse all
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {publishedAssessments.slice(0, 2).map((assessment) => (
            <AssessmentCard
              key={assessment.id}
              assessment={assessment}
              onDetails={(id) => onNavigate('/student/assessment', { assessmentId: id })}
              onStart={(id) => onNavigate('/student/workspace', { assessmentId: id })}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
