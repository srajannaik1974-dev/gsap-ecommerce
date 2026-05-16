const express = require('express');
const {
    getProducts,
    getProductDetails,
    createProduct,
    getSellerProducts,
    getSellerStats,
    updateProduct,
    deleteProduct,
    createProductReview
} = require('../controllers/productController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.get('/', getProducts);
router.get('/seller/me', protect, authorize('seller'), getSellerProducts);
router.get('/seller/stats', protect, authorize('seller'), getSellerStats);
router.get('/:id', getProductDetails);
router.post('/', protect, authorize('seller', 'admin'), createProduct);
router.put('/review', protect, createProductReview);
router.put('/:id', protect, authorize('seller', 'admin'), updateProduct);
router.delete('/:id', protect, authorize('seller', 'admin'), deleteProduct);

module.exports = router;
