const UserService = require('../services/userService');
const QuranProgress = require('../models/QuranProgress');
const ApiResponse = require('../utils/apiResponse');

class UserController {
  static async getAll(req, res, next) {
    try {
      const { users, pagination } = await UserService.getAll(req.query);
      ApiResponse.paginated(res, users, pagination);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const user = await UserService.getById(req.params.id);
      ApiResponse.success(res, user);
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const user = await UserService.update(req.params.id, req.body);
      ApiResponse.success(res, user, 'User updated');
    } catch (error) {
      next(error);
    }
  }

  static async toggleActive(req, res, next) {
    try {
      const user = await UserService.toggleActive(req.params.id);
      ApiResponse.success(res, user, `User ${user.isActive ? 'activated' : 'deactivated'}`);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      await UserService.delete(req.params.id);
      ApiResponse.success(res, null, 'User deleted');
    } catch (error) {
      next(error);
    }
  }

  static async getDashboardStats(req, res, next) {
    try {
      const stats = await UserService.getDashboardStats();
      ApiResponse.success(res, stats);
    } catch (error) {
      next(error);
    }
  }

  static async getStudentStats(req, res, next) {
    try {
      const studentId = req.params.studentId || req.user._id;
      const stats = await UserService.getStudentStats(studentId);
      ApiResponse.success(res, stats);
    } catch (error) {
      next(error);
    }
  }

  static async getQuranProgress(req, res, next) {
    try {
      const studentId = req.params.studentId || req.user._id;
      const progress = await QuranProgress.findOne({ student: studentId });
      if (!progress) {
        return ApiResponse.notFound(res, 'Progress not found');
      }
      ApiResponse.success(res, progress);
    } catch (error) {
      next(error);
    }
  }

  static async updateQuranProgress(req, res, next) {
    try {
      const studentId = req.params.studentId || req.user._id;
      let progress = await QuranProgress.findOne({ student: studentId });
      if (!progress) {
        progress = new QuranProgress({ student: studentId });
      }

      const { currentSurah, currentPage, currentJuz, memorizedPages, revisedPages } = req.body;
      if (currentSurah) progress.currentSurah = currentSurah;
      if (currentPage) progress.currentPage = currentPage;
      if (currentJuz) progress.currentJuz = currentJuz;
      if (memorizedPages) {
        memorizedPages.forEach((p) => {
          if (!progress.memorizedPages.includes(p)) {
            progress.memorizedPages.push(p);
          }
        });
      }
      if (revisedPages) {
        revisedPages.forEach((p) => {
          if (!progress.revisedPages.includes(p)) {
            progress.revisedPages.push(p);
          }
        });
      }

      await progress.save();
      ApiResponse.success(res, progress, 'Progress updated');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;
