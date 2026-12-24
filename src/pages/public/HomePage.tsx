import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Cpu,
  Lock,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { RoutePath } from '@/types';
import { APP_IDENTITY } from '@/utils/constants';
import { HOME_FAQS } from '@/utils/demoData';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/Card';
import { StatusChip } from '@/components/ui/StatusChip';
import { EvaluationWeightBar } from '@/components/ui/EvaluationWeightBar';
import { WebGLMeshGradient } from '@/components/visual/WebGLMeshGradient';
import { HeroGlassShowcase } from '@/components/visual/HeroGlassShowcase';
import { HeroEntrance, HoverLiftCard, Reveal } from '@/components/visual/MotionPrimitives';

interface HomePageProps {
  onNavigate: (path: RoutePath, params?: { assessmentId?: string }) => void;
}

const QUICK_STEPS = [
  {
    num: '01',
    title: 'Choose a Practical Task',
    body: 'Select a real-world Bug Fixing challenge or a Build from Scratch specification in your target language and difficulty.',
  },
  {
    num: '02',
    title: 'Solve & Submit Code',
    body: 'Implement your solution inside a clear editor with public sample checks, then submit for isolated backend evaluation.',
  },
  {
    num: '03',
    title: 'Review & Follow-Up',
    body: 'Receive structured code-quality review and answer a short five-minute text interview grounded in your submitted code.',
  },
  {
    num: '04',
    title: 'Share Approved Evidence',
    body: 'Keep your Skill Profile private by default and choose exactly which fields and completed assessments appear publicly.',
  },
];

const LANGUAGES_INFO = [
  {
    name: 'Python',
    ext: '.py',
    focus: 'Backend APIs, data handling, algorithmic reliability, and automated pytest evaluation.',
  },
  {
    name: 'JavaScript',
    ext: '.js',
    focus: 'Asynchronous flows, boundary debugging, and modular service logic.',
  },
  {
    name: 'TypeScript',
    ext: '.ts',
    focus: 'Strict type contracts, domain modeling, validation hygiene, and maintainable code.',
  },
  {
    name: 'Java',
    ext: '.java',
    focus: 'Object-oriented contracts, edge-case guards, and structured exception design.',
  },
  {
    name: 'C++',
    ext: '.cpp',
    focus: 'Memory discipline, predictable latency, and careful boundary reasoning.',
  },
];

const CORE_FEATURES = [
  {
    icon: Terminal,
    title: 'Isolated Sandbox Testing',
    body: 'Planned Docker-based execution enforces CPU, memory, time, and filesystem limits so student code never touches the main application server.',
  },
  {
    icon: Cpu,
    title: 'Structured Code-Quality Review',
    body: 'Reviews readability, modularity, input validation, and edge-case handling—going far beyond binary pass/fail assertions.',
  },
  {
    icon: Code2,
    title: 'Code-Grounded Follow-Up Interview',
    body: 'A concise five-minute text interview asks targeted questions drawn directly from the submitted solution to confirm comprehension.',
  },
  {
    icon: ShieldCheck,
    title: 'Human Review Escalation',
    body: 'Unclear or disputed automated evaluations enter an admin review queue where authorized reviewers inspect evidence and record decisions.',
  },
];

