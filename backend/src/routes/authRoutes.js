const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const validate = require('../validators/validate');
const {
  registerValidator,
  loginValidator,
  changePasswordValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
} = require('../validators/authValidator');

router.post('/register', registerValidator, validate, AuthController.register);
router.post('/login', loginValidator, validate, AuthController.login);
router.post('/forgot-password', forgotPasswordValidator, validate, AuthController.forgotPassword);
router.post('/reset-password/:token', resetPasswordValidator, validate, AuthController.resetPassword);
router.put('/change-password', protect, changePasswordValidator, validate, AuthController.changePassword);
router.get('/profile', protect, AuthController.getProfile);
router.put('/profile', protect, AuthController.updateProfile);

module.exports = router;
