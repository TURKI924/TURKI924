const RevisionService = require('../services/revisionService');
const NotificationService = require('../services/notificationService');
const { NOTIFICATION_TYPES } = require('../config/constants');
const ApiResponse = require('../utils/apiResponse');

class RevisionController {
  static async assign(req, res, next) {
    try {
      const record = await RevisionService.assign({
        ...req.body,
        assignedBy: req.user._id,
      });

      await NotificationService.create({
        recipient: req.body.student,
        sender: req.user._id,
        type: NOTIFICATION_TYPES.TASK_ASSIGNED,
        title: 'New Revision Task',
        message: `You have been assigned to revise ${req.body.surahName} (Ayah ${req.body.fromAyah}-${req.body.toAyah})`,
      });

      ApiResponse.created(res, record, 'Revision task assigned');
    } catch (error) {
      next(error);
    }
  }

  static async getByStudent(req, res, next) {
    try {
      const studentId = req.params.studentId || req.user._id;
      const result = await RevisionService.getByStudent(studentId, req.query);
      ApiResponse.paginated(res, result.records, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  static async getByCircle(req, res, next) {
    try {
      const result = await RevisionService.getByCircle(
        req.params.circleId,
        req.query
      );
      ApiResponse.paginated(res, result.records, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  static async updateStatus(req, res, next) {
    try {
      const record = await RevisionService.updateStatus(
        req.params.id,
        req.body
      );
      ApiResponse.success(res, record, 'Status updated');
    } catch (error) {
      next(error);
    }
  }

  static async getDailyPlan(req, res, next) {
    try {
      const plan = await RevisionService.getDailyPlan(req.user._id);
      ApiResponse.success(res, plan);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = RevisionController;
