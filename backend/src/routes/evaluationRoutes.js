const express = require('express');
const router = express.Router();
const EvaluationController = require('../controllers/evaluationController');
const { protect, authorize } = require('../middleware/auth');
const { ROLES } = require('../config/constants');

router.use(protect);

router.post('/', authorize(ROLES.TEACHER, ROLES.ADMIN), EvaluationController.create);
router.get('/student/:studentId?', EvaluationController.getByStudent);
router.get('/circle/:circleId', EvaluationController.getByCircle);
router.get('/stats/:studentId?', EvaluationController.getStats);

module.exports = router;
