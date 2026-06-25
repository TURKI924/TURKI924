import api from './axios';

export const evaluationApi = {
  create: (data) => api.post('/evaluations', data),
  getByStudent: (studentId, params) => api.get(`/evaluations/student/${studentId || ''}`, { params }),
  getByCircle: (circleId, params) => api.get(`/evaluations/circle/${circleId}`, { params }),
  getStats: (studentId) => api.get(`/evaluations/stats/${studentId || ''}`),
};
