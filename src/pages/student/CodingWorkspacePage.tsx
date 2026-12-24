import { useEffect, useState } from 'react';
import { ArrowLeft, Play, RotateCcw, Send } from 'lucide-react';
import type { ProgrammingLanguage, RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { assessmentService } from '@/services/assessmentService';
import { ASSESSMENT_TYPE_LABELS, DIFFICULTY_LABELS } from '@/utils/constants';
import { Button } from '@/components/ui/Button';
import { StatusChip } from '@/components/ui/StatusChip';
import { DemoNotice } from '@/components/ui/Feedback';

interface CodingWorkspacePageProps {
  assessmentId?: string;
  onNavigate: (path: RoutePath, params?: { assessmentId?: string; submissionId?: string }) => void;
}

export function CodingWorkspacePage({ assessmentId, onNavigate }: CodingWorkspacePageProps) {
  const { assessments, recordDemoSubmission } = useDemoState();
  const assessment =
    assessments.find((a) => a.id === assessmentId) ??
    assessments.find((a) => a.status === 'published');

  const initialLang: ProgrammingLanguage = assessment?.supportedLanguages[0] ?? 'Python';
  const [language, setLanguage] = useState<ProgrammingLanguage>(initialLang);
  const [code, setCode] = useState<string>(assessment?.starterCode[initialLang] ?? '');
  const [submissionStatus, setSubmissionStatus] = useState<string>('Draft (Unsaved Preview)');
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState<{
    summary: string;
    note: string;
    results: Array<{ name: string; status: string; detail: string }>;
  } | null>(null);

  useEffect(() => {
    if (!assessment) return;
    const nextLang = assessment.supportedLanguages.includes(language)
      ? language
      : assessment.supportedLanguages[0];
    setLanguage(nextLang);
    setCode(assessment.starterCode[nextLang] ?? '');
    setOutput(null);
    setSubmissionStatus('Draft (Unsaved Preview)');
  }, [assessment?.id]);

  if (!assessment) {
    return (
      <div className="rounded-2xl border border-[#E6E2DC] bg-white p-8">
        <p className="text-sm text-[#667085]">Select an assessment to open the coding workspace.</p>
        <Button className="mt-4" onClick={() => onNavigate('/student/assessments')}>
          Browse Assessments
        </Button>
      </div>
    );
  }

  const handleLanguageChange = (nextLang: ProgrammingLanguage) => {
    setLanguage(nextLang);
    setCode(assessment.starterCode[nextLang] ?? '');
    setOutput(null);
  };

  const handleReset = () => {
    setCode(assessment.starterCode[language] ?? '');
    setOutput(null);
    setSubmissionStatus('Reset to starter code');
  };

  const handleRunSample = async () => {
    setIsRunning(true);
    setSubmissionStatus('Running sample check preview...');
    const res = await assessmentService.runSampleTestsPreview({
      assessmentId: assessment.id,
      language,
      sourceCode: code,
    });
    setOutput(res);
    setSubmissionStatus('Preview complete (no code executed)');
    setIsRunning(false);
  };

  const handleSubmit = () => {
    const newSubmission = recordDemoSubmission({
      assessmentId: assessment.id,
      language,
      sourceCode: code,
    });
    setSubmissionStatus('Submitted (Demo Preview)');
    onNavigate('/student/submission-confirmed', {
      assessmentId: assessment.id,
      submissionId: newSubmission.id,
    });
  };

  const lineCount = code.split('\n').length;
  const extension =
    language === 'Python'
      ? 'py'
      : language === 'TypeScript'
        ? 'ts'
        : language === 'JavaScript'
          ? 'js'
          : language === 'Java'
            ? 'java'
            : 'cpp';

  return (
    <div className="space-y-4">
      {/* Clean IDE Toolbar — crisp white surface, zero blur behind editor */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-2xl border border-[#E6E2DC] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(14,21,37,0.04),0_8px_24px_-16px_rgba(14,21,37,0.10)]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#667085]">
            <button
              type="button"
              onClick={() => onNavigate('/student/assessment', { assessmentId: assessment.id })}
              className="inline-flex items-center gap-1 hover:text-[#0E1525] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Details
            </button>
            <span aria-hidden="true">·</span>
            <span>{ASSESSMENT_TYPE_LABELS[assessment.type]}</span>
            <span aria-hidden="true">·</span>
            <span>{DIFFICULTY_LABELS[assessment.difficulty]}</span>
          </div>
          <h1 className="font-display text-base font-semibold text-[#0E1525] truncate mt-0.5">
            {assessment.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <StatusChip tone={output ? 'primary' : 'neutral'} className="hidden sm:inline-flex">
            {submissionStatus}
          </StatusChip>
          <select
            aria-label="Select programming language"
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value as ProgrammingLanguage)}
            className="rounded-full border border-[#E6E2DC] bg-[#FBFAF8] px-3.5 py-1.5 text-xs font-mono font-medium text-[#0E1525] cursor-pointer"
          >
            {assessment.supportedLanguages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </Button>
          <Button variant="outline" size="sm" onClick={handleRunSample} disabled={isRunning}>
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            {isRunning ? 'Previewing...' : 'Run Sample'}
          </Button>
          <Button size="sm" variant="accent" onClick={handleSubmit}>
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Submit
          </Button>
        </div>
      </div>

      {/* Compact evaluation progress strip (preserves 50/20/30 weights) */}
      <div className="rounded-2xl border border-[#E6E2DC] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#667085]">
        <span className="font-medium text-[#0E1525]">Evaluation progress pipeline</span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono tabular-nums">
          <span className="text-[#3A4458]">1. Hidden tests (50%)</span>
          <span>2. AI code review (20%)</span>
          <span>3. Follow-up interview (30%)</span>
        </div>
      </div>

      <DemoNotice>
        Interactive editor preview only — Run Sample and Submit do not execute code in this browser or evaluate hidden tests. Real isolated Docker execution connects through FastAPI.
      </DemoNotice>

      {/* Split workspace: high-readability white surfaces, no blur behind code */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <section className="xl:col-span-5 rounded-2xl border border-[#E6E2DC] bg-white p-5 space-y-5 flex flex-col">
          <div>
            <h2 className="font-display text-sm font-semibold text-[#0E1525]">Task Instructions</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3A4458]">
              {assessment.problemStatement}
            </p>
          </div>

          <div className="pt-4 border-t border-[#F3F1EE]">
            <h3 className="text-xs font-semibold text-[#0E1525]">Requirements</h3>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#3A4458] list-disc pl-4">
              {assessment.requirements.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#F3F1EE] space-y-3">
            <h3 className="text-xs font-semibold text-[#0E1525]">Public Sample Cases</h3>
            {assessment.sampleTests.map((t) => (
              <div
                key={t.id}
                className="rounded-xl bg-[#FBFAF8] border border-[#E6E2DC] p-3 text-xs space-y-1"
              >
                <p className="font-medium text-[#0E1525]">{t.name}</p>
                <p className="font-mono text-[#667085] break-words">Input: {t.input}</p>
                <p className="font-mono text-[#0E1525] break-words">Expected: {t.expectedOutput}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="xl:col-span-7 flex flex-col gap-4">
          <div className="rounded-2xl border border-[#E6E2DC] bg-white overflow-hidden flex flex-col flex-1 shadow-[0_1px_2px_rgba(14,21,37,0.04),0_8px_24px_-16px_rgba(14,21,37,0.10)]">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#E6E2DC] bg-[#F3F1EE]/70 text-xs text-[#667085]">
              <span className="font-mono font-medium text-[#0E1525]">
                solution.{extension}
              </span>
              <span className="font-mono tabular-nums">{lineCount} lines</span>
            </div>

            <div className="flex flex-1 min-h-[380px] bg-white">
              <div
                className="select-none border-r border-[#F3F1EE] bg-[#FBFAF8] px-3 py-3 text-right font-mono text-xs leading-6 text-[#667085]/70 tabular-nums"
                aria-hidden="true"
              >
                {Array.from({ length: Math.max(lineCount, 14) }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <textarea
                aria-label="Code editor"
                spellCheck={false}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="code-input flex-1 w-full resize-none bg-white p-3.5 font-mono text-[13px] leading-6 text-[#0E1525] focus:outline-none"
              />
            </div>
          </div>

          <section className="rounded-2xl border border-[#E6E2DC] bg-white p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xs font-semibold text-[#0E1525]">
                Sample Test Output Panel (Demo Preview)
              </h2>
              <span className="text-xs text-[#667085]">
                Hidden tests run server-side only
              </span>
            </div>

            {output ? (
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#5B4BFF]">{output.summary}</p>
                <div className="divide-y divide-[#F3F1EE] border-t border-[#F3F1EE]">
                  {output.results.map((r) => (
                    <div key={r.name} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                      <span className="font-medium text-[#0E1525]">{r.name}</span>
                      <span className="font-mono text-[#3A4458]">{r.detail}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#667085]">{output.note}</p>
              </div>
            ) : (
              <p className="text-xs text-[#667085] py-1.5">
                Click <span className="font-medium text-[#0E1525]">Run Sample</span> to inspect queued sample test expectations, or <span className="font-medium text-[#0E1525]">Submit</span> to preview the submission confirmation workflow.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
