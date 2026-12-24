import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  Lock,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { RoutePath } from '@/types';
import { APP_IDENTITY, SUPPORTED_LANGUAGES } from '@/utils/constants';
import { DEMO_STUDENT_PROFILE, DEMO_SUBMISSIONS, HOME_FAQS } from '@/utils/demoData';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/Card';
import { EvaluationWeightBar } from '@/components/ui/EvaluationWeightBar';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { SkillProofHeroPreview } from '@/components/SkillProofHeroPreview';

interface HomePageProps {
  onNavigate: (path: RoutePath, params?: { assessmentId?: string }) => void;
}

const PLATFORM_HIGHLIGHTS = [
  { value: '50 / 20 / 30', label: 'Fixed weighted evaluation rubric' },
  { value: `${SUPPORTED_LANGUAGES.length} languages`, label: 'Python, TypeScript, JS, Java & C++' },
  { value: '2 task types', label: 'Bug Fixing & Build from Scratch' },
  { value: 'Private first', label: 'Opt-in student Skill Profiles' },
];

const QUICK_STEPS = [
  {
    num: '01',
    title: 'Choose a Practical Task',
    body: 'Pick a realistic Bug Fixing challenge or Build from Scratch specification matched to your target language and difficulty.',
  },
  {
    num: '02',
    title: 'Implement & Run Samples',
    body: 'Write clean code inside the workspace, check public sample specs, and submit for isolated backend evaluation.',
  },
  {
    num: '03',
    title: 'Review & Follow-Up',
    body: 'Receive structured code-quality review plus a short five-minute text interview grounded in your submitted code.',
  },
  {
    num: '04',
    title: 'Publish Approved Evidence',
    body: 'Keep your email and source code private while choosing which verified assessment records to share.',
  },
];

const CORE_FEATURES = [
  {
    icon: Terminal,
    title: 'Isolated Sandbox Testing',
    body: 'Planned Docker-based execution enforces CPU, memory, time, and filesystem limits so student code stays isolated from the main server.',
  },
  {
    icon: Cpu,
    title: 'Structured Code-Quality Review',
    body: 'Evaluates readability, modularity, input validation, and edge-case handling—going well beyond binary pass/fail tests.',
  },
  {
    icon: Code2,
    title: 'Code-Grounded Follow-Up Interview',
    body: 'A concise five-minute text interview asks targeted questions drawn from your actual submission to verify comprehension.',
  },
  {
    icon: ShieldCheck,
    title: 'Human Review Escalation',
    body: 'Low-confidence or disputed evaluations enter an admin review queue where authorized reviewers inspect evidence and record decisions.',
  },
];

