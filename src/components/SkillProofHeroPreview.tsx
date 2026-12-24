import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Lock,
  MessageSquare,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import type { RoutePath } from '@/types';
import { DEMO_ASSESSMENTS, DEMO_STUDENT_PROFILE, DEMO_SUBMISSIONS } from '@/utils/demoData';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

type PreviewTab = 'workspace' | 'evaluation' | 'profile';

interface SkillProofHeroPreviewProps {
  onNavigate: (path: RoutePath, params?: { assessmentId?: string }) => void;
}

const PREVIEW_TABS: Array<{ id: PreviewTab; label: string }> = [
  { id: 'workspace', label: 'Workspace' },
  { id: 'evaluation', label: 'Evaluation' },
  { id: 'profile', label: 'Profile' },
];

export function SkillProofHeroPreview({ onNavigate }: SkillProofHeroPreviewProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('workspace');

  const rateLimiter = DEMO_ASSESSMENTS[0];
  const sampleSub = DEMO_SUBMISSIONS[0];
  const evalData = sampleSub.evaluation;
  const student = DEMO_STUDENT_PROFILE;

  return (
    <div className="relative sp-animate-in-delay pt-3 pb-4 sm:py-9 lg:pl-6 lg:pr-2">
      {/* Ambient layered lavender / teal / peach glow behind the preview */}
      <div className="sp-showcase-glow" aria-hidden="true" />

      <div className="relative">
        {/* Main dashboard window */}
        <div className="sp-preview-elevated rounded-[22px] overflow-hidden">
          {/* App chrome & interactive tabs */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-[#ECE8E2] bg-gradient-to-b from-white to-[#FAF8F5]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#DFDAD2]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#DFDAD2]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#DFDAD2]" />
              </div>
              <span className="hidden sm:inline text-xs font-semibold tracking-tight text-[#384152] truncate">
                SkillProof Workspace
              </span>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-[#F2EFEA] border border-[#E6E2DC]">
              {PREVIEW_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-[#0E1525] shadow-[0_1px_3px_rgba(14,21,37,0.12)]'
                        : 'text-[#667085] hover:text-[#0E1525]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab === 'workspace' ? (
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F1EFFD] to-[#E6F7F5] border border-[#DAD4FF] text-[#5B4BFF] shrink-0">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold tracking-[-0.015em] text-[#0E1525] truncate">
                      {rateLimiter.title}
                    </p>
                    <p className="text-xs text-[#667085] mt-0.5">
                      Bug Fixing · Python · {rateLimiter.estimatedDurationMinutes} min
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/student/workspace', { assessmentId: rateLimiter.id })
                  }
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#5B4BFF] hover:text-[#4332E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Code panel with subtle top highlight */}
              <div className="rounded-xl bg-[#0D1424] border border-[#1E2A44] overflow-hidden shadow-[0_8px_24px_-16px_rgba(14,21,37,0.6),inset_0_1px_0_rgba(255,255,255,0.07)]">
                <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 text-[11px] font-mono text-[#94A0B8] bg-white/[0.02]">
                  <span>token_bucket.py</span>
                  <span className="text-[#7EE0BE]">3 sample checks staged</span>
                </div>
                <pre className="p-4 font-mono text-[11.5px] leading-[1.68] text-[#E6EBF5] overflow-x-auto">
                  <code>
                    <span className="text-[#8894AD]"># Guard drift & clamp capacity</span>
                    {'\n'}
                    <span className="text-[#B4A6FF]">def</span>{' '}
                    <span className="text-[#7CC8FF]">allow_request</span>(self, ts, cost=1.0):
                    {'\n'}
                    {'  '}elapsed = <span className="text-[#7EE0BE]">max</span>(0.0, ts - self.last_checked)
                    {'\n'}
                    {'  '}self.tokens = <span className="text-[#7EE0BE]">min</span>(self.capacity,
                    {'\n'}
                    {'    '}self.tokens + elapsed * self.refill_rate)
                    {'\n'}
                    {'  '}self.last_checked = ts
                    {'\n'}
                    {'  '}<span className="text-[#B4A6FF]">if</span> self.tokens &lt; cost: <span className="text-[#B4A6FF]">return</span> <span className="text-[#FFC39A]">False</span>
                    {'\n'}
                    {'  '}self.tokens -= cost; <span className="text-[#B4A6FF]">return</span> <span className="text-[#7EE0BE]">True</span>
                  </code>
                </pre>
              </div>

              {/* Assessment progress bar */}
              <div className="space-y-2 pt-1 lg:pb-3 lg:pl-[195px]">
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="text-[#384152] font-semibold">Progress</span>
                  <span className="font-mono text-[#667085] tabular-nums whitespace-nowrap">
                    3 / 4 requirements
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#F2EFEA] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#5B4BFF] via-[#3B82F6] to-[#2DD4BF]"
                    style={{ width: '75%' }}
                  />
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === 'evaluation' && evalData ? (
            <div className="p-5 sm:p-6 space-y-5 lg:pb-9">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold tracking-[-0.015em] text-[#0E1525] truncate">
                    {sampleSub.assessmentTitle}
                  </p>
                  <p className="text-xs text-[#667085] mt-0.5 font-mono">
                    {sampleSub.language} · {evalData.hiddenTestsPassed}/{evalData.hiddenTestsTotal} hidden tests passed
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/student/result')}
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#5B4BFF] hover:text-[#4332E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Report
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-3">
                {[
                  {
                    label: 'Hidden Automated Tests',
                    score: evalData.hiddenTestsScore,
                    max: evalData.hiddenTestsMax,
                    pct: (evalData.hiddenTestsScore / evalData.hiddenTestsMax) * 100,
                    bar: 'bg-[#5B4BFF]',
                  },
                  {
                    label: 'AI Code-Quality Review',
                    score: evalData.aiCodeQualityScore,
                    max: evalData.aiCodeQualityMax,
                    pct: (evalData.aiCodeQualityScore / evalData.aiCodeQualityMax) * 100,
                    bar: 'bg-[#0E1525]',
                  },
                  {
                    label: 'Follow-Up Interview',
                    score: evalData.followUpInterviewScore,
                    max: evalData.followUpInterviewMax,
                    pct: (evalData.followUpInterviewScore / evalData.followUpInterviewMax) * 100,
                    bar: 'bg-[#0D9468]',
                  },
                ].map((row) => (
                  <div key={row.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#384152]">{row.label}</span>
                      <span className="font-mono font-semibold text-[#0E1525] tabular-nums">
                        {row.score} / {row.max}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#F2EFEA] overflow-hidden">
                      <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#F2EFEA] flex items-start gap-2.5 text-xs text-[#384152] leading-relaxed lg:pl-[195px]">
                <MessageSquare className="h-4 w-4 text-[#5B4BFF] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{evalData.followUpSummary}</p>
              </div>
            </div>
          ) : null}

          {activeTab === 'profile' ? (
            <div className="p-5 sm:p-6 space-y-4 lg:pb-10">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <ImageWithFallback
                    src={student.avatarUrl}
                    alt={student.fullName}
                    className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-[0_6px_14px_-6px_rgba(14,21,37,0.3)] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#0E1525] truncate">
                      {student.fullName}
                    </p>
                    <p className="text-xs text-[#667085] truncate">
                      {student.department}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/profile/preview')}
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#5B4BFF] hover:text-[#4332E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Preview
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <p className="text-xs leading-relaxed text-[#384152]">{student.bio}</p>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-medium text-[#5B4BFF]">
                {student.programmingLanguages.join(' · ')}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#F2EFEA] text-xs lg:pl-[195px]">
                <div>
                  <p className="font-semibold text-[#0E1525]">Shown publicly</p>
                  <p className="text-[#667085] mt-0.5">Chosen results & GitHub</p>
                </div>
                <div>
                  <p className="font-semibold text-[#0E1525]">Always private</p>
                  <p className="text-[#667085] mt-0.5">Email, code & interview</p>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Floating layered satellite cards */}
        <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:block">
          {/* Floating Evaluation Score Card */}
          <div className="sp-float-card sp-float-primary rounded-2xl px-4 py-3.5 lg:absolute lg:-bottom-6 lg:-left-6 lg:w-[238px] z-20">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[#667085]">Evaluation score</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#F1EFFD] text-[#5B4BFF]">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0E1525] tabular-nums">
                {evalData?.totalScore ?? 89}
              </span>
              <span className="text-xs text-[#667085] font-medium">/ 100 weighted</span>
            </div>
            <div className="mt-2.5 flex h-1.5 w-full overflow-hidden rounded-full bg-[#F2EFEA]">
              <div className="bg-[#5B4BFF]" style={{ width: '50%' }} />
              <div className="bg-[#0E1525]" style={{ width: '20%' }} />
              <div className="bg-[#0D9468]" style={{ width: '30%' }} />
            </div>
            <p className="mt-2 font-mono text-[10.5px] text-[#667085] tabular-nums">
              50% tests · 20% review · 30% interview
            </p>
          </div>

          {/* Floating Skill Verification Status Card */}
          <div className="sp-float-card sp-float-secondary rounded-2xl px-4 py-3.5 lg:absolute lg:-top-5 lg:-right-4 lg:w-[234px] z-20">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ECFDF5] to-[#E6F7F8] border border-[#BCEAD8] text-[#0D9468] shrink-0">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-xs font-bold text-[#0E1525] truncate">
                  Evidence Verified
                </p>
                <p className="text-[11px] text-[#667085] truncate flex items-center gap-1 mt-0.5">
                  <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                  Private by default
                </p>
              </div>
            </div>
            <p className="mt-2.5 pt-2 border-t border-[#F2EFEA] flex items-center gap-1.5 text-[11px] text-[#0A7A56] font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Specific assessment record
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
