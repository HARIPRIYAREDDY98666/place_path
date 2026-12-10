// API client service for PlacePath

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export interface UserResponse {
  id: string;
  _id?: string;
  name: string;
  fullName: string;
  studentId?: string;
  email: string;
  role: 'student' | 'admin' | 'tpo' | 'recruiter';
  academicYear: '1st Year' | '2nd Year' | '3rd Year' | '4th Year';
  branch: string;
  college: string;
  cgpa: number;
  careerInterests?: string[];
  targetCompanies?: string[];
  placementGoal?: string;
  streak?: number;
  xp?: number;
  level?: number;
  readinessScore?: number;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  error?: string;
  token?: string;
  user?: UserResponse;
}

export const tokenStorage = {
  get: (): string | null => {
    return localStorage.getItem('placepath_token') || sessionStorage.getItem('placepath_token');
  },
  set: (token: string, remember: boolean = true) => {
    if (remember) {
      localStorage.setItem('placepath_token', token);
    } else {
      sessionStorage.setItem('placepath_token', token);
    }
  },
  clear: () => {
    localStorage.removeItem('placepath_token');
    sessionStorage.removeItem('placepath_token');
    localStorage.removeItem('placepath_user');
    sessionStorage.removeItem('placepath_session');
    sessionStorage.removeItem('placepath_admin');
  },
};

const getHeaders = (extraHeaders: Record<string, string> = {}) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...extraHeaders,
  };
  const token = tokenStorage.get();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export const api = {
  auth: {
    async register(data: {
      fullName: string;
      studentId?: string;
      email: string;
      password: string;
      confirm?: string;
      academicYear?: string;
      cgpa?: number;
      branch?: string;
      college?: string;
      role?: string;
    }): Promise<AuthResponse> {
      try {
        const res = await fetch(`${API_BASE}/auth/register`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify(data),
        });
        const result = await res.json();
        if (result.success && result.token) {
          tokenStorage.set(result.token, true);
        }
        return result;
      } catch (err: any) {
        return {
          success: false,
          error: err.message || 'Unable to connect to server. Please check your backend.',
        };
      }
    },

    async login(
      identifier: string,
      password: string,
      role: 'student' | 'admin' = 'student',
      remember: boolean = true
    ): Promise<AuthResponse> {
      try {
        const res = await fetch(`${API_BASE}/auth/login`, {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({ identifier, password, role }),
        });
        const result = await res.json();
        if (result.success && result.token) {
          tokenStorage.set(result.token, remember);
        }
        return result;
      } catch (err: any) {
        return {
          success: false,
          error: err.message || 'Unable to connect to server. Please check your backend.',
        };
      }
    },

    async getMe(): Promise<AuthResponse> {
      try {
        const res = await fetch(`${API_BASE}/auth/me`, {
          method: 'GET',
          headers: getHeaders(),
        });
        if (!res.ok) {
          if (res.status === 401) {
            tokenStorage.clear();
          }
          const errData = await res.json().catch(() => ({}));
          return { success: false, error: errData.error || 'Unauthorized' };
        }
        return await res.json();
      } catch (err: any) {
        return { success: false, error: err.message || 'Failed to fetch current user' };
      }
    },

    async logout(): Promise<void> {
      try {
        await fetch(`${API_BASE}/auth/logout`, {
          method: 'POST',
          headers: getHeaders(),
        });
      } catch (_) {
        // Silently continue
      } finally {
        tokenStorage.clear();
      }
    },
  },

  users: {
    async getProfile() {
      const res = await fetch(`${API_BASE}/users/profile`, {
        headers: getHeaders(),
      });
      return await res.json();
    },

    async updateProfile(data: any) {
      const res = await fetch(`${API_BASE}/users/profile`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(data),
      });
      return await res.json();
    },

    async getDashboard() {
      const res = await fetch(`${API_BASE}/users/dashboard`, {
        headers: getHeaders(),
      });
      return await res.json();
    },

    async getApplications() {
      const res = await fetch(`${API_BASE}/users/applications`, {
        headers: getHeaders(),
      });
      return await res.json();
    },

    async addApplication(data: any) {
      const res = await fetch(`${API_BASE}/users/applications`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data),
      });
      return await res.json();
    },

    async updateApplication(id: string, data: any) {
      const res = await fetch(`${API_BASE}/users/applications/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(data),
      });
      return await res.json();
    },
  },
};
