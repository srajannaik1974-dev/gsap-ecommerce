const mongoose = require('mongoose');

const shopSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    shopName: {
        type: String,
        required: [true, 'Please enter shop name'],
        unique: true,
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please enter shop description']
    },
    logo: {
        type: String,
        default: 'https://res.cloudinary.com/dmhcnhtwa/image/upload/v1673044438/shops/default_logo.png'
    },
    banner: {
        type: String
    },
    category: {
        type: String,
        required: [true, 'Please specify shop category']
    },
    address: {
        street: String,
        city: String,
        state: String,
        zipCode: String
    },
    isApproved: {
        type: Boolean,
        default: false
    },
    ratings: {
        type: Number,
        default: 0
    },
    numOfReviews: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Shop', shopSchema);
