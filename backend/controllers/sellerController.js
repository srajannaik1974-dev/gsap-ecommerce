const Shop = require('../models/Shop');
const Product = require('../models/Product');

// @desc    Get all shops
// @route   GET /api/v1/shops
// @access  Public
exports.getShops = async (req, res, next) => {
    try {
        const shops = await Shop.find({ isApproved: true });
        res.status(200).json({ success: true, count: shops.length, data: shops });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get single shop details
// @route   GET /api/v1/shops/:id
// @access  Public
exports.getShopDetails = async (req, res, next) => {
    try {
        const shop = await Shop.findById(req.params.id).populate('owner', 'name email');
        if (!shop) return res.status(404).json({ success: false, message: 'Shop not found' });

        const products = await Product.find({ shop: shop._id });

        res.status(200).json({
            success: true,
            data: { shop, products }
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Create new shop (Seller only)
// @route   POST /api/v1/shops
// @access  Private/Seller
exports.createShop = async (req, res, next) => {
    try {
        req.body.owner = req.user.id;
        
        // Check if seller already has a shop
        const existingShop = await Shop.findOne({ owner: req.user.id });
        if (existingShop) {
            return res.status(400).json({ success: false, message: 'Seller already has a shop' });
        }

        const shop = await Shop.create(req.body);
        res.status(201).json({ success: true, data: shop });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
