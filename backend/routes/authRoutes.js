const express = require('express');
const {
    registerUser,
    loginUser,
    logout,
    getMe,
    googleLogin,
    facebookLogin
} = require('../controllers/authController');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/google', googleLogin);
router.post('/facebook', facebookLogin);
router.get('/logout', logout);
router.get('/me', protect, getMe);

module.exports = router;