const STUDENT_BENEFITS = [
  'Demonstrate working engineering judgment rather than listing passive course certificates.',
  'Receive transparent feedback weighted across hidden tests (50%), code quality (20%), and follow-up reasoning (30%).',
  'Control every field on your public Skill Profile while keeping emails and source code private.',
  'Build an inspectable record of specific completed SkillProof assessments.',
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#FBFAF8]">
      {/* Signature WebGL Gradient Hero */}
      <section className="relative overflow-hidden border-b border-[#E6E2DC]/80">
        <WebGLMeshGradient />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <HeroEntrance delay={0}>
                <StatusChip tone="iris" className="bg-white/80 backdrop-blur-md">
                  {APP_IDENTITY.tagline}
                </StatusChip>
              </HeroEntrance>

              <HeroEntrance delay={0.08}>
                <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-bold tracking-[-0.025em] text-[#0E1525] leading-[1.06] text-balance">
                  Prove Your Skills. Not Just Your Certificates.
                </h1>
              </HeroEntrance>

              <HeroEntrance delay={0.14}>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#3A4458] max-w-xl">
                  Build real-world skills, complete practical coding challenges, and create an evidence-backed profile that demonstrates what you can actually do.
                </p>
              </HeroEntrance>

              <HeroEntrance delay={0.2}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button size="lg" onClick={() => onNavigate('/register')}>
                    Get Started
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    size="lg"
                    variant="glass"
                    onClick={() => onNavigate('/student/assessments')}
                  >
                    Explore Assessments
                  </Button>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.26}>
                <p className="mt-6 text-xs text-[#3A4458]">
                  Frontend foundation preview · FastAPI backend scaffold included · Illustrative hero previews
                </p>
              </HeroEntrance>
            </div>

            <div className="lg:col-span-6">
              <HeroGlassShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* 1. Product Introduction & Fixed Evaluation Weights */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20">
        <Reveal>
          <div className="rounded-3xl border border-[#E6E2DC] bg-white p-7 sm:p-10 shadow-[0_1px_2px_rgba(14,21,37,0.03),0_18px_48px_-28px_rgba(14,21,37,0.14)] space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-medium text-[#5B4BFF]">Product Introduction</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1525] text-balance">
                  Evidence you can inspect, scored with one transparent rubric
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#3A4458]">
                  SkillProof evaluates practical programming work—never self-reported keywords or attendance badges. Every assessment combines three consistent weights.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/how-it-works')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B4BFF] hover:underline self-start md:self-auto cursor-pointer whitespace-nowrap"
              >
                Full 7-step journey
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <EvaluationWeightBar />
          </div>
        </Reveal>
      </section>

      {/* 2. How SkillProof Works */}
      <section className="border-y border-[#E6E2DC] bg-white/70">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-22">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                eyebrow="How SkillProof Works"
                title="From practical coding task to verified assessment record"
                description="Built to reward clean problem solving, reliable implementation, and clear technical reasoning."
              />
              <Button variant="outline" onClick={() => onNavigate('/how-it-works')}>
                View All 7 Steps
              </Button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {QUICK_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.06}>
                <HoverLiftCard className="h-full">
                  <div className="h-full rounded-2xl border border-[#E6E2DC] bg-white p-6 shadow-[0_1px_2px_rgba(14,21,37,0.03)]">
                    <span className="inline-flex items-center rounded-full bg-[#F3F1EE] px-2.5 py-0.5 font-mono text-xs font-medium text-[#5B4BFF] tabular-nums">
                      {step.num}
                    </span>
                    <h3 className="mt-4 font-display text-base font-semibold text-[#0E1525]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3A4458]">{step.body}</p>
                  </div>
                </HoverLiftCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Assessment Types */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-22">
        <Reveal>
          <SectionHeading
            eyebrow="Assessment Types"
            title="Two formats modeled after real software engineering work"
            description="Every task uses clear requirements, three difficulty tiers (Beginner, Intermediate, Advanced), and server-side hidden tests."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal delay={0.05}>
            <HoverLiftCard className="h-full">
              <div className="h-full rounded-3xl border border-[#E6E2DC] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_1px_2px_rgba(14,21,37,0.03),0_14px_36px_-22px_rgba(14,21,37,0.12)]">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEEBFF] text-[#5B4BFF]">
                    <Wrench className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#0E1525]">
                    Bug Fixing
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3A4458]">
                    Work inside an existing codebase to diagnose edge-case regressions, off-by-one boundary defects, or state-management flaws while preserving public contracts and keeping diffs focused.
                  </p>
                  <p className="mt-4 rounded-xl bg-[#F3F1EE]/75 px-3.5 py-2.5 text-xs text-[#3A4458]">
                    Example: Repair refill clamping and negative clock drift in a token-bucket rate limiter.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#F3F1EE]">
                  <button
                    type="button"
                    onClick={() => onNavigate('/student/assessments')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B4BFF] hover:underline cursor-pointer"
                  >
                    Browse Bug Fixing Tasks
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </HoverLiftCard>
          </Reveal>

          <Reveal delay={0.1}>
            <HoverLiftCard className="h-full">
              <div className="h-full rounded-3xl border border-[#E6E2DC] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_1px_2px_rgba(14,21,37,0.03),0_14px_36px_-22px_rgba(14,21,37,0.12)]">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F3F1EE] text-[#0E1525]">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#0E1525]">
                    Build from Scratch
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3A4458]">
                    Translate clear engineering specifications into a working module or REST-style service—covering input validation, clean data modeling, error handling, and deterministic output.
                  </p>
                  <p className="mt-4 rounded-xl bg-[#F3F1EE]/75 px-3.5 py-2.5 text-xs text-[#3A4458]">
                    Example: Design a validated task queue service enforcing strict one-way lifecycle transitions.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#F3F1EE]">
                  <button
                    type="button"
                    onClick={() => onNavigate('/student/assessments')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B4BFF] hover:underline cursor-pointer"
                  >
                    Browse Build Tasks
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </HoverLiftCard>
          </Reveal>
        </div>
      </section>

      {/* 4. Supported Programming Languages */}
      <section className="border-y border-[#E6E2DC] bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Supported Languages"
              title="Initial support across five core programming languages"
              description="Students choose their preferred enabled language for each assessment before starting in the workspace."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LANGUAGES_INFO.map((lang, idx) => (
              <Reveal key={lang.name} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-[#E6E2DC] bg-[#FBFAF8] p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#0E1525]">
                      {lang.name}
                    </h3>
                    <span className="font-mono text-xs text-[#5B4BFF] bg-[#EEEBFF] rounded-full px-2 py-0.5">
                      {lang.ext}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#6B7487]">{lang.focus}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Evidence-Backed Skill Profiles */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Skill Profiles"
              title="Evidence-backed Skill Profiles you completely control"
              description="Every profile starts private by default. Decide section-by-section which projects, skills, and completed SkillProof assessments appear publicly."
            />
            <ul className="space-y-3 pt-1">
              {STUDENT_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-[#3A4458] leading-relaxed">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E6F6EE] text-[#12A26B] shrink-0">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => onNavigate('/profile/preview')}>
                Preview Sample Public Profile
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-3xl border border-[#E6E2DC] mesh-soft-surface p-6 sm:p-8 space-y-5 shadow-[0_1px_2px_rgba(14,21,37,0.03),0_18px_46px_-26px_rgba(14,21,37,0.16)]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6E2DC]">
                <div>
                  <p className="font-display text-base font-semibold text-[#0E1525]">
                    Privacy Boundaries
                  </p>
                  <p className="text-xs text-[#6B7487] mt-0.5">
                    Enforced automatically on public profile views
                  </p>
                </div>
                <StatusChip tone="neutral">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Private by default
                </StatusChip>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="rounded-2xl bg-white/85 border border-white p-4 space-y-2">
                  <p className="text-xs font-semibold text-[#0E1525]">Opt-in Public Fields</p>
                  <ul className="space-y-1.5 text-[#3A4458] text-xs">
                    <li>Full name & optional photo</li>
                    <li>College, department & academic year</li>
                    <li>Selected programming languages & skills</li>
                    <li>Projects, GitHub & LinkedIn links</li>
                    <li>Chosen SkillProof assessment records</li>
                  </ul>
                </div>
                <div className="rounded-2xl bg-white/85 border border-white p-4 space-y-2">
                  <p className="text-xs font-semibold text-[#0E1525]">Always Kept Private</p>
                  <ul className="space-y-1.5 text-[#3A4458] text-xs">
                    <li>Private email address</li>
                    <li>Submitted source code files</li>
                    <li>Hidden server-side test suites</li>
                    <li>Internal AI review logs</li>
                    <li>Follow-up interview answers</li>
                  </ul>
                </div>
              </div>

              <p className="text-xs text-[#6B7487] leading-relaxed">
                A SkillProof verification confirms successful completion of a specific SkillProof assessment and does not represent a universal professional certification.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Platform Features */}
      <section className="border-y border-[#E6E2DC] bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-22">
          <Reveal>
            <SectionHeading
              eyebrow="Platform Capabilities"
              title="Purpose-built for fair, repeatable assessment evaluation"
              description="Clear architectural separation keeps the frontend fast and responsive while preparing clean contracts for FastAPI, PostgreSQL, and Docker workers."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
            {CORE_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-[#E6E2DC] bg-[#FBFAF8] p-6 flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E6E2DC] text-[#5B4BFF] shrink-0">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#0E1525]">
                        {feat.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3A4458]">{feat.body}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Security and Privacy */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20">
        <Reveal>
          <div className="rounded-3xl border border-[#E6E2DC] bg-white p-7 sm:p-10 shadow-[0_1px_2px_rgba(14,21,37,0.03)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <StatusChip tone="neutral">Security & Privacy</StatusChip>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0E1525] text-balance">
                  Security enforced on the server, never simulated in the UI
                </h2>
                <p className="text-sm leading-relaxed text-[#3A4458]">
                  This delivery is the complete SkillProof frontend foundation paired with a FastAPI scaffold. It does not claim live backend authentication, database storage, or sandboxed code execution yet.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                {[
                  ['Backend-enforced roles', 'Student accounts cannot self-assign admin access or modify scores. Admin onboarding is invitation-only.'],
                  ['Zero hidden test exposure', 'Hidden automated tests stay strictly on the server and are never delivered to student browsers.'],
                  ['Isolated code execution', 'Student submissions run inside restricted containers with CPU, memory, time, and filesystem limits.'],
                  ['Secrets stay server-side', 'Database credentials and LLM evaluation keys live exclusively in backend environment variables.'],
                ].map(([title, body]) => (
                  <div key={title} className="rounded-2xl bg-[#FBFAF8] border border-[#E6E2DC] p-4 space-y-1.5">
                    <p className="font-semibold text-[#0E1525]">{title}</p>
                    <p className="text-xs leading-relaxed text-[#6B7487]">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. FAQs */}
      <section className="border-t border-[#E6E2DC] bg-white/70">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16 lg:py-22">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions about SkillProof"
              align="center"
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-10 divide-y divide-[#E6E2DC] rounded-3xl border border-[#E6E2DC] bg-white px-6 sm:px-8 shadow-[0_1px_2px_rgba(14,21,37,0.03)]">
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
                        className={`h-4 w-4 shrink-0 text-[#6B7487] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#5B4BFF]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <div className="pb-5 text-sm leading-relaxed text-[#3A4458]">
                        {item.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#E6E2DC] p-8 sm:p-12 lg:p-14 shadow-[0_20px_50px_-28px_rgba(14,21,37,0.18)]">
            <WebGLMeshGradient intensity="subtle" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525] text-balance">
                  Start building verifiable engineering evidence.
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#3A4458]">
                  Explore the student dashboard, practical coding workspace, and admin evaluation review console built for SkillProof.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Button size="lg" onClick={() => onNavigate('/register')}>
                  Get Started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  size="lg"
                  variant="glass"
                  onClick={() => onNavigate('/student/dashboard')}
                >
                  Open Student Preview
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
