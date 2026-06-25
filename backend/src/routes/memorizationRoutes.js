const express = require('express');
const router = express.Router();
const MemorizationController = require('../controllers/memorizationController');
const { protect, authorize } = require('../middleware/auth');
const { ROLES } = require('../config/constants');

router.use(protect);

router.post('/', authorize(ROLES.TEACHER, ROLES.ADMIN), MemorizationController.assign);
router.get('/daily-plan', MemorizationController.getDailyPlan);
router.get('/student/:studentId?', MemorizationController.getByStudent);
router.get('/circle/:circleId', MemorizationController.getByCircle);
router.patch('/:id/status', MemorizationController.updateStatus);

module.exports = router;
