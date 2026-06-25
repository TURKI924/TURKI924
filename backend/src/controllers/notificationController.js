const NotificationService = require('../services/notificationService');
const ApiResponse = require('../utils/apiResponse');

class NotificationController {
  static async create(req, res, next) {
    try {
      const notification = await NotificationService.create({
        ...req.body,
        sender: req.user._id,
      });
      ApiResponse.created(res, notification, 'Notification sent');
    } catch (error) {
      next(error);
    }
  }

  static async getMyNotifications(req, res, next) {
    try {
      const result = await NotificationService.getByUser(
        req.user._id,
        req.query
      );
      ApiResponse.paginated(res, result.notifications, result.pagination);
    } catch (error) {
      next(error);
    }
  }

  static async markAsRead(req, res, next) {
    try {
      const notification = await NotificationService.markAsRead(
        req.params.id,
        req.user._id
      );
      ApiResponse.success(res, notification, 'Notification marked as read');
    } catch (error) {
      next(error);
    }
  }

  static async markAllAsRead(req, res, next) {
    try {
      const result = await NotificationService.markAllAsRead(req.user._id);
      ApiResponse.success(res, result);
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      await NotificationService.delete(req.params.id, req.user._id);
      ApiResponse.success(res, null, 'Notification deleted');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = NotificationController;
