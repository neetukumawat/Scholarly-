const express = require('express');
const router = express.Router();
const {
  signup,
  signin,
  refreshToken,
  forgotPassword,
  verifyOTPAndResetPassword,
  resetPassword,
 
} = require('../controllers/authController');

// Local auth
router.post('/signup', signup);
router.post('/signin', signin);
router.post('/refresh', refreshToken);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp-reset-password', verifyOTPAndResetPassword);
router.patch('/reset-password/:token', resetPassword);



module.exports = router;