const LANGUAGES_INFO = [
  { name: 'Python', ext: '.py', focus: 'APIs, data pipelines & pytest evaluation.' },
  { name: 'TypeScript', ext: '.ts', focus: 'Strict contracts, modeling & validation.' },
  { name: 'JavaScript', ext: '.js', focus: 'Async flows, edge cases & service logic.' },
  { name: 'Java', ext: '.java', focus: 'OOP design & resilient error handling.' },
  { name: 'C++', ext: '.cpp', focus: 'Memory safety & boundary precision.' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const sampleStudent = DEMO_STUDENT_PROFILE;
  const sampleRecord = DEMO_SUBMISSIONS[0];

  return (
    <div className="bg-[#FBFAF8]">
      {/* 1. Split-Layout Premium Hero */}
      <section className="sp-hero-backdrop overflow-hidden border-b border-[#E6E2DC]">
        <div className="sp-hero-dots" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-16 lg:pt-24 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 sp-animate-in">
              <p className="text-sm font-semibold tracking-[-0.01em] text-[#4C3CE8]">
                Evidence-based programming assessments
              </p>

              <h1 className="mt-4 font-display text-[2.65rem] sm:text-[3.35rem] lg:text-[3.85rem] font-bold tracking-[-0.04em] text-[#0E1525] leading-[1.03] text-balance">
                Proof of Skill,{' '}
                <span className="sp-text-gradient">Not Just Certificates.</span>
              </h1>

              <p className="mt-6 text-base sm:text-[1.08rem] leading-[1.68] text-[#333C4F] max-w-[34rem]">
                SkillProof helps students prove what they can genuinely build and understand through practical coding tasks, isolated automated tests, structured AI code review, and a short follow-up interview.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button size="lg" variant="primary" onClick={() => onNavigate('/register')}>
                  Get Started Free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/95 backdrop-blur-sm border-[#D8D2C8] hover:border-[#C2BBAE]"
                  onClick={() => onNavigate('/student/assessments')}
                >
                  Explore Assessments
                </Button>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-[#4A5568]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9468]" aria-hidden="true" />
                  Practical Bug Fixing & Build tasks
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-[#5B4BFF]" aria-hidden="true" />
                  Private by default
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#5B4BFF]" aria-hidden="true" />
                  FastAPI scaffold included
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SkillProofHeroPreview onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Platform Highlights Strip (factual, zero vanity metrics) */}
      <section className="border-b border-[#E6E2DC] bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-[#ECE8E2] bg-[#FBFAF8]/70 overflow-hidden">
            {PLATFORM_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.value}
                className={[
                  'px-5 sm:px-7 py-6 flex flex-col justify-center transition-colors hover:bg-white',
                  idx >= 2 ? 'border-t lg:border-t-0 border-[#ECE8E2]' : '',
                  idx % 2 === 1 ? 'border-l border-[#ECE8E2]' : '',
                  idx === 2 ? 'lg:border-l lg:border-[#ECE8E2]' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <p className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-[-0.03em] text-[#0E1525] leading-tight tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs sm:text-[13px] font-medium text-[#667085] leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How SkillProof Works */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-18 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="How SkillProof Works"
            title="From practical coding task to verified assessment evidence"
            description="A disciplined four-stage flow designed to reward clean engineering judgment over memorized credentials."
          />
          <Button variant="outline" onClick={() => onNavigate('/how-it-works')}>
            View Full 7 Steps
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {QUICK_STEPS.map((step) => (
            <div
              key={step.num}
              className="sp-card-interactive h-full rounded-2xl p-6 flex flex-col"
            >
              <span className="font-mono text-xs font-semibold text-[#5B4BFF] tabular-nums">
                Step {step.num}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#0E1525] leading-snug">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#384152]">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Assessment Types (rich visual mini previews) */}
      <section className="border-y border-[#E6E2DC] bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-18 lg:py-24">
          <SectionHeading
            eyebrow="Assessment Formats"
            title="Two practical formats modeled after real engineering work"
            description="Every task supports Beginner, Intermediate, and Advanced difficulty tiers with server-side hidden tests."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="sp-card-interactive rounded-2xl p-7 sm:p-8 flex flex-col justify-between bg-[#FBFAF8]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EFFD] border border-[#DAD4FF] text-[#5B4BFF]">
                    <Wrench className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-[#667085]">Existing codebase</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#0E1525]">
                  Bug Fixing
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#384152]">
                  Diagnose edge-case regressions, off-by-one boundary defects, or state-management flaws while preserving public contracts and keeping diffs minimal.
                </p>

                <div className="mt-5 rounded-xl bg-[#0E1525] p-4 font-mono text-[11.5px] leading-relaxed overflow-x-auto">
                  <p className="text-[#F8969A]">- elapsed = timestamp - self.last_checked</p>
                  <p className="text-[#7EE0BE]">+ elapsed = max(0.0, timestamp - self.last_checked)</p>
                  <p className="text-[#F8969A]">- self.tokens += elapsed * self.refill_rate</p>
                  <p className="text-[#7EE0BE]">+ self.tokens = min(self.capacity, self.tokens + elapsed * self.refill_rate)</p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E6E2DC]">
                <button
                  type="button"
                  onClick={() => onNavigate('/student/assessments')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B4BFF] hover:underline cursor-pointer"
                >
                  Browse Bug Fixing Tasks
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="sp-card-interactive rounded-2xl p-7 sm:p-8 flex flex-col justify-between bg-[#FBFAF8]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E1525] text-white">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-[#667085]">From specification</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#0E1525]">
                  Build from Scratch
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#384152]">
                  Turn clear engineering requirements into a working module or service—covering input validation, clean data modeling, error handling, and deterministic output.
                </p>

                <div className="mt-5 rounded-xl bg-white border border-[#E6E2DC] p-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between font-mono">
                    <span className="text-[#0E1525] font-semibold">enqueue(title)</span>
                    <span className="text-[#0D9468]">validated</span>
                  </div>
                  <div className="flex items-center justify-between font-mono pt-2 border-t border-[#F3F1EE]">
                    <span className="text-[#0E1525] font-semibold">transition(id, nextState)</span>
                    <span className="text-[#5B4BFF]">one-way map</span>
                  </div>
                  <div className="flex items-center justify-between font-mono pt-2 border-t border-[#F3F1EE]">
                    <span className="text-[#0E1525] font-semibold">listPending()</span>
                    <span className="text-[#667085]">immutable copy</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E6E2DC]">
                <button
                  type="button"
                  onClick={() => onNavigate('/student/assessments')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B4BFF] hover:underline cursor-pointer"
                >
                  Browse Build Tasks
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Supported language strip */}
          <div className="mt-10 pt-8 border-t border-[#E6E2DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LANGUAGES_INFO.map((lang) => (
              <div key={lang.name} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-semibold text-[#0E1525]">
                    {lang.name}
                  </span>
                  <span className="font-mono text-xs text-[#5B4BFF]">{lang.ext}</span>
                </div>
                <p className="text-xs leading-relaxed text-[#667085]">{lang.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Evaluation Methodology (50 / 20 / 30) */}
      <section className="sp-band-tint border-b border-[#E6E2DC]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-18 lg:py-24">
          <div className="sp-preview-elevated rounded-3xl p-7 sm:p-11 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Evaluation Methodology"
                title="One transparent rubric built for fairness and depth"
                description="Every SkillProof assessment balances automated correctness, maintainable code craft, and genuine technical comprehension."
              />
              <Button variant="outline" size="sm" onClick={() => onNavigate('/student/result')}>
                Sample Result Report
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>

            <EvaluationWeightBar />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-6 border-t border-[#E6E2DC]">
              {CORE_FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="space-y-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3F1EE] text-[#5B4BFF]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-sm font-semibold text-[#0E1525]">
                      {feat.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#667085]">{feat.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Student Skill Profile Preview (real demo student data) */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-18 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Student Skill Profile"
              title="Share proof of what you built—on your terms"
              description="Profiles start private by default. Choose section-by-section which projects, skills, and completed SkillProof assessments appear on your public link."
            />

            <ul className="space-y-3 text-sm text-[#384152]">
              {[
                'Email address, submitted source code, hidden tests, and interview answers are always kept private.',
                'Each SkillProof record references a specific completed assessment—never a vague badge.',
                'Publish or hide individual assessments anytime from your dashboard.',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5 leading-relaxed">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9468] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => onNavigate('/profile/preview')}>
                Open Profile Preview
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="outline" onClick={() => onNavigate('/student/profile')}>
                Privacy Controls
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <div className="sp-showcase-glow opacity-70" aria-hidden="true" />
              <div className="relative sp-preview-elevated rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E6E2DC]">
                  <div className="flex items-center gap-4 min-w-0">
                    <ImageWithFallback
                      src={sampleStudent.avatarUrl}
                      alt={sampleStudent.fullName}
                      className="h-14 w-14 rounded-full object-cover border-2 border-white shadow-[0_6px_16px_-8px_rgba(14,21,37,0.3)] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-lg font-bold text-[#0E1525] truncate">
                        {sampleStudent.fullName}
                      </p>
                      <p className="text-xs text-[#667085] truncate">
                        {sampleStudent.department} · {sampleStudent.academicYear}
                      </p>
                      <p className="text-xs font-mono text-[#5B4BFF] mt-1 truncate">
                        {sampleStudent.programmingLanguages.join(' · ')}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#384152] whitespace-nowrap shrink-0">
                    <Lock className="h-3.5 w-3.5 text-[#5B4BFF]" aria-hidden="true" />
                    Demo preview
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#384152]">{sampleStudent.bio}</p>

                <div className="rounded-2xl bg-[#FBFAF8] border border-[#E6E2DC] p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#5B4BFF]">
                        Completed SkillProof Assessment
                      </p>
                      <p className="font-display text-base font-semibold text-[#0E1525] mt-0.5">
                        {sampleRecord.assessmentTitle}
                      </p>
                    </div>
                    {sampleRecord.evaluation ? (
                      <p className="font-display text-2xl font-bold text-[#0E1525] tabular-nums">
                        {sampleRecord.evaluation.totalScore}
                        <span className="text-xs font-medium text-[#667085]"> / 100</span>
                      </p>
                    ) : null}
                  </div>
                  {sampleRecord.evaluation ? (
                    <p className="font-mono text-xs text-[#667085] tabular-nums">
                      Tests {sampleRecord.evaluation.hiddenTestsScore}/50 · Code Review{' '}
                      {sampleRecord.evaluation.aiCodeQualityScore}/20 · Interview{' '}
                      {sampleRecord.evaluation.followUpInterviewScore}/30
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#667085]">
                  <span>Sample record · Email & source code excluded</span>
                  <span>{APP_IDENTITY.name} Profile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="border-t border-[#E6E2DC] bg-white">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-18 lg:py-24">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions about SkillProof"
            align="center"
          />

          <div className="mt-10 divide-y divide-[#E6E2DC] sp-card rounded-2xl px-6 sm:px-8">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm sm:text-base font-medium text-[#0E1525] hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#667085] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#5B4BFF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? (
                    <div className="pb-5 text-sm leading-relaxed text-[#384152]">
                      {item.answer}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-18 lg:py-22">
        <div className="sp-cta-surface rounded-3xl p-8 sm:p-14 text-white shadow-[0_28px_64px_-28px_rgba(14,21,37,0.5)]">
          <div className="sp-cta-grid" aria-hidden="true" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#B4A6FF]">
                {APP_IDENTITY.tagline}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1] text-balance">
                Start building verifiable engineering evidence.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D5DCEB]">
                Explore the student dashboard, practical coding workspace, and admin evaluation review console built for SkillProof.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Button size="lg" variant="primary" onClick={() => onNavigate('/register')}>
                Get Started Free
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white/25 hover:bg-white/20 hover:border-white/40 shadow-none"
                onClick={() => onNavigate('/student/dashboard')}
              >
                Open Student Preview
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
