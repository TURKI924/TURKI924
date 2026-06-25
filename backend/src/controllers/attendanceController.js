const AttendanceService = require('../services/attendanceService');
const ApiResponse = require('../utils/apiResponse');

class AttendanceController {
  static async record(req, res, next) {
    try {
      const attendance = await AttendanceService.record({
        ...req.body,
        recordedBy: req.user._id,
      });
      ApiResponse.created(res, attendance, 'Attendance recorded');
    } catch (error) {
      next(error);
    }
  }

  static async bulkRecord(req, res, next) {
    try {
      const results = await AttendanceService.bulkRecord(
        req.body.records,
        req.user._id
      );
      ApiResponse.created(res, results, 'Bulk attendance recorded');
    } catch (error) {
      next(error);
    }
  }

  static async getByCircle(req, res, next) {
    try {
      const { records, pagination } = await AttendanceService.getByCircle(
        req.params.circleId,
        req.query
      );
      ApiResponse.paginated(res, records, pagination);
    } catch (error) {
      next(error);
    }
  }

  static async getByStudent(req, res, next) {
    try {
      const studentId = req.params.studentId || req.user._id;
      const { records, pagination } = await AttendanceService.getByStudent(
        studentId,
        req.query
      );
      ApiResponse.paginated(res, records, pagination);
    } catch (error) {
      next(error);
    }
  }

  static async getStats(req, res, next) {
    try {
      const studentId = req.params.studentId || req.user._id;
      const stats = await AttendanceService.getStats(
        studentId,
        req.query.circleId
      );
      ApiResponse.success(res, stats);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AttendanceController;
