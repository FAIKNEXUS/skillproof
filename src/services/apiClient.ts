import { API_CONFIG } from '@/utils/constants';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * Centralized HTTP client prepared for future Python FastAPI integration.
 * Set VITE_API_BASE_URL in the environment once the FastAPI service is deployed.
 * Never store private API secrets or AI provider keys in frontend code.
 */
export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_CONFIG.isBackendConnected) {
    throw new ApiError(
      'Backend API is not connected in this frontend foundation preview.',
      503
    );
  }

  const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
    credentials: 'include', // Preferred for HttpOnly session cookies from FastAPI
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text().catch(() => 'Request failed');
    throw new ApiError(text || `HTTP ${response.status}`, response.status);
  }

  return (await response.json()) as T;
}
