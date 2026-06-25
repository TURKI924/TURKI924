const CircleService = require('../services/circleService');
const ApiResponse = require('../utils/apiResponse');

class CircleController {
  static async create(req, res, next) {
    try {
      const circle = await CircleService.create({
        ...req.body,
        teacher: req.body.teacher || req.user._id,
      });
      ApiResponse.created(res, circle, 'Circle created successfully');
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req, res, next) {
    try {
      const { circles, pagination } = await CircleService.getAll(req.query);
      ApiResponse.paginated(res, circles, pagination);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const circle = await CircleService.getById(req.params.id);
      ApiResponse.success(res, circle);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const circle = await CircleService.update(req.params.id, req.body);
      ApiResponse.success(res, circle, 'Circle updated successfully');
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      await CircleService.delete(req.params.id);
      ApiResponse.success(res, null, 'Circle deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  static async addStudent(req, res, next) {
    try {
      const circle = await CircleService.addStudent(
        req.params.id,
        req.body.studentId
      );
      ApiResponse.success(res, circle, 'Student added to circle');
    } catch (error) {
      next(error);
    }
  }

  static async removeStudent(req, res, next) {
    try {
      const circle = await CircleService.removeStudent(
        req.params.id,
        req.params.studentId
      );
      ApiResponse.success(res, circle, 'Student removed from circle');
    } catch (error) {
      next(error);
    }
  }

  static async getMyCircles(req, res, next) {
    try {
      if (req.user.role === 'teacher') {
        const result = await CircleService.getByTeacher(req.user._id, req.query);
        return ApiResponse.paginated(res, result.circles, result.pagination);
      }
      const circles = await CircleService.getByStudent(req.user._id);
      ApiResponse.success(res, circles);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = CircleController;
