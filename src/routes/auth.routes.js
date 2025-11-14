const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/auth.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validation.middleware');

// Validation rules
const registerValidation = [
  body('username').trim().isLength({ min: 3 }).withMessage('Username tối thiểu 3 ký tự'),
  body('email').isEmail().withMessage('Email không hợp lệ'),
  body('password').isLength({ min: 6 }).withMessage('Password tối thiểu 6 ký tự'),
  body('fullName').trim().notEmpty().withMessage('Họ tên không được để trống')
];

const loginValidation = [
  body('email').isEmail().withMessage('Email không hợp lệ'),
  body('password').notEmpty().withMessage('Password không được để trống')
];

// Routes
router.post('/register', registerValidation, validate, authController.register);
router.post('/login', loginValidation, validate, authController.login);
router.post('/refresh-token', authController.refreshToken); 
router.post('/logout', protect, authController.logout);  

router.get('/me', protect, authController.getProfile);
router.get('/admin-only', protect, authorize('admin'), (req, res) => {
  res.json({ success: true, message: 'Xin chào Admin!' });
});


module.exports = router;
