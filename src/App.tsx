/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DemoStateProvider } from '@/hooks/useDemoState';
import { useRouter } from '@/hooks/useRouter';
import { PublicLayout } from '@/layouts/PublicLayout';
import { StudentLayout } from '@/layouts/StudentLayout';
import { AdminLayout } from '@/layouts/AdminLayout';

// Public pages
import { HomePage } from '@/pages/public/HomePage';
import { AboutPage } from '@/pages/public/AboutPage';
import { HowItWorksPage } from '@/pages/public/HowItWorksPage';

// Auth pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { VerifyEmailPage } from '@/pages/auth/VerifyEmailPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/auth/ResetPasswordPage';

// Student pages
import { StudentDashboardPage } from '@/pages/student/StudentDashboardPage';
import { AssessmentsListPage } from '@/pages/student/AssessmentsListPage';
import { AssessmentDetailsPage } from '@/pages/student/AssessmentDetailsPage';
import { CodingWorkspacePage } from '@/pages/student/CodingWorkspacePage';
import { SubmissionConfirmationPage } from '@/pages/student/SubmissionConfirmationPage';
import { AssessmentResultPage } from '@/pages/student/AssessmentResultPage';
import { StudentProfilePage } from '@/pages/student/StudentProfilePage';
import { PublicProfilePreviewPage } from '@/pages/student/PublicProfilePreviewPage';

// Admin pages
import { AdminOverviewPage } from '@/pages/admin/AdminOverviewPage';
import { AdminStudentsPage } from '@/pages/admin/AdminStudentsPage';
import { AdminAssessmentsPage } from '@/pages/admin/AdminAssessmentsPage';
import { AdminSubmissionsPage } from '@/pages/admin/AdminSubmissionsPage';
import { AdminReviewsPage } from '@/pages/admin/AdminReviewsPage';
import { AdminSettingsPage } from '@/pages/admin/AdminSettingsPage';

function SkillProofRouter() {
  const { route, navigate } = useRouter();

  // Student Portal routes
  if (route.path.startsWith('/student/')) {
    const breadcrumbMap: Record<string, string> = {
      '/student/dashboard': 'Dashboard',
      '/student/assessments': 'Assessments',
      '/student/assessment': 'Assessment Details',
      '/student/workspace': 'Coding Workspace',
      '/student/submission-confirmed': 'Submission Confirmation',
      '/student/result': 'Assessment Result',
      '/student/profile': 'Skill Profile',
    };

    return (
      <StudentLayout
        currentPath={route.path}
        breadcrumb={breadcrumbMap[route.path] ?? 'Portal'}
        onNavigate={navigate}
      >
        {route.path === '/student/dashboard' && <StudentDashboardPage onNavigate={navigate} />}
        {route.path === '/student/assessments' && <AssessmentsListPage onNavigate={navigate} />}
        {route.path === '/student/assessment' && (
          <AssessmentDetailsPage assessmentId={route.assessmentId} onNavigate={navigate} />
        )}
        {route.path === '/student/workspace' && (
          <CodingWorkspacePage assessmentId={route.assessmentId} onNavigate={navigate} />
        )}
        {route.path === '/student/submission-confirmed' && (
          <SubmissionConfirmationPage submissionId={route.submissionId} onNavigate={navigate} />
        )}
        {route.path === '/student/result' && (
          <AssessmentResultPage submissionId={route.submissionId} onNavigate={navigate} />
        )}
        {route.path === '/student/profile' && <StudentProfilePage onNavigate={navigate} />}
      </StudentLayout>
    );
  }

  // Admin Portal routes
  if (route.path.startsWith('/admin/')) {
    const breadcrumbMap: Record<string, string> = {
      '/admin/overview': 'Overview',
      '/admin/students': 'Students',
      '/admin/assessments': 'Assessments',
      '/admin/submissions': 'Submissions',
      '/admin/reviews': 'Evaluation Reviews',
      '/admin/settings': 'Settings',
    };

    return (
      <AdminLayout
        currentPath={route.path}
        breadcrumb={breadcrumbMap[route.path] ?? 'Console'}
        onNavigate={navigate}
      >
        {route.path === '/admin/overview' && <AdminOverviewPage onNavigate={navigate} />}
        {route.path === '/admin/students' && <AdminStudentsPage />}
        {route.path === '/admin/assessments' && <AdminAssessmentsPage />}
        {route.path === '/admin/submissions' && <AdminSubmissionsPage />}
        {route.path === '/admin/reviews' && <AdminReviewsPage />}
        {route.path === '/admin/settings' && <AdminSettingsPage />}
      </AdminLayout>
    );
  }

  // Public Website, Auth, and Public Profile Preview
  return (
    <PublicLayout currentPath={route.path} onNavigate={navigate}>
      {route.path === '/' && <HomePage onNavigate={navigate} />}
      {route.path === '/about' && <AboutPage onNavigate={navigate} />}
      {route.path === '/how-it-works' && <HowItWorksPage onNavigate={navigate} />}
      {route.path === '/login' && <LoginPage onNavigate={navigate} />}
      {route.path === '/register' && <RegisterPage onNavigate={navigate} />}
      {route.path === '/verify-email' && <VerifyEmailPage onNavigate={navigate} />}
      {route.path === '/forgot-password' && <ForgotPasswordPage onNavigate={navigate} />}
      {route.path === '/reset-password' && <ResetPasswordPage onNavigate={navigate} />}
      {route.path === '/profile/preview' && <PublicProfilePreviewPage onNavigate={navigate} />}
    </PublicLayout>
  );
}

export default function App() {
  return (
    <DemoStateProvider>
      <SkillProofRouter />
    </DemoStateProvider>
  );
}
