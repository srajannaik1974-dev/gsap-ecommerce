const express = require('express');
const router = express.Router();
const { getSellerOrders, updateOrderStatus, getMyOrders, createNewOrder } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/new', protect, createNewOrder);
router.get('/me', protect, getMyOrders);
router.get('/seller/me', protect, authorize('seller'), getSellerOrders);
router.put('/seller/update/:id', protect, authorize('seller'), updateOrderStatus);

module.exports = router;
