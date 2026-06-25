const Attendance = require('../models/Attendance');
const { paginate, getPaginationInfo } = require('../utils/pagination');

class AttendanceService {
  static async record({ student, circle, date, status, notes, recordedBy }) {
    const existing = await Attendance.findOne({
      student,
      circle,
      date: {
        $gte: new Date(new Date(date).setHours(0, 0, 0, 0)),
        $lt: new Date(new Date(date).setHours(23, 59, 59, 999)),
      },
    });

    if (existing) {
      existing.status = status;
      existing.notes = notes;
      return existing.save();
    }

    return Attendance.create({ student, circle, date, status, notes, recordedBy });
  }

  static async bulkRecord(records, recordedBy) {
    const results = [];
    for (const record of records) {
      const result = await this.record({ ...record, recordedBy });
      results.push(result);
    }
    return results;
  }

  static async getByCircle(circleId, { page, limit, date, status }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const query = { circle: circleId };

    if (date) {
      query.date = {
        $gte: new Date(new Date(date).setHours(0, 0, 0, 0)),
        $lt: new Date(new Date(date).setHours(23, 59, 59, 999)),
      };
    }
    if (status) {
      query.status = status;
    }

    const [records, total] = await Promise.all([
      Attendance.find(query)
        .populate('student', 'name email')
        .populate('recordedBy', 'name')
        .skip(skip)
        .limit(lim)
        .sort({ date: -1 }),
      Attendance.countDocuments(query),
    ]);

    return { records, pagination: getPaginationInfo(total, pg, lim) };
  }

  static async getByStudent(studentId, { page, limit, circleId }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const query = { student: studentId };
    if (circleId) query.circle = circleId;

    const [records, total] = await Promise.all([
      Attendance.find(query)
        .populate('circle', 'name')
        .skip(skip)
        .limit(lim)
        .sort({ date: -1 }),
      Attendance.countDocuments(query),
    ]);

    return { records, pagination: getPaginationInfo(total, pg, lim) };
  }

  static async getStats(studentId, circleId) {
    const query = { student: studentId };
    if (circleId) query.circle = circleId;

    const stats = await Attendance.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const total = stats.reduce((sum, s) => sum + s.count, 0);
    const result = { total, present: 0, absent: 0, late: 0, excused: 0 };
    stats.forEach((s) => {
      result[s._id] = s.count;
    });
    result.attendanceRate = total > 0
      ? parseFloat(((result.present / total) * 100).toFixed(2))
      : 0;

    return result;
  }
}

module.exports = AttendanceService;
