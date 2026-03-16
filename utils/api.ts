// API utility functions for TenderProcure

/**
 * Base API configuration
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

/**
 * API request with error handling
 */
export async function apiRequest<T = any>(
  endpoint: string,
  options?: RequestInit & { method?: string; headers?: Record<string, string> }
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const method = options?.method || 'GET';
  
  try {
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API request failed: ${endpoint}`, error);
    throw error;
  }
}

/**
 * GET request
 */
export async function apiGet<T = any>(endpoint: string, options?: RequestInit): Promise<T> {
  return apiRequest<T>(endpoint, { ...options, method: 'GET' });
}

/**
 * POST request
 */
export async function apiPost<T = any>(
  endpoint: string,
  data?: any,
  options?: RequestInit
): Promise<T> {
  return apiRequest<T>(endpoint, {
    ...options,
    method: 'POST',
    body: data ? JSON.stringify(data) : undefined,
  });
}

/**
 * PUT request
 */
export async function apiPut<T = any>(
  endpoint: string,
  data?: any,
  options?: RequestInit
): Promise<T> {
  return apiRequest<T>(endpoint, {
    ...options,
    method: 'PUT',
    body: data ? JSON.stringify(data) : undefined,
  });
}

/**
 * DELETE request
 */
export async function apiDelete<T = any>(endpoint: string, options?: RequestInit): Promise<T> {
  return apiRequest<T>(endpoint, { ...options, method: 'DELETE' });
}

/**
 * Tender-related API calls
 */
export const TenderAPI = {
  getAll: (params?: Record<string, any>) => {
    const query = new URLSearchParams(params).toString();
    return apiGet(`/tenders${query ? `?${query}` : ''}`);
  },
  getById: (id: string) => apiGet(`/tenders/${id}`),
  create: (data: any) => apiPost('/tenders', data),
  update: (id: string, data: any) => apiPut(`/tenders/${id}`, data),
  delete: (id: string) => apiDelete(`/tenders/${id}`),
};

/**
 * Bid-related API calls
 */
export const BidAPI = {
  getAll: (params?: Record<string, any>) => {
    const query = new URLSearchParams(params).toString();
    return apiGet(`/bids${query ? `?${query}` : ''}`);
  },
  getById: (id: string) => apiGet(`/bids/${id}`),
  create: (data: any) => apiPost('/bids', data),
  update: (id: string, data: any) => apiPut(`/bids/${id}`, data),
  delete: (id: string) => apiDelete(`/bids/${id}`),
};

/**
 * Vendor-related API calls
 */
export const VendorAPI = {
  getAll: (params?: Record<string, any>) => {
    const query = new URLSearchParams(params).toString();
    return apiGet(`/vendors${query ? `?${query}` : ''}`);
  },
  getById: (id: string) => apiGet(`/vendors/${id}`),
  search: (query: string) => apiGet(`/vendors/search?q=${encodeURIComponent(query)}`),
  getRatings: (id: string) => apiGet(`/vendors/${id}/ratings`),
};

/**
 * AI Analysis API calls
 */
export const AnalysisAPI = {
  analyzeContract: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return fetch(`${API_BASE_URL}/analysis/contract`, {
      method: 'POST',
      body: formData,
    }).then((res) => res.json());
  },
  suggestVendors: (tenderData: any) => apiPost('/analysis/vendor-match', tenderData),
  extractTerms: (text: string) => apiPost('/analysis/extract-terms', { text }),
  assessRisk: (contract: string) => apiPost('/analysis/risk-assessment', { contract }),
};

/**
 * Organization API calls
 */
export const OrganizationAPI = {
  getAll: () => apiGet('/organizations'),
  getById: (id: string) => apiGet(`/organizations/${id}`),
  create: (data: any) => apiPost('/organizations', data),
  update: (id: string, data: any) => apiPut(`/organizations/${id}`, data),
};

/**
 * User API calls
 */
export const UserAPI = {
  getCurrentUser: () => apiGet('/users/me'),
  getById: (id: string) => apiGet(`/users/${id}`),
  updateProfile: (data: any) => apiPut('/users/me', data),
  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return fetch(`${API_BASE_URL}/users/me/avatar`, {
      method: 'PUT',
      body: formData,
    }).then((res) => res.json());
  },
};

/**
 * Authentication API calls
 */
export const AuthAPI = {
  register: (data: any) => apiPost('/auth/register', data),
  login: (email: string, password: string) => apiPost('/auth/login', { email, password }),
  logout: () => apiPost('/auth/logout'),
  refreshToken: () => apiPost('/auth/refresh'),
};

/**
 * Analytics API calls
 */
export const AnalyticsAPI = {
  getDashboardData: () => apiGet('/analytics/dashboard'),
  getTenderStats: () => apiGet('/analytics/tenders'),
  getVendorStats: () => apiGet('/analytics/vendors'),
  getBidStats: () => apiGet('/analytics/bids'),
  getSpendAnalytics: (params?: Record<string, any>) => {
    const query = new URLSearchParams(params).toString();
    return apiGet(`/analytics/spend${query ? `?${query}` : ''}`);
  },
};

/**
 * Notification API calls
 */
export const NotificationAPI = {
  getAll: () => apiGet('/notifications'),
  getUnread: () => apiGet('/notifications/unread'),
  markAsRead: (id: string) => apiPut(`/notifications/${id}`, { read: true }),
  delete: (id: string) => apiDelete(`/notifications/${id}`),
};

/**
 * Error handling utilities
 */
export class APIError extends Error {
  constructor(
    public status: number,
    public message: string,
    public data?: any
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export function isAPIError(error: any): error is APIError {
  return error instanceof APIError;
}

/**
 * Utility to format API response errors
 */
export function formatAPIError(error: any): string {
  if (isAPIError(error)) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
}

/**
 * Type definitions for API responses
 */
export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T = any> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Rate limiting helper
 */
export class RateLimiter {
  private queue: (() => Promise<any>)[] = [];
  private processing = false;
  private requestsPerSecond = 10;

  constructor(requestsPerSecond: number = 10) {
    this.requestsPerSecond = requestsPerSecond;
  }

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          const result = await fn();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });

      this.process();
    });
  }

  private async process() {
    if (this.processing || this.queue.length === 0) return;

    this.processing = true;
    const delay = 1000 / this.requestsPerSecond;

    while (this.queue.length > 0) {
      const fn = this.queue.shift();
      if (fn) {
        await fn();
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }

    this.processing = false;
  }
}

export const apiLimiter = new RateLimiter(10);
