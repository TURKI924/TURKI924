const ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
};

const QURAN = {
  TOTAL_SURAHS: 114,
  TOTAL_PAGES: 604,
  TOTAL_JUZ: 30,
  TOTAL_AYAHS: 6236,
};

const EVALUATION_GRADES = {
  EXCELLENT: 'excellent',
  VERY_GOOD: 'very_good',
  GOOD: 'good',
  ACCEPTABLE: 'acceptable',
  WEAK: 'weak',
};

const ATTENDANCE_STATUS = {
  PRESENT: 'present',
  ABSENT: 'absent',
  LATE: 'late',
  EXCUSED: 'excused',
};

const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  OVERDUE: 'overdue',
};

const NOTIFICATION_TYPES = {
  TASK_ASSIGNED: 'task_assigned',
  EVALUATION: 'evaluation',
  ATTENDANCE: 'attendance',
  ANNOUNCEMENT: 'announcement',
  REMINDER: 'reminder',
  SYSTEM: 'system',
};

module.exports = {
  ROLES,
  QURAN,
  EVALUATION_GRADES,
  ATTENDANCE_STATUS,
  TASK_STATUS,
  NOTIFICATION_TYPES,
};
