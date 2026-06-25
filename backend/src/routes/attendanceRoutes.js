const express = require('express');
const router = express.Router();
const AttendanceController = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');
const { ROLES } = require('../config/constants');

router.use(protect);

router.post('/', authorize(ROLES.TEACHER, ROLES.ADMIN), AttendanceController.record);
router.post('/bulk', authorize(ROLES.TEACHER, ROLES.ADMIN), AttendanceController.bulkRecord);
router.get('/circle/:circleId', AttendanceController.getByCircle);
router.get('/student/:studentId?', AttendanceController.getByStudent);
router.get('/stats/:studentId?', AttendanceController.getStats);

module.exports = router;
