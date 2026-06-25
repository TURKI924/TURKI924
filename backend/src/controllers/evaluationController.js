const EvaluationService = require('../services/evaluationService');
const NotificationService = require('../services/notificationService');
const { NOTIFICATION_TYPES } = require('../config/constants');
const ApiResponse = require('../utils/apiResponse');

class EvaluationController {
  static async create(req, res, next) {
    try {
      const evaluation = await EvaluationService.create({
        ...req.body,
        teacher: req.user._id,
      });

      await NotificationService.create({
        recipient: req.body.student,
        sender: req.user._id,
        type: NOTIFICATION_TYPES.EVALUATION,
        title: 'New Evaluation',
        message: `You received a ${req.body.grade} grade for ${req.body.type}`,
      });

      ApiResponse.created(res, evaluation, 'Evaluation created');
    } catch (error) {
      next(error);
    }
  }

  static async getByStudent(req, res, next) {
    try {
      const studentId = req.params.studentId || req.user._id;
      const result = await EvaluationService.getByStudent(studentId, req.query);
      ApiResponse.paginated(res, result.evaluations, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  static async getByCircle(req, res, next) {
    try {
      const result = await EvaluationService.getByCircle(
        req.params.circleId,
        req.query
      );
      ApiResponse.paginated(res, result.evaluations, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  static async getStats(req, res, next) {
    try {
      const studentId = req.params.studentId || req.user._id;
      const stats = await EvaluationService.getStats(studentId);
      ApiResponse.success(res, stats);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = EvaluationController;
