import { useCallback, useEffect, useState } from 'react';
import type { RoutePath, RouteState } from '@/types';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/about',
  '/how-it-works',
  '/login',
  '/register',
  '/verify-email',
  '/forgot-password',
  '/reset-password',
  '/student/dashboard',
  '/student/assessments',
  '/student/assessment',
  '/student/workspace',
  '/student/submission-confirmed',
  '/student/result',
  '/student/profile',
  '/profile/preview',
  '/admin/overview',
  '/admin/students',
  '/admin/assessments',
  '/admin/submissions',
  '/admin/reviews',
  '/admin/settings',
];

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return { path: '/' };

  const [pathPart, queryPart] = raw.split('?');
  const path = VALID_PATHS.includes(pathPart as RoutePath) ? (pathPart as RoutePath) : '/';
  const params = new URLSearchParams(queryPart || '');

  return {
    path,
    assessmentId: params.get('assessmentId') || undefined,
    submissionId: params.get('submissionId') || undefined,
  };
}

function serializeRoute(state: RouteState): string {
  const params = new URLSearchParams();
  if (state.assessmentId) params.set('assessmentId', state.assessmentId);
  if (state.submissionId) params.set('submissionId', state.submissionId);
  const qs = params.toString();
  return `#${state.path}${qs ? `?${qs}` : ''}`;
}

export function useRouter() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path: RoutePath, params?: { assessmentId?: string; submissionId?: string }) => {
    const next: RouteState = { path, ...params };
    const nextHash = serializeRoute(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { route, navigate };
}
