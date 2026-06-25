const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const { ROLES } = require('../config/constants');

router.use(protect);

router.get('/dashboard-stats', authorize(ROLES.ADMIN), UserController.getDashboardStats);
router.get('/student-stats/:studentId?', UserController.getStudentStats);
router.get('/quran-progress/:studentId?', UserController.getQuranProgress);
router.put('/quran-progress/:studentId?', UserController.updateQuranProgress);

router.get('/', authorize(ROLES.ADMIN), UserController.getAll);
router.get('/:id', authorize(ROLES.ADMIN, ROLES.TEACHER), UserController.getById);
router.put('/:id', authorize(ROLES.ADMIN), UserController.update);
router.patch('/:id/toggle-active', authorize(ROLES.ADMIN), UserController.toggleActive);
router.delete('/:id', authorize(ROLES.ADMIN), UserController.delete);

module.exports = router;
