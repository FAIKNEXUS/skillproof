import { ArrowLeft } from 'lucide-react';
import type { RoutePath } from '@/types';
import { useDemoState } from '@/hooks/useDemoState';
import { PublicProfileView } from '@/features/profile/PublicProfileView';

export function PublicProfilePreviewPage({ onNavigate }: { onNavigate: (path: RoutePath) => void }) {
  const { studentProfile, submissions } = useDemoState();
  const completed = submissions.filter(
    (s) => s.studentId === studentProfile.id && s.status === 'completed'
  );

  return (
    <div className="bg-[#FBFAF8] min-h-[75vh] py-10 px-5 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/student/profile')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3A4458] hover:text-[#0E1525] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Profile Settings
          </button>
          <span className="text-xs text-[#6B7487] font-mono">
            Preview path: /profiles/{studentProfile.publicSlug}
          </span>
        </div>

        <PublicProfileView
          profile={studentProfile}
          completedSubmissions={completed}
          isPreviewBanner
        />
      </div>
    </div>
  );
}
