import api from './axios';

export const userApi = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  toggleActive: (id) => api.patch(`/users/${id}/toggle-active`),
  delete: (id) => api.delete(`/users/${id}`),
  getDashboardStats: () => api.get('/users/dashboard-stats'),
  getStudentStats: (studentId) => api.get(`/users/student-stats/${studentId || ''}`),
  getQuranProgress: (studentId) => api.get(`/users/quran-progress/${studentId || ''}`),
  updateQuranProgress: (studentId, data) => api.put(`/users/quran-progress/${studentId || ''}`, data),
};
