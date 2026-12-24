import type { ProfileVisibilitySettings, StudentProfile } from '@/types';
import { API_CONFIG } from '@/utils/constants';
import { apiRequest } from './apiClient';

/**
 * Student profile and privacy visibility service layer.
 * In production, FastAPI guarantees private fields (email, submissions, hidden tests,
 * internal AI logs, and interview transcripts) are excluded from public profile endpoints.
 */
export const profileService = {
  async saveProfile(profile: StudentProfile): Promise<{ mode: 'demo' | 'live' }> {
    if (API_CONFIG.isBackendConnected) {
      await apiRequest('/api/v1/profile', {
        method: 'PUT',
        body: JSON.stringify(profile),
      });
      return { mode: 'live' };
    }
    return { mode: 'demo' };
  },

  async updateVisibility(settings: ProfileVisibilitySettings): Promise<{ mode: 'demo' | 'live' }> {
    if (API_CONFIG.isBackendConnected) {
      await apiRequest('/api/v1/profile/visibility', {
        method: 'PATCH',
        body: JSON.stringify(settings),
      });
      return { mode: 'live' };
    }
    return { mode: 'demo' };
  },
};
