export type UserRole = 'student' | 'admin';

export type AssessmentType = 'bug_fixing' | 'build_from_scratch';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export type ProgrammingLanguage =
  | 'Python'
  | 'JavaScript'
  | 'Java'
  | 'C++'
  | 'TypeScript';

export type AssessmentStatus = 'draft' | 'published' | 'archived';

export type SubmissionStatus =
  | 'not_started'
  | 'in_progress'
  | 'submitted'
  | 'under_evaluation'
  | 'awaiting_follow_up'
  | 'human_review'
  | 'completed';

export type ReviewDecision = 'approved' | 'score_adjusted' | 're_evaluation_requested' | 'pending';

export interface SampleTestCase {
  id: string;
  name: string;
  input: string;
  expectedOutput: string;
  explanation: string;
}

export interface HiddenTestSummary {
  id: string;
  name: string;
  category: string;
  weightPoints: number;
  note: string;
}

export interface Assessment {
  id: string;
  slug: string;
  title: string;
  type: AssessmentType;
  difficulty: DifficultyLevel;
  supportedLanguages: ProgrammingLanguage[];
  estimatedDurationMinutes: number;
  shortDescription: string;
  problemStatement: string;
  requirements: string[];
  evaluationNotes: string;
  status: AssessmentStatus;
  starterCode: Record<ProgrammingLanguage, string>;
  sampleTests: SampleTestCase[];
  /**
   * Hidden test metadata is modeled strictly for the Admin management view.
   * Production backend must NEVER send hidden test inputs/assertions to student browsers.
   */
  adminHiddenTestSummaries?: HiddenTestSummary[];
  skillsTested: string[];
  updatedAt: string;
}

export interface EvaluationBreakdown {
  hiddenTestsScore: number; // out of 50
  hiddenTestsMax: 50;
  hiddenTestsPassed: number;
  hiddenTestsTotal: number;
  aiCodeQualityScore: number; // out of 20
  aiCodeQualityMax: 20;
  aiQualitySummary: string;
  aiQualityStrengths: string[];
  aiQualityImprovements: string[];
  followUpInterviewScore: number; // out of 30
  followUpInterviewMax: 30;
  followUpSummary: string;
  totalScore: number; // out of 100
  confidenceLevel: 'high' | 'needs_review';
  followUpQuestions: Array<{
    question: string;
    focusArea: string;
    studentResponsePreview: string;
  }>;
}

export interface SubmissionRecord {
  id: string;
  assessmentId: string;
  assessmentTitle: string;
  studentId: string;
  studentName: string;
  language: ProgrammingLanguage;
  status: SubmissionStatus;
  startedAt: string;
  submittedAt?: string;
  codePreview?: string;
  evaluation?: EvaluationBreakdown;
  reviewFlagReason?: string;
  reviewDecision?: ReviewDecision;
  reviewerNote?: string;
}

export interface StudentProject {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface ProfileVisibilitySettings {
  isPublic: boolean;
  showPhoto: boolean;
  showCollege: boolean;
  showDepartment: boolean;
  showAcademicYear: boolean;
  showLanguages: boolean;
  showSkills: boolean;
  showProjects: boolean;
  showGithub: boolean;
  showLinkedin: boolean;
  showBio: boolean;
  visibleAssessmentIds: string[];
}

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string; // Strictly private — never shown on public profile
  avatarUrl: string;
  college: string;
  department: string;
  academicYear: string;
  programmingLanguages: ProgrammingLanguage[];
  skills: string[];
  projects: StudentProject[];
  githubUrl: string;
  linkedinUrl: string;
  bio: string;
  visibility: ProfileVisibilitySettings;
  publicSlug: string;
}

export interface AdminStudentSummary {
  id: string;
  fullName: string;
  emailMasked: string;
  college: string;
  department: string;
  academicYear: string;
  submissionsCount: number;
  completedCount: number;
  profileVisibility: 'private' | 'public';
  joinedAt: string;
}

export interface ReviewQueueItem {
  id: string;
  submissionId: string;
  assessmentTitle: string;
  studentName: string;
  language: ProgrammingLanguage;
  automatedScore: number;
  flagReason: string;
  flaggedAt: string;
  decision: ReviewDecision;
  reviewerNote: string;
}

export type RoutePath =
  | '/'
  | '/about'
  | '/how-it-works'
  | '/login'
  | '/register'
  | '/verify-email'
  | '/forgot-password'
  | '/reset-password'
  | '/student/dashboard'
  | '/student/assessments'
  | '/student/assessment'
  | '/student/workspace'
  | '/student/submission-confirmed'
  | '/student/result'
  | '/student/profile'
  | '/profile/preview'
  | '/admin/overview'
  | '/admin/students'
  | '/admin/assessments'
  | '/admin/submissions'
  | '/admin/reviews'
  | '/admin/settings';

export interface RouteState {
  path: RoutePath;
  assessmentId?: string;
  submissionId?: string;
}
