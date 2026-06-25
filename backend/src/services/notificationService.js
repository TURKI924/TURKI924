const Notification = require('../models/Notification');
const { paginate, getPaginationInfo } = require('../utils/pagination');

class NotificationService {
  static async create({ recipient, sender, type, title, message, link }) {
    return Notification.create({ recipient, sender, type, title, message, link });
  }

  static async bulkCreate(notifications) {
    return Notification.insertMany(notifications);
  }

  static async getByUser(userId, { page, limit, isRead }) {
    const { skip, limit: lim, page: pg } = paginate(page, limit);
    const query = { recipient: userId };
    if (isRead !== undefined) query.isRead = isRead === 'true';

    const [notifications, total, unreadCount] = await Promise.all([
      Notification.find(query)
        .populate('sender', 'name avatar')
        .skip(skip)
        .limit(lim)
        .sort({ createdAt: -1 }),
      Notification.countDocuments(query),
      Notification.countDocuments({ recipient: userId, isRead: false }),
    ]);

    return {
      notifications,
      unreadCount,
      pagination: getPaginationInfo(total, pg, lim),
    };
  }

  static async markAsRead(notificationId, userId) {
    const notification = await Notification.findOneAndUpdate(
      { _id: notificationId, recipient: userId },
      { isRead: true },
      { new: true }
    );
    if (!notification) {
      throw Object.assign(new Error('Notification not found'), { statusCode: 404 });
    }
    return notification;
  }

  static async markAllAsRead(userId) {
    await Notification.updateMany(
      { recipient: userId, isRead: false },
      { isRead: true }
    );
    return { message: 'All notifications marked as read' };
  }

  static async delete(notificationId, userId) {
    const notification = await Notification.findOneAndDelete({
      _id: notificationId,
      recipient: userId,
    });
    if (!notification) {
      throw Object.assign(new Error('Notification not found'), { statusCode: 404 });
    }
    return notification;
  }
}

module.exports = NotificationService;
