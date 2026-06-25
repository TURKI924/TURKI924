import api from './axios';

export const memorizationApi = {
  assign: (data) => api.post('/memorization', data),
  getDailyPlan: () => api.get('/memorization/daily-plan'),
  getByStudent: (studentId, params) => api.get(`/memorization/student/${studentId || ''}`, { params }),
  getByCircle: (circleId, params) => api.get(`/memorization/circle/${circleId}`, { params }),
  updateStatus: (id, data) => api.patch(`/memorization/${id}/status`, data),
};
