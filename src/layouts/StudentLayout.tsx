import { useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  BookOpen,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  UserCircle,
  X,
} from 'lucide-react';
import type { RoutePath } from '@/types';
import { APP_IDENTITY } from '@/utils/constants';
import { useDemoState } from '@/hooks/useDemoState';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

interface StudentLayoutProps {
  currentPath: RoutePath;
  breadcrumb: string;
  onNavigate: (path: RoutePath, params?: { assessmentId?: string; submissionId?: string }) => void;
  headerAction?: ReactNode;
  children: ReactNode;
}

const STUDENT_NAV: Array<{ label: string; path: RoutePath; icon: typeof LayoutDashboard }> = [
  { label: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
  { label: 'Assessments', path: '/student/assessments', icon: BookOpen },
  { label: 'Skill Profile', path: '/student/profile', icon: UserCircle },
];

export function StudentLayout({
  currentPath,
  breadcrumb,
  onNavigate,
  headerAction,
  children,
}: StudentLayoutProps) {
  const { studentProfile } = useDemoState();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAssessmentSubroute =
    currentPath === '/student/assessment' ||
    currentPath === '/student/workspace' ||
    currentPath === '/student/submission-confirmed' ||
    currentPath === '/student/result';

  const handleNav = (path: RoutePath) => {
    setSidebarOpen(false);
    onNavigate(path);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E6E2DC]">
      <div>
        <div className="flex h-16 items-center justify-between px-5 border-b border-[#E6E2DC]">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="font-display text-xl font-bold tracking-[-0.03em] text-[#0E1525] cursor-pointer"
          >
            {APP_IDENTITY.name}
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-full p-1.5 text-[#667085] hover:bg-[#F3F1EE] cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5 pt-5 pb-2">
          <p className="text-[11px] font-medium text-[#667085]">Student Portal · Preview</p>
        </div>

        <nav className="px-3 space-y-1" aria-label="Student navigation">
          {STUDENT_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              currentPath === item.path ||
              (item.path === '/student/assessments' && isAssessmentSubroute);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F1EFFD] text-[#4A3AE6] shadow-[inset_0_0_0_1px_#DAD4FF]'
                    : 'text-[#384152] hover:bg-[#F3F1EE] hover:text-[#0E1525]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-6 px-4 pt-4 border-t border-[#E6E2DC]/80 space-y-1">
          <button
            type="button"
            onClick={() => handleNav('/admin/overview')}
            className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-xs font-medium text-[#667085] hover:bg-[#F3F1EE] hover:text-[#0E1525] transition-colors cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Preview Admin Console</span>
          </button>
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-xs font-medium text-[#667085] hover:bg-[#F3F1EE] hover:text-[#0E1525] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Public Site</span>
          </button>
        </div>
      </div>

      <div className="border-t border-[#E6E2DC] p-4">
        <button
          type="button"
          onClick={() => handleNav('/student/profile')}
          className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-[#F3F1EE]/80 transition-colors cursor-pointer"
        >
          <ImageWithFallback
            src={studentProfile.avatarUrl}
            alt={studentProfile.fullName}
            className="h-9 w-9 rounded-full object-cover shrink-0 border border-[#E6E2DC]"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#0E1525]">
              {studentProfile.fullName}
            </p>
            <p className="truncate text-xs text-[#667085]">
              {studentProfile.visibility.isPublic ? 'Profile: Public' : 'Profile: Private'}
            </p>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FBFAF8] flex">
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {sidebarOpen ? (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-[#0E1525]/40 backdrop-blur-[2px]"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="w-64 max-w-[82vw] h-full" onClick={(e) => e.stopPropagation()}>
            {sidebarContent}
          </div>
        </div>
      ) : null}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 sp-header px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E2DC] bg-white text-[#0E1525] hover:bg-[#F3F1EE] cursor-pointer shrink-0"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-[#667085] hidden sm:inline whitespace-nowrap">Student</span>
              <span className="text-[#D5CFC5] hidden sm:inline" aria-hidden="true">/</span>
              <span className="font-display font-semibold text-[#0E1525] truncate">
                {breadcrumb}
              </span>
            </div>
          </div>
          {headerAction ? <div className="shrink-0">{headerAction}</div> : null}
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-7 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
