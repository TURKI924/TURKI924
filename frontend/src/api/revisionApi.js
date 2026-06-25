import api from './axios';

export const revisionApi = {
  assign: (data) => api.post('/revision', data),
  getDailyPlan: () => api.get('/revision/daily-plan'),
  getByStudent: (studentId, params) => api.get(`/revision/student/${studentId || ''}`, { params }),
  getByCircle: (circleId, params) => api.get(`/revision/circle/${circleId}`, { params }),
  updateStatus: (id, data) => api.patch(`/revision/${id}/status`, data),
};
