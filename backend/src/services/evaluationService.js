const Evaluation = require('../models/Evaluation');
const { paginate, getPaginationInfo } = require('../utils/pagination');

class EvaluationService {
  static async create(data) {
    return Evaluation.create(data);
  }

  static async getByStudent(studentId, { page, limit, type }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const query = { student: studentId };
    if (type) query.type = type;

    const [evaluations, total] = await Promise.all([
      Evaluation.find(query)
        .populate('teacher', 'name')
        .populate('circle', 'name')
        .skip(skip)
        .limit(lim)
        .sort({ date: -1 }),
      Evaluation.countDocuments(query),
    ]);

    return { evaluations, pagination: getPaginationInfo(total, pg, lim) };
  }

  static async getByCircle(circleId, { page, limit }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const [evaluations, total] = await Promise.all([
      Evaluation.find({ circle: circleId })
        .populate('student', 'name email')
        .populate('teacher', 'name')
        .skip(skip)
        .limit(lim)
        .sort({ date: -1 }),
      Evaluation.countDocuments({ circle: circleId }),
    ]);
    return { evaluations, pagination: getPaginationInfo(total, pg, lim) };
  }

  static async getStats(studentId) {
    const stats = await Evaluation.aggregate([
      { $match: { student: studentId } },
      {
        $group: {
          _id: '$type',
          averageScore: { $avg: '$score' },
          totalEvaluations: { $sum: 1 },
          totalMistakes: { $sum: '$mistakes' },
        },
      },
    ]);

    const gradeDistribution = await Evaluation.aggregate([
      { $match: { student: studentId } },
      {
        $group: {
          _id: '$grade',
          count: { $sum: 1 },
        },
      },
    ]);

    return { stats, gradeDistribution };
  }
}

module.exports = EvaluationService;
