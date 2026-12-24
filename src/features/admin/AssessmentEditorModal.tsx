import { useEffect, useState, type FormEvent } from 'react';
import type {
  Assessment,
  AssessmentStatus,
  AssessmentType,
  DifficultyLevel,
  ProgrammingLanguage,
} from '@/types';
import { SUPPORTED_LANGUAGES } from '@/utils/constants';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/FormFields';

interface AssessmentEditorModalProps {
  open: boolean;
  onClose: () => void;
  assessment: Assessment | null;
  onSave: (assessment: Assessment) => void;
}

export function AssessmentEditorModal({
  open,
  onClose,
  assessment,
  onSave,
}: AssessmentEditorModalProps) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<AssessmentType>('bug_fixing');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('intermediate');
  const [status, setStatus] = useState<AssessmentStatus>('draft');
  const [duration, setDuration] = useState('45');
  const [languages, setLanguages] = useState<ProgrammingLanguage[]>(['Python', 'TypeScript']);
  const [shortDescription, setShortDescription] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [sampleInput, setSampleInput] = useState('');
  const [sampleExpected, setSampleExpected] = useState('');
  const [hiddenTestSummary, setHiddenTestSummary] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (assessment) {
      setTitle(assessment.title);
      setType(assessment.type);
      setDifficulty(assessment.difficulty);
      setStatus(assessment.status);
      setDuration(String(assessment.estimatedDurationMinutes));
      setLanguages(assessment.supportedLanguages);
      setShortDescription(assessment.shortDescription);
      setProblemStatement(assessment.problemStatement);
      setSampleInput(assessment.sampleTests[0]?.input ?? '');
      setSampleExpected(assessment.sampleTests[0]?.expectedOutput ?? '');
      setHiddenTestSummary(
        assessment.adminHiddenTestSummaries?.map((h) => `${h.name} (${h.weightPoints} pts)`).join('; ') ?? ''
      );
    } else {
      setTitle('');
      setType('bug_fixing');
      setDifficulty('intermediate');
      setStatus('draft');
      setDuration('45');
      setLanguages(['Python', 'TypeScript']);
      setShortDescription('');
      setProblemStatement('');
      setSampleInput('');
      setSampleExpected('');
      setHiddenTestSummary('');
    }
  }, [assessment, open]);

  const toggleLang = (lang: ProgrammingLanguage) => {
    setLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !shortDescription.trim()) {
      setError('Enter both a title and a short description.');
      return;
    }
    if (languages.length === 0) {
      setError('Select at least one supported programming language.');
      return;
    }

    const id = assessment?.id ?? `asmt-custom-${Date.now()}`;
    const starterMap: Record<ProgrammingLanguage, string> = assessment?.starterCode ?? {
      Python: '# Starter solution template\n',
      JavaScript: '// Starter solution template\n',
      Java: '// Starter solution template\n',
      'C++': '// Starter solution template\n',
      TypeScript: '// Starter solution template\n',
    };

    const payload: Assessment = {
      id,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      title: title.trim(),
      type,
      difficulty,
      supportedLanguages: languages,
      estimatedDurationMinutes: Math.max(15, Number(duration) || 45),
      shortDescription: shortDescription.trim(),
      problemStatement: problemStatement.trim() || shortDescription.trim(),
      requirements: assessment?.requirements ?? [
        'Handle boundary and empty-input cases cleanly.',
        'Preserve documented method signatures and contracts.',
      ],
      evaluationNotes:
        assessment?.evaluationNotes ??
        'Hidden tests (50%), AI code-quality review (20%), follow-up interview (30%).',
      status,
      skillsTested: assessment?.skillsTested ?? ['Problem Solving', 'Code Quality'],
      updatedAt: new Date().toISOString().slice(0, 10),
      starterCode: starterMap,
      sampleTests:
        sampleInput.trim() || sampleExpected.trim()
          ? [
              {
                id: 'sample-1',
                name: 'Primary sample check',
                input: sampleInput.trim() || 'Sample input',
                expectedOutput: sampleExpected.trim() || 'Expected output',
                explanation: 'Configured in admin assessment editor (preview).',
              },
            ]
          : assessment?.sampleTests ?? [],
      adminHiddenTestSummaries: hiddenTestSummary.trim()
        ? hiddenTestSummary
            .split(';')
            .map((part, idx) => ({
              id: `hid-${idx + 1}`,
              name: part.trim(),
              category: 'Server-side',
              weightPoints: Math.round(50 / Math.max(1, hiddenTestSummary.split(';').length)),
              note: 'Private hidden test metadata — never sent to student browsers.',
            }))
        : assessment?.adminHiddenTestSummaries ?? [],
    };

    onSave(payload);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={assessment ? 'Edit Assessment' : 'Create Assessment'}
      description="Changes update local demonstration preview state. Production backend persists records in PostgreSQL and keeps hidden tests private."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error ? (
          <p className="rounded-xl border border-[#F8C9CB] bg-[#FEF2F2] px-3.5 py-2.5 text-xs text-[#BE2A30]">
            {error}
          </p>
        ) : null}

        <Input id="ed-title" label="Assessment title" value={title} onChange={(e) => setTitle(e.target.value)} />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Select
            id="ed-type"
            label="Type"
            value={type}
            onChange={(e) => setType(e.target.value as AssessmentType)}
            options={[
              { value: 'bug_fixing', label: 'Bug Fixing' },
              { value: 'build_from_scratch', label: 'Build from Scratch' },
            ]}
          />
          <Select
            id="ed-diff"
            label="Difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
            options={[
              { value: 'beginner', label: 'Beginner' },
              { value: 'intermediate', label: 'Intermediate' },
              { value: 'advanced', label: 'Advanced' },
            ]}
          />
          <Input
            id="ed-dur"
            label="Duration (min)"
            type="number"
            min={15}
            max={240}
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </div>

        <Select
          id="ed-status"
          label="Publication status"
          value={status}
          onChange={(e) => setStatus(e.target.value as AssessmentStatus)}
          options={[
            { value: 'draft', label: 'Draft (hidden from students)' },
            { value: 'published', label: 'Published' },
            { value: 'archived', label: 'Archived' },
          ]}
        />

        <div className="space-y-2">
          <p className="text-sm font-medium text-[#0E1525]">Supported languages</p>
          <div className="flex flex-wrap gap-2">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => toggleLang(lang)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium border cursor-pointer transition-colors ${
                  languages.includes(lang)
                    ? 'border-[#5B4BFF] bg-[#F1EFFD] text-[#5B4BFF]'
                    : 'border-[#E6E2DC] bg-white text-[#3A4458]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        <Textarea
          id="ed-short"
          label="Short description"
          rows={2}
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
        />

        <Textarea
          id="ed-stmt"
          label="Task description / specification"
          rows={3}
          value={problemStatement}
          onChange={(e) => setProblemStatement(e.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#F3F1EE]">
          <Input
            id="ed-sample-in"
            label="Sample test input (public)"
            value={sampleInput}
            onChange={(e) => setSampleInput(e.target.value)}
          />
          <Input
            id="ed-sample-out"
            label="Sample expected output (public)"
            value={sampleExpected}
            onChange={(e) => setSampleExpected(e.target.value)}
          />
        </div>

        <Textarea
          id="ed-hidden"
          label="Private hidden test summary (admin-only)"
          rows={2}
          value={hiddenTestSummary}
          onChange={(e) => setHiddenTestSummary(e.target.value)}
          hint="Separate items with semicolons. In production, real hidden test assertions remain encrypted/isolated on the backend and are never sent to student browsers."
        />

        <div className="flex justify-end gap-2.5 pt-3 border-t border-[#F3F1EE]">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{assessment ? 'Save Changes' : 'Create Assessment'}</Button>
        </div>
      </form>
    </Modal>
  );
}
