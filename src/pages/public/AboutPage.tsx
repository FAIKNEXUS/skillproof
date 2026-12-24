import { ArrowRight } from 'lucide-react';
import type { RoutePath } from '@/types';
import { ASSET_IMAGES } from '@/utils/constants';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/Card';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { WebGLMeshGradient } from '@/components/visual/WebGLMeshGradient';
import { Reveal } from '@/components/visual/MotionPrimitives';

export function AboutPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  return (
    <div className="bg-[#FBFAF8]">
      <section className="relative overflow-hidden border-b border-[#E6E2DC]">
        <WebGLMeshGradient intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="inline-flex self-start rounded-full border border-[#DCD5FF] bg-white/80 px-3 py-1 text-xs font-medium text-[#5B4BFF]">
              About SkillProof
            </p>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0E1525] text-balance">
              Replacing guesswork in early-career technical evaluation with practical evidence.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#3A4458]">
              Certificates confirm attendance, and resumes summarize self-reported keywords. Neither proves whether a student can diagnose a subtle bug, structure a clean API, or explain the trade-offs in their own code.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-3xl overflow-hidden border border-white shadow-[0_18px_46px_-24px_rgba(14,21,37,0.2)] bg-[#F3F1EE]">
              <ImageWithFallback
                src={ASSET_IMAGES.aboutStudio}
                alt="Students reviewing software architecture together in a bright study room"
                className="h-full w-full object-cover"
                fallbackLabel="SkillProof Mission"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'The Problem',
            body: 'Students who invest serious effort into engineering fundamentals often look identical on paper to candidates who only collected completion badges. Evaluators lack reliable signals before scheduling interviews.',
          },
          {
            title: 'Our Mission',
            body: 'Give every student a trustworthy, fair way to prove what they can build and understand—through transparent scoring rubrics, sandboxed testing, and privacy-first Skill Profiles.',
          },
          {
            title: 'Why Practical Evidence Matters',
            body: 'Real engineering happens in existing repositories and evolving requirements. Pairing Bug Fixing and Build from Scratch tasks with a short follow-up interview captures both execution and comprehension.',
          },
        ].map((item, idx) => (
          <Reveal key={item.title} delay={idx * 0.06}>
            <div className="h-full rounded-2xl border border-[#E6E2DC] bg-white p-6 space-y-2.5 shadow-[0_1px_2px_rgba(14,21,37,0.03)]">
              <h2 className="font-display text-lg font-semibold text-[#0E1525]">{item.title}</h2>
              <p className="text-sm leading-relaxed text-[#3A4458]">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="rounded-3xl border border-[#E6E2DC] bg-white p-8 sm:p-10">
            <SectionHeading
              eyebrow="Integrity & Scope"
              title="Honest claims and security-first boundaries"
              description="SkillProof verifications always refer strictly to a specific completed SkillProof assessment. They do not imply universal professional certification or replace institutional degrees."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => onNavigate('/how-it-works')}>
                See How It Works
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="outline" onClick={() => onNavigate('/student/assessments')}>
                Explore Assessments
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
