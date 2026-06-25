const QuranCircle = require('../models/QuranCircle');
const User = require('../models/User');
const { ROLES } = require('../config/constants');
const { paginate, getPaginationInfo } = require('../utils/pagination');

class CircleService {
  static async create(data) {
    const teacher = await User.findById(data.teacher);
    if (!teacher || teacher.role !== ROLES.TEACHER) {
      throw Object.assign(new Error('Invalid teacher'), { statusCode: 400 });
    }
    return QuranCircle.create(data);
  }

  static async getAll({ page, limit, search, teacherId }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    if (teacherId) {
      query.teacher = teacherId;
    }

    const [circles, total] = await Promise.all([
      QuranCircle.find(query)
        .populate('teacher', 'name email')
        .populate('students', 'name email')
        .skip(skip)
        .limit(lim)
        .sort({ createdAt: -1 }),
      QuranCircle.countDocuments(query),
    ]);

    return { circles, pagination: getPaginationInfo(total, pg, lim) };
  }

  static async getById(id) {
    const circle = await QuranCircle.findById(id)
      .populate('teacher', 'name email phone')
      .populate('students', 'name email phone');
    if (!circle) {
      throw Object.assign(new Error('Circle not found'), { statusCode: 404 });
    }
    return circle;
  }

  static async update(id, data) {
    const circle = await QuranCircle.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    })
      .populate('teacher', 'name email')
      .populate('students', 'name email');
    if (!circle) {
      throw Object.assign(new Error('Circle not found'), { statusCode: 404 });
    }
    return circle;
  }

  static async delete(id) {
    const circle = await QuranCircle.findByIdAndDelete(id);
    if (!circle) {
      throw Object.assign(new Error('Circle not found'), { statusCode: 404 });
    }
    return circle;
  }

  static async addStudent(circleId, studentId) {
    const student = await User.findById(studentId);
    if (!student || student.role !== ROLES.STUDENT) {
      throw Object.assign(new Error('Invalid student'), { statusCode: 400 });
    }

    const circle = await QuranCircle.findById(circleId);
    if (!circle) {
      throw Object.assign(new Error('Circle not found'), { statusCode: 404 });
    }

    if (circle.students.includes(studentId)) {
      throw Object.assign(new Error('Student already in circle'), { statusCode: 400 });
    }

    if (circle.students.length >= circle.maxStudents) {
      throw Object.assign(new Error('Circle is full'), { statusCode: 400 });
    }

    circle.students.push(studentId);
    await circle.save();
    return circle.populate('students', 'name email');
  }

  static async removeStudent(circleId, studentId) {
    const circle = await QuranCircle.findById(circleId);
    if (!circle) {
      throw Object.assign(new Error('Circle not found'), { statusCode: 404 });
    }

    circle.students = circle.students.filter(
      (s) => s.toString() !== studentId
    );
    await circle.save();
    return circle.populate('students', 'name email');
  }

  static async getByTeacher(teacherId, { page, limit }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const [circles, total] = await Promise.all([
      QuranCircle.find({ teacher: teacherId })
        .populate('students', 'name email')
        .skip(skip)
        .limit(lim)
        .sort({ createdAt: -1 }),
      QuranCircle.countDocuments({ teacher: teacherId }),
    ]);
    return { circles, pagination: getPaginationInfo(total, pg, lim) };
  }

  static async getByStudent(studentId) {
    return QuranCircle.find({ students: studentId })
      .populate('teacher', 'name email')
      .sort({ createdAt: -1 });
  }
}

module.exports = CircleService;
