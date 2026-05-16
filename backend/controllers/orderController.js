const Order = require('../models/Order');

// @desc    Get all orders for a seller
// @route   GET /api/v1/orders/seller/me
// @access  Private/Seller
exports.getSellerOrders = async (req, res, next) => {
    try {
        // Find orders where at least one item belongs to this seller
        const orders = await Order.find({
            'orderItems.seller': req.user.id
        }).sort('-createdAt');

        // Filter order items to only show what belongs to this seller for each order (Optional but cleaner for seller)
        const sellerOrders = orders.map(order => {
            const filteredItems = order.orderItems.filter(item => item.seller.toString() === req.user.id.toString());
            const sellerSubtotal = filteredItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
            
            return {
                _id: order._id,
                shippingInfo: order.shippingInfo,
                orderItems: filteredItems,
                paymentInfo: order.paymentInfo,
                orderStatus: order.orderStatus,
                totalPrice: sellerSubtotal, // This is the amount for THIS seller's items
                createdAt: order.createdAt
            };
        });

        res.status(200).json({
            success: true,
            count: sellerOrders.length,
            data: sellerOrders
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Update order status
// @route   PUT /api/v1/orders/seller/update/:id
// @access  Private/Seller
exports.updateOrderStatus = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        // Verify that this seller has items in this order
        const hasItem = order.orderItems.some(item => item.seller.toString() === req.user.id.toString());
        if (!hasItem) {
            return res.status(401).json({ success: false, message: 'Not authorized to update this order' });
        }

        if (order.orderStatus === 'Delivered') {
            return res.status(400).json({ success: false, message: 'Order is already delivered' });
        }

        order.orderStatus = req.body.status;

        if (req.body.status === 'Delivered') {
            order.deliveredAt = Date.now();
            order.paymentInfo.status = 'Paid'; // Assuming paid if delivered
        }

        await order.save();

        res.status(200).json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get logged in user orders
// @route   GET /api/v1/orders/me
// @access  Private
exports.getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort('-createdAt');

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Create new order
// @route   POST /api/v1/orders/new
// @access  Private
exports.createNewOrder = async (req, res, next) => {
    try {
        const {
            shippingInfo,
            orderItems,
            paymentInfo,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice
        } = req.body;

        const order = await Order.create({
            shippingInfo,
            orderItems,
            paymentInfo,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            paidAt: Date.now(),
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            data: order
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
