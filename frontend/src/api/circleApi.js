import api from './axios';

export const circleApi = {
  getAll: (params) => api.get('/circles', { params }),
  getById: (id) => api.get(`/circles/${id}`),
  create: (data) => api.post('/circles', data),
  update: (id, data) => api.put(`/circles/${id}`, data),
  delete: (id) => api.delete(`/circles/${id}`),
  addStudent: (circleId, studentId) => api.post(`/circles/${circleId}/students`, { studentId }),
  removeStudent: (circleId, studentId) => api.delete(`/circles/${circleId}/students/${studentId}`),
  getMyCircles: () => api.get('/circles/my-circles'),
};
