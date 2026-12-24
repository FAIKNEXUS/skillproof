import type {
  AssessmentType,
  DifficultyLevel,
  ProgrammingLanguage,
  SubmissionStatus,
} from '@/types';
import heroWorkspaceImg from '@/assets/images/hero_engineering_workspace_1798133292220.jpg';
import aboutStudioImg from '@/assets/images/about_collaboration_studio_1798133292909.jpg';
import studentAvatarImg from '@/assets/images/avatar_student_preview_1798133290479.jpg';
import adminAvatarImg from '@/assets/images/avatar_admin_preview_1798133293733.jpg';

export const APP_IDENTITY = {
  name: 'SkillProof',
  tagline: 'Proof of Skill, Not Just Certificates.',
  heroHeadline: 'Prove Your Skills. Not Just Your Certificates.',
  emailPlaceholder: 'name@university.edu',
} as const;

/**
 * Core SkillProof evaluation weighting model.
 * These weights must remain unchanged across frontend and backend.
 */
export const EVALUATION_WEIGHTS = {
  hiddenTests: 50,
  aiCodeQuality: 20,
  followUpInterview: 30,
  total: 100,
} as const;

export const SUPPORTED_LANGUAGES: ProgrammingLanguage[] = [
  'Python',
  'JavaScript',
  'Java',
  'C++',
  'TypeScript',
];

export const DIFFICULTY_LEVELS: DifficultyLevel[] = [
  'beginner',
  'intermediate',
  'advanced',
];

export const ASSESSMENT_TYPE_LABELS: Record<AssessmentType, string> = {
  bug_fixing: 'Bug Fixing',
  build_from_scratch: 'Build from Scratch',
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus, string> = {
  not_started: 'Not Started',
  in_progress: 'In Progress',
  submitted: 'Submitted',
  under_evaluation: 'Under Evaluation',
  awaiting_follow_up: 'Awaiting Follow-Up',
  human_review: 'Pending Human Review',
  completed: 'Completed',
};

export const ASSET_IMAGES = {
  heroWorkspace: heroWorkspaceImg,
  aboutStudio: aboutStudioImg,
  studentAvatar: studentAvatarImg,
  adminAvatar: adminAvatarImg,
} as const;

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '',
  isBackendConnected: Boolean(import.meta.env.VITE_API_BASE_URL),
} as const;
