import { EVALUATION_WEIGHTS } from '@/utils/constants';

export function EvaluationWeightBar({
  hiddenTestsScore,
  aiCodeQualityScore,
  followUpInterviewScore,
}: {
  hiddenTestsScore?: number;
  aiCodeQualityScore?: number;
  followUpInterviewScore?: number;
}) {
  const isBreakdown =
    hiddenTestsScore !== undefined &&
    aiCodeQualityScore !== undefined &&
    followUpInterviewScore !== undefined;

  const segments = [
    {
      label: 'Hidden Automated Tests',
      weight: EVALUATION_WEIGHTS.hiddenTests,
      score: hiddenTestsScore,
      barClass: 'bg-[#5B4BFF]',
      detail: 'Executed inside isolated Docker containers on server-side test suites.',
    },
    {
      label: 'AI Code-Quality Review',
      weight: EVALUATION_WEIGHTS.aiCodeQuality,
      score: aiCodeQualityScore,
      barClass: 'bg-[#0E1525]',
      detail: 'Structured rubric review for readability, modularity, and edge-case hygiene.',
    },
    {
      label: 'Follow-Up Interview',
      weight: EVALUATION_WEIGHTS.followUpInterview,
      score: followUpInterviewScore,
      barClass: 'bg-[#12A26B]',
      detail: 'Short ~5-minute text interview generated directly from submitted code.',
    },
  ];

  return (
    <div className="space-y-4">
      <div
        className="flex h-3 w-full overflow-hidden rounded-full bg-[#F3F1EE]"
        role="img"
        aria-label="Evaluation weight split: 50% hidden tests, 20% AI code quality review, 30% follow-up interview"
      >
        {segments.map((seg) => {
          const widthPct = isBreakdown ? (seg.score ?? 0) : seg.weight;
          return (
            <div
              key={seg.label}
              className={`${seg.barClass} transition-all duration-300`}
              style={{ width: `${Math.max(0, Math.min(100, widthPct))}%` }}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
        {segments.map((seg) => (
          <div key={seg.label} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="flex items-center gap-2 font-medium text-[#0E1525]">
                <span className={`inline-block h-2.5 w-2.5 rounded-full ${seg.barClass}`} aria-hidden="true" />
                {seg.label}
              </span>
              <span className="font-mono text-xs font-medium text-[#3A4458] tabular-nums shrink-0">
                {isBreakdown ? `${seg.score}/${seg.weight}` : `${seg.weight}%`}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#6B7487]">{seg.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
