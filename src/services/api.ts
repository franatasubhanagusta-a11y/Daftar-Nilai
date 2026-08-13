import { User, Student, Subject, Grade, SchoolSettings, DashboardStats, StudentReportData } from '../types';

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ message: 'Terjadi kesalahan pada server' }));
    throw new Error(errorData.message || `HTTP Error ${res.status}`);
  }

  return res.json();
}

export const api = {
  // Auth
  login: (username: string, password: string): Promise<{ user: User; token: string }> =>
    fetchJson('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  logout: (): Promise<{ message: string }> =>
    fetchJson('/api/auth/logout', { method: 'POST' }),

  getCurrentUser: (): Promise<{ user: User | null }> =>
    fetchJson('/api/auth/me'),

  // Users
  getUsers: (): Promise<User[]> => fetchJson('/api/users'),
  createUser: (userData: Omit<User, 'id'>): Promise<User> =>
    fetchJson('/api/users', { method: 'POST', body: JSON.stringify(userData) }),
  updateUser: (id: string, userData: Partial<User>): Promise<User> =>
    fetchJson(`/api/users/${id}`, { method: 'PUT', body: JSON.stringify(userData) }),
  deleteUser: (id: string): Promise<{ success: boolean }> =>
    fetchJson(`/api/users/${id}`, { method: 'DELETE' }),

  // Students
  getStudents: (className?: string): Promise<Student[]> => {
    const query = className && className !== 'Semua Kelas' ? `?className=${encodeURIComponent(className)}` : '';
    return fetchJson(`/api/students${query}`);
  },
  createStudent: (studentData: Omit<Student, 'id'>): Promise<Student> =>
    fetchJson('/api/students', { method: 'POST', body: JSON.stringify(studentData) }),
  updateStudent: (id: string, studentData: Partial<Student>): Promise<Student> =>
    fetchJson(`/api/students/${id}`, { method: 'PUT', body: JSON.stringify(studentData) }),
  deleteStudent: (id: string): Promise<{ success: boolean }> =>
    fetchJson(`/api/students/${id}`, { method: 'DELETE' }),

  // Subjects
  getSubjects: (): Promise<Subject[]> => fetchJson('/api/subjects'),
  createSubject: (subjectData: Omit<Subject, 'id'>): Promise<Subject> =>
    fetchJson('/api/subjects', { method: 'POST', body: JSON.stringify(subjectData) }),
  updateSubject: (id: string, subjectData: Partial<Subject>): Promise<Subject> =>
    fetchJson(`/api/subjects/${id}`, { method: 'PUT', body: JSON.stringify(subjectData) }),
  deleteSubject: (id: string): Promise<{ success: boolean }> =>
    fetchJson(`/api/subjects/${id}`, { method: 'DELETE' }),

  // Grades
  getGrades: (params?: { className?: string; subjectId?: string; studentId?: string }): Promise<Grade[]> => {
    const searchParams = new URLSearchParams();
    if (params?.className && params.className !== 'Semua Kelas') searchParams.append('className', params.className);
    if (params?.subjectId && params.subjectId !== 'all') searchParams.append('subjectId', params.subjectId);
    if (params?.studentId) searchParams.append('studentId', params.studentId);
    
    const query = searchParams.toString() ? `?${searchParams.toString()}` : '';
    return fetchJson(`/api/grades${query}`);
  },
  saveGrade: (gradeData: Omit<Grade, 'id' | 'finalGrade' | 'predicate' | 'updatedAt'> & { id?: string }): Promise<Grade> =>
    fetchJson('/api/grades', { method: 'POST', body: JSON.stringify(gradeData) }),
  batchSaveGrades: (grades: Array<Omit<Grade, 'id' | 'finalGrade' | 'predicate' | 'updatedAt'> & { id?: string }>): Promise<{ success: boolean; count: number }> =>
    fetchJson('/api/grades/batch', { method: 'POST', body: JSON.stringify({ grades }) }),
  deleteGrade: (id: string): Promise<{ success: boolean }> =>
    fetchJson(`/api/grades/${id}`, { method: 'DELETE' }),

  // Dashboard Stats
  getDashboardStats: (): Promise<DashboardStats> => fetchJson('/api/dashboard/stats'),

  // Settings
  getSettings: (): Promise<SchoolSettings> => fetchJson('/api/settings'),
  updateSettings: (settings: Partial<SchoolSettings>): Promise<SchoolSettings> =>
    fetchJson('/api/settings', { method: 'PUT', body: JSON.stringify(settings) }),

  // Student Report Card
  getStudentReport: (studentId: string): Promise<StudentReportData> =>
    fetchJson(`/api/reports/student/${studentId}`),
};
