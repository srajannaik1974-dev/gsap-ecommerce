const Product = require('../models/Product');

// @desc    Get all products
// @route   GET /api/v1/products
// @access  Public
exports.getProducts = async (req, res, next) => {
    try {
        const { category, search, maxPrice } = req.query;
        let query = {};

        if (category && category !== '') {
            query.category = category;
        }

        if (search && search !== '') {
            query.name = { $regex: search, $options: 'i' };
        }

        if (maxPrice) {
            query.price = { $lte: Number(maxPrice) };
        }

        console.log('Product Query:', query);

        const products = await Product.find(query).populate('seller', 'name');

        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get single product
// @route   GET /api/v1/products/:id
// @access  Public
exports.getProductDetails = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id).populate('seller', 'name email');

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        // Increment views
        product.views = (product.views || 0) + 1;
        await product.save();

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Create new product (Seller only)
// @route   POST /api/v1/products
// @access  Private/Seller
exports.createProduct = async (req, res, next) => {
    try {
        req.body.seller = req.user.id;
        
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all products for logged in seller
// @route   GET /api/v1/products/seller/me
// @access  Private/Seller
exports.getSellerProducts = async (req, res, next) => {
    try {
        const products = await Product.find({ seller: req.user.id });
        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get seller stats (analytics)
// @route   GET /api/v1/products/seller/stats
// @access  Private/Seller
exports.getSellerStats = async (req, res, next) => {
    try {
        const products = await Product.find({ seller: req.user.id });
        
        let totalViews = 0;
        let totalLikes = 0;
        let totalReviews = 0;

        products.forEach(p => {
            totalViews += (p.views || 0);
            totalLikes += (p.likes || 0);
            totalReviews += (p.numOfReviews || 0);
        });

        res.status(200).json({
            success: true,
            data: {
                totalProducts: products.length,
                totalViews,
                totalLikes,
                totalReviews
            }
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Update product
// @route   PUT /api/v1/products/:id
// @access  Private/Seller
exports.updateProduct = async (req, res, next) => {
    try {
        let product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        // Verify ownership
        if (product.seller.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized to update this product' });
        }

        product = await Product.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Delete product
// @route   DELETE /api/v1/products/:id
// @access  Private/Seller
exports.deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        // Verify ownership
        if (product.seller.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized to delete this product' });
        }

        await product.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Product deleted'
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Create/Update review
// @route   PUT /api/v1/products/review
// @access  Private
exports.createProductReview = async (req, res, next) => {
    try {
        const { rating, comment, productId } = req.body;

        const review = {
            user: req.user.id,
            name: req.user.name,
            rating: Number(rating),
            comment
        };

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        const isReviewed = product.reviews.find(
            r => r.user.toString() === req.user.id.toString()
        );

        if (isReviewed) {
            product.reviews.forEach(rev => {
                if (rev.user.toString() === req.user.id.toString()) {
                    rev.comment = comment;
                    rev.rating = rating;
                }
            });
        } else {
            product.reviews.push(review);
            product.numOfReviews = product.reviews.length;
        }

        product.ratings = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

        await product.save({ validateBeforeSave: false });

        res.status(200).json({
            success: true,
            message: 'Review added'
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
