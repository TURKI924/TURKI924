const express = require('express');
const router = express.Router();
const NotificationController = require('../controllers/notificationController');
const { protect, authorize } = require('../middleware/auth');
const { ROLES } = require('../config/constants');

router.use(protect);

router.post('/', authorize(ROLES.TEACHER, ROLES.ADMIN), NotificationController.create);
router.get('/', NotificationController.getMyNotifications);
router.patch('/:id/read', NotificationController.markAsRead);
router.patch('/read-all', NotificationController.markAllAsRead);
router.delete('/:id', NotificationController.delete);

module.exports = router;
