import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Lock, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import type { ProgrammingLanguage, RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { SUPPORTED_LANGUAGES } from '@/utils/constants';
import { validateUrlOptional } from '@/utils/validation';
import { profileService } from '@/services/profileService';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input, Textarea } from '@/components/ui/FormFields';
import { StatusChip } from '@/components/ui/StatusChip';
import { DemoNotice } from '@/components/ui/Feedback';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

export function StudentProfilePage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, params?: { submissionId?: string }) => void;
}) {
  const { studentProfile, updateStudentProfile, updateVisibility, submissions } = useDemoState();

  const [formError, setFormError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const [skillsDraft, setSkillsDraft] = useState(studentProfile.skills.join(', '));
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjStack, setNewProjStack] = useState('');
  const [newProjRepo, setNewProjRepo] = useState('');

  const mySubmissions = submissions.filter((s) => s.studentId === studentProfile.id);
  const completedSubmissions = mySubmissions.filter((s) => s.status === 'completed');

  const toggleLanguage = (lang: ProgrammingLanguage) => {
    const exists = studentProfile.programmingLanguages.includes(lang);
    const next = exists
      ? studentProfile.programmingLanguages.filter((l) => l !== lang)
      : [...studentProfile.programmingLanguages, lang];
    updateStudentProfile({ programmingLanguages: next });
  };

  const toggleVisibleAssessment = (id: string) => {
    const curr = studentProfile.visibility.visibleAssessmentIds;
    const next = curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id];
    updateVisibility({ visibleAssessmentIds: next });
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSavedNotice(null);

    if (!studentProfile.fullName.trim()) {
      setFormError('Full name is required.');
      return;
    }
    if (!validateUrlOptional(studentProfile.githubUrl)) {
      setFormError('Enter a valid GitHub URL starting with https://');
      return;
    }
    if (!validateUrlOptional(studentProfile.linkedinUrl)) {
      setFormError('Enter a valid LinkedIn URL starting with https://');
      return;
    }

    const parsedSkills = skillsDraft
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    updateStudentProfile({ skills: parsedSkills });
    await profileService.saveProfile({ ...studentProfile, skills: parsedSkills });
    setSavedNotice('Changes saved in local demonstration preview.');
  };

  const handleAddProject = () => {
    if (!newProjTitle.trim() || !newProjDesc.trim()) return;
    updateStudentProfile({
      projects: [
        ...studentProfile.projects,
        {
          id: `proj-${Date.now()}`,
          title: newProjTitle.trim(),
          description: newProjDesc.trim(),
          techStack: newProjStack
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
          repoUrl: newProjRepo.trim() || undefined,
        },
      ],
    });
    setNewProjTitle('');
    setNewProjDesc('');
    setNewProjStack('');
    setNewProjRepo('');
  };

  const handleRemoveProject = (id: string) => {
    updateStudentProfile({
      projects: studentProfile.projects.filter((p) => p.id !== id),
    });
  };

  const handleCopyShareLink = async () => {
    const previewUrl = `${window.location.origin}${window.location.pathname}#/profile/preview`;
    try {
      await navigator.clipboard.writeText(previewUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setSavedNotice(`Preview link: ${previewUrl}`);
    }
  };

  const togglePublish = async () => {
    const nextPublic = !studentProfile.visibility.isPublic;
    updateVisibility({ isPublic: nextPublic });
    await profileService.updateVisibility({
      ...studentProfile.visibility,
      isPublic: nextPublic,
    });
    setSavedNotice(
      nextPublic
        ? 'Profile set to Published (preview). Only checked fields below appear on the public view.'
        : 'Profile set to Private (default). Public sharing is disabled.'
    );
  };

  const visibilityItems: Array<{
    key: keyof Omit<typeof studentProfile.visibility, 'isPublic' | 'visibleAssessmentIds'>;
    label: string;
  }> = [
    { key: 'showPhoto', label: 'Profile photo' },
    { key: 'showCollege', label: 'College' },
    { key: 'showDepartment', label: 'Department' },
    { key: 'showAcademicYear', label: 'Academic year' },
    { key: 'showBio', label: 'Short introduction' },
    { key: 'showLanguages', label: 'Programming languages' },
    { key: 'showSkills', label: 'Skills' },
    { key: 'showProjects', label: 'Projects' },
    { key: 'showGithub', label: 'GitHub profile link' },
    { key: 'showLinkedin', label: 'LinkedIn profile link' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
            Student Profile & Sharing
          </h1>
          <p className="mt-1 text-sm text-[#3A4458]">
            Manage your profile details and choose strictly what appears on your public Skill Profile.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Button variant="outline" size="sm" onClick={() => onNavigate('/profile/preview')}>
            Preview Public Profile
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopyShareLink}>
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Copied Link
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Share Profile
              </>
            )}
          </Button>
          <Button
            size="sm"
            variant={studentProfile.visibility.isPublic ? 'secondary' : 'primary'}
            onClick={togglePublish}
          >
            {studentProfile.visibility.isPublic ? 'Unpublish Profile' : 'Publish Profile'}
          </Button>
        </div>
      </div>

      <DemoNotice>
        Default visibility is private. Email addresses, source-code submissions, hidden tests, internal AI logs, and follow-up interview answers are never exposed publicly.
      </DemoNotice>

      {savedNotice ? (
        <div className="rounded-2xl border border-[#BCEAD8] bg-[#ECFDF5] px-4 py-3 text-xs font-medium text-[#0A7A56]">
          {savedNotice}
        </div>
      ) : null}

      {formError ? (
        <div className="rounded-2xl border border-[#F8C9CB] bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#BE2A30]">
          {formError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSaveProfile} className="lg:col-span-8 space-y-6">
          <Card className="space-y-5">
            <div className="flex items-center gap-4 pb-5 border-b border-[#F3F1EE]">
              <ImageWithFallback
                src={studentProfile.avatarUrl}
                alt={studentProfile.fullName}
                className="h-16 w-16 rounded-full object-cover border border-[#E6E2DC] shrink-0"
              />
              <div>
                <p className="font-display text-base font-semibold text-[#0E1525]">
                  {studentProfile.fullName}
                </p>
                <p className="text-xs text-[#667085]">
                  Private email (never public):{' '}
                  <span className="font-mono">{studentProfile.email}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                id="prof-name"
                label="Full name"
                value={studentProfile.fullName}
                onChange={(e) => updateStudentProfile({ fullName: e.target.value })}
              />
              <Input
                id="prof-college"
                label="College / University"
                value={studentProfile.college}
                onChange={(e) => updateStudentProfile({ college: e.target.value })}
              />
              <Input
                id="prof-dept"
                label="Department"
                value={studentProfile.department}
                onChange={(e) => updateStudentProfile({ department: e.target.value })}
              />
              <Input
                id="prof-year"
                label="Academic year"
                value={studentProfile.academicYear}
                onChange={(e) => updateStudentProfile({ academicYear: e.target.value })}
              />
              <Input
                id="prof-github"
                label="GitHub profile URL"
                placeholder="https://github.com/username"
                value={studentProfile.githubUrl}
                onChange={(e) => updateStudentProfile({ githubUrl: e.target.value })}
              />
              <Input
                id="prof-linkedin"
                label="LinkedIn profile URL"
                placeholder="https://linkedin.com/in/username"
                value={studentProfile.linkedinUrl}
                onChange={(e) => updateStudentProfile({ linkedinUrl: e.target.value })}
              />
            </div>

            <Textarea
              id="prof-bio"
              label="Short introduction"
              rows={3}
              value={studentProfile.bio}
              onChange={(e) => updateStudentProfile({ bio: e.target.value })}
            />

            <div className="space-y-2">
              <p className="text-sm font-medium text-[#0E1525]">Programming languages</p>
              <div className="flex flex-wrap gap-2">
                {SUPPORTED_LANGUAGES.map((lang) => {
                  const selected = studentProfile.programmingLanguages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleLanguage(lang)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#5B4BFF] bg-[#F1EFFD] text-[#5B4BFF]'
                          : 'border-[#E6E2DC] bg-white text-[#3A4458] hover:bg-[#F3F1EE]'
                      }`}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            <Input
              id="prof-skills"
              label="Skills (comma-separated)"
              value={skillsDraft}
              onChange={(e) => setSkillsDraft(e.target.value)}
              hint="Example: Backend APIs, Debugging, SQL, Testing"
            />

            <div className="pt-2">
              <Button type="submit">Save Profile Changes</Button>
            </div>
          </Card>

          <Card className="space-y-5">
            <h2 className="font-display text-base font-semibold text-[#0E1525]">Projects</h2>
            <div className="divide-y divide-[#F3F1EE] border-y border-[#F3F1EE]">
              {studentProfile.projects.map((proj) => (
                <div key={proj.id} className="py-4 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-[#0E1525]">{proj.title}</p>
                    <p className="text-xs text-[#3A4458] leading-relaxed">{proj.description}</p>
                    <p className="font-mono text-[11px] text-[#667085]">
                      {proj.techStack.join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveProject(proj.id)}
                    aria-label={`Remove project ${proj.title}`}
                    className="p-2 rounded-full text-[#667085] hover:text-[#D9383E] hover:bg-[#FEF2F2] cursor-pointer shrink-0 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-1">
              <p className="text-xs font-semibold text-[#0E1525]">Add a project</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  id="new-proj-title"
                  label="Project title"
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                />
                <Input
                  id="new-proj-stack"
                  label="Tech stack (comma-separated)"
                  value={newProjStack}
                  onChange={(e) => setNewProjStack(e.target.value)}
                />
              </div>
              <Textarea
                id="new-proj-desc"
                label="Short description"
                rows={2}
                value={newProjDesc}
                onChange={(e) => setNewProjDesc(e.target.value)}
              />
              <Input
                id="new-proj-repo"
                label="Repository URL (optional)"
                placeholder="https://github.com/..."
                value={newProjRepo}
                onChange={(e) => setNewProjRepo(e.target.value)}
              />
              <Button type="button" variant="outline" size="sm" onClick={handleAddProject}>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add Project
              </Button>
            </div>
          </Card>

          <Card className="space-y-4">
            <div>
              <h2 className="font-display text-base font-semibold text-[#0E1525]">
                Assessment History
              </h2>
              <p className="text-xs text-[#667085] mt-0.5">
                Private view of all attempts. Choose below which completed assessments appear on your public profile.
              </p>
            </div>
            <div className="divide-y divide-[#F3F1EE] border-t border-[#F3F1EE]">
              {mySubmissions.map((sub) => (
                <div key={sub.id} className="py-3.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-[#0E1525]">{sub.assessmentTitle}</p>
                    <p className="text-xs text-[#667085] font-mono">
                      {sub.language} · Started {sub.startedAt}
                    </p>
                  </div>
                  {sub.evaluation ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('/student/result', { submissionId: sub.id })}
                      className="text-xs font-mono font-medium text-[#5B4BFF] hover:underline cursor-pointer shrink-0 tabular-nums"
                    >
                      {sub.evaluation.totalScore}/100 · Details
                    </button>
                  ) : (
                    <StatusChip tone="neutral">{sub.status.replace('_', ' ')}</StatusChip>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </form>

        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <Card className="space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#F3F1EE]">
              <h2 className="font-display text-base font-semibold text-[#0E1525]">
                Public Visibility
              </h2>
              <StatusChip tone={studentProfile.visibility.isPublic ? 'positive' : 'neutral'}>
                {studentProfile.visibility.isPublic ? (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Published
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    Private
                  </>
                )}
              </StatusChip>
            </div>

            <div className="space-y-2.5">
              {visibilityItems.map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between gap-3 text-sm text-[#3A4458] cursor-pointer"
                >
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(studentProfile.visibility[item.key])}
                    onChange={(e) => updateVisibility({ [item.key]: e.target.checked })}
                    className="h-4 w-4 rounded border-[#E6E2DC] accent-[#5B4BFF] cursor-pointer"
                  />
                </label>
              ))}
            </div>

            <div className="pt-4 border-t border-[#F3F1EE] space-y-2.5">
              <p className="text-xs font-semibold text-[#0E1525]">
                Public Assessment Evidence
              </p>
              {completedSubmissions.length === 0 ? (
                <p className="text-xs text-[#667085]">No completed assessments yet.</p>
              ) : (
                completedSubmissions.map((sub) => (
                  <label
                    key={sub.id}
                    className="flex items-start justify-between gap-3 text-xs text-[#3A4458] cursor-pointer"
                  >
                    <span className="leading-snug">{sub.assessmentTitle}</span>
                    <input
                      type="checkbox"
                      checked={studentProfile.visibility.visibleAssessmentIds.includes(sub.id)}
                      onChange={() => toggleVisibleAssessment(sub.id)}
                      className="h-4 w-4 mt-0.5 rounded border-[#E6E2DC] accent-[#5B4BFF] shrink-0 cursor-pointer"
                    />
                  </label>
                ))
              )}
            </div>
          </Card>

          <Card className="space-y-2 bg-[#F3F1EE]/60">
            <p className="text-xs font-semibold text-[#0E1525]">Always Excluded from Public View</p>
            <p className="text-xs text-[#667085] leading-relaxed">
              Private email address, submitted source code, hidden tests, internal AI evaluation logs, and follow-up interview answers cannot be made public.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
}
