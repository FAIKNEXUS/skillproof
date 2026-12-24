import type { Assessment, ReviewDecision } from '@/types';
import { API_CONFIG } from '@/utils/constants';
import { apiRequest } from './apiClient';

/**
 * Admin service layer.
 * All endpoints below require server-verified admin role claims and produce
 * audit log entries once connected to the FastAPI backend.
 */
export const adminService = {
  async upsertAssessment(assessment: Assessment): Promise<{ mode: 'demo' | 'live' }> {
    if (API_CONFIG.isBackendConnected) {
      await apiRequest(`/api/v1/admin/assessments/${assessment.id}`, {
        method: 'PUT',
        body: JSON.stringify(assessment),
      });
      return { mode: 'live' };
    }
    return { mode: 'demo' };
  },

  async recordReviewDecision(params: {
    reviewId: string;
    decision: ReviewDecision;
    note: string;
  }): Promise<{ mode: 'demo' | 'live' }> {
    if (API_CONFIG.isBackendConnected) {
      await apiRequest(`/api/v1/admin/reviews/${params.reviewId}`, {
        method: 'POST',
        body: JSON.stringify(params),
      });
      return { mode: 'live' };
    }
    return { mode: 'demo' };
  },
};
