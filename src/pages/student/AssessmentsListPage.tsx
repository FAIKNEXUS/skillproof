import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { AssessmentType, DifficultyLevel, ProgrammingLanguage, RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { SUPPORTED_LANGUAGES } from '@/utils/constants';
import { AssessmentCard } from '@/features/assessments/AssessmentCard';
import { EmptyState, DemoNotice } from '@/components/ui/Feedback';
import { Button } from '@/components/ui/Button';

interface AssessmentsListPageProps {
  onNavigate: (path: RoutePath, params?: { assessmentId?: string }) => void;
}

export function AssessmentsListPage({ onNavigate }: AssessmentsListPageProps) {
  const { assessments, submissions } = useDemoState();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | AssessmentType>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyLevel>('all');
  const [languageFilter, setLanguageFilter] = useState<'all' | ProgrammingLanguage>('all');

  const published = useMemo(
    () => assessments.filter((a) => a.status === 'published'),
    [assessments]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (difficultyFilter !== 'all' && item.difficulty !== difficultyFilter) return false;
      if (languageFilter !== 'all' && !item.supportedLanguages.includes(languageFilter)) {
        return false;
      }
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.shortDescription.toLowerCase().includes(q) &&
        !item.skillsTested.some((s) => s.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [difficultyFilter, languageFilter, published, query, typeFilter]);

  const resetFilters = () => {
    setQuery('');
    setTypeFilter('all');
    setDifficultyFilter('all');
    setLanguageFilter('all');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1525]">
          Practical Coding Assessments
        </h1>
        <p className="mt-1.5 text-sm text-[#3A4458] max-w-2xl">
          Choose a Bug Fixing or Build from Scratch assessment. Every published task displays supported languages, difficulty, and estimated duration upfront.
        </p>
      </div>

      <DemoNotice>
        Catalog preview: hidden test suites remain strictly server-side in production and are never delivered to student browsers.
      </DemoNotice>

      {/* Filter toolbar */}
      <div className="rounded-2xl border border-[#E6E2DC] bg-white p-4 flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between shadow-[0_1px_2px_rgba(14,21,37,0.04),0_8px_24px_-16px_rgba(14,21,37,0.10)]">
        <div className="relative flex-1 min-w-0">
          <Search
            className="h-4 w-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search assessments or skills..."
            aria-label="Search assessments"
            className="w-full rounded-full border border-[#E6E2DC] bg-[#FBFAF8] pl-10 pr-4 py-2 text-sm text-[#0E1525] placeholder:text-[#667085] focus-visible:outline-2 focus-visible:outline-[#5B4BFF]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 rounded-full bg-[#F3F1EE] p-1">
            {(
              [
                ['all', 'All'],
                ['bug_fixing', 'Bug Fixing'],
                ['build_from_scratch', 'Build'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setTypeFilter(val)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all cursor-pointer whitespace-nowrap ${
                  typeFilter === val
                    ? 'bg-white text-[#0E1525] shadow-[0_1px_3px_rgba(14,21,37,0.08)]'
                    : 'text-[#667085] hover:text-[#0E1525]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by difficulty"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'all' | DifficultyLevel)}
            className="rounded-full border border-[#E6E2DC] bg-white px-3.5 py-2 text-xs font-medium text-[#3A4458] cursor-pointer"
          >
            <option value="all">All difficulties</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>

          <select
            aria-label="Filter by programming language"
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value as 'all' | ProgrammingLanguage)}
            className="rounded-full border border-[#E6E2DC] bg-white px-3.5 py-2 text-xs font-medium text-[#3A4458] cursor-pointer"
          >
            <option value="all">All languages</option>
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching assessments"
          description="Try broadening your search terms or clearing the selected filters."
          action={
            <Button variant="outline" onClick={resetFilters}>
              Clear Filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((assessment) => {
            const sub = submissions.find((s) => s.assessmentId === assessment.id);
            const statusLabel =
              sub?.status === 'completed'
                ? 'Completed (Demo)'
                : sub?.status === 'in_progress'
                  ? 'In Progress'
                  : undefined;

            return (
              <AssessmentCard
                key={assessment.id}
                assessment={assessment}
                statusLabel={statusLabel}
                onDetails={(id) => onNavigate('/student/assessment', { assessmentId: id })}
                onStart={(id) => onNavigate('/student/workspace', { assessmentId: id })}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
