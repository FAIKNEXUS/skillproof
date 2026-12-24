import type { Assessment, ProgrammingLanguage } from '@/types';
import { API_CONFIG } from '@/utils/constants';
import { DEMO_ASSESSMENTS } from '@/utils/demoData';
import { apiRequest } from './apiClient';

/**
 * Assessment service layer.
 * Production backend must strip hidden tests from all student-facing endpoints
 * and execute submitted code exclusively inside isolated Docker containers.
 */
export const assessmentService = {
  async listPublished(): Promise<Assessment[]> {
    if (API_CONFIG.isBackendConnected) {
      return apiRequest<Assessment[]>('/api/v1/assessments');
    }
    return DEMO_ASSESSMENTS.filter((a) => a.status === 'published');
  },

  async runSampleTestsPreview(params: {
    assessmentId: string;
    language: ProgrammingLanguage;
    sourceCode: string;
  }): Promise<{
    mode: 'demo_preview';
    summary: string;
    note: string;
    results: Array<{ name: string; status: 'preview_only'; detail: string }>;
  }> {
    if (API_CONFIG.isBackendConnected) {
      return apiRequest(`/api/v1/assessments/${params.assessmentId}/run-sample`, {
        method: 'POST',
        body: JSON.stringify({
          language: params.language,
          source_code: params.sourceCode,
        }),
      });
    }

    const found = DEMO_ASSESSMENTS.find((a) => a.id === params.assessmentId);
    const sampleCount = found?.sampleTests.length ?? 0;

    return {
      mode: 'demo_preview',
      summary: `Preview only — ${sampleCount} sample case${sampleCount === 1 ? '' : 's'} queued for future sandbox execution.`,
      note: 'No code was executed in the browser or server. Real isolated Docker execution connects through FastAPI.',
      results: (found?.sampleTests ?? []).map((test) => ({
        name: test.name,
        status: 'preview_only',
        detail: `Expected: ${test.expectedOutput}`,
      })),
    };
  },
};
