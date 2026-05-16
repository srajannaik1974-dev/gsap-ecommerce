const User = require('../models/User');
const { OAuth2Client } = require('google-auth-library');
const axios = require('axios');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// @desc    Register user
// @route   POST /api/v1/auth/register
// @access  Public
exports.registerUser = async (req, res, next) => {
    try {
        const { name, email, password, phone, role } = req.body;

        const user = await User.create({
            name,
            email,
            password,
            phone,
            role: role || 'customer'
        });

        sendTokenResponse(user, 201, res);
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Login user
// @route   POST /api/v1/auth/login
// @access  Public
exports.loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate email & password
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide an email and password' });
        }

        // Check for user
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Check if password matches
        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        sendTokenResponse(user, 200, res);
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Log user out / clear cookie
// @route   GET /api/v1/auth/logout
// @access  Private
exports.logout = async (req, res, next) => {
    res.cookie('token', 'none', {
        expires: new Date(Date.now() + 10 * 1000),
        httpOnly: true
    });

    res.status(200).json({
        success: true,
        data: {}
    });
};

// @desc    Get current logged in user
// @route   GET /api/v1/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
    const user = await User.findById(req.user.id);

    res.status(200).json({
        success: true,
        data: user
    });
};

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
    // Create token
    const token = user.getSignedJwtToken();

    const options = {
        expires: new Date(
            Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
        ),
        httpOnly: true
    };

    if (process.env.NODE_ENV === 'production') {
        options.secure = true;
    }

    res
        .status(statusCode)
        .cookie('token', token, options)
        .json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatar: user.avatar
            }
        });
};

// @desc    Login/Register with Google
// @route   POST /api/v1/auth/google
// @access  Public
exports.googleLogin = async (req, res, next) => {
    try {
        const { tokenId } = req.body;
        
        // Verify Google token
        const ticket = await client.verifyIdToken({
            idToken: tokenId,
            audience: process.env.GOOGLE_CLIENT_ID
        });
        
        const { email_verified, name, email, picture, sub } = ticket.getPayload();
        
        if (email_verified) {
            // Find user in database
            let user = await User.findOne({ email });
            
            if (user) {
                // If user exists but no googleId, link them
                if (!user.googleId) {
                    user.googleId = sub;
                    if (picture) user.avatar = picture;
                    await user.save();
                }
                return sendTokenResponse(user, 200, res);
            } else {
                // Create new user
                user = await User.create({
                    name,
                    email,
                    googleId: sub,
                    avatar: picture,
                    role: 'customer' // Default role for OAuth
                });
                return sendTokenResponse(user, 201, res);
            }
        } else {
            return res.status(400).json({ success: false, message: 'Google email verification failed' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: 'Google authentication failed', error: error.message });
    }
};

// @desc    Login/Register with Facebook
// @route   POST /api/v1/auth/facebook
// @access  Public
exports.facebookLogin = async (req, res, next) => {
    try {
        const { accessToken, userID } = req.body;
        
        // Verify Facebook token
        const urlGraphFacebook = `https://graph.facebook.com/v2.11/${userID}/?fields=id,name,email,picture&access_token=${accessToken}`;
        const response = await axios.get(urlGraphFacebook);
        const { email, name, id, picture } = response.data;
        
        if (email) {
            // Find user in database
            let user = await User.findOne({ email });
            
            if (user) {
                // If user exists but no facebookId, link them
                if (!user.facebookId) {
                    user.facebookId = id;
                    if (picture?.data?.url) user.avatar = picture.data.url;
                    await user.save();
                }
                return sendTokenResponse(user, 200, res);
            } else {
                // Create new user
                user = await User.create({
                    name,
                    email,
                    facebookId: id,
                    avatar: picture?.data?.url,
                    role: 'customer' // Default role for OAuth
                });
                return sendTokenResponse(user, 201, res);
            }
        } else {
            return res.status(400).json({ success: false, message: 'Facebook email verification failed. Email is required.' });
        }
    } catch (error) {
        res.status(400).json({ success: false, message: 'Facebook authentication failed', error: error.message });
    }
};
