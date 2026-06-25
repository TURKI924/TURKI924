const MemorizationRecord = require('../models/MemorizationRecord');
const QuranProgress = require('../models/QuranProgress');
const { TASK_STATUS } = require('../config/constants');
const { paginate, getPaginationInfo } = require('../utils/pagination');

class MemorizationService {
  static async assign(data) {
    return MemorizationRecord.create(data);
  }

  static async getByStudent(studentId, { page, limit, status }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const query = { student: studentId };
    if (status) query.status = status;

    const [records, total] = await Promise.all([
      MemorizationRecord.find(query)
        .populate('circle', 'name')
        .populate('assignedBy', 'name')
        .skip(skip)
        .limit(lim)
        .sort({ dueDate: -1 }),
      MemorizationRecord.countDocuments(query),
    ]);

    return { records, pagination: getPaginationInfo(total, pg, lim) };
  }

  static async getByCircle(circleId, { page, limit, status }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const query = { circle: circleId };
    if (status) query.status = status;

    const [records, total] = await Promise.all([
      MemorizationRecord.find(query)
        .populate('student', 'name email')
        .populate('assignedBy', 'name')
        .skip(skip)
        .limit(lim)
        .sort({ dueDate: -1 }),
      MemorizationRecord.countDocuments(query),
    ]);

    return { records, pagination: getPaginationInfo(total, pg, lim) };
  }

  static async updateStatus(id, { status, notes }) {
    const record = await MemorizationRecord.findById(id);
    if (!record) {
      throw Object.assign(new Error('Record not found'), { statusCode: 404 });
    }

    record.status = status;
    if (notes) record.notes = notes;

    if (status === TASK_STATUS.COMPLETED) {
      record.completedAt = new Date();
      await this.updateProgress(record);
    }

    return record.save();
  }

  static async updateProgress(record) {
    let progress = await QuranProgress.findOne({ student: record.student });
    if (!progress) {
      progress = new QuranProgress({ student: record.student });
    }

    if (record.fromPage && record.toPage) {
      for (let p = record.fromPage; p <= record.toPage; p++) {
        if (!progress.memorizedPages.includes(p)) {
          progress.memorizedPages.push(p);
        }
      }
    }

    if (record.surahNumber) progress.currentSurah = record.surahNumber;
    if (record.toPage) progress.currentPage = record.toPage;
    if (record.juz) progress.currentJuz = record.juz;

    await progress.save();
  }

  static async getDailyPlan(studentId) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return MemorizationRecord.find({
      student: studentId,
      dueDate: { $gte: today, $lt: tomorrow },
      status: { $in: [TASK_STATUS.PENDING, TASK_STATUS.IN_PROGRESS] },
    })
      .populate('circle', 'name')
      .populate('assignedBy', 'name');
  }
}

module.exports = MemorizationService;
