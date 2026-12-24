import { useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  ClipboardCheck,
  FileCode2,
  LayoutDashboard,
  Menu,
  Settings,
  Users,
  X,
} from 'lucide-react';
import type { RoutePath } from '@/types';
import { APP_IDENTITY, ASSET_IMAGES } from '@/utils/constants';
import { useDemoState } from '@/hooks/useDemoState';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

interface AdminLayoutProps {
  currentPath: RoutePath;
  breadcrumb: string;
  onNavigate: (path: RoutePath) => void;
  headerAction?: ReactNode;
  children: ReactNode;
}

const ADMIN_NAV: Array<{ label: string; path: RoutePath; icon: typeof LayoutDashboard }> = [
  { label: 'Overview', path: '/admin/overview', icon: LayoutDashboard },
  { label: 'Students', path: '/admin/students', icon: Users },
  { label: 'Assessments', path: '/admin/assessments', icon: BookOpenCheck },
  { label: 'Submissions', path: '/admin/submissions', icon: FileCode2 },
  { label: 'Evaluation Reviews', path: '/admin/reviews', icon: ClipboardCheck },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
];

export function AdminLayout({
  currentPath,
  breadcrumb,
  onNavigate,
  headerAction,
  children,
}: AdminLayoutProps) {
  const { reviewQueue } = useDemoState();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingReviews = reviewQueue.filter((r) => r.decision === 'pending').length;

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
            className="font-display text-lg font-bold tracking-tight text-[#0E1525] cursor-pointer"
          >
            {APP_IDENTITY.name}
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-full p-1.5 text-[#6B7487] hover:bg-[#F3F1EE] cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5 pt-5 pb-2">
          <p className="text-[11px] font-medium text-[#6B7487]">Admin Console · Preview</p>
        </div>

        <nav className="px-3 space-y-1" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = currentPath === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0E1525] text-white shadow-[0_4px_12px_-4px_rgba(14,21,37,0.3)]'
                    : 'text-[#3A4458] hover:bg-[#F3F1EE] hover:text-[#0E1525]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.path === '/admin/reviews' && pendingReviews > 0 ? (
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[11px] tabular-nums ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-[#FFF4DB] text-[#A46600]'
                    }`}
                  >
                    {pendingReviews}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="mt-6 px-4 pt-4 border-t border-[#E6E2DC]/80 space-y-1">
          <button
            type="button"
            onClick={() => handleNav('/student/dashboard')}
            className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-xs font-medium text-[#6B7487] hover:bg-[#F3F1EE] hover:text-[#0E1525] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Switch to Student Portal</span>
          </button>
        </div>
      </div>

      <div className="border-t border-[#E6E2DC] p-4">
        <div className="flex items-center gap-3">
          <ImageWithFallback
            src={ASSET_IMAGES.adminAvatar}
            alt="Admin reviewer preview"
            className="h-9 w-9 rounded-full object-cover shrink-0 border border-[#E6E2DC]"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[#0E1525]">Reviewer Preview</p>
            <p className="truncate text-xs text-[#6B7487]">Invite-only role (planned)</p>
          </div>
        </div>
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
          className="fixed inset-0 z-50 flex lg:hidden bg-[#0E1525]/35 backdrop-blur-[2px]"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="w-64 max-w-[82vw] h-full" onClick={(e) => e.stopPropagation()}>
            {sidebarContent}
          </div>
        </div>
      ) : null}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 glass-nav px-4 sm:px-6 lg:px-8">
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
              <span className="text-[#6B7487] hidden sm:inline whitespace-nowrap">Admin</span>
              <span className="text-[#D5CFC6] hidden sm:inline" aria-hidden="true">/</span>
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
