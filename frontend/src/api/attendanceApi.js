import api from './axios';

export const attendanceApi = {
  record: (data) => api.post('/attendance', data),
  bulkRecord: (records) => api.post('/attendance/bulk', { records }),
  getByCircle: (circleId, params) => api.get(`/attendance/circle/${circleId}`, { params }),
  getByStudent: (studentId, params) => api.get(`/attendance/student/${studentId || ''}`, { params }),
  getStats: (studentId) => api.get(`/attendance/stats/${studentId || ''}`),
};
