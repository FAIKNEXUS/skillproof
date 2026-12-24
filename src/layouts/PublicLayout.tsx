import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import type { RoutePath } from '@/types';
import { APP_IDENTITY } from '@/utils/constants';
import { Button } from '@/components/ui/Button';

interface PublicLayoutProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  children: ReactNode;
}

const NAV_LINKS: Array<{ label: string; path: RoutePath }> = [
  { label: 'Assessments', path: '/student/assessments' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'About', path: '/about' },
  { label: 'Student Portal', path: '/student/dashboard' },
  { label: 'Sign In', path: '/login' },
];

export function PublicLayout({ currentPath, onNavigate, children }: PublicLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path: RoutePath) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFAF8] text-[#0E1525]">
      <header className="sticky top-0 z-40 sp-header">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 sm:px-8 h-16">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="font-display text-xl font-bold tracking-[-0.03em] text-[#0E1525] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B4BFF]"
          >
            {APP_IDENTITY.name}
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#384152]"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => handleNav(link.path)}
                  className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b-2 ${
                    active
                      ? 'text-[#0E1525] border-[#5B4BFF]'
                      : 'border-transparent hover:text-[#0E1525] hover:border-[#D5CFC5]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary pill action */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:block">
              <Button size="sm" variant="primary" onClick={() => handleNav('/register')}>
                Get Started
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E2DC] bg-white text-[#0E1525] hover:bg-[#F3F1EE] cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen ? (
          <div className="md:hidden border-t border-[#E6E2DC] bg-[#FBFAF8] px-5 py-4">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => handleNav(link.path)}
                  className={`w-full text-left px-4 py-2.5 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                    currentPath === link.path
                      ? 'bg-[#F1EFFD] text-[#5B4BFF]'
                      : 'text-[#384152] hover:bg-[#F3F1EE]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 mt-2 border-t border-[#E6E2DC]">
                <Button className="w-full" variant="primary" onClick={() => handleNav('/register')}>
                  Get Started
                </Button>
              </div>
            </nav>
          </div>
        ) : null}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#E6E2DC] bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-1 space-y-2.5">
              <p className="font-display text-lg font-bold tracking-[-0.025em] text-[#0E1525]">
                {APP_IDENTITY.name}
              </p>
              <p className="text-sm text-[#384152] leading-relaxed">
                {APP_IDENTITY.tagline}
              </p>
              <p className="text-xs text-[#667085] pt-1">
                Frontend foundation preview · FastAPI backend scaffold included.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#0E1525]">Platform</p>
              <ul className="space-y-2 text-sm text-[#384152]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/how-it-works')}
                    className="hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    How It Works
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/student/assessments')}
                    className="hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    Explore Assessments
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/about')}
                    className="hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    About SkillProof
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#0E1525]">Portals (Preview)</p>
              <ul className="space-y-2 text-sm text-[#384152]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/student/dashboard')}
                    className="hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    Student Dashboard
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/profile/preview')}
                    className="hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    Public Skill Profile Preview
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/admin/overview')}
                    className="hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    Admin Console Preview
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#0E1525]">Student Access</p>
              <ul className="space-y-2 text-sm text-[#384152]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/register')}
                    className="hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    Student Registration
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/login')}
                    className="hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/forgot-password')}
                    className="hover:text-[#5B4BFF] transition-colors cursor-pointer"
                  >
                    Reset Password
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E6E2DC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#667085]">
            <p>© {new Date().getFullYear()} SkillProof. All rights reserved.</p>
            <span>Admin access is invitation-only and enforced server-side.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
