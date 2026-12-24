import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '@/types';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/Card';
import { EvaluationWeightBar } from '@/components/ui/EvaluationWeightBar';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Create an account',
    description:
      'Students register with their full name, email, and password. Admin accounts are never publicly registered and require an authorized admin invitation.',
  },
  {
    step: '02',
    title: 'Complete your student profile',
    description:
      'Add academic details, programming languages, skills, projects, and optional GitHub or LinkedIn links. Your profile stays private by default.',
  },
  {
    step: '03',
    title: 'Choose a coding assessment',
    description:
      'Select a Bug Fixing or Build from Scratch task matched to your target language and difficulty level (Beginner, Intermediate, or Advanced).',
  },
  {
    step: '04',
    title: 'Solve a practical task',
    description:
      'Inspect requirements and sample checks inside the coding workspace while crafting a clean, maintainable implementation.',
  },
  {
    step: '05',
    title: 'Submit your solution',
    description:
      'Send your code for isolated server-side evaluation inside a restricted Docker container. Hidden test cases are never transmitted to the browser.',
  },
  {
    step: '06',
    title: 'Complete AI-assisted evaluation and follow-up',
    description:
      'Automated tests run first, followed by structured AI code-quality review and a short five-minute text-based interview generated from your submitted code. Unclear or disputed outcomes go to human review.',
  },
  {
    step: '07',
    title: 'Receive an evidence-backed Skill Profile',
    description:
      'Review your detailed score breakdown and decide which completed assessment records and profile fields to publish on your shareable link.',
  },
];

export function HowItWorksPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <div className="bg-[#FBFAF8]">
      <section className="sp-band-tint border-b border-[#E6E2DC]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 lg:py-20 sp-animate-in">
          <p className="text-xs font-semibold tracking-wide text-[#5B4BFF]">
            How It Works
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1525] text-balance">
            Seven steps from sign-up to verified assessment evidence
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#3A4458] max-w-2xl">
            Every stage is structured to verify practical skill fairly while protecting student privacy, hidden tests, and submission integrity.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-14">
        <ol className="space-y-4">
          {JOURNEY_STEPS.map((item) => (
            <li
              key={item.step}
              className="sp-card-interactive rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-12 gap-4"
            >
              <div className="sm:col-span-2">
                <span className="font-mono text-xs font-semibold text-[#5B4BFF] tabular-nums">
                  Step {item.step}
                </span>
              </div>
              <div className="sm:col-span-10 space-y-1.5">
                <h2 className="font-display text-lg font-semibold text-[#0E1525]">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#3A4458]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-4xl px-5 sm:px-8 pb-14 space-y-6">
        <div className="sp-card rounded-2xl p-7 sm:p-9 space-y-7">
          <SectionHeading
            eyebrow="Evaluation Weights"
            title="Balanced scoring across correctness, quality, and comprehension"
            description="These weights are consistent across all SkillProof assessments and cannot be modified by students."
          />
          <EvaluationWeightBar />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 sm:px-8 pb-20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#0E1525]">
            Ready to explore the workspace?
          </h2>
          <p className="mt-1 text-sm text-[#667085]">
            Browse sample assessments or preview the student registration flow.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Button variant="accent" onClick={() => onNavigate('/register')}>
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button variant="outline" onClick={() => onNavigate('/student/assessments')}>
            Explore Assessments
          </Button>
        </div>
      </section>
    </div>
  );
}
