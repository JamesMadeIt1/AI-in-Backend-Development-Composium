const express = require('express');
const { registerUser, logInUser, uploadUserAvatar } = require('../Controllers/User.controller');
const validateUserRegister = require('../Validators/validateUserRegister');
const validateUserLogin = require('../Validators/validateUserLogin');
const authenticate = require('../Middlewares/authenticate');
const upload = require('../Middlewares/upload');
const validateImageFiles = require('../Middlewares/validateImageFiles');
const router = express.Router();

// API Routes

// Sign-up route
router.post('/signup', validateUserRegister, registerUser);

// LogIn route
router.post('/login', validateUserLogin, logInUser);

// Update the authenticated user's profile image.
router.put('/users/avatar', authenticate, upload.single('avatar'), validateImageFiles, uploadUserAvatar);

module.exports = router;