const express = require('express');
const router = express.Router();
const CircleController = require('../controllers/circleController');
const { protect, authorize } = require('../middleware/auth');
const { ROLES } = require('../config/constants');

router.use(protect);

router.get('/my-circles', CircleController.getMyCircles);
router.get('/', CircleController.getAll);
router.get('/:id', CircleController.getById);
router.post('/', authorize(ROLES.ADMIN, ROLES.TEACHER), CircleController.create);
router.put('/:id', authorize(ROLES.ADMIN, ROLES.TEACHER), CircleController.update);
router.delete('/:id', authorize(ROLES.ADMIN), CircleController.delete);
router.post('/:id/students', authorize(ROLES.ADMIN, ROLES.TEACHER), CircleController.addStudent);
router.delete('/:id/students/:studentId', authorize(ROLES.ADMIN, ROLES.TEACHER), CircleController.removeStudent);

module.exports = router;
