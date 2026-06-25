const express = require('express');
const router = express.Router();
const RevisionController = require('../controllers/revisionController');
const { protect, authorize } = require('../middleware/auth');
const { ROLES } = require('../config/constants');

router.use(protect);

router.post('/', authorize(ROLES.TEACHER, ROLES.ADMIN), RevisionController.assign);
router.get('/daily-plan', RevisionController.getDailyPlan);
router.get('/student/:studentId?', RevisionController.getByStudent);
router.get('/circle/:circleId', RevisionController.getByCircle);
router.patch('/:id/status', RevisionController.updateStatus);

module.exports = router;
