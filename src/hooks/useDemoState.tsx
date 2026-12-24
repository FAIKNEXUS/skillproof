import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type {
  Assessment,
  ProgrammingLanguage,
  ReviewDecision,
  ReviewQueueItem,
  StudentProfile,
  SubmissionRecord,
} from '@/types';
import {
  DEMO_ADMIN_STUDENTS,
  DEMO_ASSESSMENTS,
  DEMO_REVIEW_QUEUE,
  DEMO_STUDENT_PROFILE,
  DEMO_SUBMISSIONS,
} from '@/utils/demoData';

interface DemoContextValue {
  studentProfile: StudentProfile;
  updateStudentProfile: (next: Partial<StudentProfile>) => void;
  updateVisibility: (patch: Partial<StudentProfile['visibility']>) => void;
  assessments: Assessment[];
  saveAssessment: (assessment: Assessment) => void;
  updateAssessmentStatus: (id: string, status: Assessment['status']) => void;
  submissions: SubmissionRecord[];
  recordDemoSubmission: (params: {
    assessmentId: string;
    language: ProgrammingLanguage;
    sourceCode: string;
  }) => SubmissionRecord;
  reviewQueue: ReviewQueueItem[];
  resolveReview: (id: string, decision: ReviewDecision, note: string) => void;
  adminStudents: typeof DEMO_ADMIN_STUDENTS;
  pendingEmailVerification: string;
  setPendingEmailVerification: (email: string) => void;
}

const DemoStateContext = createContext<DemoContextValue | null>(null);

export function DemoStateProvider({ children }: { children: ReactNode }) {
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(DEMO_STUDENT_PROFILE);
  const [assessments, setAssessments] = useState<Assessment[]>(DEMO_ASSESSMENTS);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>(DEMO_SUBMISSIONS);
  const [reviewQueue, setReviewQueue] = useState<ReviewQueueItem[]>(DEMO_REVIEW_QUEUE);
  const [pendingEmailVerification, setPendingEmailVerification] = useState<string>('name@university.edu');

  const value = useMemo<DemoContextValue>(
    () => ({
      studentProfile,
      updateStudentProfile: (next) =>
        setStudentProfile((prev) => ({
          ...prev,
          ...next,
        })),
      updateVisibility: (patch) =>
        setStudentProfile((prev) => ({
          ...prev,
          visibility: { ...prev.visibility, ...patch },
        })),
      assessments,
      saveAssessment: (item) =>
        setAssessments((prev) => {
          const exists = prev.some((a) => a.id === item.id);
          if (exists) {
            return prev.map((a) => (a.id === item.id ? item : a));
          }
          return [item, ...prev];
        }),
      updateAssessmentStatus: (id, status) =>
        setAssessments((prev) =>
          prev.map((a) =>
            a.id === id
              ? { ...a, status, updatedAt: new Date().toISOString().slice(0, 10) }
              : a
          )
        ),
      submissions,
      recordDemoSubmission: ({ assessmentId, language, sourceCode }) => {
        const assessment = assessments.find((a) => a.id === assessmentId);
        const now = new Date();
        const timestamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
        const newSub: SubmissionRecord = {
          id: `sub-preview-${Date.now()}`,
          assessmentId,
          assessmentTitle: assessment?.title ?? 'Assessment Preview',
          studentId: studentProfile.id,
          studentName: `${studentProfile.fullName} (Demo)`,
          language,
          status: 'submitted',
          startedAt: timestamp,
          submittedAt: timestamp,
          codePreview: sourceCode,
        };
        setSubmissions((prev) => [newSub, ...prev]);
        return newSub;
      },
      reviewQueue,
      resolveReview: (id, decision, note) => {
        setReviewQueue((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, decision, reviewerNote: note } : item
          )
        );
        const target = reviewQueue.find((r) => r.id === id);
        if (target) {
          setSubmissions((prev) =>
            prev.map((sub) =>
              sub.id === target.submissionId
                ? {
                    ...sub,
                    status: decision === 're_evaluation_requested' ? 'under_evaluation' : 'completed',
                    reviewDecision: decision,
                    reviewerNote: note,
                  }
                : sub
            )
          );
        }
      },
      adminStudents: DEMO_ADMIN_STUDENTS,
      pendingEmailVerification,
      setPendingEmailVerification,
    }),
    [assessments, pendingEmailVerification, reviewQueue, studentProfile, submissions]
  );

  return <DemoStateContext.Provider value={value}>{children}</DemoStateContext.Provider>;
}

export function useDemoState(): DemoContextValue {
  const ctx = useContext(DemoStateContext);
  if (!ctx) {
    throw new Error('useDemoState must be used inside DemoStateProvider');
  }
  return ctx;
}
