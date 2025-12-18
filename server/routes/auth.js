const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/forgot-password', authController.forgotPassword); // New Route
router.post('/reset-password', authController.resetPassword);   // New Route
router.put('/update-profile', authController.updateProfile); // New Route

module.exports = router;
