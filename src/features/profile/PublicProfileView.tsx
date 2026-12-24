import { ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import type { StudentProfile, SubmissionRecord } from '@/types';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { StatusChip } from '@/components/ui/StatusChip';

interface PublicProfileViewProps {
  profile: StudentProfile;
  completedSubmissions: SubmissionRecord[];
  isPreviewBanner?: boolean;
}

/**
 * Renders ONLY student-approved public Skill Profile fields.
 * Never renders email addresses, source code, hidden tests, internal AI logs,
 * or follow-up interview answers.
 */
export function PublicProfileView({
  profile,
  completedSubmissions,
  isPreviewBanner = false,
}: PublicProfileViewProps) {
  const { visibility } = profile;
  const visibleEvidence = completedSubmissions.filter(
    (s) => s.status === 'completed' && visibility.visibleAssessmentIds.includes(s.id)
  );

  return (
    <div className="space-y-6">
      {isPreviewBanner ? (
        <div className="rounded-2xl border border-[#E6E2DC] bg-white px-5 py-3.5 text-xs text-[#6B7487] flex flex-wrap items-center justify-between gap-2 shadow-[0_1px_2px_rgba(14,21,37,0.03)]">
          <span className="inline-flex items-center gap-2 font-medium text-[#0E1525]">
            {visibility.isPublic ? (
              <ShieldCheck className="h-4 w-4 text-[#12A26B]" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4 text-[#6B7487]" aria-hidden="true" />
            )}
            {visibility.isPublic
              ? 'Published view preview — showing only approved public fields.'
              : 'Private profile preview — not currently accessible to others.'}
          </span>
          <span>Email, source code, hidden tests, and interview answers are always excluded.</span>
        </div>
      ) : null}

      <div className="rounded-3xl border border-[#E6E2DC] mesh-soft-surface p-6 sm:p-8 shadow-[0_1px_2px_rgba(14,21,37,0.03),0_16px_40px_-24px_rgba(14,21,37,0.14)]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          {visibility.showPhoto ? (
            <ImageWithFallback
              src={profile.avatarUrl}
              alt={profile.fullName}
              className="h-20 w-20 rounded-full object-cover border-2 border-white shadow-[0_6px_18px_-8px_rgba(14,21,37,0.22)] shrink-0"
            />
          ) : null}

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
                {profile.fullName}
              </h1>
              <StatusChip tone={visibility.isPublic ? 'positive' : 'neutral'}>
                {visibility.isPublic ? 'Public Skill Profile' : 'Private Preview'}
              </StatusChip>
            </div>
            <p className="text-sm text-[#3A4458]">
              {[
                visibility.showDepartment ? profile.department : '',
                visibility.showCollege ? profile.college : '',
                visibility.showAcademicYear ? profile.academicYear : '',
              ]
                .filter(Boolean)
                .join(' · ') || 'Academic details hidden by student'}
            </p>
            {visibility.showGithub || visibility.showLinkedin ? (
              <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
                {visibility.showGithub && profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#5B4BFF] hover:underline"
                  >
                    GitHub
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {visibility.showLinkedin && profile.linkedinUrl ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#5B4BFF] hover:underline"
                  >
                    LinkedIn
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {visibility.showBio && profile.bio ? (
          <p className="mt-6 pt-6 border-t border-[#E6E2DC]/80 text-sm sm:text-base leading-relaxed text-[#3A4458] max-w-3xl">
            {profile.bio}
          </p>
        ) : null}

        {(visibility.showLanguages && profile.programmingLanguages.length > 0) ||
        (visibility.showSkills && profile.skills.length > 0) ? (
          <div className="mt-6 pt-6 border-t border-[#E6E2DC]/80 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibility.showLanguages ? (
              <div>
                <h2 className="text-xs font-semibold text-[#6B7487]">Programming Languages</h2>
                <p className="mt-2 font-mono text-xs font-medium text-[#0E1525]">
                  {profile.programmingLanguages.join(' · ')}
                </p>
              </div>
            ) : null}
            {visibility.showSkills ? (
              <div>
                <h2 className="text-xs font-semibold text-[#6B7487]">Selected Skills</h2>
                <p className="mt-2 text-sm font-medium text-[#0E1525]">
                  {profile.skills.join(' · ')}
                </p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Assessment Evidence */}
      <section className="rounded-2xl border border-[#E6E2DC] bg-white p-6 sm:p-8 space-y-5 shadow-[0_1px_2px_rgba(14,21,37,0.03),0_10px_28px_-18px_rgba(14,21,37,0.1)]">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#0E1525]">
            SkillProof Assessment Evidence
          </h2>
          <p className="mt-1 text-xs text-[#6B7487]">
            Each record confirms completion of a specific SkillProof assessment (demonstration preview). It does not represent a universal professional certification.
          </p>
        </div>

        {visibleEvidence.length === 0 ? (
          <p className="text-sm text-[#6B7487] py-4 border-t border-[#F3F1EE]">
            No completed assessments have been selected for public display yet.
          </p>
        ) : (
          <div className="divide-y divide-[#F3F1EE] border-t border-[#F3F1EE]">
            {visibleEvidence.map((item) => (
              <div key={item.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-medium text-[#0E1525]">{item.assessmentTitle}</h3>
                  <p className="mt-0.5 text-xs text-[#6B7487] font-mono">
                    {item.language} · Submitted {item.submittedAt ?? item.startedAt}
                  </p>
                </div>
                {item.evaluation ? (
                  <div className="text-left sm:text-right shrink-0">
                    <p className="font-mono text-sm font-semibold text-[#0E1525] tabular-nums">
                      {item.evaluation.totalScore} / 100
                    </p>
                    <p className="text-xs text-[#6B7487] tabular-nums font-mono">
                      Tests {item.evaluation.hiddenTestsScore}/50 · Review {item.evaluation.aiCodeQualityScore}/20 · Interview {item.evaluation.followUpInterviewScore}/30
                    </p>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Projects */}
      {visibility.showProjects && profile.projects.length > 0 ? (
        <section className="rounded-2xl border border-[#E6E2DC] bg-white p-6 sm:p-8 space-y-5 shadow-[0_1px_2px_rgba(14,21,37,0.03),0_10px_28px_-18px_rgba(14,21,37,0.1)]">
          <h2 className="font-display text-lg font-semibold text-[#0E1525]">Selected Projects</h2>
          <div className="divide-y divide-[#F3F1EE] border-t border-[#F3F1EE]">
            {profile.projects.map((proj) => (
              <div key={proj.id} className="py-4 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-medium text-[#0E1525]">{proj.title}</h3>
                  {proj.repoUrl ? (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#5B4BFF] hover:underline"
                    >
                      Repository
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
                <p className="text-sm text-[#3A4458] leading-relaxed">{proj.description}</p>
                <p className="font-mono text-xs text-[#6B7487]">{proj.techStack.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
