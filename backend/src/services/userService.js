const User = require('../models/User');
const QuranProgress = require('../models/QuranProgress');
const QuranCircle = require('../models/QuranCircle');
const Attendance = require('../models/Attendance');
const Evaluation = require('../models/Evaluation');
const MemorizationRecord = require('../models/MemorizationRecord');
const RevisionRecord = require('../models/RevisionRecord');
const { paginate, getPaginationInfo } = require('../utils/pagination');

class UserService {
  static async getAll({ page, limit, role, search, isActive }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const query = {};

    if (role) query.role = role;
    if (isActive !== undefined) query.isActive = isActive === 'true';
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const [users, total] = await Promise.all([
      User.find(query).skip(skip).limit(lim).sort({ createdAt: -1 }),
      User.countDocuments(query),
    ]);

    return { users, pagination: getPaginationInfo(total, pg, lim) };
  }

  static async getById(id) {
    const user = await User.findById(id);
    if (!user) {
      throw Object.assign(new Error('User not found'), { statusCode: 404 });
    }
    return user;
  }

  static async update(id, data) {
    const user = await User.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      throw Object.assign(new Error('User not found'), { statusCode: 404 });
    }
    return user;
  }

  static async toggleActive(id) {
    const user = await User.findById(id);
    if (!user) {
      throw Object.assign(new Error('User not found'), { statusCode: 404 });
    }
    user.isActive = !user.isActive;
    await user.save();
    return user;
  }

  static async delete(id) {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      throw Object.assign(new Error('User not found'), { statusCode: 404 });
    }
    return user;
  }

  static async getDashboardStats() {
    const [
      totalUsers,
      totalStudents,
      totalTeachers,
      totalCircles,
      activeCircles,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'teacher' }),
      QuranCircle.countDocuments(),
      QuranCircle.countDocuments({ isActive: true }),
    ]);

    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email role createdAt');

    return {
      totalUsers,
      totalStudents,
      totalTeachers,
      totalCircles,
      activeCircles,
      recentUsers,
    };
  }

  static async getStudentStats(studentId) {
    const [progress, attendanceStats, evaluationStats] = await Promise.all([
      QuranProgress.findOne({ student: studentId }),
      Attendance.aggregate([
        { $match: { student: studentId } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Evaluation.aggregate([
        { $match: { student: studentId } },
        {
          $group: {
            _id: null,
            avgScore: { $avg: '$score' },
            totalEvaluations: { $sum: 1 },
          },
        },
      ]),
    ]);

    const pendingMemo = await MemorizationRecord.countDocuments({
      student: studentId,
      status: 'pending',
    });
    const pendingRevision = await RevisionRecord.countDocuments({
      student: studentId,
      status: 'pending',
    });

    const circles = await QuranCircle.find({ students: studentId })
      .populate('teacher', 'name')
      .select('name teacher');

    return {
      progress,
      attendanceStats,
      evaluationStats: evaluationStats[0] || { avgScore: 0, totalEvaluations: 0 },
      pendingMemo,
      pendingRevision,
      circles,
    };
  }
}

module.exports = UserService;
