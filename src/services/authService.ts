import { API_CONFIG } from '@/utils/constants';
import { apiRequest } from './apiClient';

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Authentication service layer.
 * In production, FastAPI verifies passwords (Argon2/bcrypt), issues secure
 * HttpOnly cookies, and enforces role-based access server-side.
 */
export const authService = {
  async registerStudent(payload: RegisterPayload): Promise<{ mode: 'demo' | 'live'; message: string }> {
    if (API_CONFIG.isBackendConnected) {
      return apiRequest('/api/v1/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    return {
      mode: 'demo',
      message: 'Frontend preview only: account creation requires the FastAPI authentication service.',
    };
  },

  async login(payload: LoginPayload): Promise<{ mode: 'demo' | 'live'; message: string }> {
    if (API_CONFIG.isBackendConnected) {
      return apiRequest('/api/v1/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    return {
      mode: 'demo',
      message: 'Frontend preview only: real credential verification is not connected yet.',
    };
  },

  async requestPasswordReset(email: string): Promise<{ mode: 'demo' | 'live'; message: string }> {
    if (API_CONFIG.isBackendConnected) {
      return apiRequest('/api/v1/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    }
    return {
      mode: 'demo',
      message: 'Frontend preview only: password reset emails will be dispatched by the backend.',
    };
  },
};
